import { syncStudioToAudio } from "./mediaStudio.js";

const AUDIO_STATES = {
  IDLE: "IDLE",
  ENGLISH_TRACKING: "ENGLISH_TRACKING",
  ARABIC_EXPLANATION: "ARABIC_EXPLANATION",
  ENGLISH_RESUMING: "ENGLISH_RESUMING"
};

const EN_STOPWORDS = new Set([
  "the", "a", "an", "is", "are", "was", "were", "be", "been", "being",
  "of", "to", "in", "on", "at", "by", "for", "with", "from", "as",
  "and", "or", "but", "if", "when", "while", "that", "this", "these",
  "those", "it", "its", "they", "their", "them", "may", "must", "should",
  "can", "will", "not", "no", "all", "any", "such", "into", "until", "than"
]);

const NUM_WORD_MAP = {
  zero: "0", one: "1", two: "2", three: "3", four: "4", five: "5",
  six: "6", seven: "7", eight: "8", nine: "9", ten: "10",
  first: "1st", second: "2nd", third: "3rd", fourth: "4th", fifth: "5th",
  "0": "zero", "1": "one", "2": "two", "3": "three", "4": "four", "5": "five",
  "6": "six", "7": "seven", "8": "eight", "9": "nine", "10": "ten"
};

function formatTimeMMSS(sec) {
  const s = Math.max(0, Math.floor(Number(sec) || 0));
  const mm = String(Math.floor(s / 60)).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  return `${mm}:${ss}`;
}

function normLatinWord(raw) {
  return String(raw || "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function levenshtein(a, b) {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp = new Array(n + 1);
  for (let j = 0; j <= n; j++) dp[j] = j;
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const tmp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = tmp;
    }
  }
  return dp[n];
}

function wordsMatch(spoken, target) {
  if (!spoken || !target) return false;
  if (spoken === target) return true;
  if (NUM_WORD_MAP[spoken] === target || NUM_WORD_MAP[target] === spoken) return true;
  const minLen = Math.min(spoken.length, target.length);
  const maxLen = Math.max(spoken.length, target.length);
  if (minLen >= 4 && (target.startsWith(spoken) || spoken.startsWith(target)) && minLen / maxLen >= 0.72) {
    return true;
  }
  if (minLen >= 5 && maxLen - minLen <= 2) {
    const dist = levenshtein(spoken, target);
    const maxDist = maxLen >= 8 ? 2 : 1;
    if (dist <= maxDist) return true;
  }
  return false;
}

function wrapTextNodesInWords(rootEl, startIndex = 0) {
  const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, null);
  const textNodes = [];
  let node;
  while ((node = walker.nextNode())) {
    if (!node.nodeValue || !node.nodeValue.trim()) continue;
    const parent = node.parentElement;
    if (!parent) continue;
    if (parent.closest(".aud-fx-canvas, .aud-player, [data-aud-skip], script, style")) continue;
    if (parent.classList.contains("aud-w")) continue;
    textNodes.push(node);
  }
  let idx = startIndex;
  for (const tNode of textNodes) {
    const parts = tNode.nodeValue.split(/(\s+)/);
    if (!parts.length) continue;
    const frag = document.createDocumentFragment();
    for (const part of parts) {
      if (!part) continue;
      if (/^\s+$/.test(part)) {
        frag.appendChild(document.createTextNode(part));
      } else {
        const sp = document.createElement("span");
        sp.className = "aud-w";
        sp.setAttribute("data-aud-wi", String(idx++));
        sp.textContent = part;
        frag.appendChild(sp);
      }
    }
    tNode.parentNode?.replaceChild(frag, tNode);
  }
  return idx;
}

const activePlayers = /* @__PURE__ */ new Map();
let activeTopicId = null;
let miniDockEl = null;
let miniDockObserver = null;
let observedPlayerEl = null;

function ensureMiniDock() {
  if (miniDockEl && document.body.contains(miniDockEl)) return miniDockEl;
  const existing = document.getElementById("audMiniDock");
  if (existing) {
    miniDockEl = existing;
    return existing;
  }
  const el = document.createElement("aside");
  el.id = "audMiniDock";
  el.className = "aud-mini-dock";
  el.setAttribute("aria-label", "شريط التحكم الصوتي المصغر");
  el.innerHTML = `
    <button type="button" class="aud-dock-play" data-dock-play aria-label="تشغيل أو إيقاف الصوت">
      <span class="aud-status-dot" data-dock-dot></span>
      <span data-dock-play-icon>▶</span>
    </button>
    <div class="aud-dock-info">
      <div class="aud-dock-title" data-dock-title>الشرح الصوتي التفاعلي</div>
      <div class="aud-dock-cue" data-dock-cue>اضغط للتشغيل أو فعّل الميكروفون التفاعلي</div>
      <div class="aud-dock-prog-track"><div class="aud-dock-prog-fill" data-dock-fill></div></div>
    </div>
    <div class="aud-dock-actions">
      <button type="button" class="aud-dock-mic" data-dock-mic title="ميكروفون تفاعلي">ميكروفون</button>
      <button type="button" class="aud-dock-back" data-dock-back>العودة للنص ↑</button>
    </div>
  `;
  document.body.appendChild(el);
  el.querySelector("[data-dock-play]")?.addEventListener("click", () => {
    const inst = activePlayers.get(activeTopicId);
    inst?.togglePlay();
  });
  el.querySelector("[data-dock-mic]")?.addEventListener("click", () => {
    const inst = activePlayers.get(activeTopicId);
    inst?.toggleMic();
  });
  el.querySelector("[data-dock-back]")?.addEventListener("click", () => {
    const inst = activePlayers.get(activeTopicId);
    inst?.scrollToActiveText();
  });
  miniDockEl = el;
  return el;
}

function updateMiniDockVisibility(inst, isInlineVisible) {
  const dock = ensureMiniDock();
  if (!inst || activeTopicId !== inst.topicId) {
    dock.classList.remove("visible");
    return;
  }
  const active = inst.hasActivated && (inst.isPlaying || inst.micActive || inst.audio.currentTime > 0);
  dock.classList.toggle("visible", Boolean(active && !isInlineVisible));
}

function observeInlinePlayer(inst) {
  if (miniDockObserver) {
    miniDockObserver.disconnect();
  }
  observedPlayerEl = inst.playerEl;
  if (!("IntersectionObserver" in window)) return;
  miniDockObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.target === observedPlayerEl) {
          updateMiniDockVisibility(inst, entry.isIntersecting);
        }
      }
    },
    { threshold: 0.12 }
  );
  miniDockObserver.observe(inst.playerEl);
}

function syncMiniDockUI(inst) {
  if (!inst || activeTopicId !== inst.topicId) return;
  const dock = ensureMiniDock();
  const dot = dock.querySelector("[data-dock-dot]");
  const icon = dock.querySelector("[data-dock-play-icon]");
  const titleEl = dock.querySelector("[data-dock-title]");
  const cueEl = dock.querySelector("[data-dock-cue]");
  const fillEl = dock.querySelector("[data-dock-fill]");
  const micBtn = dock.querySelector("[data-dock-mic]");
  dot?.classList.toggle("playing", inst.isPlaying || inst.micActive);
  if (icon) icon.textContent = inst.isPlaying ? "❚❚" : "▶";
  if (titleEl) titleEl.textContent = inst.topic.titleAr;
  if (cueEl) cueEl.textContent = inst.currentHintText || "جاهز للشرح الصوتي";
  if (fillEl) fillEl.style.width = `${(inst.progressPct * 100).toFixed(1)}%`;
  micBtn?.classList.toggle("active", inst.micActive);
}

function showAudioToast(msg) {
  const el = document.getElementById("toastBanner");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  window.clearTimeout(window.__toastTimer);
  window.__toastTimer = window.setTimeout(() => {
    el.classList.remove("show");
  }, 2800);
}

