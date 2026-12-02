function escHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function stripTags(html) {
  return String(html || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const GLOBAL_RULES = [
  {
    cls: "num",
    rx: /(?:[<>≤≥]=?\s*\d+(?:\.\d+)?|\b\d+(?:\.\d+)?\s*(?:%|mL\/kg\/hr|mL|ml|L|mg|kg|hrs?|hours?|minutes?|min|cm|mm|Fr|G|beats\/min)\b|\b\d+\s*[-–]\s*\d+\s*(?:hours?|minutes?|ساعة|ساعات|دقيقة|أيام|أسابيع)?\b|\bC[1-7]\s*[-–]\s*C?[1-7]\b|\bT1\b|\b[EVM]\d+\b|\b(?:1st|2nd|3rd|4th|5th)\s*(?:ICS|intercostal(?:\s+space)?|thoracic(?:\s+vertebra)?|tracheal\s+rings?|ring|peak)?\b|\b3:1\b|\b45\s*m\b|\b\d+\s+(?:أسباب|دول|دولة|فقرات|علامات|إصابات|قمم|مهام|محاور|شغلات|درجة|درجات|دقائق|ساعات|أسابيع|أضعاف)\b|(?:من\s+\d+\s+إلى\s+\d+|أقل\s+من\s+\d+|أكثر\s+من\s+\d+|خلال\s+\d+\s*(?:[-–]\s*\d+)?\s*(?:ساعة|ساعات|دقيقة)))/gi
  },
  {
    cls: "exam",
    rx: /(?:الأكثر\s+(?:شيوعاً|تكراراً)|اكثر\s+سبب|أهم\s+عامل|أول\s+وأهم|القاعدة\s+الذهبية|الساعة\s+الذهبية|مصيدة\s+الامتحان|القمة\s+الثانية|الأولوية\s+القصوى|القلب\s+النابض|دير\s+بالك|انتبه(?:\s+جداً)?|\b(?:golden\s+hour|most\s+frequent|most\s+important|less\s+than\s+8\s*=?\s*intubate|heartbeat\s+core|GCS\s*<\s*8)\b)/gi
  },
  {
    cls: "warn",
    rx: /(?:ممنوع(?:\s+تماماً)?|كارثية|خطر(?:\s+كبير)?|تهدد\s+البصر|تسمم\s+الدم|فشل\s+الأعضاء(?:\s+المتعدد)?|انضغاط\s+العصب|نزف(?:\s+غزير|\s+داخلي)?|نزيف|صدمة\s+نقص\s+الحجم|ارتفاع\s+الضغط\s+القحفي|توسع\s+الحدقة|ضربة\s+مباشرة|كسور\s+مفتتة|ضياع\s+عظمي\s+ونسيجي|\b(?:contraindicated|sepsis|multi[- ]organs?\s+failure|hypovolemi[ac](?:\s+shock)?|hypercarbia|aspiration|tension\s+pneumothorax|pneumothorax|hemothorax|flail\s+chest|cardiac\s+tamponade|retrobulbar\s+hemorrhage|orbital\s+compartment\s+syndrome|subglottic\s+stenosis|glottis\s+and\s+subglottic\s+stenosis|decorticate|decerebrate|hypoglycaemia|intracranial\s+pressure|ICP|surgical\s+emphysema|comminuted(?:\s+fractures)?|bone\s*(?:and|&|\/)\s*soft\s+tissue\s+loss|gag\s+reflex|drug\s+abuse|alcohol|loss\s+of\s+eyelid\s+integrity|open(?:\s+and\s+closed)?\s+globe(?:\s+injuries)?)\b)/gi
  },
  {
    cls: "diff",
    rx: /(?:\bvs\.?\b|مقابل|أخطر\s+من|أسرع\s+وأسلم|أنجح\s+من|الفرق\s+بين|بدل\s+من|مو\s+بالهواء)/gi
  },
  {
    cls: "func",
    rx: /(?:تثبيت\s+(?:الرقبة|العنق|الفك|الفقرات)|تنظيف\s+الفم|إنعاش\s+متزامن|نقل\s+مبكر|الرد\s+اليدوي|ربط\s+الشرايين|التعريض\s+الدافئ|دفع\s+الفك|رفع\s+الذقن|\b(?:jaw\s+thrust|chin\s+lift|bridle\s+wire|stay\s+(?:or\s+bridle\s+)?wire|cricothyroidotomy|tracheostomy|thoracostomy|chest\s+tube|postnasal\s+pack|anterior\s+packing|superselective\s+embolization|embolization|catheter-guided\s+angiography|logroll(?:\s+technique)?|splenectomy|suction|intubat(?:e|ed|ion)|primary\s+survey|secondary\s+survey|definitive\s+care|simultaneous\s+resuscitation|IV\s+access(?:\s*\+\s*fluids)?|stabilization)\b)/gi
  },
  {
    cls: "cause",
    rx: /(?:بسبب(?:\s+ارتفاع|\s+تجمع)?|نتيجة(?:\s+الارتطام)?|لأن|حتى\s+نمنع|حتى\s+ما\s+يصير|تمنع|\b(?:collateral\s+circulation|level\s+of\s+consciousness|anterior\s+skull\s+base\s+fractures?|direct\s+eye\s+injury|optic\s+nerve\s+damage|oculomotor\s+nerve\s+compression|airway\s+compromise|head\s+injury)\b)/gi
  },
  {
    cls: "class",
    rx: /(?:\b(?:ATLS|ABCDE|RTA|AVPU|GCS|E4\s*\+\s*V5\s*\+\s*M6|Panfacial|Trimodal\s+mortality|Prehospital\s+care|Needle\s+cricothyroidotomy|Surgical\s+tracheostomy|Nasopharyngeal\s+airway|Oropharyngeal\s+airway|Glasgow\s+Coma\s+Scale|American\s+College\s+of\s+Surgeons(?:\s+Committee\s+of\s+Trauma)?|Assaults|Sport|Work|Fall|Gunshot(?:\s*\/\s*missile)?)\b)/gi
  },
  {
    cls: "def",
    rx: /(?:\b(?:cervical\s+spine(?:\s+protection)?|semirigid\s+cervical\s+collar|spinal\s+board|neutral\s+position|cricoid\s+cartilage|cricothyroid\s+membrane|suprasternal\s+notch|cribriform\s+plate|pulse\s+pressure|tachycardia|nasopharynx|post-nasal\s+space|external\s+carotid|ethmoidal\s+arteries|trained\s+paramedical\s+personnel|experienced\s+anesthetist|saline|proptosis|eyelid\s+integrity|pupil\s+(?:reactions?|size)|ipsilateral\s+dilating\s+pupil)\b)/gi
  }
];

function extractHintsFromTopic(topic) {
  const hints = [];
  if (!topic || !Array.isArray(topic.segments)) return hints;
  const rx = /<mark\s+class="hl-(def|func|cause|warn|class|diff|num|exam)"[^>]*>([\s\S]*?)<\/mark>/g;
  for (const seg of topic.segments) {
    for (const html of [seg.enHtml, seg.iqHtml]) {
      if (!html) continue;
      let m;
      rx.lastIndex = 0;
      while ((m = rx.exec(html)) !== null) {
        const cls = m[1];
        const plain = stripTags(m[2]);
        if (plain.length >= 3 && plain.length <= 44 && !/^\d+\.$/.test(plain)) {
          hints.push({ cls, phrase: plain });
        }
        // Harvest parenthetical technical terms inside Iraqi explanations too
        const parens = plain.matchAll(/\(([A-Za-z][A-Za-z0-9\s\-/+<>&]{2,36})\)/g);
        for (const p of parens) {
          const term = p[1].trim();
          if (term.length >= 3) {
            hints.push({ cls, phrase: term });
          }
        }
      }
    }
  }
  return hints;
}

function extractHintsFromPage(page) {
  if (!page || !Array.isArray(page.topics)) return [];
  const all = [];
  for (const t of page.topics) {
    all.push(...extractHintsFromTopic(t));
  }
  return all;
}

function isWordBoundaryOk(text, start, end) {
  const before = start > 0 ? text[start - 1] : " ";
  const after = end < text.length ? text[end] : " ";
  const isWordChar = (ch) => /[A-Za-z0-9\u0600-\u06FF]/.test(ch);
  const first = text[start];
  const last = text[end - 1];
  if (isWordChar(first) && isWordChar(before)) return false;
  if (isWordChar(last) && isWordChar(after)) return false;
  return true;
}

function colorizeReviewText(rawText, hints = []) {
  const text = String(rawText ?? "");
  if (!text) return "";

  const candidates = [];

  // 1. Topic/Page-harvested lecture marks (highest precision for topic terms)
  const seenPhrases = new Set();
  const sortedHints = hints
    .slice()
    .sort((a, b) => b.phrase.length - a.phrase.length);

  for (const h of sortedHints) {
    const key = `${h.cls}:${h.phrase.toLowerCase()}`;
    if (seenPhrases.has(key)) continue;
    seenPhrases.add(key);
    const rx = new RegExp(escapeRegExp(h.phrase), "gi");
    let m;
    while ((m = rx.exec(text)) !== null) {
      const s = m.index;
      const e = s + m[0].length;
      if (isWordBoundaryOk(text, s, e)) {
        candidates.push({ start: s, end: e, cls: h.cls, prio: 2 });
      }
    }
  }

  // 2. Global 8-layer semantic clinical patterns
  for (const rule of GLOBAL_RULES) {
    rule.rx.lastIndex = 0;
    let m;
    while ((m = rule.rx.exec(text)) !== null) {
      if (!m[0]) break;
      const s = m.index;
      const e = s + m[0].length;
      if (isWordBoundaryOk(text, s, e)) {
        candidates.push({ start: s, end: e, cls: rule.cls, prio: 1 });
      }
    }
  }

  // Resolve overlaps: higher priority, then longer span, then earlier index
  candidates.sort((a, b) => {
    const lenDiff = (b.end - b.start) - (a.end - a.start);
    if (b.prio !== a.prio && Math.abs(lenDiff) < 8) return b.prio - a.prio;
    if (lenDiff !== 0) return lenDiff;
    return a.start - b.start;
  });

  const chosen = [];
  for (const c of candidates) {
    const overlaps = chosen.some((k) => c.start < k.end && c.end > k.start);
    if (!overlaps) chosen.push(c);
  }
  chosen.sort((a, b) => a.start - b.start);

  let out = "";
  let cursor = 0;
  for (const span of chosen) {
    if (span.start > cursor) {
      out += escHtml(text.slice(cursor, span.start));
    }
    out += `<mark class="hl-${span.cls}">${escHtml(text.slice(span.start, span.end))}</mark>`;
    cursor = span.end;
  }
  if (cursor < text.length) {
    out += escHtml(text.slice(cursor));
  }
  return out;
}

export {
  colorizeReviewText,
  extractHintsFromPage,
  extractHintsFromTopic
};
