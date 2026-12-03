const IMG_CSPINE_CLINICAL = "./src/assets/images/trauma_cspine_clinical_1796112351759.jpg";
const IMG_CSPINE_XRAY = "./src/assets/images/trauma_cspine_xray_1796112352154.jpg";
const IMG_SURGICAL_NECK = "./src/assets/images/surgical_airway_neck_1796112353475.jpg";
const IMG_NASAL_MANDIBLE = "./src/assets/images/nasal_mandible_sagittal_1796112354826.jpg";
const IMG_CHEST_TRAUMA = "./src/assets/images/chest_thoracic_trauma_1796189905548.jpg";
const IMG_FACIAL_FRACTURE = "./src/assets/images/facial_panfacial_fracture_1796189906115.jpg";
const IMG_IV_HEMORRHAGE = "./src/assets/images/iv_resuscitation_hemorrhage_1796189907479.jpg";
const IMG_PUPIL_NEURO = "./src/assets/images/pupil_neuro_gcs_1796189907328.jpg";
const IMG_PREHOSPITAL_TRIAD = "./src/assets/images/prehospital_ems_triad_1796206126200.jpg";
const IMG_AIRWAY_BRIDLE_BOARD = "./src/assets/images/airway_bridle_board_1796218563560.jpg";
const IMG_ETIOLOGY_ALL6 = "./src/assets/images/maxillofacial_etiology_all6_1796247453798.jpg";
const IMG_EMBO_LIGATION = "./src/assets/images/embolization_vs_ligation_triad_1796247942104.jpg";
const IMG_EXPOSURE_VISION4 = "./src/assets/images/exposure_logroll_vision4_1796247942956.jpg";
const IMG_TRIMODAL_PEAKS = "./src/assets/images/trimodal_mortality_peaks_1796268624356.jpg";
const IMG_ATLS_ABCDE = "./src/assets/images/atls_abcde_primary_survey_1796269128775.jpg";
const IMG_CSPINE_QUAD = "./src/assets/images/cspine_consciousness_quad_1796269814714.jpg";
const IMG_JAWTHRUST_QUAD = "./src/assets/images/jawthrust_oral_npa_quad_1796269814577.jpg";