function cleanupAllAudio() {
  if (miniDockObserver) {
    miniDockObserver.disconnect();
    miniDockObserver = null;
  }
  observedPlayerEl = null;
  activeTopicId = null;
  if (miniDockEl) miniDockEl.classList.remove("visible");
  for (const inst of activePlayers.values()) {
    try {
      inst.destroy();
    } catch {
    }
  }
  activePlayers.clear();
}

function mountTopicAudioPlayer(articleEl, topic) {
  if (!articleEl || !topic || !topic.id) return null;
  const headerEl = articleEl.querySelector(".topic-header");
  const segWrap = articleEl.querySelector(".aud-segments-wrap");
  if (!headerEl || !segWrap) return null;

  // Tokenize words in segments before wiring cues & live speech index
  segWrap.querySelectorAll(".en-block, .iq-block").forEach((blk) => {
    wrapTextNodesInWords(blk);
  });

  // Insert HiDPI Canvas overlay across segments wrapper
  const fxCanvas = document.createElement("canvas");
  fxCanvas.className = "aud-fx-canvas";
  fxCanvas.setAttribute("aria-hidden", "true");
  segWrap.prepend(fxCanvas);

  const syncCfg = topic.audioSync || {};
  const audioCandidates = (() => {
    const rawList = [syncCfg.src, syncCfg.srcFallback].filter(Boolean);
    const out = [];
    const seen = new Set();
    const pushCand = (url) => {
      if (!url || seen.has(url)) return;
      seen.add(url);
      const lower = url.toLowerCase();
      const type = lower.endsWith(".aac") ? "audio/aac" : lower.endsWith(".mp3") ? "audio/mpeg" : "audio/mp4";
      out.push({ url, type });
    };
    rawList.forEach(pushCand);
    rawList.forEach((raw) => {
      const fileName = String(raw).split("/").pop();
      if (!fileName) return;
      pushCand(`./src/assets/audio/${fileName}`);
      pushCand(`./assets/aistudio/${fileName}`);
      pushCand(`./public/assets/aistudio/${fileName}`);
    });
    return out;
  })();
  const hasAudioSrc = audioCandidates.length > 0;
  const peaks = Array.isArray(syncCfg.peaks) && syncCfg.peaks.length ? syncCfg.peaks : new Array(96).fill(0.42);
  const chapters = Array.isArray(syncCfg.chapters) ? syncCfg.chapters : [];
  const cues = Array.isArray(syncCfg.cues) ? syncCfg.cues : [];
  const fallbackDur = Number(syncCfg.duration) || (cues.length ? cues[cues.length - 1].end : 45);

  const playerEl = document.createElement("section");
  playerEl.className = "aud-player";
  playerEl.setAttribute("aria-label", "المشغل الصوتي التفاعلي للموضوع");

  const sourcesHtml = audioCandidates.map((c) => `<source src="${c.url}" type="${c.type}">`).join("");

  playerEl.innerHTML = `
    <audio preload="metadata" playsinline style="display:none" data-aud-el>${sourcesHtml}</audio>
    <div class="aud-top-row">
      <div class="aud-play-group">
        <button type="button" class="aud-play-btn" data-aud-play>
          <span class="aud-status-dot" data-aud-dot></span>
          <span class="aud-play-icon" data-aud-play-icon>▶</span>
          <span data-aud-play-lbl>تشغيل الشرح</span>
        </button>
        <div class="aud-title-badge">
          <span class="aud-badge-kicker">الشرح الصوتي التفاعلي</span>
          <span class="aud-badge-text">${syncCfg.title || topic.titleAr}</span>
        </div>
      </div>

      <div class="aud-modes-group">
        <button type="button" class="aud-ctrl-btn" data-aud-mic aria-pressed="false">ميكروفون تفاعلي</button>
        <button type="button" class="aud-ctrl-btn active" data-aud-3d aria-pressed="true">ربط تلقائي بالـ 3D</button>
        <button type="button" class="aud-ctrl-btn" data-aud-follow aria-pressed="false">تتبع تلقائي</button>
      </div>

      <div class="aud-speed-group" role="group" aria-label="سرعة التشغيل">
        <button type="button" class="aud-speed-btn" data-aud-speed="0.75">0.75x</button>
        <button type="button" class="aud-speed-btn active" data-aud-speed="1">1x</button>
        <button type="button" class="aud-speed-btn" data-aud-speed="1.25">1.25x</button>
        <button type="button" class="aud-speed-btn" data-aud-speed="1.5">1.5x</button>
      </div>
    </div>

    ${chapters.length ? `<div class="aud-chapters-row" data-aud-chapters>
      <span class="aud-ch-label">الفصول (3D Sync):</span>
      ${chapters.map((ch, i) => `<button type="button" class="aud-ch-btn ${i === 0 ? "active" : ""}" data-aud-ch="${i}">${ch.title}</button>`).join("")}
    </div>` : ""}

    <div class="aud-wave-row">
      <canvas class="aud-wave-canvas" data-aud-wave height="48"></canvas>
      <div class="aud-time-box tabular-nums" data-aud-time>00:00 / ${formatTimeMMSS(fallbackDur)}</div>
    </div>

    <div class="aud-prog-row">
      <div class="aud-prog-track" data-aud-prog-track>
        <div class="aud-prog-fill" data-aud-prog-fill style="width:0%"></div>
        <div class="aud-prog-dot" data-aud-prog-dot style="right:0%"></div>
        ${chapters.map((ch, idx) => {
          if (idx === 0) return "";
          const pct = Math.max(2, Math.min(98, (ch.start / Math.max(1, fallbackDur)) * 100));
          return `<span class="aud-ch-divider" style="right:${pct.toFixed(2)}%" title="${ch.title}"></span>`;
        }).join("")}
      </div>
      <span class="aud-prog-pct tabular-nums" data-aud-pct>0%</span>
    </div>

    <div class="aud-hint-bar">
      <span class="aud-hint-dot"></span>
      <span class="aud-hint-text" data-aud-hint>${hasAudioSrc ? "اضغط تشغيل للاستماع مع تظليل الكلمات أو فعّل الميكروفون التفاعلي" : "بانتظار إرفاق ملف الصوت الكامل — يمكنك تفعيل الميكروفون التفاعلي الآن للتتبع الذكي"}</span>
    </div>
  `;

  headerEl.insertAdjacentElement("afterend", playerEl);

  const audioEl = playerEl.querySelector("[data-aud-el]");
  const playBtn = playerEl.querySelector("[data-aud-play]");
  const playDot = playerEl.querySelector("[data-aud-dot]");
  const playIcon = playerEl.querySelector("[data-aud-play-icon]");
  const playLbl = playerEl.querySelector("[data-aud-play-lbl]");
  const micBtn = playerEl.querySelector("[data-aud-mic]");
  const link3dBtn = playerEl.querySelector("[data-aud-3d]");
  const followBtn = playerEl.querySelector("[data-aud-follow]");
  const waveCanvas = playerEl.querySelector("[data-aud-wave]");
  const timeEl = playerEl.querySelector("[data-aud-time]");
  const progTrack = playerEl.querySelector("[data-aud-prog-track]");
  const progFill = playerEl.querySelector("[data-aud-prog-fill]");
  const progDot = playerEl.querySelector("[data-aud-prog-dot]");
  const pctEl = playerEl.querySelector("[data-aud-pct]");
  const hintEl = playerEl.querySelector("[data-aud-hint]");

  // Build Cue Word Sub-Timings Map
  const cueMetaMap = /* @__PURE__ */ new Map();
  cues.forEach((cue) => {
    const enContainer = segWrap.querySelector(`[data-en-cue="${cue.id}"]`);
    const iqContainer = segWrap.querySelector(`[data-cue="${cue.id}"]`);
    const buildWordTimings = (container) => {
      if (!container) return [];
      const spans = Array.from(container.querySelectorAll(".aud-w"));
      if (!spans.length) return [];
      const weights = spans.map((sp) => Math.max(2, (sp.textContent || "").trim().length));
      const totalW = weights.reduce((a, b) => a + b, 0) || 1;
      let acc = 0;
      return spans.map((sp, i) => {
        const startRatio = acc / totalW;
        acc += weights[i];
        const endRatio = acc / totalW;
        return { el: sp, startRatio, endRatio };
      });
    };
    cueMetaMap.set(cue.id, {
      cue,
      enContainer,
      iqContainer,
      enWords: buildWordTimings(enContainer),
      iqWords: buildWordTimings(iqContainer)
    });
  });

  // Build Full English Word Index for Live Dual-Language Tracking
  const enSpeechWords = [];
  segWrap.querySelectorAll(".en-block .aud-w").forEach((sp, i) => {
    const raw = sp.textContent || "";
    const norm = normLatinWord(raw);
    const cueHolder = sp.closest("[data-en-cue]");
    enSpeechWords.push({
      idx: i,
      el: sp,
      raw,
      norm,
      isStopword: EN_STOPWORDS.has(norm),
      cueId: cueHolder ? cueHolder.getAttribute("data-en-cue") : null,
      blockEl: sp.closest(".en-block")
    });
  });

  // State for Player & Effects
  const inst = {
    topicId: topic.id,
    topic,
    playerEl,
    audio: audioEl,
    isPlaying: false,
    hasActivated: false,
    micActive: false,
    link3d: true,
    autoFollow: false,
    manualScrollPausedUntil: 0,
    speed: 1,
    duration: fallbackDur,
    progressPct: 0,
    currentHintText: hintEl?.textContent || "",
    activeCueId: null,
    activeCuePhase: null,
    activeChapterIdx: 0,
    cueSmoothProg: 0,
    enSmoothProg: 0,
    iqSmoothProg: 0,
    lastFrameMs: performance.now(),
    rafId: 0,
    voiceEnergy: 0,
    energyPeakHistory: new Array(96).fill(0),
    pulseRings: [],
    // Dual-language speech state machine
    langState: AUDIO_STATES.IDLE,
    enReadStart: -1,
    enReadEnd: -1,
    fadingGolden: [],
    lastMatchedMs: 0,
    lastArabicMs: 0,
    unmatchedSpeechMs: 0,
    vadHighSinceMs: 0,
    pendingEnCandidate: [],
    lastTapTimer: 0,
    tappedWordEl: null,
    pendingSeekSec: null,
    candidateIdx: 0,
    // Mic internals
    mediaStream: null,
    audioCtx: null,
    analyser: null,
    freqBins: null,
    recognition: null,
    recShouldRun: false,
    destroyed: false
  };

  function setHint(text) {
    inst.currentHintText = text;
    if (hintEl) hintEl.textContent = text;
    syncMiniDockUI(inst);
  }

  function focusActiveTopic() {
    if (activeTopicId && activeTopicId !== inst.topicId) {
      const prev = activePlayers.get(activeTopicId);
      if (prev && prev.isPlaying) prev.pause();
      if (prev && prev.micActive) prev.stopMic();
    }
    activeTopicId = inst.topicId;
    observeInlinePlayer(inst);
    syncMiniDockUI(inst);
  }

  function updateAutoFollow(targetEl) {
    if (!inst.autoFollow || !targetEl) return;
    if (performance.now() < inst.manualScrollPausedUntil) return;
    const rect = targetEl.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    if (rect.top < vh * 0.18 || rect.bottom > vh * 0.82) {
      targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  const onUserScrollIntent = () => {
    if (inst.autoFollow) {
      inst.manualScrollPausedUntil = performance.now() + 6000;
    }
  };
  window.addEventListener("wheel", onUserScrollIntent, { passive: true });
  window.addEventListener("touchstart", onUserScrollIntent, { passive: true });

  inst.scrollToActiveText = () => {
    const target =
      segWrap.querySelector(".aud-w-active") ||
      segWrap.querySelector(".aud-w-gold") ||
      playerEl;
    target?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  inst.play = async () => {
    focusActiveTopic();
    inst.hasActivated = true;
    if (!hasAudioSrc) {
      showAudioToast("الملف الصوتي غير مرفق بعد — استخدم الميكروفون التفاعلي للتتبع المباشر");
      setHint("بانتظار ملف الصوت الكامل لهذا الموضوع — فعّل الميكروفون التفاعلي للتجربة الحية الآن");
      syncMiniDockUI(inst);
      return;
    }
    const markPlaying = () => {
      inst.isPlaying = true;
      playDot?.classList.add("playing");
      if (playIcon) playIcon.textContent = "❚❚";
      if (playLbl) playLbl.textContent = "إيقاف مؤقت";
      playBtn?.classList.add("playing");
      syncMiniDockUI(inst);
    };
    try {
      audioEl.playbackRate = inst.speed;
      if (audioEl.networkState === 3 || audioEl.error) {
        throw new Error("no-source");
      }
      await audioEl.play();
      markPlaying();
    } catch {
      // Auto-recover by trying alternative path/format candidates (e.g. GitHub Pages root vs dist)
      let recovered = false;
      for (let i = 0; i < audioCandidates.length; i++) {
        const cand = audioCandidates[i];
        if (audioEl.currentSrc && audioEl.currentSrc.endsWith(cand.url.replace(/^\.\//, "")) && !audioEl.error) continue;
        try {
          audioEl.src = cand.url;
          audioEl.load();
          audioEl.playbackRate = inst.speed;
          await audioEl.play();
          recovered = true;
          break;
        } catch {
        }
      }
      if (recovered) {
        markPlaying();
      } else {
        showAudioToast("تعذر تشغيل الملف الصوتي");
      }
    }
  };

  inst.pause = () => {
    audioEl.pause();
    inst.isPlaying = false;
    playDot?.classList.remove("playing");
    if (playIcon) playIcon.textContent = "▶";
    if (playLbl) playLbl.textContent = "تشغيل الشرح";
    playBtn?.classList.remove("playing");
    syncMiniDockUI(inst);
  };

  inst.togglePlay = () => {
    if (inst.isPlaying) inst.pause();
    else inst.play();
  };

  function jumpToTime(sec, forcePlay = false) {
    const dur = Math.max(1, inst.duration);
    const clamped = Math.max(0, Math.min(dur, sec));
    if (hasAudioSrc) {
      if (audioEl.readyState >= 1) {
        audioEl.currentTime = clamped;
        inst.pendingSeekSec = null;
      } else {
        inst.pendingSeekSec = clamped;
      }
    }
    updateTimeProgressUI(clamped, dur);
    if (forcePlay && hasAudioSrc && !inst.isPlaying) {
      inst.play();
    }
  }

  function updateChapterSync(curTime, forceSync = false) {
    if (!chapters.length) return;
    let foundIdx = 0;
    for (let i = 0; i < chapters.length; i++) {
      if (curTime >= chapters[i].start) foundIdx = i;
    }
    if (forceSync || foundIdx !== inst.activeChapterIdx) {
      inst.activeChapterIdx = foundIdx;
      playerEl.querySelectorAll("[data-aud-ch]").forEach((btn, idx) => {
        btn.classList.toggle("active", idx === foundIdx);
      });
      const ch = chapters[foundIdx];
      if (inst.link3d && ch) {
        syncStudioToAudio(topic.id, ch.scIdx, ch.partKey);
      }
    }
  }

  function updateTimeProgressUI(curTime, totalDur) {
    const dur = Math.max(1, totalDur || fallbackDur);
    const pct = Math.max(0, Math.min(1, curTime / dur));
    inst.progressPct = pct;
    if (timeEl) timeEl.textContent = `${formatTimeMMSS(curTime)} / ${formatTimeMMSS(dur)}`;
    if (progFill) progFill.style.width = `${(pct * 100).toFixed(2)}%`;
    if (progDot) progDot.style.right = `calc(${(pct * 100).toFixed(2)}% - 7px)`;
    if (pctEl) pctEl.textContent = `${Math.round(pct * 100)}%`;
    syncMiniDockUI(inst);
  }

  // Cue click jump + general word 3s solid green underline tap
  segWrap.addEventListener("click", (e) => {
    const target = e.target;
    if (!(target instanceof HTMLElement)) return;
    const wordEl = target.closest(".aud-w");
    if (wordEl) {
      if (inst.tappedWordEl && inst.tappedWordEl !== wordEl) {
        inst.tappedWordEl.classList.remove("aud-word-tap");
      }
      window.clearTimeout(inst.lastTapTimer);
      wordEl.classList.add("aud-word-tap");
      inst.tappedWordEl = wordEl;
      inst.lastTapTimer = window.setTimeout(() => {
        wordEl.classList.remove("aud-word-tap");
        if (inst.tappedWordEl === wordEl) inst.tappedWordEl = null;
      }, 3000);
    }
    const cueHolder = target.closest("[data-cue], [data-en-cue]");
    if (cueHolder && hasAudioSrc) {
      const isIq = cueHolder.hasAttribute("data-cue");
      const cid = cueHolder.getAttribute("data-cue") || cueHolder.getAttribute("data-en-cue");
      const meta = cid ? cueMetaMap.get(cid) : null;
      if (meta) {
        focusActiveTopic();
        inst.hasActivated = true;
        const targetSec = isIq
          ? (typeof meta.cue.iqStart === "number" ? meta.cue.iqStart : meta.cue.start)
          : (typeof meta.cue.enStart === "number" ? meta.cue.enStart : meta.cue.start);
        inst.activeCuePhase = null;
        jumpToTime(targetSec, true);
        setHint(meta.cue.label);
      }
    }
  });

  // Audio events
  const applyPendingSeek = () => {
    if (Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
      inst.duration = audioEl.duration;
    }
    if (typeof inst.pendingSeekSec === "number" && audioEl.readyState >= 1) {
      const target = Math.max(0, Math.min(inst.duration || fallbackDur, inst.pendingSeekSec));
      inst.pendingSeekSec = null;
      audioEl.currentTime = target;
    }
    updateTimeProgressUI(audioEl.currentTime || 0, inst.duration);
  };
  audioEl.addEventListener("loadedmetadata", applyPendingSeek);
  audioEl.addEventListener("canplay", applyPendingSeek);
  audioEl.addEventListener("ended", () => {
    inst.pause();
    inst.activeCueId = null;
    inst.activeCuePhase = null;
    clearCueWordHighlights();
  });

  // Button listeners
  playBtn?.addEventListener("click", () => inst.togglePlay());
  link3dBtn?.addEventListener("click", () => {
    inst.link3d = !inst.link3d;
    link3dBtn.classList.toggle("active", inst.link3d);
    link3dBtn.setAttribute("aria-pressed", String(inst.link3d));
    if (inst.link3d && chapters[inst.activeChapterIdx]) {
      const ch = chapters[inst.activeChapterIdx];
      syncStudioToAudio(topic.id, ch.scIdx, ch.partKey);
    }
  });
  followBtn?.addEventListener("click", () => {
    inst.autoFollow = !inst.autoFollow;
    inst.manualScrollPausedUntil = 0;
    followBtn.classList.toggle("active", inst.autoFollow);
    followBtn.setAttribute("aria-pressed", String(inst.autoFollow));
  });
  playerEl.querySelectorAll("[data-aud-speed]").forEach((btn) => {
    btn.addEventListener("click", () => {
      inst.speed = Number(btn.getAttribute("data-aud-speed") || 1);
      audioEl.playbackRate = inst.speed;
      playerEl.querySelectorAll("[data-aud-speed]").forEach((b) => {
        b.classList.toggle("active", Number(b.getAttribute("data-aud-speed")) === inst.speed);
      });
    });
  });
  playerEl.querySelectorAll("[data-aud-ch]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cIdx = Number(btn.getAttribute("data-aud-ch") || 0);
      const ch = chapters[cIdx];
      if (!ch) return;
      focusActiveTopic();
      inst.hasActivated = true;
      inst.activeChapterIdx = cIdx;
      playerEl.querySelectorAll("[data-aud-ch]").forEach((b, idx) => {
        b.classList.toggle("active", idx === cIdx);
      });
      if (inst.link3d) {
        syncStudioToAudio(topic.id, ch.scIdx, ch.partKey);
      }
      if (hasAudioSrc) {
        jumpToTime(ch.start, true);
      } else {
        updateTimeProgressUI(ch.start, inst.duration);
      }
      setHint(ch.title);
    });
  });

  // Waveform & Progress Scrubbing (RTL & LTR aware)
  function seekFromPointerX(el, clientX, isRtlTrack) {
    const r = el.getBoundingClientRect();
    if (!r.width) return;
    const raw = (clientX - r.left) / r.width;
    const ratio = isRtlTrack ? 1 - raw : raw;
    const clamped = Math.max(0, Math.min(1, ratio));
    jumpToTime(clamped * inst.duration, false);
    updateChapterSync(clamped * inst.duration, false);
  }
  function attachScrubber(el, isRtlTrack) {
    if (!el) return;
    let dragging = false;
    el.addEventListener("pointerdown", (e) => {
      dragging = true;
      el.setPointerCapture(e.pointerId);
      seekFromPointerX(el, e.clientX, isRtlTrack);
    });
    el.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      seekFromPointerX(el, e.clientX, isRtlTrack);
    });
    el.addEventListener("pointerup", () => { dragging = false; });
    el.addEventListener("pointercancel", () => { dragging = false; });
  }
  attachScrubber(waveCanvas, true);
  attachScrubber(progTrack, true);

  // ===========================================================================
  // DUAL-LANGUAGE CINEMATIC TRACKING ENGINE (Audio-First + Context-Aware)
  // ===========================================================================
  function applyVisualWordClasses() {
    enSpeechWords.forEach((w) => {
      w.el.classList.remove("aud-w-active", "aud-w-trail", "aud-w-gold");
    });
    if (inst.langState === AUDIO_STATES.ENGLISH_TRACKING && inst.enReadStart >= 0 && inst.enReadEnd >= inst.enReadStart) {
      for (let i = inst.enReadStart; i < inst.enReadEnd; i++) {
        enSpeechWords[i]?.el.classList.add("aud-w-trail");
      }
      const activeW = enSpeechWords[inst.enReadEnd];
      if (activeW) {
        activeW.el.classList.add("aud-w-active");
        updateAutoFollow(activeW.el);
      }
    } else if (inst.langState === AUDIO_STATES.ARABIC_EXPLANATION && inst.enReadStart >= 0 && inst.enReadEnd >= inst.enReadStart) {
      for (let i = inst.enReadStart; i <= inst.enReadEnd; i++) {
        enSpeechWords[i]?.el.classList.add("aud-w-gold");
      }
    }
  }

  function pushPulseRingOnWord(wordEl, color) {
    if (!wordEl) return;
    const wrapRect = segWrap.getBoundingClientRect();
    const r = wordEl.getBoundingClientRect();
    if (!r.width) return;
    inst.pulseRings.push({
      x: r.left - wrapRect.left + r.width * 0.5,
      y: r.top - wrapRect.top + r.height * 0.5,
      startMs: performance.now(),
      durationMs: 580,
      color
    });
    if (inst.pulseRings.length > 14) inst.pulseRings.shift();
  }

  function transitionToArabicExplanation(now) {
    if (inst.langState === AUDIO_STATES.ARABIC_EXPLANATION) return;
    if (inst.enReadStart < 0 || inst.enReadEnd < inst.enReadStart) return;
    inst.langState = AUDIO_STATES.ARABIC_EXPLANATION;
    inst.pendingEnCandidate = [];
    inst.unmatchedSpeechMs = 0;
    applyVisualWordClasses();
    setHint("شرح عراقي — تثبيت وهج ذهبي على النص الإنجليزي المقروء");
  }

  function transitionToEnglishResume(newStart, newEnd, now) {
    if (inst.enReadStart >= 0 && inst.enReadEnd >= inst.enReadStart) {
      inst.fadingGolden.push({
        startIdx: inst.enReadStart,
        endIdx: inst.enReadEnd,
        startMs: now,
        durationMs: 560
      });
    }
    inst.langState = AUDIO_STATES.ENGLISH_RESUMING;
    inst.enReadStart = newStart;
    inst.enReadEnd = newEnd;
    inst.langState = AUDIO_STATES.ENGLISH_TRACKING;
    inst.lastMatchedMs = now;
    inst.unmatchedSpeechMs = 0;
    inst.pendingEnCandidate = [];
    applyVisualWordClasses();
    pushPulseRingOnWord(enSpeechWords[newEnd]?.el, "#10B981");
    setHint("تتبع إنجليزي متزامن — كلمة بكلمة");
  }

  function findOrderedSequenceMatches(tokens, searchStart, windowSize = 20, maxStepGap = 4) {
    const matchedIndices = [];
    let cursor = Math.max(0, searchStart);
    const initialLimit = Math.min(enSpeechWords.length - 1, cursor + windowSize);
    for (const tok of tokens) {
      const stepLimit = matchedIndices.length === 0
        ? initialLimit
        : Math.min(enSpeechWords.length - 1, cursor + maxStepGap);
      for (let i = cursor; i <= stepLimit; i++) {
        if (wordsMatch(tok, enSpeechWords[i].norm)) {
          matchedIndices.push(i);
          cursor = i + 1;
          break;
        }
      }
    }
    return matchedIndices;
  }

  function hasContinuousEnglishPhrase(matchedIndices) {
    if (matchedIndices.length >= 3) {
      let tightRuns = 1;
      for (let i = 1; i < matchedIndices.length; i++) {
        if (matchedIndices[i] - matchedIndices[i - 1] <= 3) tightRuns++;
      }
      if (tightRuns >= 3) return true;
    }
    if (matchedIndices.length >= 2) {
      const a = matchedIndices[0];
      const b = matchedIndices[1];
      if (b === a + 1) {
        const wA = enSpeechWords[a];
        const wB = enSpeechWords[b];
        if (wA && wB && (wA.isStopword || wB.isStopword)) {
          return true;
        }
      }
    }
    return false;
  }

  inst.processTranscript = (transcriptText, isFinal = false) => {
    const now = performance.now();
    const rawStr = String(transcriptText || "").trim();
    if (!rawStr) return inst.langState;

    const rawTokens = rawStr.split(/\s+/).filter(Boolean);
    const arabicTokens = rawTokens.filter((t) => /[\u0600-\u06FF]/.test(t));
    const latinTokens = rawTokens
      .filter((t) => !/[\u0600-\u06FF]/.test(t))
      .map((t) => normLatinWord(t))
      .filter(Boolean);

    const hasSubstantialArabic =
      arabicTokens.length >= 1 &&
      arabicTokens.some((t) => t.replace(/[^\u0600-\u06FF]/g, "").length >= 2);

    if (hasSubstantialArabic) {
      inst.lastArabicMs = now;
      inst.pendingEnCandidate = [];
      if (inst.langState === AUDIO_STATES.ENGLISH_TRACKING) {
        transitionToArabicExplanation(now);
      }
      return inst.langState;
    }

    if (!latinTokens.length) return inst.langState;

    if (inst.langState === AUDIO_STATES.IDLE) {
      let bestMatches = [];
      for (let start = 0; start < enSpeechWords.length; start++) {
        if (wordsMatch(latinTokens[0], enSpeechWords[start].norm)) {
          const seq = findOrderedSequenceMatches(latinTokens, start, 6, 3);
          if (seq.length > bestMatches.length) bestMatches = seq;
          if (bestMatches.length >= 3) break;
        }
      }
      if (!bestMatches.length && latinTokens.length >= 2) {
        bestMatches = findOrderedSequenceMatches(latinTokens, 0, enSpeechWords.length, 4);
      }
      if (bestMatches.length >= 2 || (bestMatches.length === 1 && !enSpeechWords[bestMatches[0]].isStopword && latinTokens.length === 1)) {
        inst.langState = AUDIO_STATES.ENGLISH_TRACKING;
        inst.enReadStart = bestMatches[0];
        inst.enReadEnd = bestMatches[bestMatches.length - 1];
        inst.lastMatchedMs = now;
        applyVisualWordClasses();
        pushPulseRingOnWord(enSpeechWords[inst.enReadEnd]?.el, "#10B981");
        setHint("تتبع إنجليزي متزامن — كلمة بكلمة");
      }
      return inst.langState;
    }

    if (inst.langState === AUDIO_STATES.ENGLISH_TRACKING) {
      // First check if this is an incremental interim extension starting near enReadStart
      const prefixMatches = findOrderedSequenceMatches(latinTokens, Math.max(0, inst.enReadStart), 6, 3);
      const searchStart = Math.max(0, inst.enReadEnd + 1);
      const aheadMatches = findOrderedSequenceMatches(latinTokens, searchStart, 14, 3);
      const chosen =
        prefixMatches.length >= aheadMatches.length &&
        prefixMatches.length > 0 &&
        prefixMatches[0] <= inst.enReadEnd
          ? prefixMatches
          : aheadMatches;

      if (chosen.length > 0) {
        const newEnd = chosen[chosen.length - 1];
        if (newEnd > inst.enReadEnd) {
          inst.enReadEnd = newEnd;
          inst.lastMatchedMs = now;
          inst.unmatchedSpeechMs = 0;
          applyVisualWordClasses();
          pushPulseRingOnWord(enSpeechWords[newEnd]?.el, "#10B981");
        } else {
          inst.lastMatchedMs = now;
          inst.unmatchedSpeechMs = 0;
        }
      } else {
        const localStart = Math.max(inst.enReadStart, inst.enReadEnd - 3);
        const tailMatches = findOrderedSequenceMatches(latinTokens, localStart, 5, 2);
        if (tailMatches.length > 0) {
          inst.lastMatchedMs = now;
          inst.unmatchedSpeechMs = 0;
        } else if (isFinal && latinTokens.length >= 2) {
          inst.unmatchedSpeechMs += 420;
          if (inst.unmatchedSpeechMs >= 700 || (inst.voiceEnergy > 0.16 && now - inst.lastMatchedMs >= 850)) {
            transitionToArabicExplanation(now);
          }
        }
      }
      return inst.langState;
    }

    if (inst.langState === AUDIO_STATES.ARABIC_EXPLANATION) {
      if (now - inst.lastArabicMs < 500) {
        return inst.langState;
      }
      const nextCursor = Math.max(0, inst.enReadEnd + 1);
      let candidateMatches = findOrderedSequenceMatches(latinTokens, nextCursor, 28, 3);
      if (!hasContinuousEnglishPhrase(candidateMatches)) {
        for (let i = nextCursor; i < enSpeechWords.length; i++) {
          if (wordsMatch(latinTokens[0], enSpeechWords[i].norm)) {
            const probe = findOrderedSequenceMatches(latinTokens, i, 4, 3);
            if (hasContinuousEnglishPhrase(probe)) {
              candidateMatches = probe;
              break;
            }
          }
        }
      }
      if (hasContinuousEnglishPhrase(candidateMatches)) {
        transitionToEnglishResume(
          candidateMatches[0],
          candidateMatches[candidateMatches.length - 1],
          now
        );
      }
      return inst.langState;
    }

    return inst.langState;
  };

  // Web Audio API Interactive Microphone + SpeechRecognition
  inst.startMic = async () => {
    if (inst.micActive) return;
    focusActiveTopic();
    inst.hasActivated = true;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        }
      });
      inst.mediaStream = stream;
      const Ctx = window.AudioContext || window.webkitAudioContext;
      const audioCtx = new Ctx();
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.76;
      source.connect(analyser);
      inst.audioCtx = audioCtx;
      inst.analyser = analyser;
      inst.freqBins = new Uint8Array(analyser.frequencyBinCount);
      inst.micActive = true;
      inst.vadHighSinceMs = 0;
      micBtn?.classList.add("active");
      micBtn?.setAttribute("aria-pressed", "true");
      playerEl.classList.add("mic-reactive");
      setHint("الميكروفون التفاعلي جاهز — اقرأ النص الإنجليزي أو اشرح بالعراقي");
      syncMiniDockUI(inst);

      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRec) {
        const rec = new SpeechRec();
        rec.continuous = true;
        rec.interimResults = true;
        rec.lang = "en-US";
        inst.recShouldRun = true;
        rec.onresult = (ev) => {
          for (let i = ev.resultIndex; i < ev.results.length; i++) {
            const res = ev.results[i];
            const transcript = res[0]?.transcript || "";
            if (transcript.trim()) {
              inst.processTranscript(transcript, res.isFinal);
            }
          }
        };
        rec.onerror = () => {};
        rec.onend = () => {
          if (inst.recShouldRun && inst.micActive && !inst.destroyed) {
            try {
              rec.start();
            } catch {
            }
          }
        };
        try {
          rec.start();
          inst.recognition = rec;
        } catch {
        }
      }
    } catch {
      showAudioToast("يرجى السماح بالوصول إلى الميكروفون لتفعيل التتبع الصوتي");
    }
  };

  inst.stopMic = () => {
    inst.recShouldRun = false;
    inst.micActive = false;
    inst.voiceEnergy = 0;
    try {
      inst.recognition?.stop();
    } catch {
    }
    inst.recognition = null;
    try {
      inst.mediaStream?.getTracks().forEach((tr) => tr.stop());
    } catch {
    }
    inst.mediaStream = null;
    try {
      inst.audioCtx?.close();
    } catch {
    }
    inst.audioCtx = null;
    inst.analyser = null;
    inst.freqBins = null;
    micBtn?.classList.remove("active");
    micBtn?.setAttribute("aria-pressed", "false");
    playerEl.classList.remove("mic-reactive");
    playerEl.style.removeProperty("--aud-voice-boost");
    syncMiniDockUI(inst);
  };

  inst.toggleMic = () => {
    if (inst.micActive) inst.stopMic();
    else inst.startMic();
  };

  micBtn?.addEventListener("click", () => inst.toggleMic());

  // ===========================================================================
  // PRE-RECORDED CUE WORD-BY-WORD SYNC + HIDPI CANVAS FX RENDERER
  // ===========================================================================
  function clearCueWordHighlights() {
    segWrap.querySelectorAll(".aud-w-cue-active, .aud-w-cue-passed").forEach((el) => {
      el.classList.remove("aud-w-cue-active", "aud-w-cue-passed");
    });
    segWrap.querySelectorAll("[data-cue].aud-cue-lit, [data-en-cue].aud-cue-lit").forEach((el) => {
      el.classList.remove("aud-cue-lit");
    });
  }

  function sampleVoiceEnergy(now) {
    if (!inst.micActive || !inst.analyser || !inst.freqBins) {
      inst.voiceEnergy = inst.voiceEnergy * 0.85;
      return;
    }
    inst.analyser.getByteFrequencyData(inst.freqBins);
    let weightedSum = 0;
    let totalW = 0;
    // Human voice bins 3..28 with speech-formant weighting
    const maxBin = Math.min(28, inst.freqBins.length - 1);
    for (let b = 3; b <= maxBin; b++) {
      const w = b >= 6 && b <= 18 ? 1.35 : 0.9;
      weightedSum += (inst.freqBins[b] / 255) * w;
      totalW += w;
    }
    const rawEnergy = totalW > 0 ? Math.min(1, (weightedSum / totalW) * 1.45) : 0;
    inst.voiceEnergy = inst.voiceEnergy * 0.72 + rawEnergy * 0.28;
    playerEl.style.setProperty("--aud-voice-boost", inst.voiceEnergy.toFixed(3));

    if (inst.isPlaying || inst.micActive) {
      if (progFill) {
        progFill.style.height = `${(100 + inst.voiceEnergy * 24).toFixed(0)}%`;
      }
      if (progDot) {
        const sc = 1 + inst.voiceEnergy * 0.55;
        progDot.style.transform = `translateY(-50%) scale(${sc.toFixed(2)})`;
      }
    }

    // VAD check for switching from English tracking to Arabic explanation when sustained non-English speech occurs
    if (inst.langState === AUDIO_STATES.ENGLISH_TRACKING && inst.voiceEnergy > 0.16) {
      if (!inst.vadHighSinceMs) inst.vadHighSinceMs = now;
      if (now - inst.lastMatchedMs > 1150 && now - inst.vadHighSinceMs > 850) {
        transitionToArabicExplanation(now);
      }
    } else {
      inst.vadHighSinceMs = 0;
    }
  }

  function drawWaveform(now) {
    if (!waveCanvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = waveCanvas.clientWidth || 320;
    const h = waveCanvas.clientHeight || 48;
    const targetW = Math.round(w * dpr);
    const targetH = Math.round(h * dpr);
    if (waveCanvas.width !== targetW || waveCanvas.height !== targetH) {
      waveCanvas.width = targetW;
      waveCanvas.height = targetH;
    }
    const ctx = waveCanvas.getContext("2d");
    if (!ctx) return;
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    const bars = peaks.length;
    const gap = Math.max(1.2, w / bars * 0.28);
    const barW = Math.max(1.5, w / bars - gap);
    const boost = inst.micActive ? inst.voiceEnergy * 0.55 : 0;

    for (let i = 0; i < bars; i++) {
      // RTL orientation: index 0 on the right
      const x = w - (i + 1) * (barW + gap) + gap * 0.5;
      const ratio = i / bars;
      const baseAmp = peaks[i] || 0.35;
      const liveRipple =
        inst.micActive || inst.isPlaying
          ? Math.sin(now * 0.009 + i * 0.45) * (0.08 + boost * 0.42)
          : 0;
      const amp = Math.max(0.12, Math.min(1, baseAmp + boost * 0.5 + liveRipple));
      const bh = Math.max(4, amp * (h - 6));
      const y = (h - bh) * 0.5;
      const played = ratio <= inst.progressPct;
      if (played) {
        ctx.fillStyle = boost > 0.25 ? "#34D399" : "#10B981";
      } else {
        ctx.fillStyle = inst.micActive && boost > 0.14
          ? `rgba(16, 185, 129, ${(0.34 + boost * 0.45).toFixed(2)})`
          : "rgba(16, 185, 129, 0.26)";
      }
      ctx.beginPath();
      ctx.roundRect(x, y, barW, bh, 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function mergeRectsByLine(rects, wrapRect) {
    const boxes = [];
    for (const r of rects) {
      if (r.width < 1 || r.height < 1) continue;
      boxes.push({
        x: r.left - wrapRect.left,
        y: r.top - wrapRect.top,
        w: r.width,
        h: r.height
      });
    }
    return boxes;
  }

  function drawSoftFogRects(ctx, boxes, rgbStr, alpha) {
    if (!boxes.length || alpha <= 0.005) return;
    ctx.save();
    for (const b of boxes) {
      const padX = 5;
      const padY = 3;
      const gx = b.x - padX;
      const gy = b.y - padY;
      const gw = b.w + padX * 2;
      const gh = b.h + padY * 2;
      const cx = gx + gw * 0.5;
      const cy = gy + gh * 0.5;
      const grad = ctx.createRadialGradient(cx, cy, Math.min(gw, gh) * 0.15, cx, cy, Math.max(gw, gh) * 0.72);
      grad.addColorStop(0, `rgba(${rgbStr}, ${alpha.toFixed(3)})`);
      grad.addColorStop(0.65, `rgba(${rgbStr}, ${(alpha * 0.55).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${rgbStr}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(gx, gy, gw, gh, 7);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawWavyThreadAndLine(ctx, boxes, progressNorm, rtl, now, energy) {
    if (!boxes.length) return;
    // Group boxes cleanly into visual lines by baseline Y
    const lines = [];
    for (const b of boxes) {
      const last = lines[lines.length - 1];
      if (!last || Math.abs(last.cy - (b.y + b.h * 0.5)) > b.h * 0.7) {
        lines.push({
          x0: b.x,
          x1: b.x + b.w,
          yBottom: b.y + b.h + 1,
          cy: b.y + b.h * 0.5
        });
      } else {
        last.x0 = Math.min(last.x0, b.x);
        last.x1 = Math.max(last.x1, b.x + b.w);
        last.yBottom = Math.max(last.yBottom, b.y + b.h + 1);
      }
    }
    const lineCount = lines.length;
    const amp = 1.4 + energy * 3.1;
    ctx.save();
    lines.forEach((ln, idx) => {
      const lineStart = idx / lineCount;
      const lineEnd = (idx + 1) / lineCount;
      const localP = Math.max(0, Math.min(1, (progressNorm - lineStart) / Math.max(0.01, lineEnd - lineStart)));
      if (localP <= 0) return;
      const span = ln.x1 - ln.x0;
      const startX = rtl ? ln.x1 : ln.x0;
      const endX = rtl ? ln.x1 - span * localP : ln.x0 + span * localP;

      // 1.5px Emerald progress line
      ctx.strokeStyle = "rgba(16, 185, 129, 0.85)";
      ctx.lineWidth = 1.5 + energy * 0.8;
      ctx.beginPath();
      ctx.moveTo(startX, ln.yBottom);
      ctx.lineTo(endX, ln.yBottom);
      ctx.stroke();

      // Wavy green pulse thread beneath swept words
      ctx.strokeStyle = `rgba(52, 211, 153, ${(0.58 + energy * 0.35).toFixed(2)})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      const segs = Math.max(8, Math.round(Math.abs(endX - startX) / 6));
      for (let s = 0; s <= segs; s++) {
        const u = s / segs;
        const px = startX + (endX - startX) * u;
        const py = ln.yBottom + 2.5 + Math.sin(u * 14 - now * 0.014) * amp * Math.sin(u * Math.PI);
        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Glowing head dot on active line edge
      if (localP > 0 && localP < 1) {
        ctx.fillStyle = "#34D399";
        ctx.shadowColor = "#10B981";
        ctx.shadowBlur = 8 + energy * 10;
        ctx.beginPath();
        ctx.arc(endX, ln.yBottom, 2.8 + energy * 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    });
    ctx.restore();
  }

  function renderTextOverlayCanvas(now, activeCueMeta) {
    const wrapRect = segWrap.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.round(wrapRect.width));
    const h = Math.max(1, Math.round(wrapRect.height));
    const tw = Math.round(w * dpr);
    const th = Math.round(h * dpr);
    if (fxCanvas.width !== tw || fxCanvas.height !== th) {
      fxCanvas.width = tw;
      fxCanvas.height = th;
    }
    const ctx = fxCanvas.getContext("2d");
    if (!ctx) return;
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    // 1. Pre-recorded Audio Cue Visuals (Emerald ~10% fog + 1.5px line + wavy thread)
    if (activeCueMeta && inst.isPlaying) {
      const fogAlpha = 0.10 + inst.voiceEnergy * 0.12;
      [
        { container: activeCueMeta.enContainer, words: activeCueMeta.enWords, rtl: false, prog: inst.enSmoothProg },
        { container: activeCueMeta.iqContainer, words: activeCueMeta.iqWords, rtl: true, prog: inst.iqSmoothProg }
      ].forEach(({ container, words, rtl, prog }) => {
        if (!container || !words.length) return;
        const activeWord = words.find((wd) => wd.el.classList.contains("aud-w-cue-active"));
        if (activeWord) {
          const aBoxes = mergeRectsByLine(activeWord.el.getClientRects(), wrapRect);
          drawSoftFogRects(ctx, aBoxes, "16, 185, 129", fogAlpha);
        }
        if (prog > 0) {
          const cueBoxes = mergeRectsByLine(container.getClientRects(), wrapRect);
          drawWavyThreadAndLine(ctx, cueBoxes, prog, rtl, now, inst.voiceEnergy);
        }
      });
    }

    // 2. Dual-Language Speech Tracking Visuals
    // 2a. Fading Golden Glow (non-blocking cinematic release)
    inst.fadingGolden = inst.fadingGolden.filter((fg) => {
      const age = now - fg.startMs;
      if (age >= fg.durationMs) return false;
      const alpha = (1 - age / fg.durationMs) * 0.16;
      const rects = [];
      for (let i = fg.startIdx; i <= fg.endIdx; i++) {
        const el = enSpeechWords[i]?.el;
        if (el) rects.push(...el.getClientRects());
      }
      drawSoftFogRects(ctx, mergeRectsByLine(rects, wrapRect), "251, 191, 36", alpha);
      return true;
    });

    // 2b. Active Golden Glow during ARABIC_EXPLANATION (ONLY exact read English range, simultaneous)
    if (inst.langState === AUDIO_STATES.ARABIC_EXPLANATION && inst.enReadStart >= 0 && inst.enReadEnd >= inst.enReadStart) {
      const rects = [];
      for (let i = inst.enReadStart; i <= inst.enReadEnd; i++) {
        const el = enSpeechWords[i]?.el;
        if (el) rects.push(...el.getClientRects());
      }
      const goldAlpha = 0.14 + inst.voiceEnergy * 0.10;
      drawSoftFogRects(ctx, mergeRectsByLine(rects, wrapRect), "251, 191, 36", goldAlpha);
    }

    // 2c. Active Emerald Word-by-Word during ENGLISH_TRACKING (LTR on .en-block)
    if (inst.langState === AUDIO_STATES.ENGLISH_TRACKING && inst.enReadStart >= 0 && inst.enReadEnd >= inst.enReadStart) {
      const activeEl = enSpeechWords[inst.enReadEnd]?.el;
      if (activeEl) {
        const aBoxes = mergeRectsByLine(activeEl.getClientRects(), wrapRect);
        drawSoftFogRects(ctx, aBoxes, "16, 185, 129", 0.11 + inst.voiceEnergy * 0.13);
      }
      const phraseRects = [];
      for (let i = inst.enReadStart; i <= inst.enReadEnd; i++) {
        const el = enSpeechWords[i]?.el;
        if (el) phraseRects.push(...el.getClientRects());
      }
      drawWavyThreadAndLine(ctx, mergeRectsByLine(phraseRects, wrapRect), 1, false, now, inst.voiceEnergy);
    }

    // 3. Transition Pulse Rings
    inst.pulseRings = inst.pulseRings.filter((pr) => {
      const age = now - pr.startMs;
      if (age >= pr.durationMs) return false;
      const p = age / pr.durationMs;
      const rad = 8 + p * (22 + inst.voiceEnergy * 16);
      ctx.save();
      ctx.strokeStyle = pr.color || "#10B981";
      ctx.globalAlpha = (1 - p) * 0.55;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(pr.x, pr.y, rad, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      return true;
    });

    ctx.restore();
  }

  function findActiveOrStickyCue(curTime) {
    let active = null;
    for (let i = 0; i < cues.length; i++) {
      const c = cues[i];
      if (curTime >= c.start && curTime <= c.end) {
        active = { cue: c, inGap: false };
        break;
      }
      // Keep previous cue softly lit during short pause <= 0.42s
      if (i > 0) {
        const prev = cues[i - 1];
        if (curTime > prev.end && curTime < c.start && c.start - prev.end <= 0.42) {
          active = { cue: prev, inGap: true };
          break;
        }
      }
    }
    return active;
  }

  function tick(now) {
    if (inst.destroyed) return;
    const dt = Math.min(0.1, (now - inst.lastFrameMs) / 1e3);
    inst.lastFrameMs = now;

    sampleVoiceEnergy(now);

    let activeCueMeta = null;
    if (inst.isPlaying && hasAudioSrc) {
      const curTime = audioEl.currentTime || 0;
      updateTimeProgressUI(curTime, inst.duration);
      updateChapterSync(curTime, false);

      const match = findActiveOrStickyCue(curTime);
      if (match) {
        const { cue, inGap } = match;
        activeCueMeta = cueMetaMap.get(cue.id) || null;
        if (inst.activeCueId !== cue.id) {
          clearCueWordHighlights();
          inst.activeCueId = cue.id;
          inst.activeCuePhase = null;
          inst.cueSmoothProg = 0;
          inst.enSmoothProg = 0;
          inst.iqSmoothProg = 0;
          setHint(cue.label);
          if (activeCueMeta) {
            activeCueMeta.enContainer?.classList.add("aud-cue-lit");
            activeCueMeta.iqContainer?.classList.add("aud-cue-lit");
            pushPulseRingOnWord(activeCueMeta.enWords[0]?.el, "#10B981");
            pushPulseRingOnWord(activeCueMeta.iqWords[0]?.el, "#10B981");
            updateAutoFollow(activeCueMeta.enContainer || activeCueMeta.iqContainer);
          }
        }
        const phaseNow =
          typeof cue.iqStart === "number" && curTime >= cue.iqStart
            ? "iq"
            : typeof cue.enStart === "number" && curTime >= cue.enStart
              ? "en"
              : null;
        if (phaseNow && phaseNow !== inst.activeCuePhase) {
          inst.activeCuePhase = phaseNow;
          if (activeCueMeta && phaseNow === "iq" && activeCueMeta.iqContainer) {
            pushPulseRingOnWord(activeCueMeta.iqWords[0]?.el, "#10B981");
            updateAutoFollow(activeCueMeta.iqContainer);
          } else if (activeCueMeta && phaseNow === "en" && activeCueMeta.enContainer) {
            updateAutoFollow(activeCueMeta.enContainer);
          }
        }
        const evalPhaseRaw = (anchors, startT, endT, fallbackProg) => {
          if (startT === null) return 0;
          if (typeof startT !== "number" || typeof endT !== "number") return fallbackProg;
          if (Array.isArray(anchors) && anchors.length >= 2) {
            if (inGap || curTime >= anchors[anchors.length - 1][0]) return 1;
            if (curTime <= anchors[0][0]) return 0;
            for (let ai = 0; ai < anchors.length - 1; ai++) {
              const [tA, rA] = anchors[ai];
              const [tB, rB] = anchors[ai + 1];
              if (curTime >= tA && curTime <= tB) {
                const span = Math.max(0.01, tB - tA);
                return Math.max(0, Math.min(1, rA + ((curTime - tA) / span) * (rB - rA)));
              }
            }
            return 1;
          }
          if (inGap || curTime >= endT) return 1;
          if (curTime <= startT) return 0;
          const dur = Math.max(0.06, (endT - startT) * 0.96);
          return Math.max(0, Math.min(1, (curTime - startT) / dur));
        };

        const alpha = 1 - Math.exp(-dt * 40);
        const cueDur = Math.max(0.08, (cue.end - cue.start) * 0.96);
        const rawProg = inGap ? 1 : Math.max(0, Math.min(1, (curTime - cue.start) / cueDur));
        inst.cueSmoothProg += (rawProg - inst.cueSmoothProg) * alpha;

        const enRaw = evalPhaseRaw(cue.enAnchors, cue.enStart, cue.enEnd, inst.cueSmoothProg);
        if (cue.enStart === undefined) {
          inst.enSmoothProg = inst.cueSmoothProg;
        } else if (Math.abs(enRaw - inst.enSmoothProg) > 0.35) {
          inst.enSmoothProg = enRaw;
        } else {
          inst.enSmoothProg += (enRaw - inst.enSmoothProg) * alpha;
        }

        const iqRaw = evalPhaseRaw(cue.iqAnchors, cue.iqStart, cue.iqEnd, inst.cueSmoothProg);
        if (cue.iqStart === undefined) {
          inst.iqSmoothProg = inst.cueSmoothProg;
        } else if (Math.abs(iqRaw - inst.iqSmoothProg) > 0.35) {
          inst.iqSmoothProg = iqRaw;
        } else {
          inst.iqSmoothProg += (iqRaw - inst.iqSmoothProg) * alpha;
        }

        if (activeCueMeta) {
          [
            { wordList: activeCueMeta.enWords, prog: inst.enSmoothProg },
            { wordList: activeCueMeta.iqWords, prog: inst.iqSmoothProg }
          ].forEach(({ wordList, prog }) => {
            wordList.forEach((wt) => {
              const isCur = prog > 0 && prog < 0.999 && prog >= wt.startRatio && prog <= wt.endRatio;
              const isPast = prog >= wt.endRatio && prog > 0;
              wt.el.classList.toggle("aud-w-cue-active", isCur);
              wt.el.classList.toggle("aud-w-cue-passed", isPast);
            });
          });
        }
      } else if (inst.activeCueId) {
        inst.activeCueId = null;
        inst.activeCuePhase = null;
        clearCueWordHighlights();
      }
    }

    drawWaveform(now);
    renderTextOverlayCanvas(now, activeCueMeta);
    inst.rafId = requestAnimationFrame(tick);
  }

  inst.rafId = requestAnimationFrame(tick);
  inst.destroy = () => {
    inst.destroyed = true;
    cancelAnimationFrame(inst.rafId);
    window.removeEventListener("wheel", onUserScrollIntent);
    window.removeEventListener("touchstart", onUserScrollIntent);
    inst.pause();
    inst.stopMic();
  };

  activePlayers.set(topic.id, inst);
  if (!activeTopicId) {
    activeTopicId = topic.id;
    observeInlinePlayer(inst);
  }
  return inst;
}

function getAudioPlayerInstance(topicId) {
  return activePlayers.get(topicId) || null;
}

if (typeof window !== "undefined") {
  window.AudioSyncEngine = {
    AUDIO_STATES,
    cleanupAllAudio,
    mountTopicAudioPlayer,
    getAudioPlayerInstance,
    processTranscript: (topicId, text, isFinal = true) => {
      const inst = activePlayers.get(topicId);
      if (!inst) return null;
      return inst.processTranscript(text, isFinal);
    },
    getState: (topicId) => {
      const inst = activePlayers.get(topicId);
      if (!inst) return null;
      return {
        langState: inst.langState,
        enReadStart: inst.enReadStart,
        enReadEnd: inst.enReadEnd,
        micActive: inst.micActive,
        isPlaying: inst.isPlaying,
        link3d: inst.link3d,
        autoFollow: inst.autoFollow
      };
    }
  };
}

export {
  AUDIO_STATES,
  cleanupAllAudio,
  getAudioPlayerInstance,
  mountTopicAudioPlayer
};