const TOPIC_STUDIOS = {
  "p1-t1": {
    simId: "p1-etiology-sim",
    imageUrl: IMG_ETIOLOGY_ALL6,
    supportsXray: false,
    imageAlt: "6-vignette dark-navy medical 3D illustration covering all causes of maxillofacial trauma: RTA steering wheel crash, assaults fist strike, fall injury, sport-related impact, work-related wrench accident, and complex gunshot comminuted bone and tissue loss",
    hudTitleAr: "المسببات الستة لإصابات الوجه والفكين وآلية الصدمة",
    hudBadgeEn: "RTA #1 · Assaults · Fall · Sport · Work · Gunshot",
    interactiveParam: {
      labelAr: "شدة طاقة الصدمة المسببة للإصابة (Impact Energy):",
      minLabel: "سقوط/رياضة/عمل/عنف",
      maxLabel: "طلق ناري/RTA",
      defaultVal: 62,
      formatReadout: (v) => {
        if (v >= 78) return { text: "Gunshot/Missile: تفتت عظمي وفقدان نسيجي", tone: "warn" };
        if (v >= 50) return { text: "RTA: السبب الأول الأكثر تكراراً لكسور الوجه", tone: "ok" };
        return { text: "Assault / Fall / Sport / Work: كسور موضعية", tone: "info" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.16, y: 0.50 },
      p1: { x: 0.84, y: 0.50 },
      handleLabel: "اسحب شدة الصدمة والمسببات ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "حوادث السير (RTA #1)",
        titleEn: "Road Traffic Accidents (Most Frequent)",
        descIq: "حوادث السير والطرق RTA هي المسبب الأول والأكثر تكراراً لكسور عظام الوجه نتيجة الارتطام عالي الطاقة.",
        syncKeywords: ["Road traffic accidents", "RTA"],
        posPct: { x: 18, y: 26 },
        color: "#FBBF24"
      },
      {
        id: "t2",
        labelAr: "الاعتداءات والعنف الشخصي",
        titleEn: "Assaults & Interpersonal Violence",
        descIq: "الاعتداءات الجسدية والعنف الشخصي تسبب كسوراً موضعية غالباً بالوجنة والأنف وزاوية الفك.",
        syncKeywords: ["Assaults", "interpersonal violence"],
        posPct: { x: 53, y: 28 },
        color: "#38BDF8"
      },
      {
        id: "t3",
        labelAr: "السقوط (Fall)",
        titleEn: "Fall-Related Facial Trauma",
        descIq: "السقوط على الوجه أو الذقن من المسببات الشائعة لكسور اللقمة الفكية والذقن والأنف.",
        syncKeywords: ["Fall"],
        posPct: { x: 78, y: 19 },
        color: "#A78BFA"
      },
      {
        id: "t4",
        labelAr: "الإصابات الرياضية",
        titleEn: "Sport-Related Injuries",
        descIq: "الاصطدامات الرياضية بالكرة أو الملاعب تسبب كسوراً موضعية في الأنف وعظم الوجنة والحجاج.",
        syncKeywords: ["Sport-related"],
        posPct: { x: 18, y: 73 },
        color: "#2DD4BF"
      },
      {
        id: "t5",
        labelAr: "حوادث العمل",
        titleEn: "Work-Related Accidents",
        descIq: "حوادث الورش والمصانع وسقوط الأدوات المعدنية الثقيلة على الوجه والفكين.",
        syncKeywords: ["Work-related"],
        posPct: { x: 52, y: 78 },
        color: "#F59E0B"
      },
      {
        id: "t6",
        labelAr: "الطلق الناري والتفتت",
        titleEn: "Gunshot & Missile (Bone/Tissue Loss)",
        descIq: "المقذوفات والطلق الناري تسبب نمطاً معقداً يتميز بفقدان العظم والأنسجة الرخوة مع كسور مفتتة.",
        syncKeywords: ["Gunshot", "comminuted"],
        posPct: { x: 82, y: 75 },
        color: "#F87171"
      }
    ],
    scenarios: [
      {
        id: "sc-rta",
        labelAr: "1. حوادث السير (الأكثر شيوعاً RTA)",
        badgeEn: "RTA · Most Frequent Cause of Facial Fractures",
        duration: 8,
        focus: { cx: 0.19, cy: 0.27, scale: 1.56 },
        highlightTargetId: "t1",
        defaultParam: 62,
        seeIq: "القسم العلوي الأيسر يوضح ارتطام الوجه الأمامي بعجلة القيادة أثناء حادث السير مع خطوط كسور الأنف والفك العلوي والوجنة.",
        whyIq: "حوادث الطرق تنقل طاقة حركية مفاجئة للهيكل الوجهي فتتصدر قائمة مسببات كسور الوجه متفوقة على جميع الأسباب الأخرى.",
        tipIq: "أكثر سبب شيوعاً وتكراراً لكسور الوجه هو RTA دائماً",
        tipEn: "Road traffic accidents (RTA): the most frequent causes of facial fractures."
      },
      {
        id: "sc-assault",
        labelAr: "2. الاعتداءات والعنف (Assaults)",
        badgeEn: "Assaults & Interpersonal Violence",
        duration: 8,
        focus: { cx: 0.51, cy: 0.27, scale: 1.56 },
        highlightTargetId: "t2",
        defaultParam: 28,
        seeIq: "القسم العلوي الأوسط يظهر ضربة مباشرة على الوجنة والفك السفلي نتيجة العنف الشخصي مع كسر موضعي واضح.",
        whyIq: "الضربة الكليلة المباشرة باليد أو جسم صلب تتركز في عظم الوجنة والأنف وزاوية الفك السفلي حسب جهة اللكمة.",
        tipIq: "المسبب الثاني بالمحاضرة: Assaults and interpersonal violence",
        tipEn: "Assaults and interpersonal violence."
      },
      {
        id: "sc-fall",
        labelAr: "3. السقوط (Fall)",
        badgeEn: "Fall · Direct Chin & Mandibular Trauma",
        duration: 8,
        focus: { cx: 0.80, cy: 0.26, scale: 1.56 },
        highlightTargetId: "t3",
        defaultParam: 32,
        seeIq: "القسم العلوي الأيمن يجسد آلية السقوط والارتطام نحو السطح مع انتقال القوة مباشرة إلى الذقن والفك السفلي.",
        whyIq: "السقوط ينقل صدمة عمودية أو أمامية على الذقن والأنف وقد يسبب كسوراً بالذقن أو اللقمة الفكية.",
        tipIq: "المسبب الثالث بالمحاضرة: Fall",
        tipEn: "Fall injuries affecting facial bones."
      },
      {
        id: "sc-sport-work",
        labelAr: "4. الرياضة وحوادث العمل (Sport & Work)",
        badgeEn: "Sport-Related Injuries & Work-Related Accidents",
        duration: 8,
        focus: { cx: 0.35, cy: 0.72, scale: 1.44 },
        highlightTargetId: "t4",
        defaultParam: 40,
        seeIq: "القسمان السفليان الأيسر والأوسط يجمعان بين ارتطام الكرة الرياضية بالوجه وحادث سقوط الأداة المعدنية بموقع العمل.",
        whyIq: "كل من الملاعب والورش الصناعية تولد ضربات موضعية حادة على عظام الوجه رغم وسائل الوقاية.",
        tipIq: "المسببان الرابع والخامس: Sport-related injuries + Work-related accidents",
        tipEn: "Sport-related injuries and Work-related accidents."
      },
      {
        id: "sc-gunshot",
        labelAr: "5. الطلق الناري والتفتت (Gunshot / Missile)",
        badgeEn: "Gunshot/Missile · Complex · Bone & Soft Tissue Loss",
        duration: 8,
        focus: { cx: 0.81, cy: 0.72, scale: 1.58 },
        highlightTargetId: "t6",
        defaultParam: 94,
        seeIq: "القسم السفلي الأيمن يعرض تفتت الفكين لشظايا متعددة مع ضياع فعلي بالعظم والأنسجة الرخوة نتيجة المقذوفات.",
        whyIq: "الطلق الناري لا يكسر العظم بخط واحد بسيط بل يفتته مع فقدان مادي حقيقي في العظام والأنسجة الرخوة المحيطة.",
        tipIq: "ثلاثية الطلق الناري بالامتحان: complex pattern + bone and soft tissue loss + comminuted fractures",
        tipEn: "Gunshot or missile injuries: complex trauma, bone & soft tissue loss, comminuted fractures."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      const v = st.paramVal / 100;
      if (st.scenarioIdx === 0) {
        h2.drawFocusAperture(ctx, { x: 0.19, y: 0.27 }, 0.20, 0.34);
        const pt = toPx(0.18, 0.26);
        h2.drawFlowTrack(ctx, [toPx(0.08, 0.26), pt], t, "#FBBF24", { width: 3.0, pulseCount: 2, showTip: true });
        h2.drawShockRings(ctx, pt.x, pt.y, t, 38, "#FBBF24");
        h2.drawCanvasPill(ctx, pt.x + 16, pt.y - 40, "1. RTA: #1 Most Frequent Cause", "#FBBF24");
      } else if (st.scenarioIdx === 1) {
        h2.drawFocusAperture(ctx, { x: 0.51, y: 0.27 }, 0.20, 0.34);
        const pt = toPx(0.53, 0.28);
        h2.drawFlowTrack(ctx, [toPx(0.39, 0.30), pt], t, "#38BDF8", { width: 2.8, pulseCount: 2, showTip: true });
        h2.drawShockRings(ctx, pt.x, pt.y, t, 36, "#38BDF8");
        h2.drawCanvasPill(ctx, pt.x, pt.y - 42, "2. Assaults & Interpersonal Violence", "#38BDF8");
      } else if (st.scenarioIdx === 2) {
        h2.drawFocusAperture(ctx, { x: 0.80, y: 0.26 }, 0.20, 0.34);
        const pt = toPx(0.78, 0.19);
        h2.drawFlowTrack(ctx, [toPx(0.76, 0.10), pt, toPx(0.87, 0.32)], t, "#A78BFA", { width: 2.8, pulseCount: 2, showTip: true });
        h2.drawShockRings(ctx, pt.x, pt.y, t, 34, "#A78BFA");
        h2.drawCanvasPill(ctx, pt.x, pt.y + 44, "3. Fall Trauma Mechanism", "#A78BFA");
      } else if (st.scenarioIdx === 3) {
        h2.drawFocusAperture(ctx, { x: 0.35, y: 0.72 }, 0.28, 0.34);
        const sp = toPx(0.18, 0.73);
        const wk = toPx(0.52, 0.78);
        h2.drawFlowTrack(ctx, [toPx(0.08, 0.68), sp], t, "#2DD4BF", { width: 2.6, pulseCount: 2, showTip: true });
        h2.drawFlowTrack(ctx, [toPx(0.41, 0.68), wk], t, "#F59E0B", { width: 2.6, pulseCount: 2, showTip: true });
        h2.drawShockRings(ctx, sp.x, sp.y, t, 30, "#2DD4BF");
        h2.drawShockRings(ctx, wk.x, wk.y, t, 30, "#F59E0B");
        h2.drawCanvasPill(ctx, sp.x + 8, sp.y - 42, "4. Sport Injuries", "#2DD4BF");
        h2.drawCanvasPill(ctx, wk.x, wk.y - 42, "5. Work Accidents", "#F59E0B");
      } else {
        h2.drawFocusAperture(ctx, { x: 0.81, y: 0.72 }, 0.20, 0.38);
        const sc = toPx(0.82, 0.75);
        h2.drawFlowTrack(ctx, [toPx(0.70, 0.75), sc], t, "#F87171", { width: 3.2, pulseCount: 3, showTip: true });
        h2.drawShockRings(ctx, sc.x, sc.y, t, 48, "#F87171");
        h2.drawCanvasPill(ctx, sc.x - 10, sc.y - 46, v >= 0.75 ? "6. Comminuted + Bone/Tissue Loss!" : "6. Gunshot / Missile Injury", "#F87171");
      }
    }
  },

  "p1-t2": {
    simId: "p1-atls-abcde-sim",
    imageUrl: IMG_ATLS_ABCDE,
    supportsXray: false,
    imageAlt: "Five-vignette seamless dark-navy 3D anatomical sequence of ATLS ABCDE primary survey: A airway with cervical collar, B ventilated lungs, C heart circulation with hemorrhage control and IV fluid, D neurological brain and pupil light beam, and E complete unclothed body exposure scan",
    hudTitleAr: "فلسفة ATLS وتسلسل المسح الأولي والإنعاش ABCDE",
    hudBadgeEn: "ATLS · 3 Steps · Primary Survey ABCDE",
    interactiveParam: {
      labelAr: "تسلسل المسح الأولي (ABCDE Sequence):",
      minLabel: "A مجرى الهواء",
      maxLabel: "E التعريض",
      defaultVal: 12,
      formatReadout: (v) => {
        if (v < 20) return { text: "A: Airway + C-Spine Protection", tone: "ok" };
        if (v < 40) return { text: "B: Breathing & Ventilation", tone: "info" };
        if (v < 60) return { text: "C: Circulation & Hemorrhage", tone: "warn" };
        if (v < 80) return { text: "D: Disability (Neurological)", tone: "info" };
        return { text: "E: Exposure (Full Undress)", tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.18, y: 0.34 },
      p1: { x: 0.67, y: 0.73 },
      handleLabel: "اسحب خطوات ABCDE ⇅"
    },
    targets: [
      {
        id: "t1",
        labelAr: "A: مجرى الهواء والعنق",
        titleEn: "A - Airway & Cervical Spine Protection",
        descIq: "الخطوة الأولى تأمين مجرى الهواء بالتزامن مع حماية الفقرات العنقية بالطوق الصلب.",
        syncKeywords: ["Airway maintenance", "cervical spine"],
        posPct: { x: 18, y: 34 },
        color: "#2DD4BF"
      },
      {
        id: "t2",
        labelAr: "B: التنفس والتهوية",
        titleEn: "B - Breathing and Ventilation",
        descIq: "الخطوة الثانية التأكد من امتلاء الرئتين بالهواء وكفاءة التهوية في القفص الصدري.",
        syncKeywords: ["Breathing", "ventilation"],
        posPct: { x: 50, y: 29 },
        color: "#38BDF8"
      },
      {
        id: "t3",
        labelAr: "C: الدورة الدموية والنزف",
        titleEn: "C - Circulation with Hemorrhage Control",
        descIq: "الخطوة الثالثة إيقاف النزيف القلبي الوعائي وتعويض السوائل الوريدية فوراً.",
        syncKeywords: ["Circulation", "hemorrhage"],
        posPct: { x: 83, y: 31 },
        color: "#F87171"
      },
      {
        id: "t4",
        labelAr: "D: التقييم العصبي",
        titleEn: "D - Disability: Neurological Status",
        descIq: "الخطوة الرابعة تقييم الحالة العصبية للدماغ وجذع الدماغ واستجابة حدقة العين للضوء.",
        syncKeywords: ["Disability", "neurological"],
        posPct: { x: 31, y: 70 },
        color: "#A78BFA"
      },
      {
        id: "t5",
        labelAr: "E: التعريض الكامل للجسم",
        titleEn: "E - Exposure: Completely Undress Patient",
        descIq: "الخطوة الخامسة نزع الملابس بالكامل وفحص كامل الجسم بحثاً عن إصابات مخفية.",
        syncKeywords: ["Exposure", "completely undress"],
        posPct: { x: 67, y: 73 },
        color: "#FBBF24"
      }
    ],
    scenarios: [
      {
        id: "sc-atls-3steps",
        labelAr: "1. فلسفة ATLS الثلاثية (50+ دولة)",
        badgeEn: "ATLS · Primary -> Secondary -> Definitive",
        duration: 8,
        focus: { cx: 0.50, cy: 0.50, scale: 1.04 },
        highlightTargetId: "t1",
        defaultParam: 15,
        seeIq: "نظرة شاملة للخطوات الخمس المتتابعة A ثم B ثم C في الأعلى تليها D و E في الأسفل لتجسيد المسح الأولي والإنعاش المتزامن.",
        whyIq: "أسست كلية الجراحين الأمريكية نظام ATLS المطبق بأكثر من 50 دولة لتقييم المصاب وعلاج ما يقتله أولاً ثم المسح الثانوي ثم العلاج النهائي.",
        tipIq: "الخطوات الثلاث لـ ATLS: Primary survey مع إنعاش متزامن ثم Secondary survey ثم Definitive care",
        tipEn: "Primary survey (treat what kills) -> Secondary survey -> Definitive care plan."
      },
      {
        id: "sc-ab",
        labelAr: "2. خطوة A (الهواء والعنق) ثم B (التنفس)",
        badgeEn: "Step A: Airway+C-Spine · Step B: Breathing",
        duration: 8,
        focus: { cx: 0.34, cy: 0.30, scale: 1.46 },
        highlightTargetId: "t2",
        defaultParam: 30,
        seeIq: "التركيز على الطوق العنقي ومجرى الهواء الفيروزي المفتوح (A) ينساب مباشرة نحو الرئتين المضيئتين والقصبات (B).",
        whyIq: "انسداد مجرى الهواء يقتل المصاب خلال دقائق لذا نؤمن الهواء مع حماية العنق أولاً ثم نتحقق من كفاءة التهوية في الرئتين.",
        tipIq: "حرف A يشمل Airway maintenance AND cervical spine protection معاً وليس الهواء وحده",
        tipEn: "A: Airway maintenance & C-spine protection | B: Breathing and ventilation."
      },
      {
        id: "sc-c",
        labelAr: "3. خطوة C (الدورة الدموية وإيقاف النزف)",
        badgeEn: "Step C: Circulation with Hemorrhage Control",
        duration: 8,
        focus: { cx: 0.82, cy: 0.31, scale: 1.56 },
        highlightTargetId: "t3",
        defaultParam: 52,
        seeIq: "تكبير على القلب والأوعية الكبرى وبؤرة النزف الحمراء المتحكم بها مع كيس السوائل الوريدي المتصل بها.",
        whyIq: "بعد ضمان وصول الأوكسجين للرئتين يصبح النزف وهبوط الدورة الدموية الخطر القاتل التالي الذي يستلزم الإيقاف والتعويض.",
        tipIq: "حرف C يعني Circulation with hemorrhage control وهو الأولوية الثالثة بالمسح الأولي",
        tipEn: "C: Circulation with hemorrhage control."
      },
      {
        id: "sc-de",
        labelAr: "4. خطوة D (الأعصاب) ثم E (التعريض الكامل)",
        badgeEn: "Step D: Disability · Step E: Exposure",
        duration: 8,
        focus: { cx: 0.50, cy: 0.72, scale: 1.42 },
        highlightTargetId: "t5",
        defaultParam: 88,
        seeIq: "تركيز على الدماغ البنفسجي وشعاع فحص الحدقة (D) متصلاً بالفحص الجسدي الكامل دون ملابس تحت المسح الذهبي (E).",
        whyIq: "تقييم الوعي العصبي يكشف أذية الدماغ المبكرة بينما التعريض الكامل يمنع تفويت طعنات أو كسور مغطاة بالثياب.",
        tipIq: "D = Disability (neurological status) | E = Exposure (completely undress the patient)",
        tipEn: "D: Disability (neurological status) | E: Exposure (completely undress and assess)."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      const pts = [
        toPx(0.18, 0.34),
        toPx(0.50, 0.29),
        toPx(0.83, 0.31),
        toPx(0.31, 0.70),
        toPx(0.67, 0.73)
      ];
      if (st.scenarioIdx === 0) {
        h2.drawFocusAperture(ctx, { x: 0.50, y: 0.50 }, 0.46);
        const stepIdx = Math.min(4, Math.floor(t * 5));
        const stepCols = ["#2DD4BF", "#38BDF8", "#F87171", "#A78BFA", "#FBBF24"];
        const stepTags = ["A · Airway & C-Spine", "B · Breathing", "C · Circulation", "D · Disability", "E · Exposure"];
        h2.drawShockRings(ctx, pts[stepIdx].x, pts[stepIdx].y, t, 36, stepCols[stepIdx]);
        const cp = toPx(0.50, 0.10);
        h2.drawCanvasPill(ctx, cp.x, cp.y, stepTags[stepIdx], stepCols[stepIdx]);
      } else if (st.scenarioIdx === 1) {
        h2.drawFocusAperture(ctx, { x: 0.34, y: 0.30 }, 0.29, 0.10);
        h2.drawFlowTrack(ctx, [pts[0], pts[1]], t, "#2DD4BF", { width: 2.8, pulseCount: 2, showTip: true });
        h2.drawShockRings(ctx, pts[0].x, pts[0].y, t, 34, "#2DD4BF");
        h2.drawShockRings(ctx, pts[1].x, pts[1].y, t, 36, "#38BDF8");
        h2.drawCanvasPill(ctx, toPx(0.34, 0.12).x, toPx(0.34, 0.12).y, "A: Airway + C-Spine -> B: Breathing", "#2DD4BF");
      } else if (st.scenarioIdx === 2) {
        h2.drawFocusAperture(ctx, { x: 0.82, y: 0.31 }, 0.20, 0.10);
        h2.drawFlowTrack(ctx, [toPx(0.93, 0.19), pts[2]], t, "#F87171", { width: 2.8, pulseCount: 2, showTip: true });
        h2.drawShockRings(ctx, pts[2].x, pts[2].y, t, 42, "#F87171");
        h2.drawCanvasPill(ctx, pts[2].x - 24, pts[2].y + 44, "C: Circulation + Hemorrhage Control", "#F87171");
      } else {
        h2.drawFocusAperture(ctx, { x: 0.50, y: 0.72 }, 0.30, 0.10);
        h2.drawFlowTrack(ctx, [pts[3], pts[4]], t, "#A78BFA", { width: 2.8, pulseCount: 2, showTip: true });
        h2.drawShockRings(ctx, pts[3].x, pts[3].y, t, 36, "#A78BFA");
        h2.drawShockRings(ctx, pts[4].x, pts[4].y, t, 38, "#FBBF24");
        h2.drawCanvasPill(ctx, toPx(0.50, 0.53).x, toPx(0.50, 0.53).y, "D: Neurological -> E: Full Exposure", "#FBBF24");
      }
    }
  },

  "p2-t1": {
    simId: "p2-cspine-sim",
    imageUrl: IMG_CSPINE_QUAD,
    xrayImageUrl: IMG_CSPINE_XRAY,
    supportsXray: true,
    imageAlt: "Four-quadrant dark-navy 3D medical illustration: top-left showing neutral semirigid cervical collar on spinal board with frequent reassessment hands, top-right showing lateral cervical spine radiograph displaying C1-C7 plus T1, bottom-left showing unobstructed cerebral oxygenation vs hypercarbia threat, and bottom-right comparing conscious upright patient vs unconscious supine airway obstruction with blood mucus and swelling",
    hudTitleAr: "إعادة التقييم (F) وتثبيت العنق وأشعة C1–C7 + T1 ومستوى الوعي",
    hudBadgeEn: "F: Reassessment · Neutral Collar · C1-C7 + T1 · Consciousness",
    interactiveParam: {
      labelAr: "المقارنة بين التثبيت السريري وفحص C1-C7+T1 ومستوى الوعي:",
      minLabel: "طوق ولوح F",
      maxLabel: "وعي و C1-C7+T1",
      defaultVal: 18,
      formatReadout: (v) => {
        if (v >= 68) return { text: "هبوط الوعي: دم ومخاط وتورم يسد مجرى الهواء!", tone: "warn" };
        if (v >= 42) return { text: "شعاعياً: رؤية الفقرات C1-C7 + T1 بالكامل ✓", tone: "ok" };
        return { text: "Semirigid Collar + Neutral Position + F ✓", tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.24, y: 0.26 },
      p1: { x: 0.76, y: 0.74 },
      handleLabel: "اسحب مراحل التثبيت والوعي ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "الطوق العنقي المحايد",
        titleEn: "Semirigid Cervical Collar (Neutral Position)",
        descIq: "يثبت الرقبة بوضع محايد لأن أي مريض بإصابة وجه أو رأس يُفترض لديه كسر عنق حتى يثبت العكس.",
        syncKeywords: ["semirigid cervical collar", "neutral position"],
        posPct: { x: 24, y: 26 },
        color: "#2DD4BF"
      },
      {
        id: "t2",
        labelAr: "اللوح الشوكي وإعادة التقييم F",
        titleEn: "Spinal Board & Frequent Reassessment (F)",
        descIq: "لوح صلب يحفظ استقامة العمود الفقري مع إعادة التقييم المتكررة (F) لمنع أذية الحبل الشوكي الكارثية.",
        syncKeywords: ["spinal board", "Frequent Reassessment"],
        posPct: { x: 34, y: 20 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "الوعي وأكسجة الدماغ",
        titleEn: "Level of Consciousness & Hypercarbia",
        descIq: "مستوى الوعي هو العامل الأهم لحفظ المجرى مفتوحاً وتفادي نقص الأكسجة وارتفاع CO2 الدماغي الدائم.",
        syncKeywords: ["level of consciousness", "hypercarbia"],
        posPct: { x: 86, y: 78 },
        color: "#38BDF8"
      },
      {
        id: "t4",
        labelAr: "الفقرات C1-C7 + T1",
        titleEn: "All 7 Cervical Vertebrae + T1",
        descIq: "أشعة نفي الكسر لا تُقبل إلا إذا أظهرت الفقرات العنقية السبعة كلها مع الفقرة الصدرية الأولى T1.",
        syncKeywords: ["seven cervical vertebrae", "first thoracic"],
        posPct: { x: 75, y: 40 },
        color: "#F472B6"
      }
    ],
    scenarios: [
      {
        id: "sc-collar",
        labelAr: "1. حرف F والتثبيت بالوضع المحايد (Collar & Board)",
        badgeEn: "F: Frequent Reassessment · Neutral C-Spine",
        duration: 8,
        focus: { cx: 0.25, cy: 0.26, scale: 1.54 },
        highlightTargetId: "t1",
        defaultParam: 14,
        xraySuggested: false,
        seeIq: "الربع العلوي الأيسر يبين الطوق العنقي شبه الصلب ولوح التثبيت بالوضع المحايد مع يدي الطبيب لإعادة التقييم المتكرر.",
        whyIq: "كل مصاب بالوجه أو الرأس يُفترض أن لديه كسر عنق حتى يثبت العكس لأن أذية الحبل الشوكي كارثية وبذلك نضيف F لإعادة التقييم المتكررة.",
        tipIq: "الفرضية الذهبية: كل إصابة وجه أو رأس = كسر عنق محتمل + تثبيت neutral position بطوق أو spinal board",
        tipEn: "Presume C-spine injury until proven otherwise; immobilize in neutral position."
      },
      {
        id: "sc-xray",
        labelAr: "2. شرط الأشعة الحاسمة: C1–C7 + الصدرية T1",
        badgeEn: "Definitive Radiograph · All 7 Cervical + T1",
        duration: 8,
        focus: { cx: 0.75, cy: 0.27, scale: 1.54 },
        highlightTargetId: "t4",
        defaultParam: 54,
        xraySuggested: false,
        seeIq: "الربع العلوي الأيمن يعرض الأشعة الجانبية للعمود العنقي وتظهر فيها الفقرات السبعة من C1 حتى C7 مع الفقرة الصدرية الأولى T1.",
        whyIq: "مفصل C7-T1 أكثر منطقة تختفي خلف الكتفين فإذا لم تظهر T1 بوضوح في الأشعة النهائية لا يجوز فك الطوق العنقي أبداً.",
        tipIq: "مصيدة امتحان: أشعة نفي كسر العنق تتطلب رؤية all 7 cervical vertebrae + 1st thoracic vertebra",
        tipEn: "Definitive radiographs showing all seven cervical vertebrae and the first thoracic vertebra."
      },
      {
        id: "sc-hypercarbia",
        labelAr: "3. أكسجة الدماغ ومنع Hypercarbia الدائم",
        badgeEn: "Cerebral Oxygenation · Avoid Hypercarbia",
        duration: 8,
        focus: { cx: 0.25, cy: 0.72, scale: 1.54 },
        highlightTargetId: "t3",
        defaultParam: 48,
        xraySuggested: false,
        seeIq: "الربع السفلي الأيسر يوضح صعود الهواء المؤكسج الأزرق نحو الدماغ المضاء مقابل بقعة خطر احتباس ثنائي أوكسيد الكربون.",
        whyIq: "إبقاء مجرى الهواء مفتوحاً هو الأولوية القصوى لحفظ الأوكسجين الدماغي ومنع hypercarbia التي قد تسبب تلفاً دماغياً دائماً.",
        tipIq: "هدف المجرى المفتوح: maintain cerebral oxygenation + avoid hypercarbia وتلف الدماغ الدائم",
        tipEn: "Unobstructed airway maintains cerebral oxygenation and avoids hypercarbia & brain impairment."
      },
      {
        id: "sc-consciousness",
        labelAr: "4. مستوى الوعي: الواعي المنتصب vs شبه/فاقد الوعي",
        badgeEn: "Consciousness Level · Blood, Mucus & Swelling",
        duration: 8,
        focus: { cx: 0.75, cy: 0.73, scale: 1.54 },
        highlightTargetId: "t3",
        defaultParam: 85,
        xraySuggested: false,
        seeIq: "الربع السفلي الأيمن يقارن الواعي المنتصب بمجرى هواء سالك مقابل المستلقي فاقد الوعي الذي ينسد بلعومه بالدم والمخاط والتورم.",
        whyIq: "المريض الواعي المنتصب يحمي هواءه حتى لو تهشم وجهه أما شبه الواعي فينسد هواءه سريعاً بالدم والمخاط وعجز السعال والتورم التدريجي.",
        tipIq: "أهم عامل يتحكم ببقاء مجرى الهواء مفتوحاً هو level of consciousness",
        tipEn: "Most important factor controlling airway patency is level of consciousness."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      if (st.scenarioIdx === 0) {
        h2.drawFocusAperture(ctx, { x: 0.25, y: 0.26 }, 0.24);
        h2.drawFixedGuide(ctx, toPx(0.14, 0.30), toPx(0.34, 0.22), "Neutral C-Spine + F", "#2DD4BF", true);
        const colPt = toPx(0.24, 0.26);
        h2.drawShockRings(ctx, colPt.x, colPt.y, t, 36, "#2DD4BF");
      } else if (st.scenarioIdx === 1) {
        h2.drawFocusAperture(ctx, { x: 0.75, y: 0.27 }, 0.24);
        h2.drawFixedGuide(ctx, toPx(0.75, 0.14), toPx(0.75, 0.40), "C1-C7 + T1 Clear", "#F472B6", true);
        const t1Pt = toPx(0.75, 0.40);
        h2.drawShockRings(ctx, t1Pt.x, t1Pt.y, t, 34, "#F472B6");
        h2.drawCanvasPill(ctx, t1Pt.x + 58, t1Pt.y, "T1 Visible ✓", "#2DD4BF");
      } else if (st.scenarioIdx === 2) {
        h2.drawFocusAperture(ctx, { x: 0.25, y: 0.72 }, 0.24);
        const air = [toPx(0.26, 0.90), toPx(0.27, 0.74), toPx(0.24, 0.62)];
        h2.drawFlowTrack(ctx, air, t, "#38BDF8", { width: 2.8, pulseCount: 2, showTip: true });
        h2.drawShockRings(ctx, air[2].x, air[2].y, t, 32, "#38BDF8");
        h2.drawCanvasPill(ctx, air[2].x + 28, air[2].y - 36, "Cerebral O2 / Avoid Hypercarbia", "#38BDF8");
      } else {
        h2.drawFocusAperture(ctx, { x: 0.75, y: 0.73 }, 0.24);
        const up = toPx(0.65, 0.68);
        const sup = toPx(0.86, 0.78);
        h2.drawShockRings(ctx, up.x, up.y, t, 26, "#2DD4BF");
        h2.drawShockRings(ctx, sup.x, sup.y, t, 38, "#F87171");
        h2.drawCanvasPill(ctx, sup.x - 24, sup.y - 44, "Unconscious = Blood/Mucus/Swelling", "#F87171");
      }
    }
  },

  "p2-t2": {
    simId: "p2-airway-steps-sim",
    imageUrl: IMG_JAWTHRUST_QUAD,
    supportsXray: false,
    imageAlt: "Four-quadrant dark-navy 3D medical illustration showing jaw thrust maneuver with fingers behind mandibular angle and thumbs on chin, oral cavity tooth/denture removal and suction, oropharyngeal airway triggering gag reflex, and nasopharyngeal airway contraindicated in anterior skull base fracture",
    hudTitleAr: "الخطوات المتدرجة لفتح مجرى الهواء ومحاذير الأنابيب",
    hudBadgeEn: "Jaw Thrust · Oral Toilet · Gag Reflex · Skull Base Fx",
    interactiveParam: {
      labelAr: "تدرج فتح مجرى الهواء وممنوعات قاعدة الجمجمة (Stepwise Airway):",
      minLabel: "Jaw Thrust",
      maxLabel: "خطر قاعدة الجمجمة",
      defaultVal: 14,
      formatReadout: (v) => {
        if (v >= 65) return { text: "تحذير: Nasopharyngeal ممنوع بكسر قاعدة الجمجمة", tone: "warn" };
        if (v >= 40) return { text: "الواعي يرفض OPA/NPA بسبب Gag Reflex", tone: "info" };
        if (v >= 22) return { text: "Oral Toilet: إزالة الطقم والأسنان + Suction", tone: "info" };
        return { text: "Jaw Thrust: الأصابع خلف زاوية الفك ✓", tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.24, y: 0.29 },
      p1: { x: 0.79, y: 0.74 },
      handleLabel: "اسحب Jaw Thrust ↔ قاعدة الجمجمة"
    },
    targets: [
      {
        id: "t1",
        labelAr: "زاوية الفك (Jaw Thrust)",
        titleEn: "Fingers Behind Angle of Mandible",
        descIq: "في مناورة Jaw thrust توضع الأصابع خلف زاوية الفك السفلي لدفعه للأمام والأعلى بدون ثني العنق.",
        syncKeywords: ["behind the angle", "forwards and upwards"],
        posPct: { x: 21, y: 31 },
        color: "#2DD4BF"
      },
      {
        id: "t2",
        labelAr: "الذقن والشفة السفلية",
        titleEn: "Thumbs Down on Chin/Lower Lip",
        descIq: "يضغط الإبهامان لأسفل على الذقن أو الشفة السفلية لفتح الفم مع مراعاة صعوبتها على الواعي المكسور فكه.",
        syncKeywords: ["thumbs push down", "lower lip"],
        posPct: { x: 34, y: 36 },
        color: "#38BDF8"
      },
      {
        id: "t3",
        labelAr: "تنظيف الفم والشفط",
        titleEn: "Remove Dentures, Loose Teeth & Suction",
        descIq: "إزالة أطقم الأسنان المكسورة والأسنان المقلوعة أو المخلخلة المعرضة للاستنشاق مع شفط الدم والمخاط.",
        syncKeywords: ["dentures", "avulsed teeth"],
        posPct: { x: 75, y: 24 },
        color: "#FBBF24"
      },
      {
        id: "t4",
        labelAr: "خطر قاعدة الجمجمة الأمامية",
        titleEn: "Anterior Skull Base Fracture Warning",
        descIq: "إدخال Nasopharyngeal airway ممنوع تماماً عند الشك بكسر قاعدة الجمجمة الأمامية والواعي يرفض الأنابيب بسبب gag reflex.",
        syncKeywords: ["Nasopharyngeal airways", "anterior skull base"],
        posPct: { x: 79, y: 74 },
        color: "#F87171"
      }
    ],
    scenarios: [
      {
        id: "sc-jawthrust",
        labelAr: "1. مناورة Chin Lift و Jaw Thrust الميكانيكية",
        badgeEn: "Fingers Behind Angle · Thumbs on Chin/Lip",
        duration: 8,
        focus: { cx: 0.25, cy: 0.27, scale: 1.54 },
        highlightTargetId: "t1",
        defaultParam: 12,
        seeIq: "الربع العلوي الأيسر يوضح الأصابع خلف زاوية الفك السفلي تدفعه للأمام والأعلى بينما الإبهامان يضغطان الذقن والشفة السفلية للأسفل.",
        whyIq: "ترفع هذه المناورة اللسان بعيداً عن البلعوم دون تحريك الرقبة المشتبه بكسرها رغم صعوبة تطبيقها على مريض واعٍ لديه كسر فك.",
        tipIq: "الخطوة 1: أصابعك خلف زاوية الفك للدفع للأمام والأعلى وإبهاماك يضغطان الذقن للأسفل",
        tipEn: "Fingers behind angle of mandible push forwards & upwards; thumbs push down on chin/lower lip."
      },
      {
        id: "sc-oral-toilet",
        labelAr: "2. تنظيف الفم (أطقم الأسنان والشفط Suction)",
        badgeEn: "Oral Toilet · Dentures · Avulsed Teeth · Suction",
        duration: 8,
        focus: { cx: 0.75, cy: 0.25, scale: 1.54 },
        highlightTargetId: "t3",
        defaultParam: 30,
        seeIq: "الربع العلوي الأيمن يكشف كسور أطقم الأسنان والأسنان السائبة المقلوعة مع أنبوب الشفط الذي ينظف الدم والمخاط.",
        whyIq: "أي سن مقلوع أو طقم مكسور قد يستنشقه المصاب نحو القصبات ويسبب اختناقاً إضافياً لذلك ننظف الفم قبل إدخال أي أنبوب.",
        tipIq: "أول ما تفحص الفم: أزل dentures والأسنان المقلوعة أو المخلخلة جداً ثم suction للإفرازات والدم",
        tipEn: "Remove broken dentures, avulsed/mobile teeth + suction secretions, blood and mucus."
      },
      {
        id: "sc-opa-gag",
        labelAr: "3. أنبوب Oropharyngeal ورفض الواعي (Gag Reflex)",
        badgeEn: "OPA / NPA Tolerance · Gag Reflex in Conscious",
        duration: 8,
        focus: { cx: 0.26, cy: 0.72, scale: 1.54 },
        highlightTargetId: "t2",
        defaultParam: 50,
        seeIq: "الربع السفلي الأيسر يظهر أنبوب مجرى الهواء الفموي وموجات منعكس التقيؤ الذهبية والبنفسجية في البلعوم عند المريض الواعي.",
        whyIq: "المرضى الواعون لا يتحملون أو يرفضون أنابيب الفم والأنف لأنها تحفز gag reflex وقد تثير القيء والاستنشاق.",
        tipIq: "الـ OPA والـ NPA لا يتحملهما المريض الواعي أبداً بسبب تحفيز gag reflex",
        tipEn: "Oropharyngeal or nasopharyngeal airways are not well tolerated by conscious patients (gag reflex)."
      },
      {
        id: "sc-naso-contra",
        labelAr: "4. منع Nasopharyngeal في كسر قاعدة الجمجمة",
        badgeEn: "Contraindicated in Anterior Skull Base Fx",
        duration: 8,
        focus: { cx: 0.75, cy: 0.73, scale: 1.54 },
        highlightTargetId: "t4",
        defaultParam: 88,
        seeIq: "الربع السفلي الأيمن يبرز كسر قاعدة الجمجمة الأمامية الأحمر وتوقف الأنبوب الأنفي عند نقطة الخطر أسفل سقف الأنف.",
        whyIq: "دفع الأنبوب الأنفي في مريض يشتبه بكسر قاعدة الجمجمة الأمامية قد يخرق السقف المكسور ويدخل إلى داخل الجمجمة.",
        tipIq: "حفظ حديدي للامتحان: Nasopharyngeal airway ممنوع مع anterior skull base fractures",
        tipEn: "Nasopharyngeal airways are contraindicated if anterior skull base fractures are possible."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      if (st.scenarioIdx === 0) {
        h2.drawFocusAperture(ctx, { x: 0.25, y: 0.27 }, 0.24);
        const ang = toPx(0.21, 0.31);
        const fwd = toPx(0.30, 0.23);
        const chin = toPx(0.34, 0.36);
        h2.drawFlowTrack(ctx, [ang, fwd], t, "#2DD4BF", { width: 2.8, pulseCount: 2, showTip: true });
        h2.drawShockRings(ctx, ang.x, ang.y, t, 30, "#2DD4BF");
        h2.drawShockRings(ctx, chin.x, chin.y, t, 24, "#38BDF8");
        h2.drawCanvasPill(ctx, fwd.x, fwd.y - 34, "Jaw Thrust: Forwards & Upwards", "#2DD4BF");
      } else if (st.scenarioIdx === 1) {
        h2.drawFocusAperture(ctx, { x: 0.75, y: 0.25 }, 0.24);
        const oral = toPx(0.75, 0.24);
        h2.drawFlowTrack(ctx, [oral, toPx(0.84, 0.36)], t, "#FBBF24", { width: 2.8, pulseCount: 2, showTip: true });
        h2.drawShockRings(ctx, oral.x, oral.y, t, 36, "#FBBF24");
        h2.drawCanvasPill(ctx, oral.x, oral.y - 42, "Remove Teeth/Dentures + Suction", "#FBBF24");
      } else if (st.scenarioIdx === 2) {
        h2.drawFocusAperture(ctx, { x: 0.26, y: 0.72 }, 0.24);
        const lip = toPx(0.37, 0.67);
        const gag = toPx(0.25, 0.69);
        h2.drawFlowTrack(ctx, [lip, toPx(0.30, 0.64), gag], t, "#A78BFA", { width: 2.8, pulseCount: 2, showTip: true });
        h2.drawShockRings(ctx, gag.x, gag.y, t, 38, "#F87171");
        h2.drawCanvasPill(ctx, gag.x + 18, gag.y - 42, "Gag Reflex in Conscious Patient!", "#38BDF8");
      } else {
        h2.drawFocusAperture(ctx, { x: 0.75, y: 0.73 }, 0.24);
        const noseIn = toPx(0.89, 0.77);
        const stopPt = toPx(0.79, 0.74);
        h2.drawFlowTrack(ctx, [noseIn, stopPt], t, "#F87171", { width: 2.8, pulseCount: 2, showTip: true, dashed: true });
        h2.drawShockRings(ctx, stopPt.x, stopPt.y, t, 38, "#F87171");
        h2.drawCanvasPill(ctx, stopPt.x - 16, stopPt.y - 42, "Contraindicated: Skull Base Fx!", "#F87171");
      }
    }
  },

  "p3-t1": {
    simId: "p3-airway-advanced-sim",
    imageUrl: IMG_AIRWAY_BRIDLE_BOARD,
    supportsXray: false,
    imageAlt: "4-panel 3D clinical illustration showing spinal board lateral turn, endotracheal intubation, anterior mandible bridle wire stabilization, and emergency surgical airway",
    hudTitleAr: "القيء على اللوح وسلك Bridle والتنبيب والمجرى الجراحي",
    hudBadgeEn: "Board Lateral Turn · Bridle Wire · ETT · Surgical Airway",
    interactiveParam: {
      labelAr: "مرحلة التدخل المتقدم لمجرى الهواء (Advanced Airway):",
      minLabel: "سلك الفك Bridle",
      maxLabel: "تدوير اللوح / تنبيب",
      defaultVal: 20,
      formatReadout: (v) => {
        if (v >= 72) return { text: "تقيؤ على اللوح: قلب المريض مع اللوح جانباً فوراً!", tone: "warn" };
        if (v >= 45) return { text: "شدة عالية/تورم متوقع: Endotracheal Intubation", tone: "info" };
        return { text: "Bridle/Stay Wire: يقلل النزف ويسند الفك ✓", tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.14, y: 0.71 },
      p1: { x: 0.36, y: 0.71 },
      handleLabel: "اسحب شد سلك التثبيت ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "سلك التثبيت Bridle Wire",
        titleEn: "Stay / Bridle Wire Around Stable Teeth",
        descIq: "تثبيت مؤقت لكسر الفك الأمامي بسلك حول أسنان ثابتة على جانبي الكسر لتقليل النزف وإسناد الفك.",
        syncKeywords: ["stay or bridle wire", "anterior mandibular"],
        posPct: { x: 25, y: 71 },
        color: "#2DD4BF"
      },
      {
        id: "t2",
        labelAr: "إسناد اللسان والتنبيب",
        titleEn: "Endotracheal Intubation Indications",
        descIq: "يلزم التنبيب الرغامي عند الإصابات الشديدة أو العجز عن حفظ الهواء أو الحاجة للتهوية أو التورم المتوقع أو إصابات الرأس والوجه والصدر معاً.",
        syncKeywords: ["Endotracheal intubation", "significant swelling"],
        posPct: { x: 75, y: 26 },
        color: "#38BDF8"
      },
      {
        id: "t3",
        labelAr: "القيء على اللوح الشوكي",
        titleEn: "Vomiting on Spinal Board: Turn on Side",
        descIq: "المقيد على اللوح الشوكي لا يستطيع الجلوس لذلك يُقلب فوراً على جانبه مع اللوح لمنع الاستنشاق.",
        syncKeywords: ["spinal board", "turned on their side"],
        posPct: { x: 24, y: 25 },
        color: "#FBBF24"
      },
      {
        id: "t4",
        labelAr: "المجرى الجراحي الطارئ",
        titleEn: "Emergency Surgical Airway (Crico / Trach)",
        descIq: "عند فشل كل الوسائل غير الجراحية يُفتح مجرى جراحي عبر cricothyroidotomy أو tracheostomy.",
        syncKeywords: ["surgical airway", "cricothyroidotomy"],
        posPct: { x: 77, y: 73 },
        color: "#F87171"
      }
    ],
    scenarios: [
      {
        id: "sc-vomit-board",
        labelAr: "1. القيء على اللوح الشوكي (قلب فوري على الجانب)",
        badgeEn: "Spinal Board Vomiting · Turn on Side Immediately",
        duration: 8,
        focus: { cx: 0.25, cy: 0.26, scale: 1.55 },
        highlightTargetId: "t3",
        defaultParam: 86,
        seeIq: "المريض المقيد على اللوح الشوكي مع محور تدوير جانبي يحافظ على استقامة الرقبة لحماية مجرى الهواء لحظة الغثيان والقيء.",
        whyIq: "لأن المريض مربوط باللوح ولا يقدر أن يجلس لتنظيف حلقه فإن تأخر قلبه يؤدي فوراً لاستنشاق القيء واختناق مميت.",
        tipIq: "القيء على اللوح الشوكي: immediately turned on their side on the spinal board",
        tipEn: "Patients on spinal board who vomit must be immediately turned on their side."
      },
      {
        id: "sc-bridle",
        labelAr: "2. سلك التثبيت المؤقت Bridle / Stay Wire",
        badgeEn: "Anterior Mandible · Stay / Bridle Wire",
        duration: 8,
        focus: { cx: 0.25, cy: 0.74, scale: 1.60 },
        highlightTargetId: "t1",
        defaultParam: 15,
        seeIq: "تقريب مباشر على كسر الفك السفلي الأمامي المربوط بسلك الفولاذ حول أسنان ثابتة على جانبي خط الكسر.",
        whyIq: "رد وتثبيت الشدف المكسورة مؤقتاً يوقف احتكاكها ونزفها ويمنع سقوط الفك واللسان للخلف نحو البلعوم.",
        tipIq: "الـ Stay أو Bridle wire يوضع حول أسنان ثابتة على جانبي كسر الفك الأمامي لتقليل النزف وإسناد الفك",
        tipEn: "Stay or bridle wire around stable teeth reduces bleeding and supports mandible."
      },
      {
        id: "sc-intubation",
        labelAr: "3. دواعي التنبيب الرغامي Endotracheal Intubation",
        badgeEn: "Severe Damage · Swelling · Combined Trauma",
        duration: 8,
        focus: { cx: 0.74, cy: 0.27, scale: 1.55 },
        highlightTargetId: "t2",
        defaultParam: 55,
        seeIq: "مقطع سهمي للرأس والعنق يظهر أنبوب التنبيب الرغامي وهو يعبر خلف اللسان والحنجرة نحو الرغامى لتأمين مجرى الهواء.",
        whyIq: "يلزم التنبيب عند الشدة العالية أو العجز عن حفظ المجرى أو الحاجة للتهوية أو توقع تورم كبير أو تعدد إصابات الرأس والوجه والصدر.",
        tipIq: "احفظ الـ 5 دواعي للتنبيب: severe damage + cannot maintain + ventilation + swelling anticipated + combined head/face/chest",
        tipEn: "ETT for severe damage, ventilation, anticipated swelling, or combined head/face/chest trauma."
      },
      {
        id: "sc-surgical-fallback",
        labelAr: "4. المجرى الجراحي عند فشل كل الوسائل",
        badgeEn: "Emergency Surgical Airway · Crico or Trach",
        duration: 8,
        focus: { cx: 0.76, cy: 0.74, scale: 1.58 },
        highlightTargetId: "t4",
        defaultParam: 32,
        seeIq: "تركيز على مقدمة العنق والغشاء الحلقي الدرقي حيث يُدخل الأنبوب الجراحي كخيار أخير منقذ للحياة عند فشل التنبيب.",
        whyIq: "إذا استحال تأمين مجرى الهواء بأي وسيلة غير جراحية ننتقل فوراً لـ cricothyroidotomy أو tracheostomy.",
        tipIq: "الخيار الجراحي يكون بـ cricothyroidotomy (ويسمى cricothyrotomy) أو tracheostomy",
        tipEn: "Emergency surgical airway when airway cannot be secured by any other means."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      if (st.scenarioIdx === 0) {
        h2.drawFocusAperture(ctx, { x: 0.25, y: 0.26 }, 0.24, 0.34);
        const p1 = toPx(0.18, 0.31);
        const p2 = toPx(0.32, 0.21);
        h2.drawFlowTrack(ctx, [p1, p2], t, "#FBBF24", { width: 2.8, pulseCount: 2, showTip: true });
        h2.drawFixedAngleArc(ctx, toPx(0.24, 0.27), -1.35, -0.35, Math.max(36, Math.round(vw * 0.055)), "Log-Roll 90°", "#FBBF24");
        h2.drawCanvasPill(ctx, p2.x + 12, p2.y - 26, "Turn Patient + Board on Side!", "#FBBF24");
      } else if (st.scenarioIdx === 1) {
        h2.drawFocusAperture(ctx, { x: 0.25, y: 0.74 }, 0.22, 0.34);
        const wMid = toPx(0.25, 0.71);
        h2.drawFixedGuide(ctx, toPx(0.16, 0.71), toPx(0.34, 0.71), "Bridle / Stay Wire", "#2DD4BF", false);
        h2.drawShockRings(ctx, wMid.x, wMid.y, t, 34, "#2DD4BF");
      } else if (st.scenarioIdx === 2) {
        h2.drawFocusAperture(ctx, { x: 0.74, y: 0.27 }, 0.23, 0.34);
        const pts = [toPx(0.58, 0.29), toPx(0.71, 0.17), toPx(0.79, 0.24), toPx(0.81, 0.44)];
        h2.drawFlowTrack(ctx, pts, t, "#38BDF8", { width: 3.0, pulseCount: 2, showTip: true });
        h2.drawCanvasPill(ctx, pts[1].x + 28, pts[1].y - 22, "Endotracheal Intubation (5 Indications)", "#38BDF8");
      } else {
        h2.drawFocusAperture(ctx, { x: 0.76, y: 0.74 }, 0.22, 0.36);
        const sg = toPx(0.77, 0.73);
        h2.drawShockRings(ctx, sg.x, sg.y, t, 38, "#F87171");
        h2.drawFlowTrack(ctx, [sg, toPx(0.77, 0.90)], t, "#F87171", { width: 2.8, pulseCount: 2, showTip: true });
        h2.drawCanvasPill(ctx, sg.x, sg.y - 36, "Surgical Airway: Crico / Tracheostomy", "#F87171");
      }
    }
  },

  "p3-t2": {
    simId: "p3-surgical-airway-sim",
    imageUrl: IMG_SURGICAL_NECK,
    supportsXray: false,
    imageAlt: "Anterior neck anatomical landmarks showing thyroid cartilage, cricothyroid membrane, cricoid, and 2nd-3rd tracheal rings",
    hudTitleAr: "المجرى الجراحي: Cricothyroidotomy vs Surgical Tracheostomy",
    hudBadgeEn: "Needle 45m · Surgical <24h · 2nd-3rd Rings · Indications 1-2",
    interactiveParam: {
      labelAr: "اختيار الموضع والتقنية الجراحية (Airway Site):",
      minLabel: "غشاء حلقي درقي",
      maxLabel: "الحلقة 2-3 تراكيوستومي",
      defaultVal: 18,
      formatReadout: (v) => {
        if (v >= 65) return { text: "Tracheostomy: الحلقة الرغامية 2 و 3 ✓", tone: "ok" };
        if (v >= 35) return { text: "استبدال خلال 24h لتجنب التضيق!", tone: "warn" };
        return { text: "Cricothyroidotomy: الأسرع والأكثر أماناً (45m بالإبرة)", tone: "info" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.50, y: 0.45 },
      p1: { x: 0.50, y: 0.78 },
      handleLabel: "اسحب موقع الفتح ⇅"
    },
    targets: [
      {
        id: "t1",
        labelAr: "الغضروف الدرقي",
        titleEn: "Thyroid Cartilage Landmark",
        descIq: "البروز الحنجري العلوي الذي نتحسسه أولاً لتحديد الغشاء الحلقي الدرقي السطحي تحته مباشرة.",
        syncKeywords: ["superficial", "palpable"],
        posPct: { x: 50, y: 31 },
        color: "#38BDF8"
      },
      {
        id: "t2",
        labelAr: "الغشاء الحلقي الدرقي",
        titleEn: "Cricothyroid Membrane (Needle / Scalpel)",
        descIq: "غشاء سطحي مجسوس: الإبرة تؤكسج ~45 دقيقة والمشرط يدخل الأنبوب ويُستبدل خلال 24 ساعة لتجنب تضيق المزمار.",
        syncKeywords: ["45 minutes", "24 hours"],
        posPct: { x: 51, y: 47 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "الغضروف الحلقي",
        titleEn: "Cricoid Cartilage",
        descIq: "الحد الفاصل بين الغشاء الحلقي الدرقي في الأعلى وموضع شق التراكيوستومي في الأسفل.",
        syncKeywords: ["halfway between cricoid", "suprasternal notch"],
        posPct: { x: 50, y: 60 },
        color: "#2DD4BF"
      },
      {
        id: "t4",
        labelAr: "الحلقة 2 و 3 ودواعي 1–2",
        titleEn: "2nd & 3rd Tracheal Rings + Indications 1–2",
        descIq: "شق التراكيوستومي منتصف المسافة للحلقة 2 و 3 للتهوية الطويلة أو لتسهيل التخدير العام بالكسور المعقدة.",
        syncKeywords: ["2nd and 3rd tracheal rings", "prolonged artificial ventilation"],
        posPct: { x: 50, y: 74 },
        color: "#F472B6"
      }
    ],
    scenarios: [
      {
        id: "sc-needle-crico",
        labelAr: "1. Needle Cricothyroidotomy (أكسجة 45 دقيقة)",
        badgeEn: "Fastest & Safest · ~45 Minutes Oxygenation",
        duration: 8,
        focus: { cx: 0.50, cy: 0.45, scale: 1.48 },
        highlightTargetId: "t2",
        defaultParam: 15,
        seeIq: "إدخال قنية الإبرة داخل تجويف الرغامى عبر الغشاء الحلقي الدرقي السطحي المجسوس لضخ الأوكسجين.",
        whyIq: "Cricothyroidotomy أسرع وأسلم طريقة جراحية والإبرة تنقذ المصاب بالأوكسجين قرابة 45 دقيقة ريثما نجهز مجرى نهائياً.",
        tipIq: "أسرع وأسلم طريقة: Cricothyroidotomy | الإبرة تنطي أوكسجين تقريباً 45 minutes فقط",
        tipEn: "Needle cricothyroidotomy oxygenates for ~45 minutes while definitive airway is prepared."
      },
      {
        id: "sc-surg-crico",
        labelAr: "2. Surgical Cricothyroidotomy وقاعدة 24 ساعة",
        badgeEn: "Scalpel · Replace < 24h (Glottis/Subglottic Stenosis)",
        duration: 8,
        focus: { cx: 0.50, cy: 0.50, scale: 1.44 },
        highlightTargetId: "t2",
        defaultParam: 42,
        seeIq: "ثقب الغشاء الحلقي الدرقي بشفرة المشرط وإدخال أنبوب قياسي مع مؤشر زمني لتحويله خلال 24 ساعة.",
        whyIq: "يفضل الجراحون استبداله بتراكيوستومي خلال 24 ساعة لأن بقاءه مرتبط بمخاطر أعلى لتضيق المزمار وتحت المزمار.",
        tipIq: "استبدال Cricothyroidotomy بـ Tracheostomy خلال 24 hours سببه glottis و subglottic stenosis",
        tipEn: "Replace within 24 hours due to higher risk of glottis and subglottic stenosis."
      },
      {
        id: "sc-trach-anatomy",
        labelAr: "3. التشريح الجراحي للـ Tracheostomy (الحلقة 2 و 3)",
        badgeEn: "Midway Cricoid-Notch · Window in 2nd & 3rd Rings",
        duration: 8,
        focus: { cx: 0.50, cy: 0.72, scale: 1.44 },
        highlightTargetId: "t4",
        defaultParam: 85,
        seeIq: "قياس المسافة بين الغضروف الحلقي والثلمة فوق القص وفتح نافذة بالحلقة الرغامية الثانية والثالثة.",
        whyIq: "التشريح العميق بعيداً عن الحنجرة والأحبال الصوتية يسمح بتأمين أنبوب مستقر طويل الأمد دون إيذاء المزمار.",
        tipIq: "شق التراكيوستومي: halfway between cricoid cartilage & suprasternal notch عند 2nd and 3rd rings",
        tipEn: "Incision halfway between cricoid & suprasternal notch; window excised in 2nd & 3rd tracheal rings."
      },
      {
        id: "sc-trach-ind12",
        labelAr: "4. دواعي Tracheostomy (1 و 2: التهوية والتخدير)",
        badgeEn: "Prolonged Ventilation · GA for Complex Facial Repair",
        duration: 8,
        focus: { cx: 0.50, cy: 0.68, scale: 1.25 },
        highlightTargetId: "t3",
        defaultParam: 72,
        seeIq: "مسار الهواء المتصل بالرغامى السفلية لإتاحة التهوية الاصطناعية الطويلة وإفساح مجال الوجه للجراح.",
        whyIq: "نحتاجه أولاً للتهوية الاصطناعية الطويلة (إصابات رأس وصدر) وثانياً لتسهيل التخدير العام عند تصليح كسور الوجه المعقدة.",
        tipIq: "أول داعيَين للـ Tracheostomy: prolonged artificial ventilation + تسهيل GA لكسور الوجه المعقدة",
        tipEn: "Indications (1-2): prolonged artificial ventilation + facilitate GA for complex facial repair."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      const crico = toPx(0.51, 0.47);
      const trach = toPx(0.50, 0.74);
      h2.drawFixedGuide(ctx, toPx(0.50, 0.60), toPx(0.50, 0.86), "Cricoid -> Suprasternal Notch", "#2DD4BF", true);
      if (st.scenarioIdx === 0) {
        h2.drawFocusAperture(ctx, { x: 0.50, y: 0.46 }, 0.20, 0.36);
        h2.drawFlowTrack(ctx, [toPx(0.32, 0.54), crico], t, "#38BDF8", { width: 2.8, pulseCount: 3, showTip: true });
        h2.drawShockRings(ctx, crico.x, crico.y, t, 36, "#38BDF8");
        h2.drawCanvasPill(ctx, crico.x + 88, crico.y - 20, "Needle Crico: ~45 min O2", "#38BDF8");
      } else if (st.scenarioIdx === 1) {
        h2.drawFocusAperture(ctx, { x: 0.50, y: 0.48 }, 0.22, 0.36);
        h2.drawFlowTrack(ctx, [crico, trach], t, "#FBBF24", { width: 2.8, pulseCount: 2, showTip: true, dashed: true });
        h2.drawShockRings(ctx, crico.x, crico.y, t, 40, "#F87171");
        h2.drawCanvasPill(ctx, crico.x + 95, crico.y, "Replace < 24h (Stenosis Risk!)", "#F87171");
      } else if (st.scenarioIdx === 2) {
        h2.drawFocusAperture(ctx, { x: 0.50, y: 0.74 }, 0.22, 0.34);
        h2.drawShockRings(ctx, trach.x, trach.y, t, 38, "#F472B6");
        h2.drawCanvasPill(ctx, trach.x + 95, trach.y, "Window: 2nd & 3rd Tracheal Rings ✓", "#F472B6");
      } else {
        h2.drawFocusAperture(ctx, { x: 0.50, y: 0.68 }, 0.26, 0.32);
        h2.drawFlowTrack(ctx, [trach, toPx(0.50, 0.90)], t, "#2DD4BF", { width: 3.0, pulseCount: 2, showTip: true });
        h2.drawCanvasPill(ctx, trach.x + 88, trach.y - 22, "Prolonged Vent / Complex Facial GA", "#2DD4BF");
      }
    }
  },

  "p4-t1": {
    simId: "p4-chest-breathing-sim",
    imageUrl: IMG_CHEST_TRAUMA,
    supportsXray: false,
    imageAlt: "3D thoracic cutaway showing lungs, trachea, ribs, diaphragm, and 4th intercostal space chest tube landmark",
    hudTitleAr: "دواعي Tracheostomy (3–5) وتقييم التنفس وإصابات الصدر والمنظار",
    hudBadgeEn: "Trach 3-5 · Pneumo/Hemo 4th ICS · Flail · Diaphragm · Endoscopy",
    interactiveParam: {
      labelAr: "فحص حالة التنفس الصدري (Ventilation Status):",
      minLabel: "منظار / سماعة",
      maxLabel: "4th ICS أنبوب صدر",
      defaultVal: 76,
      formatReadout: (v) => {
        if (v >= 65) return { text: "Chest Tube: 4th ICS Anterior to Midaxillary ✓", tone: "ok" };
        if (v >= 35) return { text: "Flail Chest: >=3 أضلاع بموقعين / تمزق الحجاب", tone: "warn" };
        return { text: "تقييم التنفس: Auscultation + Endoscopy + CXR", tone: "info" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.36, y: 0.52 },
      p1: { x: 0.68, y: 0.52 },
      handleLabel: "اسحب فحص الصدر ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "القصبات والمنظار (Endoscopy)",
        titleEn: "Aspiration & Endoscopy Removal",
        descIq: "استنشاق الأسنان أو الطقم المكسور أو القيء يسد القصبات الهوائية ويستدعي التنظير endoscopy لاستخراجها.",
        syncKeywords: ["aspiration of teeth", "endoscopy"],
        posPct: { x: 49, y: 31 },
        color: "#FBBF24"
      },
      {
        id: "t2",
        labelAr: "الفراغ الوربي الرابع (Chest Tube)",
        titleEn: "4th Intercostal Space (Chest Tube)",
        descIq: "الـ Pneumothorax والـ Hemothorax والـ Hemopneumothorax تعالج بأنبوب صدر في الفراغ الوربي الرابع أمام خط منتصف الإبط.",
        syncKeywords: ["fourth intercostal space", "midaxillary"],
        posPct: { x: 67, y: 52 },
        color: "#2DD4BF"
      },
      {
        id: "t3",
        labelAr: "الأضلاع والصدر السائب",
        titleEn: "Flail Chest (>=3 Adjacent Ribs, >=2 Sites)",
        descIq: "كسر 3 أضلاع متجاورة أو أكثر في موقعين على الأقل يولد قطعة حرة الحركة تتحرك عكسياً مع التنفس.",
        syncKeywords: ["Flail chest", "three or more"],
        posPct: { x: 32, y: 50 },
        color: "#38BDF8"
      },
      {
        id: "t4",
        labelAr: "تمزق الحجاب وإزاحة المنصف",
        titleEn: "Diaphragmatic Rupture & Mediastinal Shift",
        descIq: "فتق أحشاء البطن للصدر يضغط الرئة ويزيح المنصف للجهة المقابلة مسبباً ضائقة تنفسية وازرقاقاً وهبوط ضغط.",
        syncKeywords: ["Diaphragmatic rupture", "mediastinum"],
        posPct: { x: 48, y: 69 },
        color: "#F87171"
      },
      {
        id: "t5",
        labelAr: "دواعي Tracheostomy 3–5 والسماعة",
        titleEn: "Tracheostomy 3-5 & Auscultation/CXR",
        descIq: "ما بعد الجراحة الكبرى ووذمة الحنجرة والنزف الخطير في الهواء ثم تقييم التنفس بالسماعة وأشعة الصدر ومعدل التنفس.",
        syncKeywords: ["laryngeal edema", "auscultation"],
        posPct: { x: 49, y: 17 },
        color: "#A78BFA"
      }
    ],
    scenarios: [
      {
        id: "sc-trach-35",
        labelAr: "1. دواعي Tracheostomy (3–5) وتقييم التنفس",
        badgeEn: "Post-Op · Laryngeal Edema · Auscultation & CXR",
        duration: 8,
        focus: { cx: 0.49, cy: 0.28, scale: 1.32 },
        highlightTargetId: "t5",
        defaultParam: 25,
        seeIq: "التركيز عند الحنجرة وأعلى الرغامى لبيان وذمة الحنجرة والنزف ثم الانتقال بالسماعة وأشعة الصدر لتقييم التنفس.",
        whyIq: "نستكمل دواعي التراكيوستومي (نقاهة آمنة بعد جراحة واسعة أو وذمة حنجرية أو نزف خطير محتمل التكرار) ثم نقيّم كفاءة التهوية.",
        tipIq: "تقييم التنفس يكون بـ auscultation و chest radiographs وحساب respiratory rate",
        tipEn: "Trach 3-5: safe post-op, laryngeal edema, airway hemorrhage; assess breathing via auscultation & CXR."
      },
      {
        id: "sc-pneumo-tube",
        labelAr: "2. Pneumothorax (أنواعه الـ 3) وأنبوب 4th ICS",
        badgeEn: "Open/Closed/Tension Pneumothorax · 4th ICS",
        duration: 8,
        focus: { cx: 0.58, cy: 0.50, scale: 1.25 },
        highlightTargetId: "t2",
        defaultParam: 82,
        seeIq: "تضييق البؤرة على جدار الصدر الجانبي وموضع الفراغ الوربي الرابع أمام خط منتصف الإبط لإدخال أنبوب التفريغ.",
        whyIq: "أذية الجدار أو تمزق الغشاء الجنبي يُفقد الصدر الضغط السلبي (مفتوح أو مغلق أو ضاغط) فيجب تفريغ الهواء فوراً.",
        tipIq: "Pneumothorax يفقد negative intrapleural pressure وأنواعه: open و closed و tension",
        tipEn: "Loss of negative intrapleural pressure (open, closed, tension); chest tube at 4th ICS ant. midaxillary."
      },
      {
        id: "sc-hemo",
        labelAr: "3. Hemothorax و Hemopneumothorax والتفريغ",
        badgeEn: "Pleural Blood Collection · Thoracostomy",
        duration: 8,
        focus: { cx: 0.62, cy: 0.54, scale: 1.30 },
        highlightTargetId: "t2",
        defaultParam: 74,
        seeIq: "تجمع الدم في التجويف الجنبي السفلي مع مسار سحبه للخارج عبر أنبوب الصدر في الفراغ الوربي الرابع.",
        whyIq: "سواء كان تجمعاً دموياً صرفاً أو مختلطاً بالهواء فإنه يضغط الرئة ويمنع تمددها وتصريفه بالـ thoracostomy ضروري.",
        tipIq: "Hemothorax = تجمع دم بالجنب | Hemopneumothorax = دم + هواء | علاجهما أنبوب صدر 4th ICS",
        tipEn: "Hemothorax = blood in pleural cavity; Hemopneumothorax = hemo + pneumo -> thoracostomy drainage."
      },
      {
        id: "sc-flail",
        labelAr: "4. الصدر السائب Flail Chest (≥3 أضلاع بموقعين)",
        badgeEn: "Flail Chest · >=3 Adjacent Ribs in >=2 Locations",
        duration: 8,
        focus: { cx: 0.36, cy: 0.50, scale: 1.34 },
        highlightTargetId: "t3",
        defaultParam: 48,
        seeIq: "إبراز قوس الأضلاع الجانبية المتكسرة في موقعين لتكوّن قطعة جدار صدر حرة تتحرك متذبذبة مع النفس.",
        whyIq: "الحركة الحرة غير المتناسقة للقطعة الصدرية تضعف الضغط السلبي داخل الصدر وتعيق امتلاء الرئتين بالهواء.",
        tipIq: "رقم امتحان حاسم: Flail chest = كسر 3 or more adjacent ribs في at least 2 locations",
        tipEn: "Flail chest: >=3 adjacent ribs fractured in at least 2 locations -> freely moving segment."
      },
      {
        id: "sc-diaphragm-endo",
        labelAr: "5. تمزق الحجاب (إزاحة المنصف) ومنظار الطقم",
        badgeEn: "Diaphragmatic Rupture · Mediastinal Shift · Endoscopy",
        duration: 8,
        focus: { cx: 0.48, cy: 0.54, scale: 1.15 },
        highlightTargetId: "t4",
        defaultParam: 20,
        seeIq: "مساران: اندفاع أحشاء البطن عبر الحجاب لضغط الرئة وإزاحة المنصف مقابل مسار المنظار للقصبات لإزالة سن أو طقم.",
        whyIq: "فتق الأحشاء يسبب ضائقة شديدة وازرقاقاً وهبوط ضغط بينما استنشاق الأسنان والأطقم والقيء يعالج بالـ endoscopy.",
        tipIq: "تمزق الحجاب يزيح mediastinum للجهة المقابلة | إزالة الطقم والأسنان المستنشقة = endoscopy",
        tipEn: "Diaphragmatic rupture displaces mediastinum contralaterally; endoscopy removes aspirated fragments."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      const tubePt = toPx(0.67, 0.52);
      const bronchus = toPx(0.49, 0.31);
      if (st.scenarioIdx === 0) {
        h2.drawFocusAperture(ctx, { x: 0.49, y: 0.24 }, 0.22, 0.34);
        const trachTop = toPx(0.49, 0.17);
        h2.drawFlowTrack(ctx, [trachTop, bronchus], t, "#A78BFA", { width: 2.8, pulseCount: 2, showTip: true });
        h2.drawShockRings(ctx, trachTop.x, trachTop.y, t, 36, "#A78BFA");
        h2.drawCanvasPill(ctx, trachTop.x + 86, trachTop.y, "Trach 3-5 + Auscultation & CXR", "#A78BFA");
      } else if (st.scenarioIdx === 1 || st.scenarioIdx === 2) {
        h2.drawFocusAperture(ctx, { x: 0.62, y: 0.52 }, 0.24, 0.34);
        h2.drawFlowTrack(ctx, [toPx(0.76, 0.56), tubePt], t, "#2DD4BF", { width: 3, pulseCount: 2, showTip: true });
        h2.drawShockRings(ctx, tubePt.x, tubePt.y, t, 42, "#2DD4BF");
        const label = st.scenarioIdx === 1 ? "Pneumothorax: 4th ICS Chest Tube ✓" : "Hemothorax Drainage: 4th ICS ✓";
        h2.drawCanvasPill(ctx, tubePt.x - 16, tubePt.y - 44, label, "#2DD4BF");
      } else if (st.scenarioIdx === 3) {
        h2.drawFocusAperture(ctx, { x: 0.34, y: 0.50 }, 0.22, 0.36);
        const r1 = toPx(0.32, 0.44);
        const r2 = toPx(0.32, 0.58);
        h2.drawFixedGuide(ctx, toPx(0.32, 0.42), toPx(0.32, 0.60), "Flail >=3 Ribs / >=2 Sites", "#38BDF8", true);
        h2.drawShockRings(ctx, r1.x, (r1.y + r2.y) * 0.5, t, 40, "#38BDF8");
      } else {
        h2.drawFocusAperture(ctx, { x: 0.48, y: 0.52 }, 0.28, 0.32);
        const dia = toPx(0.48, 0.69);
        const med = toPx(0.56, 0.48);
        h2.drawFlowTrack(ctx, [dia, toPx(0.46, 0.54), med], t, "#F87171", { width: 2.8, pulseCount: 2, showTip: true });
        h2.drawFlowTrack(ctx, [toPx(0.49, 0.12), bronchus], t, "#FBBF24", { width: 2.6, pulseCount: 2, showTip: true });
        h2.drawCanvasPill(ctx, med.x + 20, med.y - 34, "Mediastinal Shift + Endoscopy", "#F87171");
      }
    }
  },

  "p4-t2": {
    simId: "p4-circulation-intro-sim",
    imageUrl: IMG_FACIAL_FRACTURE,
    extraImages: { iv: IMG_IV_HEMORRHAGE },
    supportsXray: false,
    imageAlt: "Closed craniofacial fractures vs panfacial hemorrhage and pediatric rapid hypovolemia IV resuscitation",
    hudTitleAr: "مقدمة النزف بكسور الوجه والكسور الشاملة والأطفال",
    hudBadgeEn: "Closed Facial Fx vs Panfacial & Young Children",
    interactiveParam: {
      labelAr: "شدة النزف ومستوى الحجم داخل الأوعية (Intravascular Volume):",
      minLabel: "كسر وجه مغلق",
      maxLabel: "Panfacial / طفل",
      defaultVal: 24,
      formatReadout: (v) => {
        if (v >= 65) return { text: "Panfacial / طفل صغير: خطر Hypovolemia سريع!", tone: "warn" };
        return { text: "كسر مغلق معتاد: الصدمة النزفية نادرة ✓", tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.38, y: 0.48 },
      p1: { x: 0.72, y: 0.48 },
      handleLabel: "اسحب شدة النزف ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "كسور الوجه المغلقة",
        titleEn: "Relatively Closed Facial Fractures",
        descIq: "أغلب كسور هيكل الوجه إصابات مغلقة نسبياً فالنزف القاتل والصدمة النزفية غير معتادة فيها.",
        syncKeywords: ["relatively closed", "uncommon"],
        posPct: { x: 46, y: 50 },
        color: "#2DD4BF"
      },
      {
        id: "t2",
        labelAr: "الكسور الشاملة Panfacial",
        titleEn: "Panfacial Significant Blood Loss",
        descIq: "الكسور الشاملة متعددة المستويات تسبب نزفاً وعائياً مهماً يستلزم إيقاف النزف وتعويض الحجم فوراً.",
        syncKeywords: ["intravascular volume", "panfacial"],
        posPct: { x: 35, y: 45 },
        color: "#38BDF8"
      },
      {
        id: "t3",
        labelAr: "الأطفال ونقص الحجم السريع",
        titleEn: "Rapid Pediatric Hypovolemia Alert",
        descIq: "الأطفال الصغار يدخلون بسرعة كبيرة في نقص حجم الدم عند أي فقدان دم واضح.",
        syncKeywords: ["young children", "hypovolemia"],
        posPct: { x: 76, y: 55 },
        color: "#F87171"
      }
    ],
    scenarios: [
      {
        id: "sc-closed",
        labelAr: "1. الكسور الوجهية المغلقة (النزف القاتل نادر)",
        badgeEn: "Closed Facial Fractures · Shock Unusual",
        duration: 8,
        focus: { cx: 0.48, cy: 0.50, scale: 1.08 },
        highlightTargetId: "t1",
        defaultParam: 20,
        seeIq: "هيكل الوجه العظمي يُظهر أن أغلب الكسور المنفردة تبقى مغلقة نسبياً دون انفتاح وعائي قاتل.",
        whyIq: "معظم كسور الوجه مغلقة نسبياً لذلك يكون النزف المهدد للحياة غير شائع والصدمة النزفية غير معتادة فيها.",
        tipIq: "القاعدة العامة: الكسور الوجهية غالباً مغلقة ونادراً ما تسبب hemorrhagic shock وحدها",
        tipEn: "Majority of facial fractures are relatively closed; hemorrhagic shock is unusual."
      },
      {
        id: "sc-panfacial",
        labelAr: "2. الاستثناء الأول: الكسور الشاملة Panfacial",
        badgeEn: "Panfacial Fractures · Significant Blood Loss",
        duration: 8,
        focus: { cx: 0.42, cy: 0.52, scale: 1.28 },
        highlightTargetId: "t2",
        defaultParam: 62,
        seeIq: "تلوين أرجاء الوجه الثلاثة (الجبهة والثلث الوسطي والفك) لإبراز تعدد بؤر النزف في الكسور الشاملة.",
        whyIq: "الكسور الشاملة Panfacial تفتح أوعية متعددة في وقت واحد فتفقد حجماً دموياً كبيراً يتطلب إيقاف النزف وتعويض السوائل.",
        tipIq: "الاستثناء المهم: Panfacial fractures تسبب clinically significant blood loss وتحتاج تعويض الحجم",
        tipEn: "Clinically significant blood loss can occur in patients with panfacial fractures."
      },
      {
        id: "sc-peds",
        labelAr: "3. الاستثناء الثاني: سرعة Hypovolemia عند الأطفال",
        badgeEn: "Young Children · Rapid Hypovolemia + IV",
        duration: 8,
        focus: { cx: 0.54, cy: 0.52, scale: 1.06 },
        highlightTargetId: "t3",
        defaultParam: 88,
        seeIq: "التبديل إلى لوحة الأوعية وأكياس المحاليل الوريدية لبيان الاستعداد الفوري للإنعاش عند الأطفال.",
        whyIq: "صغر حجم الدم الكلي عند الطفل الصغير يجعل أي فقدان دم يترجم سريعاً إلى نقص حجم الدم hypovolemia.",
        tipIq: "انتبه للأطفال: Blood loss in young children can quickly result in hypovolemia",
        tipEn: "Blood loss in young children can quickly result in hypovolemia."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      const ivAlpha = Math.max(0, Math.min(1, (st.paramVal - 66) / 22));
      if (ivAlpha > 0.02) {
        h2.drawExtraImage(ctx, "iv", ivAlpha);
      }
      if (st.scenarioIdx === 0) {
        h2.drawFocusAperture(ctx, { x: 0.46, y: 0.50 }, 0.26, 0.32);
        const pt = toPx(0.46, 0.34);
        h2.drawCanvasPill(ctx, pt.x, pt.y, "Closed Facial Fx: Shock Unusual ✓", "#2DD4BF");
      } else if (st.scenarioIdx === 1) {
        h2.drawFocusAperture(ctx, { x: 0.42, y: 0.52 }, 0.24, 0.36);
        const p1 = toPx(0.35, 0.45);
        const p2 = toPx(0.47, 0.72);
        h2.drawFlowTrack(ctx, [p1, p2], t, "#38BDF8", { width: 2.8, pulseCount: 2, showTip: true });
        h2.drawShockRings(ctx, p1.x, p1.y, t, 40, "#38BDF8");
        h2.drawCanvasPill(ctx, p1.x + 28, p1.y - 38, "Panfacial: Significant Blood Loss!", "#38BDF8");
      } else {
        h2.drawFocusAperture(ctx, { x: 0.72, y: 0.52 }, 0.26, 0.34);
        const pos = toPx(0.70, 0.58);
        h2.drawFlowTrack(ctx, [toPx(0.32, 0.45), pos], t, "#F87171", { width: 2.8, pulseCount: 2, showTip: true });
        h2.drawShockRings(ctx, pos.x, pos.y, t, 46, "#F87171");
        h2.drawCanvasPill(ctx, pos.x, pos.y - 42, "Young Child: Rapid Hypovolemia!", "#F87171");
      }
    }
  },

  "p5-t1": {
    simId: "p5-epistaxis-pack-sim",
    imageUrl: IMG_NASAL_MANDIBLE,
    supportsXray: false,
    imageAlt: "Sagittal anatomy of anterior nasal packing, inflated postnasal balloon catheter, scalp bleeding control, and mandibular stay wire",
    hudTitleAr: "علامات نقص الحجم والسيطرة على النزف الخارجي والرعاف الخلفي",
    hudBadgeEn: "7 Hypovolemia Signs · Scalp/Fracture · Ant/Postnasal Pack 24-48h",
    interactiveParam: {
      labelAr: "ضغط البالون الخلفي بالسلاين ومدة البقاء (Saline Inflation):",
      minLabel: "فروة/فك",
      maxLabel: "بالون خلفي 24-48h",
      defaultVal: 80,
      formatReadout: (v) => {
        if (v >= 65) return { text: "Postnasal Balloon: نفخ Saline لمدة 24-48h ✓", tone: "ok" };
        if (v >= 35) return { text: "Anterior Pack / Stay Wire للكسور المزاحة", tone: "info" };
        return { text: "تقييم 7 علامات Hypovolemia (HR>100) + فروة", tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.25, y: 0.39 },
      p1: { x: 0.61, y: 0.48 },
      handleLabel: "اسحب القسطرة والبالون ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "الدك الأنفي الأمامي",
        titleEn: "Anterior Nasal Packing (Epistaxis)",
        descIq: "نزف الثلث الوسطي من الوجه يتوقف تلقائياً أو بحشوة أنفية أمامية خفيفة.",
        syncKeywords: ["Epistaxis", "anterior nasal packing"],
        posPct: { x: 32, y: 35 },
        color: "#FBBF24"
      },
      {
        id: "t2",
        labelAr: "بالون الدك الخلفي",
        titleEn: "Postnasal Balloon / Urinary Catheters",
        descIq: "في النزف الغزير للبلعوم الأنفي تُمرر قسطرتان للبلعوم وتُنفخان بـ saline وتسحبان للانحشار 24–48 ساعة.",
        syncKeywords: ["postnasal pack", "24-48 hours"],
        posPct: { x: 60, y: 48 },
        color: "#2DD4BF"
      },
      {
        id: "t3",
        labelAr: "رد الكسر وسلك التثبيت",
        titleEn: "Manual Reduction & Stay Wire",
        descIq: "الكسر المزاح بشدة بالفك السفلي أو منتصف الوجه يُرد يدوياً ويثبت باليد أو بـ stay wire.",
        syncKeywords: ["grossly displaced", "stay wire"],
        posPct: { x: 34, y: 72 },
        color: "#38BDF8"
      },
      {
        id: "t4",
        labelAr: "جروح الفروة وملقط الشريان",
        titleEn: "Scalp Pressure, Suturing & Artery Forceps",
        descIq: "نزف الجروح الخارجية كالفروة يُضبط بالضغط اليدوي المباشر أو الخياطة وتثبيت الشريان بـ artery forceps ثم ربطه.",
        syncKeywords: ["scalp", "artery forceps"],
        posPct: { x: 46, y: 15 },
        color: "#A78BFA"
      },
      {
        id: "t5",
        labelAr: "علامات نقص الحجم الـ 7",
        titleEn: "7 Hypovolemia Parameters (HR > 100)",
        descIq: "تسارع القلب >100 وهبوط الضغط وتضيق ضغط النبض وتسرع النفس وتأخر الامتلاء وهبوط البول والارتباك.",
        syncKeywords: ["Tachycardia", "Narrowing pulse pressure"],
        posPct: { x: 62, y: 72 },
        color: "#F87171"
      }
    ],
    scenarios: [
      {
        id: "sc-hypovolemia-7",
        labelAr: "1. علامات نقص الحجم الـ 7 (HR > 100 وتضيق النبض)",
        badgeEn: "7 Hypovolemia Signs · Tachycardia >100/min",
        duration: 8,
        focus: { cx: 0.50, cy: 0.62, scale: 1.15 },
        highlightTargetId: "t5",
        defaultParam: 18,
        seeIq: "مؤشرات المراقبة الحيوية السبعة حول الرأس والعنق لكشف نقص حجم الدم مبكراً قبل الانهيار.",
        whyIq: "ضغط النبض (الانقباضي ناقص الانبساطي) يتضيق مع تسارع القلب فوق 100 وتسرع النفس وتأخر امتلاء الشعيرات وهبوط البول وتدهور الوعي.",
        tipIq: "الـ 7 علامات: Tachycardia >100 + Hypotension + Narrow pulse pressure + Tachypnea + Delayed cap return + Falling urine + Confusion",
        tipEn: "Tachycardia >100/min; narrowing pulse pressure (systolic minus diastolic); confusion."
      },
      {
        id: "sc-scalp-external",
        labelAr: "2. النزف الخارجي والفروة (ضغط وخياطة وملقط شريان)",
        badgeEn: "External Scalp · Manual Pressure · Forceps & Ligation",
        duration: 8,
        focus: { cx: 0.46, cy: 0.22, scale: 1.38 },
        highlightTargetId: "t4",
        defaultParam: 28,
        seeIq: "تقريب أعلى الجمجمة وفروة الرأس لبيان الضغط اليدوي المباشر وإغلاق الأوعية النازفة الظاهرة بملقط الشريان.",
        whyIq: "أوعية الفروة غزيرة جداً ومشدودة فلا تنقبض بسهولة ووقفها يحتاج ضغطاً مباشراً أو خياطة مع لقط الشريان الظاهر بـ artery forceps وربطه.",
        tipIq: "نزف الفروة الخارجي: direct manual pressure أو suturing + الشريان الواضح بـ artery forceps و ligated",
        tipEn: "Scalp wounds controlled by direct manual pressure or suturing; bleeding vessels ligated with artery forceps."
      },
      {
        id: "sc-fracture-stay",
        labelAr: "3. الكسور المزاحة في الفك ومنتصف الوجه و Stay Wire",
        badgeEn: "Displaced Mandible/Midface · Manual Reduction + Stay Wire",
        duration: 8,
        focus: { cx: 0.36, cy: 0.68, scale: 1.38 },
        highlightTargetId: "t3",
        defaultParam: 45,
        seeIq: "مراقبة الفك السفلي وثلث الوجه الوسطي عند رد الشدف العظمية المتباعدة يدوياً وتثبيتها بسلك Stay Wire.",
        whyIq: "الشدف العظمية المزاحة تبقي الأوعية مفتوحة ومتمزقة وبمجرد ردها وتثبيتها مؤقتاً تتوقف عن النزف.",
        tipIq: "الكسر المزاح بشدة بالفك أو منتصف الوجه: manual reduction + تثبيت يدوي أو stay wire",
        tipEn: "Grossly displaced mandible/midface fracture: manual reduction + manual or stay wire immobilization."
      },
      {
        id: "sc-ant-pack",
        labelAr: "4. الرعاف (Epistaxis) والدك الأنفي الأمامي الخفيف",
        badgeEn: "Midface Injury · Epistaxis · Anterior Nasal Packing",
        duration: 8,
        focus: { cx: 0.34, y: 0.38, scale: 1.42 },
        highlightTargetId: "t1",
        defaultParam: 52,
        seeIq: "تركيز العدسة على مقدمة التجويف الأنفي حيث توضع الحشوة الأمامية الخفيفة لوقف رعاف الثلث الوسطي.",
        whyIq: "إصابة الثلث الوسطي من الوجه تسبب رعافاً يتوقف غالباً تلقائياً أو بضغط لطيف عبر anterior nasal packing.",
        tipIq: "الرعاف بسبب إصابة الثلث الوسطي يتوقف تلقائياً أو بـ light anterior nasal packing",
        tipEn: "Epistaxis from middle third injury usually stops spontaneously or with light anterior packing."
      },
      {
        id: "sc-postnasal",
        labelAr: "5. النزف البلعومي الغزير وبالون القسطرتين (24–48h)",
        badgeEn: "Postnasal Pack · 2 Urinary Catheters · Saline 24-48h",
        duration: 8,
        focus: { cx: 0.56, cy: 0.46, scale: 1.44 },
        highlightTargetId: "t2",
        defaultParam: 88,
        seeIq: "تُمرر قسطرتان عبر فتحتي الأنف للبلعوم ثم تُنفخان بالسلاين وتُسحبان برفق حتى ينحشر البالون بالفراغ الخلفي للأنف.",
        whyIq: "النزف الغزير نحو البلعوم الأنفي لا تصل إليه الحشوة الأمامية فيتطلب دكاً خلفياً ببالون مائي يبقى 24–48 ساعة ثم يُزال.",
        tipIq: "البالون الخلفي ينتفخ بالـ saline (ويمكن استخدام two urinary catheters) ويبقى 24–48 hours فقط",
        tipEn: "Two urinary catheters passed to pharynx, inflated with saline, wedged 24-48 hours."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      const ant = toPx(0.32, 0.36);
      const post = toPx(0.60, 0.48);
      if (st.scenarioIdx === 0) {
        h2.drawFocusAperture(ctx, { x: 0.56, y: 0.66 }, 0.28, 0.34);
        const pt = toPx(0.62, 0.72);
        h2.drawShockRings(ctx, pt.x, pt.y, t, 46, "#F87171");
        h2.drawCanvasPill(ctx, pt.x - 20, pt.y - 44, "HR>100 · Narrow Pulse Pressure · 7 Signs", "#F87171");
      } else if (st.scenarioIdx === 1) {
        h2.drawFocusAperture(ctx, { x: 0.46, y: 0.16 }, 0.22, 0.36);
        const sc = toPx(0.46, 0.15);
        h2.drawFlowTrack(ctx, [toPx(0.36, 0.08), sc], t, "#A78BFA", { width: 2.8, pulseCount: 2, showTip: true });
        h2.drawShockRings(ctx, sc.x, sc.y, t, 36, "#A78BFA");
        h2.drawCanvasPill(ctx, sc.x + 28, sc.y + 34, "Scalp: Pressure / Suturing / Forceps", "#A78BFA");
      } else if (st.scenarioIdx === 2) {
        h2.drawFocusAperture(ctx, { x: 0.35, y: 0.70 }, 0.22, 0.34);
        const fx = toPx(0.34, 0.72);
        h2.drawFixedGuide(ctx, toPx(0.29, 0.72), toPx(0.42, 0.72), "Manual Reduction + Stay Wire", "#38BDF8", false);
        h2.drawShockRings(ctx, fx.x, fx.y, t, 36, "#38BDF8");
      } else if (st.scenarioIdx === 3) {
        h2.drawFocusAperture(ctx, { x: 0.33, y: 0.36 }, 0.20, 0.34);
        h2.drawFlowTrack(ctx, [toPx(0.22, 0.40), ant], t, "#FBBF24", { width: 2.8, pulseCount: 2, showTip: true });
        h2.drawShockRings(ctx, ant.x, ant.y, t, 34, "#FBBF24");
        h2.drawCanvasPill(ctx, ant.x + 24, ant.y - 38, "Light Anterior Nasal Packing", "#FBBF24");
      } else {
        h2.drawFocusAperture(ctx, { x: 0.58, y: 0.47 }, 0.22, 0.34);
        h2.drawFlowTrack(ctx, [toPx(0.24, 0.41), ant, post], t, "#2DD4BF", { width: 2.8, pulseCount: 2, showTip: true });
        h2.drawShockRings(ctx, post.x, post.y, t, 40, "#2DD4BF");
        h2.drawCanvasPill(ctx, post.x, post.y - 42, "Saline Balloon Wedged (24-48h) ✓", "#2DD4BF");
      }
    }
  },

  "p5-t2": {
    simId: "p5-embolization-sim",
    imageUrl: IMG_EMBO_LIGATION,
    supportsXray: false,
    imageAlt: "Three-stage dark-navy 3D vascular illustration: left showing surgical ligation clips on external carotid and ethmoidal arteries, center showing glowing collateral circulation bypass across facial vessels, and right showing catheter-guided angiography with superselective local clotting coils",
    hudTitleAr: "ربط السباتي الخارجي والغربالية vs القسطرة والانصمام الانتقائي",
    hudBadgeEn: "ECA & Ethmoidal Ligation · Collateral Bypass · Embolization",
    interactiveParam: {
      labelAr: "طريقة إيقاف النزف العميق المستعصي (Deep Control):",
      minLabel: "ربط السباتي",
      maxLabel: "Embolization انتقائي",
      defaultVal: 22,
      formatReadout: (v) => {
        if (v >= 55) return { text: "Superselective Embolization: قسطرة وتجلط موضعي ✓", tone: "ok" };
        if (v >= 30) return { text: "فشل Ligation: الدم يلتف عبر Collateral Circulation!", tone: "warn" };
        return { text: "Ligation: ربط السباتي الخارجي والغربالية (قد يفشل!)", tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.17, y: 0.55 },
      p1: { x: 0.87, y: 0.34 },
      handleLabel: "اسحب مراحل السيطرة الوعائية ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "ربط السباتي الخارجي والغربالية",
        titleEn: "External Carotid & Ethmoidal Artery Ligation",
        descIq: "ربط الأوعية الكبرى مثل الشريان السباتي الخارجي والشرايين الغربالية بمشابك جراحية كإجراء غير شائع للنزف المستعصي.",
        syncKeywords: ["external carotid", "ethmoidal arteries"],
        posPct: { x: 17, y: 55 },
        color: "#F87171"
      },
      {
        id: "t2",
        labelAr: "الدوران الجانبي وفشل الربط",
        titleEn: "Collateral Circulation Bypass",
        descIq: "شبكة التفاغرات الوعائية المتوهجة تسمح للدم بالالتفاف حول موقع الربط فيفشل إيقاف النزف.",
        syncKeywords: ["collateral circulation", "unsuccessful"],
        posPct: { x: 52, y: 51 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "القسطرة والانصمام الانتقائي الموضعي",
        titleEn: "Superselective Embolization & Local Clotting",
        descIq: "تصوير الأوعية الموجه بالقسطرة يحدد نقطة النزف بالذات ثم تُحقن مواد تحفز التخثر موضعياً فتسد الفرع النازف.",
        syncKeywords: ["Superselective embolization", "angiography"],
        posPct: { x: 88, y: 31 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-ligation",
        labelAr: "1. ربط السباتي الخارجي والشرايين الغربالية",
        badgeEn: "Uncommon Measures · ECA & Ethmoidal Ligation",
        duration: 8,
        focus: { cx: 0.18, cy: 0.52, scale: 1.50 },
        highlightTargetId: "t1",
        defaultParam: 18,
        seeIq: "القسم الأيسر يوضح المشابك الجراحية الموضوعة على الشريان السباتي الخارجي بالرقبة وعلى تفرعات الشرايين الغربالية.",
        whyIq: "في النزوف النادرة غير المستجيبة للدك والرد يُلجأ لربط الأوعية المغذية الكبرى لكنها خطوة قد تفشل وحدها.",
        tipIq: "تدابير غير شائعة لوقف النزف: ربط external carotid artery و ethmoidal arteries",
        tipEn: "Uncommon measures include ligation of external carotid artery and ethmoidal arteries."
      },
      {
        id: "sc-collateral",
        labelAr: "2. سبب فشل الربط: الدوران الجانبي Collateral",
        badgeEn: "Why Ligation Fails · Collateral Circulation Bypass",
        duration: 8,
        focus: { cx: 0.50, cy: 0.51, scale: 1.50 },
        highlightTargetId: "t2",
        defaultParam: 40,
        seeIq: "القسم الأوسط يكشف الشبكة الوعائية المضيئة التي تربط شرايين الوجه والأنف ببعضها فتلتف حول أي ربط قريب.",
        whyIq: "وفرة الـ collateral circulation في منطقة الوجه والفكين تعيد ضخ الدم لنقطة النزف رغم ربط الجذع الرئيسي.",
        tipIq: "سبب فشل ربط external carotid و ethmoidal arteries هو collateral circulation الغزير",
        tipEn: "These ligation measures can be unsuccessful due to collateral circulation."
      },
      {
        id: "sc-embo",
        labelAr: "3. القسطرة والانصمام الانتقائي الفائق Embolization",
        badgeEn: "Catheter-Guided Angiography · Local Clotting",
        duration: 8,
        focus: { cx: 0.83, cy: 0.48, scale: 1.50 },
        highlightTargetId: "t3",
        defaultParam: 88,
        seeIq: "القسم الأيمن يبين القسطرة الدقيقة تصعد داخل الشريان وتصل لنقطة النزف بالضبط لتكوين جلطة موضعية تحفزها اللفائف والمواد.",
        whyIq: "الـ superselective embolization يحدد النقطة النازفة بالـ angiography ويحقن مواد تحفز التجلط موضعياً فلا يتجاوزها الدوران الجانبي.",
        tipIq: "Superselective embolization يجمع: catheter-guided angiography + مواد تحفز التجلط موضعياً",
        tipEn: "Superselective embolization uses catheter-guided angiography + local clotting materials."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      if (st.scenarioIdx === 0) {
        h2.drawFocusAperture(ctx, { x: 0.18, y: 0.52 }, 0.22, 0.44);
        const eca = toPx(0.17, 0.55);
        const eth = toPx(0.19, 0.28);
        h2.drawFixedGuide(ctx, toPx(0.13, 0.55), toPx(0.21, 0.55), "ECA Clip", "#F87171", false);
        h2.drawShockRings(ctx, eca.x, eca.y, t, 36, "#F87171");
        h2.drawShockRings(ctx, eth.x, eth.y, t, 26, "#F87171");
        h2.drawCanvasPill(ctx, eca.x + 18, eca.y - 44, "ECA & Ethmoidal Ligation", "#F87171");
      } else if (st.scenarioIdx === 1) {
        h2.drawFocusAperture(ctx, { x: 0.50, y: 0.50 }, 0.24, 0.44);
        const p1 = [toPx(0.47, 0.66), toPx(0.49, 0.56), toPx(0.55, 0.49), toPx(0.57, 0.42)];
        const p2 = [toPx(0.54, 0.26), toPx(0.55, 0.39), toPx(0.57, 0.48)];
        h2.drawFlowTrack(ctx, p1, t, "#FBBF24", { width: 2.8, pulseCount: 2, showTip: true });
        h2.drawFlowTrack(ctx, p2, t, "#FBBF24", { width: 2.4, pulseCount: 2, dashed: true });
        const bp = toPx(0.52, 0.51);
        h2.drawShockRings(ctx, bp.x, bp.y, t, 36, "#FBBF24");
        h2.drawCanvasPill(ctx, bp.x, bp.y - 44, "Collateral Circulation Bypass!", "#FBBF24");
      } else {
        h2.drawFocusAperture(ctx, { x: 0.83, y: 0.48 }, 0.20, 0.46);
        const pts = [toPx(0.82, 0.78), toPx(0.81, 0.58), toPx(0.83, 0.38), toPx(0.88, 0.31)];
        h2.drawFlowTrack(ctx, pts, t, "#2DD4BF", { width: 3.0, pulseCount: 2, showTip: true });
        const tp = toPx(0.88, 0.31);
        h2.drawShockRings(ctx, tp.x, tp.y, t, 38, "#2DD4BF");
        h2.drawCanvasPill(ctx, tp.x - 24, tp.y - 42, "Angiography + Local Clotting ✓", "#2DD4BF");
      }
    }
  },

  "p6-t1": {
    simId: "p6-resuscitation-sim",
    imageUrl: IMG_IV_HEMORRHAGE,
    supportsXray: false,
    imageAlt: "Two large-bore IV cannulas and dual fluid bags vs penetrating neck trauma great vessel hemorrhage",
    hudTitleAr: "الرقبة النافذة والنزف الداخلي والإنعاش 3:1 ودم O سالب والبول",
    hudBadgeEn: "Neck Trauma · 5 Internal Sites · 2 IVs 3:1 · O-Neg · Urine",
    interactiveParam: {
      labelAr: "كمية الإنعاش الوريدي الأولي (Adult Crystalloid Bolus):",
      minLabel: "0 mL",
      maxLabel: "2000 mL سريع",
      defaultVal: 85,
      formatReadout: (v) => {
        const ml = Math.round(v * 20);
        if (ml >= 1800) return { text: `Adult Bolus: ${ml} mL (3:1) · بول >=0.5 ✓`, tone: "ok" };
        if (ml >= 1000) return { text: `تعويض جزئي ${ml} mL · راقب البول والنبض`, tone: "info" };
        return { text: `نقص سوائل (${ml} mL) · بول <0.5/1/2 تحذير!`, tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.80, y: 0.24 },
      p1: { x: 0.80, y: 0.56 },
      handleLabel: "اسحب جرعة الإنعاش ⇅"
    },
    targets: [
      {
        id: "t1",
        labelAr: "الرقبة والأوعية الكبرى",
        titleEn: "Penetrating Neck Trauma & Great Vessels",
        descIq: "الطعنات النافذة بالرقبة قد تنزف داخلياً دون نزف خارجي وتسبب انتفاخاً سريعاً قاتلاً يخنق المريض.",
        syncKeywords: ["Penetrating neck trauma", "rapid neck swelling"],
        posPct: { x: 24, y: 64 },
        color: "#F87171"
      },
      {
        id: "t2",
        labelAr: "مناطق النزف الداخلي الـ 5",
        titleEn: "5 Major Sites of Internal Hemorrhage",
        descIq: "المناطق الكبرى الخمس للنزف الداخلي بالإصابات المتعددة: الصدر والبطن وخلف الصفاق والحوض والعظام الطويلة.",
        syncKeywords: ["retroperitoneum", "pelvis"],
        posPct: { x: 46, y: 58 },
        color: "#A78BFA"
      },
      {
        id: "t3",
        labelAr: "قسطرتان كبيرتان IVs و 3:1",
        titleEn: "Two Large-Bore IVs & 3:1 Crystalloid",
        descIq: "قسطرتان وريديتان كبيرتان بنسبة 3 مل محلول لكل 1 مل دم و 2000 مل للبالغ أو 20 مل/كغم للطفل.",
        syncKeywords: ["two large-bore", "2000 mL"],
        posPct: { x: 65, y: 69 },
        color: "#2DD4BF"
      },
      {
        id: "t4",
        labelAr: "دم Group O Negative الطارئ",
        titleEn: "Group O Negative Blood in Surgical Shock",
        descIq: "في حالات الصدمة الجراحية الحادة يُعطى دم فصيلة O سالب مباشرة لحين تجهيز الدم المطابق لفصيلة المريض.",
        syncKeywords: ["surgical shock", "group 0 negative"],
        posPct: { x: 86, y: 24 },
        color: "#F87171"
      },
      {
        id: "t5",
        labelAr: "إدرار البول (0.5 / 1 / 2)",
        titleEn: "Urine Output (0.5 / 1 / 2 mL/kg/hr)",
        descIq: "البول مؤشر حساس لنتاج القلب وأقل من 0.5 بالغ أو 1 طفل أو 2 رضيع < سنة يعني نقص تعويض السوائل.",
        syncKeywords: ["Urine output", "0.5 mL/kg"],
        posPct: { x: 86, y: 48 },
        color: "#FBBF24"
      }
    ],
    scenarios: [
      {
        id: "sc-neck",
        labelAr: "1. الرقبة النافذة وانتفاخ الرقبة القاتل",
        badgeEn: "Penetrating Neck · Great Vessels · Airway + Bleed",
        duration: 8,
        focus: { cx: 0.25, cy: 0.64, scale: 1.85 },
        highlightTargetId: "t1",
        defaultParam: 35,
        seeIq: "تكبير على الأوعية العنقية الكبرى لبيان كيف يؤدي تمزقها لانتفاخ سريع قاتل دون خروج دم واضح للخارج.",
        whyIq: "أي مريض لديه انتفاخ بالرقبة أو عدم استقرار هيموديناميكي يجب أن يحصل فوراً على حماية مجرى الهواء وإيقاف النزف.",
        tipIq: "الرقبة النافذة: نزف داخلي من great vessels يسبب rapid neck swelling قاتل -> احمِ الهواء والسيطرة على النزف",
        tipEn: "Penetrating neck trauma: internal great vessel bleed -> fatal rapid neck swelling."
      },
      {
        id: "sc-internal-5",
        labelAr: "2. مناطق النزف الداخلي الخمسة الكبرى",
        badgeEn: "Chest · Abdomen · Retroperitoneum · Pelvis · Long Bones",
        duration: 8,
        focus: { cx: 0.45, cy: 0.56, scale: 1.25 },
        highlightTargetId: "t2",
        defaultParam: 50,
        seeIq: "لوحة الجسم الشاملة تحدد بؤر الاختباء الخمس للنزف الداخلي التي يجب التحقق منها في المصاب متعدد الإصابات.",
        whyIq: "مريض الحوادث قد يفقد لترات من الدم داخل هذه التجاويف الخمسة الصامتة دون جرح نازف بالوجه.",
        tipIq: "المناطق الـ 5 للنزف الداخلي: chest + abdomen + retroperitoneum + pelvis + long bones",
        tipEn: "5 major internal hemorrhage sites: chest, abdomen, retroperitoneum, pelvis, long bones."
      },
      {
        id: "sc-iv-3to1",
        labelAr: "3. قسطرتان كبيرتان ونسبة 3:1 (2000 mL / 20 mL/kg)",
        badgeEn: "2 Large-Bore IVs · 3:1 Crystalloid · Bolus",
        duration: 8,
        focus: { cx: 0.75, cy: 0.50, scale: 1.88 },
        highlightTargetId: "t3",
        defaultParam: 92,
        seeIq: "تكبير على الساعد مع قسطرتين وريديتين كبيرتين متصلتين بكيسي المحاليل لتمرير جرعة الإنعاش السريعة.",
        whyIq: "نعوض المحلول البلوري بنسبة 3 مل لكل 1 مل دم مفقود وبجرعة بدئية سريعة 2000 mL للبالغ أو 20 mL/kg للطفل.",
        tipIq: "أرقام ذهبية: 2 large-bore IVs | نسبة 3:1 crystalloid:blood | بالغ 2000 mL | طفل 20 mL/kg",
        tipEn: "2 large-bore peripheral IVs; 3 mL crystalloid : 1 mL blood; 2000 mL adult (20 mL/kg child)."
      },
      {
        id: "sc-oneg",
        labelAr: "4. الصدمة الجراحية ونقل دم Group O Negative",
        badgeEn: "Surgical Shock · Group O Negative Transfusion",
        duration: 8,
        focus: { cx: 0.80, cy: 0.36, scale: 1.75 },
        highlightTargetId: "t4",
        defaultParam: 80,
        seeIq: "التركيز على أكياس الحقن السريع في حالات الصدمة الجراحية الشديدة عند حاجة المريض لتعويض دموي عاجل.",
        whyIq: "في حالات surgical shock الشديدة نعطي دم فصيلة O negative فوراً ريثما يتوفر الدم المطابق حسب استجابة المريض.",
        tipIq: "بالصدمة الجراحية الحرجة نستخدم group 0 negative blood لحين توفر type-specific blood",
        tipEn: "In surgical shock, group O negative blood can be used until type-specific blood is ready."
      },
      {
        id: "sc-urine",
        labelAr: "5. إدرار البول كمؤشر لنتاج القلب (0.5 / 1 / 2)",
        badgeEn: "Urinary Catheter · <0.5 Adult / <1 Child / <2 Infant",
        duration: 8,
        focus: { cx: 0.78, cy: 0.54, scale: 1.50 },
        highlightTargetId: "t5",
        defaultParam: 40,
        seeIq: "مقياس التروية السريري يوضح الحدود الدنيا لإدرار البول التي تفصل بين الإنعاش الكافي ونقص السوائل.",
        whyIq: "إدرار البول مؤشر حساس لنتاج القلب لذا نركب قسطرة بولية للجميع وإذا هبط تحت 0.5 بالغ أو 1 طفل أو 2 رضيع يعني السوائل غير كافية.",
        tipIq: "أرقام البول بالساعة: أقل من 0.5 mL/kg بالغ | أقل من 1 طفل | أقل من 2 رضيع < 1 سنة",
        tipEn: "Urine <0.5 (adult) / <1 (child) / <2 (<1 yr) mL/kg/hr = inadequate fluid replacement."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      const f = st.paramVal / 100;
      const col = f >= 0.75 ? "#2DD4BF" : f >= 0.45 ? "#FBBF24" : "#F87171";
      if (st.scenarioIdx === 0) {
        h2.drawFocusAperture(ctx, { x: 0.24, y: 0.64 }, 0.22, 0.38);
        const nk = toPx(0.24, 0.64);
        h2.drawShockRings(ctx, nk.x, nk.y, t, 46, "#F87171");
        h2.drawCanvasPill(ctx, nk.x + 28, nk.y - 40, "Fatal Neck Swelling -> Airway + Control!", "#F87171");
      } else if (st.scenarioIdx === 1) {
        h2.drawFocusAperture(ctx, { x: 0.45, y: 0.56 }, 0.28, 0.34);
        const mid = toPx(0.46, 0.58);
        h2.drawShockRings(ctx, mid.x, mid.y, t, 48, "#A78BFA");
        h2.drawCanvasPill(ctx, mid.x, mid.y - 44, "Chest · Abd · Retroperit · Pelvis · Long Bones", "#A78BFA");
      } else if (st.scenarioIdx === 2) {
        h2.drawFocusAperture(ctx, { x: 0.75, y: 0.50 }, 0.26, 0.34);
        h2.drawFlowTrack(ctx, [toPx(0.81, 0.34), toPx(0.79, 0.62), toPx(0.65, 0.65)], t, col, { width: 3, pulseCount: 2, showTip: true });
        h2.drawFlowTrack(ctx, [toPx(0.91, 0.34), toPx(0.88, 0.66), toPx(0.65, 0.74)], t, col, { width: 3, pulseCount: 2, showTip: true });
        const bp = toPx(0.72, 0.44);
        h2.drawCanvasPill(ctx, bp.x, bp.y, `Bolus ${Math.round(f * 2000)} mL (3:1)`, col);
      } else if (st.scenarioIdx === 3) {
        h2.drawFocusAperture(ctx, { x: 0.85, y: 0.28 }, 0.22, 0.36);
        const bg = toPx(0.86, 0.24);
        h2.drawFlowTrack(ctx, [bg, toPx(0.82, 0.52), toPx(0.65, 0.69)], t, "#F87171", { width: 3, pulseCount: 2, showTip: true });
        h2.drawShockRings(ctx, bg.x, bg.y, t, 38, "#F87171");
        h2.drawCanvasPill(ctx, bg.x - 42, bg.y + 38, "Group O Negative Blood (Shock)", "#F87171");
      } else {
        h2.drawFocusAperture(ctx, { x: 0.80, y: 0.50 }, 0.26, 0.34);
        const ur = toPx(0.86, 0.48);
        h2.drawShockRings(ctx, ur.x, ur.y, t, 40, "#FBBF24");
        h2.drawCanvasPill(ctx, ur.x - 46, ur.y - 36, "Urine <0.5 Adult | <1 Child | <2 Infant", "#FBBF24");
      }
    }
  },

  "p6-t2": {
    simId: "p6-avpu-pupil-sim",
    imageUrl: IMG_PUPIL_NEURO,
    supportsXray: false,
    imageAlt: "Neuro-ophthalmic penlight examination showing optic nerve, Edinger-Westphal nuclei, and direct/consensual pupil reflex",
    hudTitleAr: "تقييم العجز العصبي السريع (AVPU) وفحص الحدقتين",
    hudBadgeEn: "D: AVPU Scale · Direct & Consensual Pupil · Repeat Exam",
    interactiveParam: {
      labelAr: "درجة استجابة المصاب على مقياس AVPU:",
      minLabel: "A واعي",
      maxLabel: "U لا يستجيب",
      defaultVal: 18,
      formatReadout: (v) => {
        if (v < 25) return { text: "A: Alert (صاحي ومدرك) ✓", tone: "ok" };
        if (v < 50) return { text: "V: Voice (يرد للأمر الكلامي)", tone: "info" };
        if (v < 75) return { text: "P: Painful Stimuli (يرد للألم فقط)", tone: "warn" };
        return { text: "U: Unresponsive (عديم الاستجابة!)", tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.14, y: 0.48 },
      p1: { x: 0.62, y: 0.48 },
      handleLabel: "اسحب درجة AVPU ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "الاستجابة التوافقية (العين الأخرى)",
        titleEn: "Direct & Consensual Pupillary Reaction",
        descIq: "فحص تفاعل الحدقة للضوء مباشرة في نفس العين وتوافقياً في العين المقابلة مع التوثيق والتكرار.",
        syncKeywords: ["pupil reaction", "directly and consensually"],
        posPct: { x: 57, y: 76 },
        color: "#FBBF24"
      },
      {
        id: "t2",
        labelAr: "فحص العين المباشر و AVPU",
        titleEn: "AVPU: Alert, Voice, Painful, Unresponsive",
        descIq: "تقييم سريع من 4 نقاط يحدد درجة الوعي المبدئية مع تسليط الضوء المباشر على الحدقة.",
        syncKeywords: ["four-point AVPU", "Unresponsive"],
        posPct: { x: 23, y: 51 },
        color: "#2DD4BF"
      },
      {
        id: "t3",
        labelAr: "جذع الدماغ والتكرار الدوري",
        titleEn: "Brainstem Nuclei & Repeated Exam",
        descIq: "تُعاد فحوصات الحدقة والوعي بانتظام على مسار جذع الدماغ لحين استقرار المصاب.",
        syncKeywords: ["until the patient is stable", "degree of head injury"],
        posPct: { x: 82, y: 28 },
        color: "#38BDF8"
      }
    ],
    scenarios: [
      {
        id: "sc-avpu",
        labelAr: "1. مقياس النقاط الأربع AVPU (من A إلى U)",
        badgeEn: "A: Alert · V: Voice · P: Pain · U: Unresponsive",
        duration: 8,
        focus: { cx: 0.48, cy: 0.54, scale: 1.05 },
        highlightTargetId: "t2",
        defaultParam: 15,
        seeIq: "نظرة شاملة للمسار العصبي ومستويات الوعي الأربع عند المريض من اليقظة التامة حتى فقدان الاستجابة.",
        whyIq: "في المسح الأولي D نحتاج أداة سريعة بالثواني لتصنيف الوعي (Alert / Voice / Painful / Unresponsive) قبل جدول غلاسكو التفصيلي.",
        tipIq: "AVPU = A: Alert | V: Voice | P: Painful stimuli | U: Unresponsive",
        tipEn: "Four-point AVPU scale: Alert, Voice, Painful stimuli, Unresponsive."
      },
      {
        id: "sc-pupil-light",
        labelAr: "2. الفحص الضوئي المباشر Direct والتوافقي Consensual",
        badgeEn: "Direct & Consensual Pupillary Light Reflex",
        duration: 8,
        focus: { cx: 0.45, cy: 0.58, scale: 1.26 },
        highlightTargetId: "t1",
        defaultParam: 55,
        seeIq: "تسليط الضوء على العين الأولى فتنتقل الإشارة لجذع الدماغ لتتقبض العين نفسها مباشرة والعيـن المقابلة توافقياً.",
        whyIq: "دمج مقياس AVPU مع فحص الحدقتين للضوء يمنحنا تقييماً فورياً ودقيقاً لشدة إصابة الرأس.",
        tipIq: "دمج AVPU مع فحص الحدقة للضوء يعطينا rapid assessment of the degree of head injury",
        tipEn: "AVPU coupled with pupil reaction allows rapid assessment of degree of head injury."
      },
      {
        id: "sc-serial-doc",
        labelAr: "3. التوثيق المبكر وتكرار الفحص حتى الاستقرار",
        badgeEn: "Document & Repeatedly Examine Until Stable",
        duration: 8,
        focus: { cx: 0.72, cy: 0.38, scale: 1.32 },
        highlightTargetId: "t3",
        defaultParam: 82,
        seeIq: "التركيز على أنوية جذع الدماغ مع حلقة المراقبة المتكررة لرصد أي تغير متأخر في تفاعل الحدقتين.",
        whyIq: "الفحص الواحد غير كافٍ لأن النزف الدماغي قد يتطور تدريجياً لذا يجب توثيق استجابة الحدقة وتكرار فحصها حتى يستقر المريض.",
        tipIq: "الوصية السريرية: Document pupillary response + repeatedly examine حتى يستقر المريض",
        tipEn: "Documenting & repeatedly examining pupillary response until patient is stable are important."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      const eye1 = toPx(0.23, 0.51);
      const brain = toPx(0.82, 0.28);
      const eye2 = toPx(0.57, 0.76);
      const idx = Math.min(3, Math.floor(st.paramVal / 25));
      const tags = ["A: Alert ✓", "V: Responds to Voice", "P: Painful Stimuli", "U: Unresponsive!"];
      const cols = ["#2DD4BF", "#38BDF8", "#FBBF24", "#F87171"];
      if (st.scenarioIdx === 0) {
        h2.drawFocusAperture(ctx, { x: 0.48, y: 0.54 }, 0.34, 0.30);
        h2.drawFlowTrack(ctx, [toPx(0.08, 0.51), eye1, toPx(0.60, 0.38), brain], t, cols[idx], { width: 2.5, pulseCount: 2, showTip: true });
        h2.drawCanvasPill(ctx, eye1.x + 28, eye1.y - 44, tags[idx], cols[idx]);
      } else if (st.scenarioIdx === 1) {
        h2.drawFocusAperture(ctx, { x: 0.45, y: 0.58 }, 0.30, 0.34);
        h2.drawFlowTrack(ctx, [toPx(0.08, 0.51), eye1, toPx(0.60, 0.38), brain], t, "#FBBF24", { width: 2.6, pulseCount: 2, showTip: true });
        h2.drawFlowTrack(ctx, [brain, toPx(0.68, 0.56), eye2], t, "#2DD4BF", { width: 2.4, pulseCount: 2, showTip: true });
        h2.drawShockRings(ctx, eye1.x, eye1.y, t, 30, "#FBBF24");
        h2.drawShockRings(ctx, eye2.x, eye2.y, t, 34, "#2DD4BF");
        h2.drawCanvasPill(ctx, eye2.x, eye2.y - 40, "Direct + Consensual Reflex", "#2DD4BF");
      } else {
        h2.drawFocusAperture(ctx, { x: 0.76, y: 0.34 }, 0.24, 0.36);
        h2.drawOrbitPath(ctx, brain.x, brain.y, 44, 34, t, { color: "#38BDF8", showCursor: true });
        h2.drawShockRings(ctx, brain.x, brain.y, t, 40, "#38BDF8");
        h2.drawCanvasPill(ctx, brain.x - 42, brain.y + 46, "Document & Repeat Until Stable", "#38BDF8");
      }
    }
  },

  "p7-t1": {
    simId: "p7-pupil-gcs-sim",
    imageUrl: IMG_PUPIL_NEURO,
    supportsXray: false,
    imageAlt: "Zoomed neuro-ophthalmic pathway highlighting optic nerve CN II and oculomotor nerve CN III compression under high ICP",
    hudTitleAr: "توسع الحدقة المماثل للجهة ومبادئ مقياس غلاسكو GCS",
    hudBadgeEn: "Ipsilateral Pupil (3 Causes) · High ICP · Exclude Mimics · GCS < 8",
    interactiveParam: {
      labelAr: "درجة الضغط داخل القحف ومقياس غلاسكو (GCS Level):",
      minLabel: "GCS 3 غيبوبة/توسع",
      maxLabel: "GCS 15 واعي",
      defaultVal: 28,
      formatReadout: (v) => {
        const gcs = Math.round(3 + (v / 100) * 12);
        if (gcs < 8) return { text: `GCS = ${gcs} (<8): عاجز عن حماية مجرى الهواء!`, tone: "warn" };
        if (gcs < 13) return { text: `GCS = ${gcs}: اضطراب متوسط راقب الحدقة`, tone: "info" };
        return { text: `GCS = ${gcs} (واعي ومدرك) ✓`, tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.46, y: 0.24 },
      p1: { x: 0.82, y: 0.24 },
      handleLabel: "اسحب درجة GCS ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "إصابة مباشرة للعين",
        titleEn: "1. Direct Injury to the Eye",
        descIq: "أول سبب لتوسع الحدقة في نفس الجهة هو إصابة مباشرة في مقلة العين وعضلات القزحية.",
        syncKeywords: ["Direct injury to the eye", "Ipsilateral"],
        posPct: { x: 31, y: 51 },
        color: "#FBBF24"
      },
      {
        id: "t2",
        labelAr: "العصب البصري (CN II)",
        titleEn: "2. Optic Nerve Damage",
        descIq: "ثاني سبب هو أذية العصب البصري الذي يعطل الإحساس الوارد للضوء.",
        syncKeywords: ["Optic nerve damage"],
        posPct: { x: 49, y: 47 },
        color: "#38BDF8"
      },
      {
        id: "t3",
        labelAr: "ضغط العصب الثالث و ICP",
        titleEn: "3. Oculomotor Compression & High ICP",
        descIq: "ثالث سبب هو انضغاط العصب المحرك للعين CN III نتيجة ارتفاع الضغط داخل الجمجمة خاصة مع هبوط الوعي.",
        syncKeywords: ["Oculomotor nerve compression", "intracranial pressure"],
        posPct: { x: 74, y: 54 },
        color: "#F87171"
      },
      {
        id: "t4",
        labelAr: "استبعاد المقلدات وحد GCS < 8",
        titleEn: "GCS 3-15, Exclusions & <8 Airway Rule",
        descIq: "يجب استبعاد هبوط السكر والكحول والمخدرات والدرجة بين 3 و 15 ومن يقل عن 8 لا يحمي مجرى هوائه.",
        syncKeywords: ["hypoglycaemia", "less than 8"],
        posPct: { x: 82, y: 28 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-ipsi-3",
        labelAr: "1. الأسباب الـ 3 لتوسع الحدقة المماثل للجهة",
        badgeEn: "Direct Eye · Optic Nerve · Oculomotor Compression",
        duration: 8,
        focus: { cx: 0.50, cy: 0.50, scale: 1.24 },
        highlightTargetId: "t1",
        defaultParam: 45,
        seeIq: "تحديد النقاط التشريحية الثلاث على طول المسار البصري: مقلة العين ثم العصب البصري ثم العصب المحرك للعين CN III.",
        whyIq: "توسع الحدقة في نفس جهة الصدمة يحدث إما من ضربة مباشرة للعين أو قطع العصب البصري أو انضغاط العصب الثالث.",
        tipIq: "أسباب توسع الحدقة بنفس الجهة: Direct eye injury + Optic nerve damage + Oculomotor compression",
        tipEn: "Ipsilateral dilating pupil: direct eye injury, optic nerve damage, or oculomotor compression."
      },
      {
        id: "sc-icp",
        labelAr: "2. علامة ارتفاع ICP وهبوط مستوى الوعي",
        badgeEn: "Increased Intracranial Pressure + Decreased Consciousness",
        duration: 8,
        focus: { cx: 0.70, cy: 0.48, scale: 1.48 },
        highlightTargetId: "t3",
        defaultParam: 22,
        seeIq: "تركيز الكاميرا على جذع الدماغ وخروج العصب الثالث CN III مع نبضات حمراء تحاكي انضغاطه بالضغط المرتفع.",
        whyIq: "عندما يترافق توسع الحدقة مع هبوط مستوى الوعي فهذا إنذار لارتفاع الضغط داخل القحف (ICP) وانفتاق دماغي وشيك.",
        tipIq: "توسع الحدقة + هبوط الوعي = علامة increased intracranial pressure تستدعي تدخلاً عصبياً فوراً",
        tipEn: "May signal increased intracranial pressure especially combined with decreased consciousness."
      },
      {
        id: "sc-mimics",
        labelAr: "3. مبدأ GCS الموضوعي واستبعاد المقلدات الثلاثة",
        badgeEn: "Objective Evaluation · Exclude Hypoglycaemia/Alcohol/Drugs",
        duration: 8,
        focus: { cx: 0.68, cy: 0.36, scale: 1.32 },
        highlightTargetId: "t4",
        defaultParam: 60,
        seeIq: "مراقبة جذع الدماغ والمقياس المتكرر الذي يتابع تحسن المريض أو تدهوره بموضوعية بعيداً عن الأسباب الاستقلابية.",
        whyIq: "يجب دائماً استبعاد هبوط السكر والكحول وتعاطي المخدرات لأنها تغيّر الوعي وتقلد إصابات الرأس.",
        tipIq: "مقلدات الوعي التي يجب استبعادها: hypoglycaemia و alcohol و drug abuse",
        tipEn: "Reliable objective serial assessment; hypoglycaemia, alcohol & drug abuse must be excluded."
      },
      {
        id: "sc-gcs-8",
        labelAr: "4. حدود مقياس GCS (3–15) وعتبة الخطر < 8",
        badgeEn: "Total Score 3 to 15 · GCS < 8 Unable to Protect Airway",
        duration: 8,
        focus: { cx: 0.58, cy: 0.44, scale: 1.25 },
        highlightTargetId: "t4",
        defaultParam: 26,
        seeIq: "شريط درجة غلاسكو من 3 (غيبوبة عميقة) حتى 15 (يقظة تامة) مع وميض تحذير فوري تحت عتبة 8.",
        whyIq: "أي مصاب درجته في GCS أقل من 8 يفقد السيطرة على منعكسات الحماية ويُعتبر عاجزاً عن حماية مجرى هوائه.",
        tipIq: "رقم امتحان مقدس: أقل درجة 3 وأعلى 15 وأي GCS < 8 عاجز عن حماية مجرى الهواء",
        tipEn: "Score 3 (unresponsive) to 15 (fully alert); GCS < 8 unable to protect their airway."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      const gcs = Math.round(3 + (st.paramVal / 100) * 12);
      const col = gcs < 8 ? "#F87171" : gcs < 13 ? "#FBBF24" : "#2DD4BF";
      const eye = toPx(0.31, 0.51);
      const cn2 = toPx(0.49, 0.47);
      const cn3 = toPx(0.74, 0.54);
      const brain = toPx(0.82, 0.28);
      if (st.scenarioIdx === 0) {
        h2.drawFocusAperture(ctx, { x: 0.50, y: 0.50 }, 0.28, 0.34);
        h2.drawFlowTrack(ctx, [eye, cn2, cn3], t, "#FBBF24", { width: 2.8, pulseCount: 2, showTip: true });
        h2.drawShockRings(ctx, eye.x, eye.y, t, 30, "#FBBF24");
        h2.drawShockRings(ctx, cn2.x, cn2.y, t, 30, "#38BDF8");
        h2.drawShockRings(ctx, cn3.x, cn3.y, t, 32, "#F87171");
        h2.drawCanvasPill(ctx, cn2.x, cn2.y - 44, "1. Eye | 2. Optic N. | 3. CN III", "#FBBF24");
      } else if (st.scenarioIdx === 1) {
        h2.drawFocusAperture(ctx, { x: 0.72, y: 0.50 }, 0.22, 0.38);
        h2.drawFlowTrack(ctx, [brain, cn3], t, "#F87171", { width: 3.0, pulseCount: 2, showTip: true });
        h2.drawShockRings(ctx, cn3.x, cn3.y, t, 46, "#F87171");
        h2.drawCanvasPill(ctx, cn3.x - 20, cn3.y - 44, "High ICP -> CN III Compression!", "#F87171");
      } else if (st.scenarioIdx === 2) {
        h2.drawFocusAperture(ctx, { x: 0.74, y: 0.34 }, 0.24, 0.34);
        h2.drawOrbitPath(ctx, brain.x, brain.y, 44, 34, t, { color: "#2DD4BF", showCursor: true });
        h2.drawCanvasPill(ctx, brain.x - 44, brain.y + 46, "Exclude: Hypoglycaemia / Alcohol / Drugs", "#2DD4BF");
      } else {
        h2.drawFocusAperture(ctx, { x: 0.62, y: 0.42 }, 0.26, 0.34);
        h2.drawFlowTrack(ctx, [cn3, cn2], t, col, { width: 2.8, pulseCount: 2, showTip: true });
        if (gcs < 8) h2.drawShockRings(ctx, cn3.x, cn3.y, t, 46, "#F87171");
        h2.drawCanvasPill(ctx, toPx(0.64, 0.16).x, toPx(0.64, 0.16).y, `GCS ${gcs}/15 ${gcs < 8 ? "(<8 Airway Unprotected!)" : "✓"}`, col);
      }
    }
  },

  "p7-t2": {
    simId: "p7-gcs-table-sim",
    imageUrl: IMG_CSPINE_CLINICAL,
    supportsXray: false,
    imageAlt: "Clinical neurological examination of eyes, verbal response, and motor posture for GCS scoring",
    hudTitleAr: "جدول مقياس غلاسكو الكامل (Eyes 4 + Verbal 5/T + Motor 6)",
    hudBadgeEn: "E(4-1) + V(5-1 / T) + M(6-1) · Decorticate 3 vs Decerebrate 2",
    interactiveParam: {
      labelAr: "محاكاة المحور الحركي والدرجة الكلية (Motor Response):",
      minLabel: "1 لا حركة",
      maxLabel: "6 يطيع الأوامر",
      defaultVal: 42,
      formatReadout: (v) => {
        const m = Math.max(1, Math.min(6, Math.round(1 + (v / 100) * 5)));
        const names = [
          "",
          "M1: No motor response",
          "M2: Extension (Decerebrate) ⚠️",
          "M3: Abnormal flexion (Decorticate) ⚠️",
          "M4: Withdrawal / flexion",
          "M5: Localises to pain ✓",
          "M6: Obeys commands ✓"
        ];
        const tone = m <= 3 ? "warn" : m === 4 ? "info" : "ok";
        return { text: names[m], tone };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.48, y: 0.72 },
      p1: { x: 0.86, y: 0.72 },
      handleLabel: "اسحب الاستجابة الحركية ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "فتح العينين (Eyes 4–1)",
        titleEn: "Eyes Open (4 to 1)",
        descIq: "تلقائياً 4 ثم للأمر الكلامي 3 ثم للمنبه المؤلم 2 ولا يفتح 1.",
        syncKeywords: ["Eyes open", "Spontaneously"],
        posPct: { x: 52, y: 49 },
        color: "#38BDF8"
      },
      {
        id: "t2",
        labelAr: "الكلام والتنبيب (Verbal 5–1 / T)",
        titleEn: "Verbal Response (5 to 1 or T)",
        descIq: "طبيعي مدرك 5 ثم مشوش 4 ثم كلمات غير مناسبة 3 ثم أصوات فقط 2 ثم لا صوت 1 والمريض المنبّب يُرمز له T.",
        syncKeywords: ["Normal oriented", "Intubated patient"],
        posPct: { x: 54, y: 56 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "الحركة العليا (Obeys 6–4)",
        titleEn: "Motor Upper Scores (6, 5, 4)",
        descIq: "يطيع الأوامر 6 ويحدد موضع الألم 5 ويسحب الطرف بالانثناء عن الألم 4.",
        syncKeywords: ["Obeys commands", "Localises to pain"],
        posPct: { x: 64, y: 74 },
        color: "#2DD4BF"
      },
      {
        id: "t4",
        labelAr: "الوضعيات الخطرة (M3 vs M2)",
        titleEn: "Decorticate (3) vs Decerebrate (2)",
        descIq: "الثني غير الطبيعي Decorticate ياخذ 3 والتمدد للخارج Decerebrate ياخذ 2 ولا استجابة 1.",
        syncKeywords: ["decorticate", "decerebrate"],
        posPct: { x: 75, y: 74 },
        color: "#F472B6"
      }
    ],
    scenarios: [
      {
        id: "sc-eyes",
        labelAr: "1. محور فتح العينين (Eyes: 4 -> 1)",
        badgeEn: "E4 Spontaneously · E3 Verbal · E2 Pain · E1 None",
        duration: 8,
        focus: { cx: 0.52, cy: 0.49, scale: 1.48 },
        highlightTargetId: "t1",
        defaultParam: 85,
        seeIq: "التركيز على جفون العين لتصنيف الفتح: تلقائياً 4 ثم للأمر الصوتي 3 ثم للألم 2 وعدم الفتح 1.",
        whyIq: "تقييم العين هو أسرع مؤشر يقظة قشرية ولا ينخفض إلا بوجود تثبيط عصبي حقيقي أو تورم جفني شديد.",
        tipIq: "جدول Eyes: Spontaneously 4 | Verbal command 3 | Painful stimulus 2 | Do not open 1",
        tipEn: "Eyes open: Spontaneously (4), Verbal command (3), Painful stimulus (2), None (1)."
      },
      {
        id: "sc-verbal",
        labelAr: "2. محور الكلام (Verbal: 5 -> 1 ورمز T للمنبّب)",
        badgeEn: "V5 Oriented · V4 Confused · V3 Words · V2 Sounds · T",
        duration: 8,
        focus: { cx: 0.54, cy: 0.56, scale: 1.44 },
        highlightTargetId: "t2",
        defaultParam: 70,
        seeIq: "التركيز على الفم والمجرى العلوي لاختبار التوجه الكلامي أو وجود أنبوب التنبيب الرغامي.",
        whyIq: "يتدرج الكلام من محادثة مدركة (5) إلى تشوش (4) فكلمات غير مناسبة (3) فأصوات (2) فصمت (1) وإذا كان منبّباً يُكتب T.",
        tipIq: "مصيدة امتحان مؤكدة: Intubated patient ياخذ الرمز T وليس 1 في محور Verbal",
        tipEn: "Verbal: 5 Oriented, 4 Confused, 3 Inappropriate words, 2 Sounds, 1 None, Intubated = T."
      },
      {
        id: "sc-motor-high",
        labelAr: "3. المحور الحركي الجيد (M6 يطيع -> M4 يسحب)",
        badgeEn: "M6 Obeys · M5 Localises · M4 Withdrawal",
        duration: 8,
        focus: { cx: 0.64, cy: 0.72, scale: 1.28 },
        highlightTargetId: "t3",
        defaultParam: 92,
        seeIq: "متابعة استجابة اليد والذراع للأمر الصوتي أو تحديد نقطة الألم أو سحبها بعيداً عن المنبه.",
        whyIq: "إطاعة الأوامر (6) وتحديد مكان الألم (5) تعنيان بقاء المسارات القشرية السليمة مقارنة بسحب الطرف العشوائي (4).",
        tipIq: "أعلى ثلاث درجات حركة: Obeys commands (6) ثم Localises to pain (5) ثم Withdrawal (4)",
        tipEn: "Motor: Obeys commands (6), Localises to pain (5), Withdrawal/flexion (4)."
      },
      {
        id: "sc-postures",
        labelAr: "4. الوضعيات الخطرة: Decorticate (3) vs Decerebrate (2)",
        badgeEn: "M3 Abnormal Flexion · M2 Extension · M1 None",
        duration: 8,
        focus: { cx: 0.72, cy: 0.72, scale: 1.32 },
        highlightTargetId: "t4",
        defaultParam: 34,
        seeIq: "مراقبة الأطراف أثناء الوضعيات المرضية القشرية (ثني للداخل M3) مقابل جذع الدماغ (تمدد للخارج M2).",
        whyIq: "الثني غير الطبيعي Decorticate ياخذ 3 أما التمدد Decerebrate فياخذ 2 وهو أشد خطورة ويشير لأذية أعمق بجذع الدماغ قبل انعدام الحركة (1).",
        tipIq: "احفظها: Abnormal flexion (decorticate) = 3 | Extension (decerebrate) = 2 | No response = 1",
        tipEn: "Abnormal flexion (decorticate) = 3; Extension (decerebrate) = 2; No response = 1."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      const m = Math.max(1, Math.min(6, Math.round(1 + (st.paramVal / 100) * 5)));
      const col = st.scenarioIdx === 0 ? "#38BDF8" : st.scenarioIdx === 1 ? "#FBBF24" : m <= 3 ? "#F87171" : "#2DD4BF";
      // GCS Matrix Card on Left
      const cardX = 16;
      const cardY = 56;
      const cardW = Math.min(228, vw * 0.35);
      const cardH = 128;
      ctx.save();
      ctx.fillStyle = "rgba(6, 15, 30, 0.88)";
      ctx.strokeStyle = col;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(cardX, cardY, cardW, cardH, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#F8FAFC";
      ctx.font = '700 11px "IBM Plex Mono", sans-serif';
      ctx.textAlign = "left";
      ctx.fillText(`GCS MATRIX (E + V + M)`, cardX + 12, cardY + 20);
      ctx.fillStyle = st.scenarioIdx === 0 ? "#38BDF8" : "#94A3B8";
      ctx.fillText(`Eyes (E): 4 Spont  -> 1 None`, cardX + 12, cardY + 42);
      ctx.fillStyle = st.scenarioIdx === 1 ? "#FBBF24" : "#94A3B8";
      ctx.fillText(`Verbal (V): 5 Orien -> 1 / T`, cardX + 12, cardY + 62);
      ctx.fillStyle = st.scenarioIdx >= 2 ? col : "#94A3B8";
      ctx.fillText(`Motor (M): Active M${m} / 6`, cardX + 12, cardY + 84);
      ctx.fillStyle = "#CBD5E1";
      ctx.font = '600 10px "IBM Plex Mono", sans-serif';
      ctx.fillText(`M3 Decorticate | M2 Decerebrate`, cardX + 12, cardY + 106);
      ctx.restore();

      if (st.scenarioIdx === 0) {
        const eye = toPx(0.52, 0.49);
        h2.drawFocusAperture(ctx, { x: 0.52, y: 0.49 }, 0.20, 0.36);
        h2.drawShockRings(ctx, eye.x, eye.y, t, 36, "#38BDF8");
        h2.drawCanvasPill(ctx, eye.x + 28, eye.y - 36, "Eyes: 4 Spont -> 3 Verbal -> 2 Pain -> 1", "#38BDF8");
      } else if (st.scenarioIdx === 1) {
        const verb = toPx(0.54, 0.56);
        h2.drawFocusAperture(ctx, { x: 0.54, y: 0.56 }, 0.22, 0.36);
        h2.drawShockRings(ctx, verb.x, verb.y, t, 36, "#FBBF24");
        h2.drawCanvasPill(ctx, verb.x + 28, verb.y + 38, "Verbal 5-1 (Intubated = T)", "#FBBF24");
      } else {
        const arm = toPx(st.scenarioIdx === 2 ? 0.64 : 0.74, 0.74);
        h2.drawFocusAperture(ctx, { x: 0.66, y: 0.72 }, 0.26, 0.34);
        if (m <= 3) h2.drawShockRings(ctx, arm.x, arm.y, t, 44, col);
        h2.drawCanvasPill(ctx, arm.x, arm.y - 42, m === 3 ? "Decorticate Flexion (M3)" : m === 2 ? "Decerebrate Extension (M2)" : `Motor Score M${m}`, col);
      }
    }
  },

  "p8-t1": {
    simId: "p8-exposure-vision-sim",
    imageUrl: IMG_EXPOSURE_VISION4,
    supportsXray: false,
    imageAlt: "6-vignette unified dark-navy clinical illustration showing warm Exposure with Logroll back inspection, head-to-toe secondary survey, retrobulbar hemorrhage with proptosis, traumatic optic neuropathy, open vs closed globe injuries, and eyelid integrity loss with pupil light check",
    hudTitleAr: "التعريض الدافئ Logroll والمسح الثانوي وإصابات البصر الأربعة",
    hudBadgeEn: "Warm Exposure + Logroll · Head-to-Toe · 4 Vision Threats",
    interactiveParam: {
      labelAr: "الانتقال عبر التعريض والمسح الثانوي وتقييم العين المهددة (Assessment):",
      minLabel: "تعريض Logroll",
      maxLabel: "نزف الحجاج والبصر",
      defaultVal: 82,
      formatReadout: (v) => {
        if (v >= 72) return { text: "Retrobulbar Hemorrhage: خطر جحوظ وضغط بصري!", tone: "warn" };
        if (v >= 45) return { text: "فحص: Vision + Pupil + Proptosis + Eyelid", tone: "info" };
        return { text: "تعريض دافئ + Logroll + مسح ثانوي من الرأس للقدم ✓", tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.16, y: 0.50 },
      p1: { x: 0.84, y: 0.50 },
      handleLabel: "اسحب مراحل Exposure والبصر ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "التعريض الدافئ ومناورة Logroll",
        titleEn: "Warm Environment & Logroll Back Exam",
        descIq: "تجريد كامل للمصاب في بيئة دافئة ومحمية وفحص الظهر بمناورة الدحرجة Logroll لكشف المناطق المخفية.",
        syncKeywords: ["warm", "logroll"],
        posPct: { x: 18, y: 28 },
        color: "#2DD4BF"
      },
      {
        id: "t2",
        labelAr: "المسح الثانوي (Head-to-Toe + GCS)",
        titleEn: "Secondary Survey: Head-to-Toe + Pupils + GCS",
        descIq: "إعادة تقييم منتظمة من الرأس للقدم لكل الأجهزة وبعد الاستقرار دمج تفاعل الحدقة ومقياس غلاسكو.",
        syncKeywords: ["head-to-toe", "Glasgow Coma Scale"],
        posPct: { x: 50, y: 27 },
        color: "#38BDF8"
      },
      {
        id: "t3",
        labelAr: "متلازمة الحجاج والنزف خلف المقلة",
        titleEn: "Orbital Compartment Syndrome & Retrobulbar Hemorrhage",
        descIq: "النزف خلف المقلة يرفع الضغط الحجاجي ويدفع العين للأمام مسبباً جحوظاً proptosis ويهدد العصب البصري.",
        syncKeywords: ["Orbital compartment", "retrobulbar hemorrhage"],
        posPct: { x: 84, y: 31 },
        color: "#F87171"
      },
      {
        id: "t4",
        labelAr: "اعتلال العصب البصري الرضحي",
        titleEn: "Traumatic Optic Neuropathy",
        descIq: "تضرر العصب البصري داخل القناة البصرية يضعف النظر وتفاعل الحدقة.",
        syncKeywords: ["Traumatic optic neuropathy"],
        posPct: { x: 21, y: 74 },
        color: "#FBBF24"
      },
      {
        id: "t5",
        labelAr: "إصابات المقلة المفتوحة والمغلقة",
        titleEn: "Open & Closed Globe Injuries",
        descIq: "تمزق جدار الصلبة في الإصابة المفتوحة أو رض داخلي في الإصابة المغلقة.",
        syncKeywords: ["Open and closed globe injuries"],
        posPct: { x: 51, y: 73 },
        color: "#A78BFA"
      },
      {
        id: "t6",
        labelAr: "سلامة الجفن وفحص العين الأربعة",
        titleEn: "Loss of Eyelid Integrity & 4-Point Assessment",
        descIq: "فقدان سلامة الجفن مع فحص النظر بكل عين وحجم الحدقة وضوئها والجحوظ proptosis.",
        syncKeywords: ["Loss of eyelid integrity", "pupil size"],
        posPct: { x: 81, y: 74 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-exposure",
        labelAr: "1. التعريض الدافئ ومناورة Logroll للظهر",
        badgeEn: "Warm Environment · Full Exposure · Logroll Back Exam",
        duration: 8,
        focus: { cx: 0.19, cy: 0.27, scale: 1.56 },
        highlightTargetId: "t1",
        defaultParam: 14,
        seeIq: "القسم العلوي الأيسر يعرض تجريد المريض مع تغطيته ببطانية دافئة وتدويره قطعة واحدة بمناورة Logroll لفحص الظهر.",
        whyIq: "نزع الملابس الكامل قد يسبب هبوط حرارة قاتل لذا تجب تدفئة البيئة المحيطة وتدوير المريض باستقامة تامة لفحص المناطق المخفية.",
        tipIq: "شرطا Exposure: غرفة warm ومحمية + فحص الظهر بمناورة logroll technique",
        tipEn: "Environment must be warm and protected; examine back using logroll technique."
      },
      {
        id: "sc-secondary",
        labelAr: "2. المسح الثانوي (Head-to-Toe + الحدقة و GCS)",
        badgeEn: "Reassessment · Head-to-Toe · Pupils + GCS",
        duration: 8,
        focus: { cx: 0.50, cy: 0.27, scale: 1.56 },
        highlightTargetId: "t2",
        defaultParam: 32,
        seeIq: "القسم العلوي الأوسط يبين المسح الشامل من الرأس إلى أخمص القدمين مع تقييم الحدقة عند استقرار الحالة.",
        whyIq: "بعد الإنعاش والاستقرار يُجرى فحص head-to-toe لجميع الأجهزة ويُحدد مستوى أذية الرأس بدمج ردود الحدقة مع مقياس GCS.",
        tipIq: "المسح الثانوي فحص head-to-toe لكل الأجهزة وبعد الاستقرار ندمج pupil reactions + GCS",
        tipEn: "Head-to-toe examination of all systems; assess head injury via pupil reactions + GCS."
      },
      {
        id: "sc-retrobulbar",
        labelAr: "3. متلازمة الحيز الحجاجي والنزف خلف المقلة",
        badgeEn: "OCS & Retrobulbar Hemorrhage · Proptosis",
        duration: 8,
        focus: { cx: 0.81, cy: 0.28, scale: 1.56 },
        highlightTargetId: "t3",
        defaultParam: 88,
        seeIq: "القسم العلوي الأيمن يكشف تجمع الدم الأحمر خلف مقلة العين ودفعها للأمام بشكل جاحظ مع انضغاط الحيز الحجاجي.",
        whyIq: "النزف خلف المقلة يرفع الضغط داخل الحجاج المغلق فيعصر التروية والعصب البصري ويهدد بفقدان البصر السريع.",
        tipIq: "أولى الإصابات المهددة للبصر: Orbital compartment syndrome و retrobulbar hemorrhage",
        tipEn: "1) Orbital compartment syndrome and retrobulbar hemorrhage."
      },
      {
        id: "sc-optic-globe",
        labelAr: "4. العصب البصري الرضحي وإصابات المقلة",
        badgeEn: "Traumatic Optic Neuropathy · Open & Closed Globe",
        duration: 8,
        focus: { cx: 0.35, cy: 0.72, scale: 1.44 },
        highlightTargetId: "t4",
        defaultParam: 68,
        seeIq: "القسمان السفليان الأيسر والأوسط يوضحان تورم العصب البصري بالعظم وتمزق جدار المقلة المفتوح مقابل الرض المغلق.",
        whyIq: "اعتلال العصب البصري الرضحي وإصابات المقلة المفتوحة والمغلقة هما التهديدان الثاني والثالث لفقدان البصر الدائم.",
        tipIq: "الإصابتان 2 و 3: Traumatic optic neuropathy + Open and closed globe injuries",
        tipEn: "2) Traumatic optic neuropathy and 3) Open and closed globe injuries."
      },
      {
        id: "sc-eyelid-exam",
        labelAr: "5. فقدان سلامة الجفن وفحص العين الأربعة",
        badgeEn: "Eyelid Integrity Loss · Vision · Pupil · Proptosis · Lid",
        duration: 8,
        focus: { cx: 0.81, cy: 0.73, scale: 1.56 },
        highlightTargetId: "t6",
        defaultParam: 54,
        seeIq: "القسم السفلي الأيمن يبرز تمزق الجفن العلوي مع فحص ضوء الحدقة وجحوظ العين والنظر بكل عين.",
        whyIq: "فقدان سلامة الجفن يترك القرنية مكشوفة للجفاف والتقرح لذا يفحص الطبيب أربعة بنود: النظر بكل عين والحدقة وضوئها والجحوظ وسلامة الجفن.",
        tipIq: "الإصابة 4: Loss of eyelid integrity | وعناصر الفحص الأولي: Vision + Pupil size/reaction + Proptosis + Eyelid integrity",
        tipEn: "Examine vision in each eye, pupil size/reaction to light, proptosis & eyelid integrity."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      if (st.scenarioIdx === 0) {
        h2.drawFocusAperture(ctx, { x: 0.19, y: 0.27 }, 0.20, 0.34);
        const lr = toPx(0.18, 0.28);
        h2.drawFixedAngleArc(ctx, lr, -1.35, -0.35, Math.max(36, Math.round(vw * 0.045)), "Logroll", "#2DD4BF");
        h2.drawShockRings(ctx, lr.x, lr.y, t, 36, "#2DD4BF");
        h2.drawCanvasPill(ctx, lr.x + 12, lr.y - 42, "Warm Room + Logroll Back Exam", "#2DD4BF");
      } else if (st.scenarioIdx === 1) {
        h2.drawFocusAperture(ctx, { x: 0.50, y: 0.27 }, 0.20, 0.34);
        h2.drawFlowTrack(ctx, [toPx(0.50, 0.14), toPx(0.50, 0.38)], t, "#38BDF8", { width: 2.8, pulseCount: 2, showTip: true });
        const pt = toPx(0.50, 0.27);
        h2.drawCanvasPill(ctx, pt.x, pt.y - 42, "Secondary Survey: Head-to-Toe + GCS", "#38BDF8");
      } else if (st.scenarioIdx === 2) {
        h2.drawFocusAperture(ctx, { x: 0.81, y: 0.28 }, 0.20, 0.36);
        const h1 = toPx(0.84, 0.31);
        const g1 = toPx(0.75, 0.28);
        h2.drawFlowTrack(ctx, [h1, g1], t, "#F87171", { width: 3.0, pulseCount: 2, showTip: true });
        h2.drawShockRings(ctx, h1.x, h1.y, t, 38, "#F87171");
        h2.drawCanvasPill(ctx, h1.x - 18, h1.y - 42, "Retrobulbar Hemorrhage -> Proptosis!", "#F87171");
      } else if (st.scenarioIdx === 3) {
        h2.drawFocusAperture(ctx, { x: 0.35, y: 0.72 }, 0.28, 0.34);
        const on = toPx(0.21, 0.74);
        const gl = toPx(0.51, 0.73);
        h2.drawShockRings(ctx, on.x, on.y, t, 32, "#FBBF24");
        h2.drawShockRings(ctx, gl.x, gl.y, t, 34, "#A78BFA");
        h2.drawCanvasPill(ctx, on.x + 10, on.y - 42, "2. Traumatic Optic Neuropathy", "#FBBF24");
        h2.drawCanvasPill(ctx, gl.x, gl.y - 44, "3. Open & Closed Globe Injuries", "#A78BFA");
      } else {
        h2.drawFocusAperture(ctx, { x: 0.81, y: 0.73 }, 0.20, 0.34);
        const lid = toPx(0.78, 0.66);
        const pup = toPx(0.81, 0.74);
        h2.drawFlowTrack(ctx, [toPx(0.90, 0.84), pup], t, "#2DD4BF", { width: 2.6, pulseCount: 2, showTip: true });
        h2.drawShockRings(ctx, lid.x, lid.y, t, 32, "#2DD4BF");
        h2.drawCanvasPill(ctx, pup.x - 14, pup.y - 48, "4. Eyelid + Vision/Pupil/Proptosis", "#2DD4BF");
      }
    }
  },

  "p8-t2": {
    simId: "p8-transfer-sim",
    imageUrl: IMG_CSPINE_CLINICAL,
    supportsXray: false,
    imageAlt: "Haemodynamically stable trauma patient prepared for early transfer with experienced anesthetist",
    hudTitleAr: "الساعة الذهبية وشروط النقل المبكر إلى المركز المتخصص",
    hudBadgeEn: "Golden Hour · Early Transfer · Stable + Experienced Anesthetist",
    interactiveParam: {
      labelAr: "استقرار الدورة الدموية وجاهزية النقل (Transfer Readiness):",
      minLabel: "غير مستقر!",
      maxLabel: "مستقر + مخدر ✓",
      defaultVal: 82,
      formatReadout: (v) => {
        if (v >= 70) return { text: "جاهز للنقل: مستقر + طبيب تخدير متمرس ✓", tone: "ok" };
        if (v >= 40) return { text: "قيد التثبيت: أوقف النزف وأمّن الهواء", tone: "info" };
        return { text: "ممنوع النقل الآن: غير مستقر هيموديناميكياً!", tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.48, y: 0.35 },
      p1: { x: 0.85, y: 0.35 },
      handleLabel: "اسحب جاهزية النقل ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "تأمين الهواء والتخدير",
        titleEn: "Experienced Anesthetist Escort",
        descIq: "عند إجبارية النقل بين المستشفيات يجب إرسال طبيب تخدير متمرس لحماية مجرى الهواء بالطريق.",
        syncKeywords: ["experienced anesthetist", "mandatory to transfer"],
        posPct: { x: 48, y: 20 },
        color: "#2DD4BF"
      },
      {
        id: "t2",
        labelAr: "الاستقرار الدموي والقلبي",
        titleEn: "Haemodynamic & Cardiovascular Stability",
        descIq: "لا يُنقل المريض إلا بعد استقرار ضغطه ودورته الدموية والقلبية الوعائية.",
        syncKeywords: ["haemodynamically", "cardiovascularly stable"],
        posPct: { x: 69, y: 20 },
        color: "#38BDF8"
      },
      {
        id: "t3",
        labelAr: "الساعة الذهبية والنقل المبكر",
        titleEn: "Golden Hour & Early Transfer",
        descIq: "معظم المرضى يقضون الساعة الذهبية في موقع الحادث بينما النقل المبكر لمركز مناسب هو الأهم لنجاح النتيجة.",
        syncKeywords: ["golden hour", "early transfer"],
        posPct: { x: 42, y: 74 },
        color: "#FBBF24"
      }
    ],
    scenarios: [
      {
        id: "sc-golden-trap",
        labelAr: "1. مفهوم الساعة الذهبية وفخ تأخير موقع الحادث",
        badgeEn: "Little Delay · Golden Hour Spent at Scene",
        duration: 8,
        focus: { cx: 0.50, cy: 0.58, scale: 1.12 },
        highlightTargetId: "t3",
        defaultParam: 48,
        seeIq: "متابعة الوقت الحرج على المريض المثبت والمنبه بأن التأخير للوصول للرعاية النهائية يجب أن يكون بأقل حد ممكن.",
        whyIq: "للأسف يجد الأطباء أن غالبية المرضى يقضون الساعة الذهبية كاملة في موقع الحادث قبل الوصول إلى الرعاية المناسبة.",
        tipIq: "أكثر المرضى يقضون الـ golden hour في موقع الحادث لذا يجب تقليل التأخير لأدنى حد",
        tipEn: "There should be as little delay as possible; majority spend the golden hour at the scene."
      },
      {
        id: "sc-early-transfer",
        labelAr: "2. أهمية النقل المبكر لمركز الرعاية المناسب",
        badgeEn: "Early Transfer -> Most Important Outcome Contributor",
        duration: 8,
        focus: { cx: 0.60, cy: 0.44, scale: 1.18 },
        highlightTargetId: "t3",
        defaultParam: 74,
        seeIq: "مسار الانطلاق المباشر من الفحص الأولي إلى مركز الجراحة المتخصص لرفع فرص النجاة والنتيجة النهائية.",
        whyIq: "يزداد الإدراك الطبي بأن النقل المبكر إلى مرفق رعاية مناسب هو أهم عامل مساهم في نجاح النتيجة العلاجية.",
        tipIq: "أهم عامل مساهم بالنجاح: early transfer to an appropriate care facility",
        tipEn: "Early transfer to an appropriate care facility is the most important contributor to successful outcome."
      },
      {
        id: "sc-prerequisites",
        labelAr: "3. شروط النقل الإجباري (الاستقرار + طبيب التخدير)",
        badgeEn: "Haemodynamically Stable + Experienced Anesthetist",
        duration: 8,
        focus: { cx: 0.62, cy: 0.30, scale: 1.32 },
        highlightTargetId: "t1",
        defaultParam: 92,
        seeIq: "التركيز على شاشة العلامات الحيوية المستقرة وطبيب التخدير المتمرس المرافق عند رأس المريض أثناء التحويل.",
        whyIq: "عند وجوب النقل من مستشفى الاستقبال الأولي يشترط استقرار المريض هيموديناميكياً وقلبياً وإرسال طبيب تخدير متمرس معه.",
        tipIq: "شروط التحويل الإجباري: haemodynamically & cardiovascularly stable + experienced anesthetist",
        tipEn: "Patient must be haemodynamically & cardiovascularly stable + send an experienced anesthetist."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      const ok = st.paramVal >= 70;
      const col = ok ? "#2DD4BF" : st.paramVal >= 40 ? "#FBBF24" : "#F87171";
      if (st.scenarioIdx === 0) {
        h2.drawFocusAperture(ctx, { x: 0.46, y: 0.64 }, 0.26, 0.34);
        const pt = toPx(0.42, 0.74);
        h2.drawShockRings(ctx, pt.x, pt.y, t, 42, "#FBBF24");
        h2.drawCanvasPill(ctx, pt.x + 42, pt.y - 38, "Minimize Delay: Golden Hour!", "#FBBF24");
      } else if (st.scenarioIdx === 1) {
        h2.drawFocusAperture(ctx, { x: 0.60, y: 0.44 }, 0.30, 0.30);
        h2.drawFlowTrack(ctx, [toPx(0.42, 0.74), toPx(0.64, 0.44), toPx(0.86, 0.24)], t, "#38BDF8", { width: 3.0, pulseCount: 3, showTip: true });
        h2.drawCanvasPill(ctx, toPx(0.64, 0.32).x, toPx(0.64, 0.32).y, "Early Transfer = Best Outcome ✓", "#38BDF8");
      } else {
        h2.drawFocusAperture(ctx, { x: 0.60, y: 0.26 }, 0.24, 0.34);
        h2.drawFlowTrack(ctx, [toPx(0.48, 0.20), toPx(0.69, 0.20)], t, col, { width: 2.8, pulseCount: 2, showTip: true });
        const bp = toPx(0.58, 0.32);
        h2.drawCanvasPill(ctx, bp.x, bp.y, ok ? "Stable + Experienced Anesthetist ✓" : "Stabilize Before Transfer!", col);
      }
    }
  },

  "p9-t1": {
    simId: "p9-trimodal-sim",
    imageUrl: IMG_TRIMODAL_PEAKS,
    supportsXray: false,
    imageAlt: "Four-quadrant dark-navy 3D anatomical illustration: top-left showing endotracheal airway intubation and emergency splenectomy clamping prior to transfer, top-right showing Peak 1 immediate severe brain heart and great vessel trauma, bottom-left showing Peak 2 Golden Hour airway compromise hemorrhage and head injury resuscitation, and bottom-right showing Peak 3 late sepsis and multi-organ failure across lungs liver and kidneys",
    hudTitleAr: "الجراحة المنقذة قبل النقل وقمم الوفيات الثلاثية",
    hudBadgeEn: "Airway/Splenectomy · Peak 1 (Sec/Min) · Peak 2 (Golden Hr) · Peak 3 (Days/Wks)",
    interactiveParam: {
      labelAr: "الخط الزمني لتوزيع الوفيات الثلاثي (Mortality Timeline):",
      minLabel: "ثواني/دقائق (Peak 1)",
      maxLabel: "أيام/أسابيع (Peak 3)",
      defaultVal: 48,
      formatReadout: (v) => {
        if (v < 33) return { text: "Peak 1 (ثواني-دقائق): دماغ وقلب وأوعية كبرى", tone: "warn" };
        if (v < 68) return { text: "Peak 2 (Golden Hour): هواء + نزف + رأس ✓", tone: "ok" };
        return { text: "Peak 3 (أيام-أسابيع): Sepsis & Multi-Organ Failure", tone: "info" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.16, y: 0.50 },
      p1: { x: 0.84, y: 0.50 },
      handleLabel: "اسحب قمم الوفيات ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "تأمين الهواء و Splenectomy",
        titleEn: "Airway Intubation & Life-Saving Splenectomy",
        descIq: "تأمين مجرى الهواء والتنبيب عند اللزوم وقد تُجرى جراحة منقذة للحياة مثل استئصال الطحال قبل النقل.",
        syncKeywords: ["airway should be secured", "splenectomy"],
        posPct: { x: 37, y: 29 },
        color: "#38BDF8"
      },
      {
        id: "t2",
        labelAr: "القمة 1: الدماغ والقلب والأوعية الكبرى",
        titleEn: "First Peak (Seconds or Minutes)",
        descIq: "إصابات بالغة جداً بالدماغ والقلب والأوعية الكبرى وتقع خلال ثوانٍ أو دقائق من الحادث.",
        syncKeywords: ["first peak", "heart and great vessels"],
        posPct: { x: 84, y: 31 },
        color: "#F87171"
      },
      {
        id: "t3",
        labelAr: "القمة 2: الساعة الذهبية",
        titleEn: "Second Peak (Minutes to 1+ Hours)",
        descIq: "تحدث بسبب انسداد مجرى الهواء أو النزف أو إصابة الرأس وتُنقذ بالتقييم السريع والإنعاش في الساعة الذهبية.",
        syncKeywords: ["second peak", "golden hour"],
        posPct: { x: 36, y: 69 },
        color: "#2DD4BF"
      },
      {
        id: "t4",
        labelAr: "القمة 3: الإنتان وفشل الأعضاء",
        titleEn: "Third Peak (Days to Weeks: Sepsis/MOF)",
        descIq: "تحدث القمة الثالثة بعد أيام إلى أسابيع من الحادث بسبب sepsis أو فشل الأعضاء المتعدد في الرئة والكبد والكلى.",
        syncKeywords: ["third peak", "sepsis"],
        posPct: { x: 66, y: 72 },
        color: "#FBBF24"
      }
    ],
    scenarios: [
      {
        id: "sc-pretransfer-surg",
        labelAr: "1. تأمين الهواء والجراحة المنقذة (Splenectomy)",
        badgeEn: "Intubate if Needed · Life-Saving Surgery Prior to Transfer",
        duration: 8,
        focus: { cx: 0.26, cy: 0.27, scale: 1.54 },
        highlightTargetId: "t1",
        defaultParam: 54,
        seeIq: "الربع العلوي الأيسر يجمع الأنبوب الرغامي المؤمّن في القصبة الهوائية مع ملقط جراحي يوقف نزف الطحال قبل النقل.",
        whyIq: "يجب تأمين الهواء وتنبيب المصاب إذا لزم وقد يتطلب الأمر جراحة منقذة للحياة مثل splenectomy قبل نقله لعلاج إصابات أخرى.",
        tipIq: "قبل النقل: airway secured & intubated إذا لزم + قد نعمل life-saving surgery مثل splenectomy",
        tipEn: "Airway secured & intubated if needed; life-saving surgery e.g. splenectomy prior to transfer."
      },
      {
        id: "sc-peak1",
        labelAr: "2. القمة الأولى (ثوانٍ–دقائق): الدماغ والقلب والأوعية",
        badgeEn: "Peak 1 (Seconds/Minutes) · Brain, Heart & Great Vessels",
        duration: 8,
        focus: { cx: 0.75, cy: 0.27, scale: 1.54 },
        highlightTargetId: "t2",
        defaultParam: 16,
        seeIq: "الربع العلوي الأيمن يبرز الإصابة الشديدة الحمراء في الدماغ والقلب والأوعية الكبرى بالتوازي مع القمة الحادة الأولى.",
        whyIq: "الوفيات الفورية في الثواني والدقائق الأولى سببها أذيات قاسية جداً في الدماغ أو القلب أو الأوعية الدموية الكبرى.",
        tipIq: "القمة الأولى (seconds or minutes): إصابات شديدة جداً في brain و heart و great vessels",
        tipEn: "First peak (seconds/minutes): severe injury to brain, heart & great vessels."
      },
      {
        id: "sc-peak2",
        labelAr: "3. القمة الثانية (دقائق–ساعة+): الساعة الذهبية",
        badgeEn: "Peak 2 (Golden Hour) · Airway · Hemorrhage · Head",
        duration: 8,
        focus: { cx: 0.26, cy: 0.73, scale: 1.54 },
        highlightTargetId: "t3",
        defaultParam: 48,
        seeIq: "الربع السفلي الأيسر يوضح فتح مجرى الهواء والسيطرة على النزف وعلاج إصابة الرأس فوق القمة الفيروزية للساعة الذهبية.",
        whyIq: "الوفيات هنا سببها مضاعفات خطيرة غير مكتشفة (انسداد الهواء أو النزف أو إصابة الرأس) وتمنعها الرعاية السريعة بالساعة الذهبية.",
        tipIq: "القمة الثانية (Golden hour): airway compromise + hemorrhage + head injury -> ننقذها بـ ATLS",
        tipEn: "Second peak (minutes to 1+ hr): airway compromise, hemorrhage, head injury; rapid resuscitation."
      },
      {
        id: "sc-peak3",
        labelAr: "4. القمة الثالثة (أيام–أسابيع): Sepsis وفشل الأعضاء",
        badgeEn: "Peak 3 (Days to Weeks) · Sepsis / Multi-Organ Failure",
        duration: 8,
        focus: { cx: 0.75, cy: 0.73, scale: 1.54 },
        highlightTargetId: "t4",
        defaultParam: 85,
        seeIq: "الربع السفلي الأيمن يكشف التهاب وتضرر الرئتين والكبد والكليتين مع القمة الصفراء المتأخرة لتسمم الدم وفشل الأعضاء.",
        whyIq: "الوفيات المتأخرة بعد أيام لأسابيع تنتج غالباً عن التسمم الدموي (sepsis) أو فشل الأعضاء المتعدد في العناية المركزة.",
        tipIq: "القمة الثالثة (days to weeks): سببها sepsis أو multi organs failure",
        tipEn: "Third peak (days to weeks): sepsis or multi organs failure lead to death."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      if (st.scenarioIdx === 0) {
        h2.drawFocusAperture(ctx, { x: 0.26, y: 0.27 }, 0.24, 0.25);
        const ett = toPx(0.17, 0.26);
        const sp = toPx(0.37, 0.29);
        h2.drawFlowTrack(ctx, [ett, sp], t, "#38BDF8", { width: 2.8, pulseCount: 2, showTip: true });
        h2.drawShockRings(ctx, ett.x, ett.y, t, 28, "#38BDF8");
        h2.drawShockRings(ctx, sp.x, sp.y, t, 36, "#38BDF8");
        h2.drawCanvasPill(ctx, sp.x - 16, sp.y - 44, "Intubated Airway + Splenectomy", "#38BDF8");
      } else if (st.scenarioIdx === 1) {
        h2.drawFocusAperture(ctx, { x: 0.75, y: 0.27 }, 0.24, 0.25);
        const br = toPx(0.65, 0.19);
        const hv = toPx(0.84, 0.31);
        const pk1 = toPx(0.63, 0.35);
        h2.drawFlowTrack(ctx, [br, pk1], t, "#F87171", { width: 2.6, pulseCount: 2, showTip: true });
        h2.drawShockRings(ctx, br.x, br.y, t, 32, "#F87171");
        h2.drawShockRings(ctx, hv.x, hv.y, t, 38, "#F87171");
        h2.drawCanvasPill(ctx, hv.x - 24, hv.y - 46, "Peak 1 (Sec/Min): Brain & Great Vessels", "#F87171");
      } else if (st.scenarioIdx === 2) {
        h2.drawFocusAperture(ctx, { x: 0.26, y: 0.73 }, 0.24, 0.25);
        const aw = toPx(0.17, 0.67);
        const hd = toPx(0.36, 0.69);
        const pk2 = toPx(0.37, 0.87);
        h2.drawFlowTrack(ctx, [aw, hd, pk2], t, "#2DD4BF", { width: 2.8, pulseCount: 2, showTip: true });
        h2.drawShockRings(ctx, aw.x, aw.y, t, 28, "#2DD4BF");
        h2.drawShockRings(ctx, hd.x, hd.y, t, 36, "#2DD4BF");
        h2.drawCanvasPill(ctx, hd.x - 14, hd.y - 44, "Peak 2 (Golden Hour): ATLS Resuscitation ✓", "#2DD4BF");
      } else {
        h2.drawFocusAperture(ctx, { x: 0.75, y: 0.73 }, 0.24, 0.25);
        const mof = toPx(0.66, 0.72);
        const lk = toPx(0.83, 0.76);
        const pk3 = toPx(0.83, 0.88);
        h2.drawFlowTrack(ctx, [mof, lk, pk3], t, "#FBBF24", { width: 2.8, pulseCount: 2, showTip: true });
        h2.drawShockRings(ctx, mof.x, mof.y, t, 38, "#FBBF24");
        h2.drawShockRings(ctx, lk.x, lk.y, t, 30, "#FBBF24");
        h2.drawCanvasPill(ctx, mof.x + 12, mof.y - 46, "Peak 3 (Days/Wks): Sepsis & Multi-Organ", "#FBBF24");
      }
    }
  },

  "p9-t2": {
    simId: "p9-prehospital-sim",
    imageUrl: IMG_PREHOSPITAL_TRIAD,
    supportsXray: false,
    imageAlt: "Clinical medical illustration of prehospital paramedic triad: patient immobilized on orange spinal board with cervical collar and oxygen mask, forearm large-bore IV cannula with fluid resuscitation bag, and ambulance bay ready for rapid ED transfer",
    hudTitleAr: "الرعاية ما قبل المستشفى (Prehospital Care) بالموقع",
    hudBadgeEn: "Trained Paramedics · Airway+C-Spine · IV+Fluids · Rapid ED Transfer",
    interactiveParam: {
      labelAr: "اكتمال حزمة التدخل الإسعافي بالموقع (Prehospital Triad):",
      minLabel: "1. هواء وعنق",
      maxLabel: "3. استقرار ونقل للـ ED",
      defaultVal: 85,
      formatReadout: (v) => {
        if (v >= 70) return { text: "مكتمل: Airway+C-Spine + IV + Stabilized -> ED ✓", tone: "ok" };
        if (v >= 35) return { text: "2. فتح مدخل وريدي وبدء Fluid Resuscitation", tone: "info" };
        return { text: "1. تأمين Airway مع Cervical Spine Control", tone: "info" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.27, y: 0.56 },
      p1: { x: 0.81, y: 0.56 },
      handleLabel: "اسحب خطوات المسعفين ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "مجرى الهواء والرقبة",
        titleEn: "1. Airway + Cervical Spine Control",
        descIq: "أول مهمة للمسعفين المدربين في موقع الحادث هي تأمين مجرى الهواء مع تثبيت الفقرات العنقية.",
        syncKeywords: ["airway with appropriate cervical spine", "paramedical"],
        posPct: { x: 27, y: 36 },
        color: "#2DD4BF"
      },
      {
        id: "t2",
        labelAr: "المدخل الوريدي والسوائل",
        titleEn: "2. IV Access & Fluid Resuscitation",
        descIq: "ثاني مهمة هي فتح مدخل وريدي مناسب والبدء بالإنعاش بالسوائل مباشرة في موقع الحادث.",
        syncKeywords: ["intravenous access", "fluid resuscitation"],
        posPct: { x: 59, y: 69 },
        color: "#38BDF8"
      },
      {
        id: "t3",
        labelAr: "التثبيت والنقل السريع للطوارئ",
        titleEn: "3. Stabilize Before Rapid Transfer to ED",
        descIq: "ثالث مهمة استقرار حالة المريض وتثبيته على الحمالة قبل نقله السريع إلى قسم الطوارئ.",
        syncKeywords: ["stabilizing", "emergency department"],
        posPct: { x: 81, y: 43 },
        color: "#FBBF24"
      }
    ],
    scenarios: [
      {
        id: "sc-scene-airway",
        labelAr: "1. الكادر المدرب بالموقع وتأمين الهواء والرقبة",
        badgeEn: "Scene of Event · Trained Paramedics · Airway + C-Spine",
        duration: 8,
        focus: { cx: 0.30, cy: 0.44, scale: 1.32 },
        highlightTargetId: "t1",
        defaultParam: 20,
        seeIq: "تقريب على المصاب المثبت باللوح البرتقالي مع الطوق العنقي وقناع الأوكسجين في موقع الحادث.",
        whyIq: "الرعاية ما قبل المستشفى تعني تدخلاً مهنياً فاعلاً وإجراءات طارئة بمكان الحادث نفسه ينفذها مسعفون مدربون.",
        tipIq: "الكادر المسؤول بالـ Prehospital care هم trained paramedical personnel ويبدؤون بـ Airway + C-spine",
        tipEn: "Trained paramedical personnel at the scene: secure airway with appropriate cervical spine control."
      },
      {
        id: "sc-iv-fluids",
        labelAr: "2. فتح مدخل وريدي مناسب والبدء بالسوائل",
        badgeEn: "Appropriate IV Access · Initiating Fluid Resuscitation",
        duration: 8,
        focus: { cx: 0.59, cy: 0.52, scale: 1.30 },
        highlightTargetId: "t2",
        defaultParam: 55,
        seeIq: "التركيز على الساعد المثبت به كانيولا وريدية كبيرة متصلة بكيس المحلول المعلق لتعويض الحجم مبكراً.",
        whyIq: "بدء تعويض السوائل داخل سيارة الإسعاف أو بالموقع يمنع تدهور الصدمة قبل الوصول إلى قسم الطوارئ.",
        tipIq: "الخطوة الثانية بالموقع: securing appropriate IV access + initiating fluid resuscitation",
        tipEn: "Securing appropriate intravenous access and initiating fluid resuscitation."
      },
      {
        id: "sc-ed-transfer",
        labelAr: "3. الاستقرار أولاً ثم النقل السريع لقسم الطوارئ",
        badgeEn: "Stabilize Patient · Rapid Transfer to ED",
        duration: 8,
        focus: { cx: 0.72, cy: 0.48, scale: 1.24 },
        highlightTargetId: "t3",
        defaultParam: 92,
        seeIq: "خط المسار المتسلسل يصل إلى سيارة الإسعاف المفتوحة باتجاه بوابة قسم الطوارئ لنقل المصاب المستقر.",
        whyIq: "تثبيت المريض واستقراره في الموقع ثم نقله بسرعة إلى قسم الطوارئ يحفظ الساعة الذهبية ويقلص وفيات القمة الثانية.",
        tipIq: "الحزمة الثلاثية: 1) Airway+C-spine 2) IV+fluids 3) Stabilizing before rapid transfer to ED",
        tipEn: "Stabilizing the patient before rapid transfer to an emergency department."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      const pts = [toPx(0.27, 0.36), toPx(0.59, 0.69), toPx(0.81, 0.43)];
      h2.drawFlowTrack(ctx, pts, t, "#2DD4BF", { width: 2.6, pulseCount: 2, showTip: true });
      const idx = Math.min(2, st.scenarioIdx);
      const activePt = pts[idx];
      const foci = [{ x: 0.27, y: 0.38 }, { x: 0.59, y: 0.52 }, { x: 0.81, y: 0.43 }];
      const cols = ["#2DD4BF", "#38BDF8", "#FBBF24"];
      const msgs = ["1. Airway + C-Spine Control ✓", "2. IV Access + Fluid Resuscitation ✓", "3. Stabilized -> Rapid ED Transfer ✓"];
      h2.drawFocusAperture(ctx, foci[idx], 0.22, 0.34);
      h2.drawShockRings(ctx, activePt.x, activePt.y, t, 38, cols[idx]);
      h2.drawCanvasPill(ctx, toPx(0.54, 0.16).x, toPx(0.54, 0.16).y, msgs[idx], cols[idx]);
    }
  }
};

export {
  TOPIC_STUDIOS
};
