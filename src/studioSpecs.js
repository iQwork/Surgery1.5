const IMG_CSPINE_CLINICAL = "./src/assets/images/trauma_cspine_clinical_1796112351759.jpg";
const IMG_CSPINE_XRAY = "./src/assets/images/trauma_cspine_xray_1796112352154.jpg";
const IMG_SURGICAL_NECK = "./src/assets/images/surgical_airway_neck_1796112353475.jpg";
const IMG_NASAL_MANDIBLE = "./src/assets/images/nasal_mandible_sagittal_1796112354826.jpg";

const TOPIC_STUDIOS = {
  "p1-t1": {
    simId: "p1-etiology-sim",
    imageUrl: IMG_CSPINE_CLINICAL,
    supportsXray: false,
    imageAlt: "Emergency trauma bay stabilization of a maxillofacial trauma patient on a spinal board with cervical collar",
    hudTitleAr: "مسببات إصابات الوجه والفكين وأنماط الشدة",
    hudBadgeEn: "Etiology · RTA Most Frequent · Gunshot Comminuted",
    interactiveParam: {
      labelAr: "شدة طاقة الصدمة المسببة للإصابة (Impact Energy):",
      minLabel: "سقوط/رياضة",
      maxLabel: "طلق ناري/RTA",
      defaultVal: 72,
      formatReadout: (v) => {
        if (v >= 78) return { text: "Gunshot/Missile: تفتت عظمي وفقدان نسيجي", tone: "warn" };
        if (v >= 45) return { text: "RTA: السبب الأول الأكثر تكراراً", tone: "ok" };
        return { text: "Fall/Sport/Work: إصابات متفرقة", tone: "info" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.36, y: 0.56 },
      p1: { x: 0.62, y: 0.56 },
      handleLabel: "اسحب شدة الصدمة ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "الوجه والفكان (RTA)",
        titleEn: "Road Traffic Accidents (Most Frequent)",
        descIq: "حوادث السير والطرق RTA هي المسبب الأول والأكثر تكراراً لكسور عظام الوجه نتيجة الارتطام عالي الطاقة.",
        syncKeywords: ["Road traffic accidents", "RTA"],
        posPct: { x: 51, y: 53 },
        color: "#FBBF24"
      },
      {
        id: "t2",
        labelAr: "إصابات الطلق والشظايا",
        titleEn: "Gunshot & Missile Comminuted Pattern",
        descIq: "المقذوفات والطلق الناري تسبب نمطاً معقداً يتميز بفقدان العظم والأنسجة الرخوة مع كسور مفتتة.",
        syncKeywords: ["Gunshot", "comminuted"],
        posPct: { x: 45, y: 59 },
        color: "#F87171"
      },
      {
        id: "t3",
        labelAr: "تقييم الطوارئ الفوري",
        titleEn: "Trauma Bay Resuscitation Readiness",
        descIq: "بغض النظر عن المسبب من سقوط أو رياضة أو عمل أو عنف يصل المصاب لردهة الطوارئ للتقييم السريع.",
        syncKeywords: ["Assaults", "Fall"],
        posPct: { x: 69, y: 20 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-rta",
        labelAr: "1. حوادث السير (الأكثر شيوعاً RTA)",
        badgeEn: "RTA · #1 Cause of Facial Fractures",
        duration: 8,
        focus: { cx: 0.5, cy: 0.55, scale: 1.15 },
        highlightTargetId: "t1",
        defaultParam: 62,
        seeIq: "مصاب مرقد على لوح التثبيت داخل ردهة الطوارئ مع تثبيت كامل للعنق وتقييم فوري لإصابة الوجه الناتجة عن تصادم مروري.",
        whyIq: "حوادث الطرق تنقل طاقة حركية مفاجئة للهيكل الوجهي فتتصدر قائمة مسببات كسور الوجه متفوقة على السقوط والاعتداءات.",
        tipIq: "أكثر سبب شيوعاً وتكراراً لكسور الوجه هو RTA دائماً قبل الرياضة والعمل والعنف",
        tipEn: "Road traffic accidents (RTA): the most frequent causes of facial fractures."
      },
      {
        id: "sc-gunshot",
        labelAr: "2. الطلق الناري والكسور المفتتة",
        badgeEn: "Gunshot/Missile · Bone & Tissue Loss",
        duration: 8,
        focus: { cx: 0.49, cy: 0.57, scale: 1.45 },
        highlightTargetId: "t2",
        defaultParam: 90,
        seeIq: "تركيز الكاميرا على المنطقة الفكية والرقبة مع مؤشر الطاقة العالية الذي يوضح منطقة التفتت وفقدان الأنسجة.",
        whyIq: "المقذوف عالي السرعة لا يكسر العظم بخط واحد بل يفتته إلى شظايا متعددة مع ضياع فعلي بالعظم والجلد والعضلات.",
        tipIq: "الطلق الناري يتميز بثلاثية: نمط معقد + ضياع عظمي ونسيجي + كسور مفتتة comminuted",
        tipEn: "Gunshot or missile injuries: bone and soft tissue loss + comminuted fractures."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      const v = st.paramVal / 100;
      const focusPt = { x: 0.5, y: 0.56 };
      h2.drawFocusAperture(ctx, focusPt, 0.25, 0.34);
      const pStart = toPx(0.37, 0.56);
      const pEnd = toPx(0.51, 0.54);
      const col = v >= 0.78 ? "#F87171" : v >= 0.45 ? "#FBBF24" : "#38BDF8";
      h2.drawFlowTrack(ctx, [pStart, pEnd], t, col, { width: 2.8, pulseCount: 2, showTip: true });
      if (v >= 0.78) {
        const sc = toPx(0.49, 0.57);
        h2.drawShockRings(ctx, sc.x, sc.y, t, 52, "#F87171");
        h2.drawCanvasPill(ctx, sc.x, sc.y - 54, "Comminuted + Tissue Loss", "#F87171");
      } else {
        const lb = toPx(0.51, 0.44);
        h2.drawCanvasPill(ctx, lb.x, lb.y, v >= 0.45 ? "RTA: Most Frequent Cause" : "Fall / Sport / Work / Assault", col);
      }
    }
  },

  "p1-t2": {
    simId: "p1-atls-abcde-sim",
    imageUrl: IMG_CSPINE_CLINICAL,
    supportsXray: false,
    imageAlt: "ATLS primary survey ABCDE sequence in emergency trauma bay",
    hudTitleAr: "تسلسل المسح الأولي والإنعاش ABCDE في نظام ATLS",
    hudBadgeEn: "ATLS · Primary Survey · Identify & Treat What Kills",
    interactiveParam: {
      labelAr: "تسلسل المسح الأولي (ABCDE Sequence):",
      minLabel: "A مجرى الهواء",
      maxLabel: "E التعريض",
      defaultVal: 15,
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
      p0: { x: 0.48, y: 0.48 },
      p1: { x: 0.86, y: 0.72 },
      handleLabel: "اسحب خطوات ABCDE ⇅"
    },
    targets: [
      {
        id: "t1",
        labelAr: "A: مجرى الهواء والعنق",
        titleEn: "A - Airway & Cervical Spine Protection",
        descIq: "الخطوة الأولى دائماً تأمين مجرى الهواء بالتزامن مع حماية الفقرات العنقية بالطوق أو اللوح.",
        syncKeywords: ["Airway maintenance", "cervical spine"],
        posPct: { x: 52, y: 66 },
        color: "#2DD4BF"
      },
      {
        id: "t2",
        labelAr: "B: التنفس والتهوية",
        titleEn: "B - Breathing and Ventilation",
        descIq: "الخطوة الثانية التأكد من وصول الهواء للرئتين وكفاءة التهوية في جدار الصدر.",
        syncKeywords: ["Breathing", "ventilation"],
        posPct: { x: 64, y: 74 },
        color: "#38BDF8"
      },
      {
        id: "t3",
        labelAr: "C: الدورة الدموية والنزف",
        titleEn: "C - Circulation with Hemorrhage Control",
        descIq: "الخطوة الثالثة إيقاف النزيف وتعويض السوائل الوريدية كما يظهر بمضخات الحقن والمراقبة.",
        syncKeywords: ["Circulation", "hemorrhage"],
        posPct: { x: 85, y: 45 },
        color: "#F87171"
      },
      {
        id: "t4",
        labelAr: "D/E: الأعصاب والتعريض",
        titleEn: "D - Disability & E - Exposure",
        descIq: "تقييم الحالة العصبية للمصاب ثم نزع الملابس بالكامل لفحص أي إصابات مخفية.",
        syncKeywords: ["Disability", "Exposure"],
        posPct: { x: 87, y: 70 },
        color: "#FBBF24"
      }
    ],
    scenarios: [
      {
        id: "sc-ab",
        labelAr: "1. الأولوية الأولى: A ثم B",
        badgeEn: "Step A -> B · Airway & Breathing",
        duration: 8,
        focus: { cx: 0.54, cy: 0.62, scale: 1.35 },
        highlightTargetId: "t1",
        defaultParam: 12,
        seeIq: "التركيز على الرأس والعنق والصدر حيث يتأكد الطبيب من انفتاح مجرى الهواء وثبات الطوق العنقي قبل فحص التنفس.",
        whyIq: "نظام ATLS الذي أسسته كلية الجراحين الأمريكية يعالج ما يقتل المريض أولاً وانسداد الهواء يقتل أسرع من النزف.",
        tipIq: "القلب النابض لـ ATLS هو المسح الأولي ABCDE وحرف A يشمل Airway مع حماية C-spine",
        tipEn: "Primary survey: identify and treat what is killing the patient (ABCDE)."
      },
      {
        id: "sc-cde",
        labelAr: "2. التدرج إلى C و D و E",
        badgeEn: "Step C -> D -> E · Resuscitation",
        duration: 8,
        focus: { cx: 0.72, cy: 0.52, scale: 1.15 },
        highlightTargetId: "t3",
        defaultParam: 55,
        seeIq: "الانتقال عبر مسار الفحص نحو أجهزة المراقبة والوريد ثم الأطراف لكشف النزف والوعي وباقي الجسم.",
        whyIq: "بعد إنقاذ مجرى الهواء والتنفس ننتقل للدورة الدموية ثم الوعي العصبي ثم التعريض الكامل قبل المسح الثانوي.",
        tipIq: "فلسفة ATLS ثلاث خطوات: Primary survey ثم Secondary survey ثم Definitive care",
        tipEn: "ATLS course is actively taught in over 50 countries worldwide."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      const pts = [
        toPx(0.51, 0.56),
        toPx(0.53, 0.68),
        toPx(0.65, 0.73),
        toPx(0.84, 0.45),
        toPx(0.87, 0.70)
      ];
      h2.drawFlowTrack(ctx, pts, t, "#2DD4BF", { width: 2.5, pulseCount: 2, showTip: true });
      const idx = Math.min(4, Math.floor(st.paramVal / 20));
      const labels = ["A: Airway + C-Spine", "B: Breathing", "C: Circulation", "D: Disability", "E: Exposure"];
      const focusNorms = [
        { x: 0.52, y: 0.64 },
        { x: 0.64, y: 0.73 },
        { x: 0.84, y: 0.45 },
        { x: 0.50, y: 0.52 },
        { x: 0.76, y: 0.72 }
      ];
      h2.drawFocusAperture(ctx, focusNorms[idx], 0.2, 0.34);
      const cp = toPx(focusNorms[idx].x, focusNorms[idx].y);
      h2.drawShockRings(ctx, cp.x, cp.y, t, 44, "#2DD4BF");
      h2.drawCanvasPill(ctx, cp.x, Math.max(40, cp.y - 46), labels[idx], "#2DD4BF");
    }
  },

  "p2-t1": {
    simId: "p2-cspine-sim",
    imageUrl: IMG_CSPINE_CLINICAL,
    extraImages: { xray: IMG_CSPINE_XRAY },
    supportsXray: true,
    imageAlt: "Cervical spine immobilization with semirigid collar and lateral radiograph C1-C7 plus T1",
    hudTitleAr: "تثبيت الفقرات العنقية وأشعة C1–C7 + T1 ومستوى الوعي",
    hudBadgeEn: "F: Reassessment · Neutral Collar · C1-C7 + T1",
    interactiveParam: {
      labelAr: "الانتقال من التثبيت السريري لأشعة الاستبعاد (C-Spine Clearance):",
      minLabel: "تثبيت سريري",
      maxLabel: "أشعة C1-C7+T1",
      defaultVal: 25,
      formatReadout: (v) => {
        if (v >= 65) return { text: "Radiograph: C1-C7 + T1 مرئية بالكامل ✓", tone: "ok" };
        if (v >= 35) return { text: "مزج سريري وشعاعي للفقرات", tone: "info" };
        return { text: "Semirigid Collar + Neutral Position", tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.42, y: 0.68 },
      p1: { x: 0.62, y: 0.68 },
      handleLabel: "اسحب لكشف الأشعة ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "الطوق العنقي المحايد",
        titleEn: "Semirigid Cervical Collar (Neutral Position)",
        descIq: "يثبت الرقبة بوضع محايد لأن أي مريض بإصابة وجه أو رأس يُفترض لديه كسر عنق حتى يثبت العكس.",
        syncKeywords: ["semirigid cervical collar", "neutral position"],
        posPct: { x: 52, y: 69 },
        color: "#2DD4BF"
      },
      {
        id: "t2",
        labelAr: "لوح العمود الفقري",
        titleEn: "Spinal Board Immobilization",
        descIq: "لوح صلب يحفظ استقامة العمود الفقري بالكامل ويمنع عواقب أذية الحبل الشوكي الكارثية.",
        syncKeywords: ["spinal board", "catastrophic"],
        posPct: { x: 40, y: 74 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "الوعي ومجرى الهواء",
        titleEn: "Level of Consciousness & Hypercarbia",
        descIq: "مستوى الوعي هو العامل الأهم لحفظ المجرى مفتوحاً وتفادي نقص الأكسجة وارتفاع CO2 الدماغي.",
        syncKeywords: ["level of consciousness", "hypercarbia"],
        posPct: { x: 52, y: 52 },
        color: "#38BDF8"
      },
      {
        id: "t4",
        labelAr: "الفقرات C1-C7 + T1",
        titleEn: "All 7 Cervical Vertebrae + T1",
        descIq: "أشعة نفي الكسر لا تُقبل إلا إذا أظهرت الفقرات العنقية السبعة كلها مع الفقرة الصدرية الأولى T1.",
        syncKeywords: ["seven cervical vertebrae", "first thoracic"],
        posPct: { x: 50, y: 78 },
        color: "#F472B6"
      }
    ],
    scenarios: [
      {
        id: "sc-collar",
        labelAr: "1. التثبيت بالوضع المحايد ومراقبة الوعي",
        badgeEn: "Neutral Collar · Level of Consciousness",
        duration: 8,
        focus: { cx: 0.49, cy: 0.64, scale: 1.45 },
        highlightTargetId: "t1",
        defaultParam: 12,
        seeIq: "الطوق العنقي شبه الصلب ولوح التثبيت يحفظان الرقبة باستقامة محايدة تامة بينما يراقب الطبيب وعي المصاب وتنفسه.",
        whyIq: "شبه الواعي أو فاقد الوعي ينسد مجرى هوائه بسرعة بالدم والمخاط وعجز السعال والتورم التدريجي بخلاف الواعي المنتصب.",
        tipIq: "أهم عامل يتحكم ببقاء مجرى الهواء مفتوحاً هو level of consciousness ونضيف حرف F لإعادة التقييم",
        tipEn: "Most important factor controlling airway patency is level of consciousness."
      },
      {
        id: "sc-xray",
        labelAr: "2. أشعة الفقرات السبع + الصدرية الأولى T1",
        badgeEn: "Definitive Radiograph · C1-C7 + T1",
        duration: 8,
        focus: { cx: 0.52, cy: 0.5, scale: 1.05 },
        highlightTargetId: "t4",
        defaultParam: 92,
        xraySuggested: false,
        seeIq: "تتحول اللقطة إلى الأشعة الجانبية الحقيقية للعمود الفقري العنقي وتظهر فيها الفقرات من C1 حتى C7 مع الفقرة T1 ومجرى الهواء الأسود أمامها.",
        whyIq: "مفصل C7-T1 أكثر منطقة تختفي خلف الكتفين فإذا لم تظهر T1 بوضوح لا يجوز فك الطوق العنقي أبداً.",
        tipIq: "مصيدة امتحان: أشعة نفي كسر العنق تتطلب رؤية all 7 cervical vertebrae + 1st thoracic vertebra",
        tipEn: "Definitive radiographs showing all seven cervical vertebrae and the first thoracic vertebra."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      const alpha = Math.max(0, Math.min(1, (st.paramVal - 15) / 70));
      if (alpha > 0.02) {
        h2.drawExtraImage(ctx, "xray", alpha);
      }
      if (alpha > 0.55) {
        h2.drawFocusAperture(ctx, { x: 0.5, y: 0.5 }, 0.28, 0.25);
        h2.drawFixedGuide(ctx, { x: 0.49, y: 0.22 }, { x: 0.49, y: 0.80 }, "C1 -> C7 + T1 Clearance", "#2DD4BF", true);
        const t1Pt = toPx(0.49, 0.80);
        h2.drawShockRings(ctx, t1Pt.x, t1Pt.y, t, 36, "#F472B6");
        h2.drawCanvasPill(ctx, t1Pt.x + 88, t1Pt.y, "T1 Visible ✓", "#2DD4BF");
      } else {
        h2.drawFocusAperture(ctx, { x: 0.50, y: 0.65 }, 0.24, 0.32);
        h2.drawFixedGuide(ctx, { x: 0.41, y: 0.72 }, { x: 0.58, y: 0.62 }, "Neutral C-Spine Axis", "#2DD4BF", true);
      }
    }
  },

  "p2-t2": {
    simId: "p2-airway-steps-sim",
    imageUrl: IMG_CSPINE_CLINICAL,
    extraImages: { sagittal: IMG_NASAL_MANDIBLE },
    supportsXray: false,
    imageAlt: "Jaw thrust maneuver behind mandibular angle and sagittal view showing anterior skull base",
    hudTitleAr: "مناورة Jaw Thrust وتنظيف الفم ومحاذير Nasopharyngeal Airway",
    hudBadgeEn: "Jaw Thrust · Oral Suction · Skull Base Contraindication",
    interactiveParam: {
      labelAr: "تدرج فتح مجرى الهواء (Stepwise Airway):",
      minLabel: "Jaw Thrust",
      maxLabel: "خطر قاعدة الجمجمة",
      defaultVal: 22,
      formatReadout: (v) => {
        if (v >= 60) return { text: "تحذير: Nasopharyngeal ممنوع بكسر قاعدة الجمجمة", tone: "warn" };
        if (v >= 35) return { text: "Oral Toilet: إزالة الطقم والأسنان + Suction", tone: "info" };
        return { text: "Jaw Thrust: الأصابع خلف زاوية الفك ✓", tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "arc",
      center: { x: 0.49, y: 0.55 },
      radius: 0.16,
      startAngle: Math.PI * 0.75,
      endAngle: Math.PI * 0.15,
      handleLabel: "اسحب خطوات الفتح ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "الأصابع خلف زاوية الفك",
        titleEn: "Fingers Behind Angle of Mandible",
        descIq: "في مناورة Jaw thrust توضع الأصابع خلف زاوية الفك السفلي لدفعه للأمام والأعلى بدون ثني العنق.",
        syncKeywords: ["behind the angle", "forwards and upwards"],
        posPct: { x: 44, y: 58 },
        color: "#2DD4BF"
      },
      {
        id: "t2",
        labelAr: "الإبهامان على الذقن",
        titleEn: "Thumbs Down on Chin/Lower Lip",
        descIq: "يضغط الإبهامان لأسفل على الذقن أو الشفة السفلية لفتح الفم وفحصه.",
        syncKeywords: ["thumbs push down", "lower lip"],
        posPct: { x: 55, y: 54 },
        color: "#38BDF8"
      },
      {
        id: "t3",
        labelAr: "تنظيف الفم والشفط",
        titleEn: "Remove Dentures, Loose Teeth & Suction",
        descIq: "إزالة أطقم الأسنان المكسورة والأسنان المقلوعة أو المخلخلة المعرضة للاستنشاق مع شفط الدم والمخاط.",
        syncKeywords: ["dentures", "avulsed teeth"],
        posPct: { x: 51, y: 52 },
        color: "#FBBF24"
      },
      {
        id: "t4",
        labelAr: "خطر قاعدة الجمجمة الأمامية",
        titleEn: "Anterior Skull Base Fracture Warning",
        descIq: "إدخال Nasopharyngeal airway ممنوع تماماً عند الشك بكسر قاعدة الجمجمة الأمامية.",
        syncKeywords: ["Nasopharyngeal airways", "anterior skull base"],
        posPct: { x: 42, y: 26 },
        color: "#F87171"
      }
    ],
    scenarios: [
      {
        id: "sc-jawthrust",
        labelAr: "1. مناورة Jaw Thrust وتنظيف التجويف الفموي",
        badgeEn: "Jaw Thrust + Oral Cavity Toilet",
        duration: 8,
        focus: { cx: 0.49, cy: 0.56, scale: 1.55 },
        highlightTargetId: "t1",
        defaultParam: 18,
        seeIq: "أصابع الطبيب خلف زاوية الفك السفلي تدفعه للأمام والأعلى بينما الإبهامان يفتحان الذقن لإتاحة فحص الفم وشفط الدم والأجسام الغريبة.",
        whyIq: "هذه المناورة ترفع اللسان بعيداً عن جدار البلعوم الخلفي بدون تحريك الرقبة المشتبه بكسرها رغم صعوبتها على الواعي المكسور فكه.",
        tipIq: "أول شيء نظف الفم من dentures والأسنان المقلوعة أو المخلخلة باليد والـ suction قبل أي أنبوب",
        tipEn: "Remove broken dentures, avulsed/loose teeth + suction secretions, blood and mucus."
      },
      {
        id: "sc-naso",
        labelAr: "2. مانع استعمال Nasopharyngeal Airway",
        badgeEn: "Contraindicated in Anterior Skull Base Fx",
        duration: 8,
        focus: { cx: 0.44, cy: 0.36, scale: 1.25 },
        highlightTargetId: "t4",
        defaultParam: 85,
        seeIq: "يظهر المقطع السهمي كيف يقع سقف التجويف الأنفي ملاصقاً تماماً لقاعدة الجمجمة الأمامية وأنسجة الدماغ.",
        whyIq: "أي أنبوب أنفي يُدفع عبر أنف مصاب بكسر قاعدة الجمجمة الأمامية قد ينحرف صعوداً عبر العظم المكسور إلى داخل القحف كما أن الواعي يرفض الأنابيب لتحفيزها gag reflex.",
        tipIq: "الواعي يرفض الأنابيب بسبب gag reflex والـ Nasopharyngeal ممنوع بـ anterior skull base fractures",
        tipEn: "Nasopharyngeal airways are contraindicated with possibility of anterior skull base fractures."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      const alpha = Math.max(0, Math.min(1, (st.paramVal - 45) / 35));
      if (alpha > 0.02) {
        h2.drawExtraImage(ctx, "sagittal", alpha);
      }
      if (alpha > 0.5) {
        h2.drawFocusAperture(ctx, { x: 0.41, y: 0.30 }, 0.22, 0.36);
        const noseIn = toPx(0.28, 0.39);
        const skullBase = toPx(0.42, 0.26);
        h2.drawFlowTrack(ctx, [noseIn, skullBase], t, "#F87171", { width: 2.8, pulseCount: 2, showTip: true, dashed: true });
        h2.drawShockRings(ctx, skullBase.x, skullBase.y, t, 40, "#F87171");
        h2.drawCanvasPill(ctx, skullBase.x + 40, skullBase.y - 28, "Contraindicated: Skull Base Fx!", "#F87171");
      } else {
        h2.drawFocusAperture(ctx, { x: 0.49, cy: 0.56, y: 0.56 }, 0.2, 0.32);
        const ang = toPx(0.44, 0.59);
        const fwd = toPx(0.51, 0.51);
        h2.drawFlowTrack(ctx, [ang, fwd], t, "#2DD4BF", { width: 3, pulseCount: 2, showTip: true });
        h2.drawCanvasPill(ctx, ang.x - 10, ang.y + 34, "Push Forwards & Upwards", "#2DD4BF");
      }
    }
  },

  "p3-t1": {
    simId: "p3-airway-advanced-sim",
    imageUrl: IMG_NASAL_MANDIBLE,
    extraImages: { board: IMG_CSPINE_CLINICAL },
    supportsXray: false,
    imageAlt: "Sagittal anatomy showing anterior mandibular fracture with bridle wire stabilization and airway",
    hudTitleAr: "سلك التثبيت Bridle Wire والتقيؤ على اللوح والتنبيب",
    hudBadgeEn: "Bridle Wire · Turn on Side · Endotracheal Intubation",
    interactiveParam: {
      labelAr: "مرحلة التدخل المتقدم لمجرى الهواء (Advanced Airway):",
      minLabel: "سلك الفك Bridle",
      maxLabel: "تدوير اللوح / تنبيب",
      defaultVal: 20,
      formatReadout: (v) => {
        if (v >= 65) return { text: "تقيؤ على اللوح: قلب المريض جانباً فوراً!", tone: "warn" };
        if (v >= 35) return { text: "شدة عالية/تورم: Endotracheal Intubation", tone: "info" };
        return { text: "Bridle/Stay Wire: يقلل النزف ويسند الفك ✓", tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.29, y: 0.72 },
      p1: { x: 0.56, y: 0.72 },
      handleLabel: "اسحب التدخل المتقدم ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "سلك التثبيت Bridle Wire",
        titleEn: "Stay / Bridle Wire Around Stable Teeth",
        descIq: "تثبيت مؤقت لكسر الفك الأمامي بسلك حول أسنان ثابتة على جانبي الكسر لتقليل النزف وإسناد الفك.",
        syncKeywords: ["stay or bridle wire", "anterior mandibular"],
        posPct: { x: 34, y: 72 },
        color: "#2DD4BF"
      },
      {
        id: "t2",
        labelAr: "اللسان ومجرى البلعوم",
        titleEn: "Tongue Support & Airway Patency",
        descIq: "تثبيت الفك الأمامي يمنع ارتداد اللسان للخلف وانسداد البلعوم في الكسور الأمامية.",
        syncKeywords: ["support the mandible", "cannot maintain"],
        posPct: { x: 47, y: 66 },
        color: "#38BDF8"
      },
      {
        id: "t3",
        labelAr: "مسار التنبيب الرغامي",
        titleEn: "Endotracheal Intubation Pathway",
        descIq: "يلزم التنبيب عند التورم المتوقع أو التهوية أو إصابات الرأس والوجه والصدر المشتركة.",
        syncKeywords: ["Endotracheal intubation", "significant swelling"],
        posPct: { x: 60, y: 82 },
        color: "#FBBF24"
      }
    ],
    scenarios: [
      {
        id: "sc-bridle",
        labelAr: "1. سلك التثبيت المؤقت Bridle Wire",
        badgeEn: "Anterior Mandible · Stay / Bridle Wire",
        duration: 8,
        focus: { cx: 0.39, cy: 0.70, scale: 1.55 },
        highlightTargetId: "t1",
        defaultParam: 15,
        seeIq: "التركيز على كسر الفك السفلي الأمامي والسلك المعدني الملتف حول الأسنان الثابتة على جانبي خط الكسر.",
        whyIq: "رد وتثبيت الشدف المكسورة مؤقتاً يوقف احتكاكها ونزفها ويمنع سقوط قاعدة اللسان للخلف.",
        tipIq: "الـ Stay أو Bridle wire يوضع حول أسنان ثابتة على جانبي كسر الفك الأمامي لتقليل النزف",
        tipEn: "Stay or bridle wire around stable teeth reduces bleeding and supports mandible."
      },
      {
        id: "sc-vomit-intub",
        labelAr: "2. القيء على اللوح الشوكي ودواعي التنبيب",
        badgeEn: "Turn Side on Board · Intubation Indications",
        duration: 8,
        focus: { cx: 0.50, cy: 0.62, scale: 1.1 },
        highlightTargetId: "t3",
        defaultParam: 80,
        seeIq: "تتحول الصورة إلى المصاب المثبت على لوح العمود الفقري مع بيان محور التدوير الجانبي الكامل عند القيء.",
        whyIq: "المقيد على اللوح لا يستطيع الجلوس لذلك قلبه على جانبه مع اللوح يمنع الاستنشاق وإذا فشل الحفاظ على المجرى أو توقعنا تورماً كبيراً ننتقل للتنبيب الرغامي.",
        tipIq: "القيء على اللوح = قلبه فوراً على جانبه | فشل كل الوسائل غير الجراحية = Surgical airway",
        tipEn: "Turn vomiting patient on their side on spinal board; ETT if severe or swelling anticipated."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      const alpha = Math.max(0, Math.min(1, (st.paramVal - 50) / 35));
      if (alpha > 0.02) {
        h2.drawExtraImage(ctx, "board", alpha);
      }
      if (alpha > 0.5) {
        h2.drawFocusAperture(ctx, { x: 0.48, y: 0.65 }, 0.25, 0.32);
        const p1 = toPx(0.39, 0.72);
        const p2 = toPx(0.56, 0.52);
        h2.drawFlowTrack(ctx, [p1, p2], t, "#FBBF24", { width: 2.8, pulseCount: 2, showTip: true });
        h2.drawCanvasPill(ctx, p2.x, p2.y - 34, "Turn Patient + Board on Side!", "#FBBF24");
      } else {
        h2.drawFocusAperture(ctx, { x: 0.36, y: 0.71 }, 0.2, 0.32);
        const w1 = toPx(0.28, 0.72);
        const w2 = toPx(0.41, 0.71);
        h2.drawFixedGuide(ctx, { x: 0.28, y: 0.72 }, { x: 0.41, y: 0.71 }, "Bridle / Stay Wire", "#2DD4BF", false);
        h2.drawShockRings(ctx, (w1.x + w2.x) * 0.5, w1.y, t, 36, "#2DD4BF");
      }
    }
  },

  "p3-t2": {
    simId: "p3-surgical-airway-sim",
    imageUrl: IMG_SURGICAL_NECK,
    supportsXray: false,
    imageAlt: "Anterior neck anatomical landmarks showing thyroid cartilage, cricothyroid membrane, cricoid, and 2nd-3rd tracheal rings",
    hudTitleAr: "المجرى الجراحي: Cricothyroidotomy vs Surgical Tracheostomy",
    hudBadgeEn: "Needle 45 min · Replace < 24h · 2nd-3rd Rings",
    interactiveParam: {
      labelAr: "اختيار الموضع والتقنية الجراحية (Airway Site):",
      minLabel: "غشاء حلقي درقي",
      maxLabel: "الحلقة 2-3 تراكيوستومي",
      defaultVal: 25,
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
        descIq: "البروز الحنجري العلوي الذي نتحسسه أولاً لتحديد الغشاء الحلقي الدرقي تحته مباشرة.",
        syncKeywords: ["cricoid cartilage", "superficial"],
        posPct: { x: 50, y: 31 },
        color: "#38BDF8"
      },
      {
        id: "t2",
        labelAr: "الغشاء الحلقي الدرقي",
        titleEn: "Cricothyroid Membrane (Needle / Scalpel)",
        descIq: "غشاء سطحي مجسوس: الإبرة تؤكسج 45 دقيقة والمشرط يدخل الأنبوب ويُستبدل خلال 24 ساعة لتجنب تضيق المزمار.",
        syncKeywords: ["45 minutes", "24 hours"],
        posPct: { x: 51, y: 47 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "الغضروف الحلقي",
        titleEn: "Cricoid Cartilage",
        descIq: "الحد الفاصل بين الغشاء الحلقي الدرقي في الأعلى ومجرى الشق للـ tracheostomy في الأسفل.",
        syncKeywords: ["halfway between cricoid", "suprasternal notch"],
        posPct: { x: 50, y: 60 },
        color: "#2DD4BF"
      },
      {
        id: "t4",
        labelAr: "الحلقة 2 و 3 + الثلمة",
        titleEn: "2nd & 3rd Tracheal Rings (Tracheostomy)",
        descIq: "شق التراكيوستومي منتصف المسافة بين الحلقي والثلمة فوق القص ويُفتح الشباك بالحلقة الثانية والثالثة.",
        syncKeywords: ["2nd and 3rd tracheal rings", "suprasternal notch"],
        posPct: { x: 50, y: 74 },
        color: "#F472B6"
      }
    ],
    scenarios: [
      {
        id: "sc-crico",
        labelAr: "1. Cricothyroidotomy (بالإبرة 45m وبالمشرط)",
        badgeEn: "Fastest & Safest · Replace Within 24h",
        duration: 8,
        focus: { cx: 0.50, cy: 0.48, scale: 1.45 },
        highlightTargetId: "t2",
        defaultParam: 15,
        seeIq: "الإبرة الكانيولا تدخل عبر الغشاء الحلقي الدرقي السطحي الموجود مباشرة تحت الغضروف الدرقي.",
        whyIq: "لأنه سطحي ومجسوس فهو أسرع وأسلم مخرج طارئ والإبرة تنطي 45 دقيقة والمشرط يُستبدل خلال 24 ساعة خوفاً من glottis و subglottic stenosis.",
        tipIq: "أسرع وأسلم طريقة: Cricothyroidotomy | الإبرة 45 دقيقة | التحويل خلال 24 ساعة لتفادي التضيق",
        tipEn: "Needle: ~45 min oxygenation | Replace with tracheostomy within 24 hours (stenosis risk)."
      },
      {
        id: "sc-trach",
        labelAr: "2. Surgical Tracheostomy (الحلقة 2 و 3)",
        badgeEn: "Midway Cricoid-Notch · 2nd & 3rd Rings",
        duration: 8,
        focus: { cx: 0.50, cy: 0.72, scale: 1.45 },
        highlightTargetId: "t4",
        defaultParam: 88,
        seeIq: "نزول مستوى العمل إلى منتصف المسافة بين الغضروف الحلقي والثلمة فوق القص عند الحلقات الرغامية الثانية والثالثة.",
        whyIq: "يلزم للتهوية الطويلة أو لتسهيل التخدير العام في تصليح كسور الوجه المعقدة بعيداً عن الحنجرة والأحبال الصوتية.",
        tipIq: "مكان الشق: منتصف المسافة بين cricoid cartilage و suprasternal notch عند 2nd & 3rd rings",
        tipEn: "Incision halfway between cricoid & suprasternal notch; window in 2nd & 3rd tracheal rings."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      const f = st.paramVal / 100;
      const crico = toPx(0.51, 0.47);
      const trach = toPx(0.50, 0.74);
      const curY = 0.47 + f * (0.74 - 0.47);
      h2.drawFocusAperture(ctx, { x: 0.50, y: curY }, 0.22, 0.34);
      h2.drawFixedGuide(ctx, { x: 0.50, y: 0.60 }, { x: 0.50, y: 0.86 }, "Cricoid -> Suprasternal Notch", "#2DD4BF", true);
      if (f < 0.5) {
        h2.drawFlowTrack(ctx, [toPx(0.35, 0.56), crico], t, "#FBBF24", { width: 2.6, pulseCount: 2, showTip: true });
        h2.drawShockRings(ctx, crico.x, crico.y, t, 36, "#FBBF24");
        h2.drawCanvasPill(ctx, crico.x + 95, crico.y - 18, "Cricothyroid: 45m / <24h", "#FBBF24");
      } else {
        h2.drawShockRings(ctx, trach.x, trach.y, t, 38, "#F472B6");
        h2.drawCanvasPill(ctx, trach.x + 95, trach.y, "2nd & 3rd Tracheal Rings ✓", "#2DD4BF");
      }
    }
  },

  "p4-t1": {
    simId: "p4-chest-breathing-sim",
    imageUrl: IMG_CSPINE_CLINICAL,
    supportsXray: false,
    imageAlt: "Thoracic trauma ventilation monitoring and fourth intercostal space chest tube landmark",
    hudTitleAr: "إصابات الصدر المهددة للتنفس وموقع أنبوب الصدر والمنظار",
    hudBadgeEn: "B: Auscultation & CXR · 4th ICS · Flail Chest",
    interactiveParam: {
      labelAr: "فحص حالة التنفس الصدري (Ventilation Status):",
      minLabel: "طبيعي / سماعة",
      maxLabel: "4th ICS أنبوب صدر",
      defaultVal: 45,
      formatReadout: (v) => {
        if (v >= 70) return { text: "Chest Tube: 4th ICS Anterior to Midaxillary ✓", tone: "ok" };
        if (v >= 35) return { text: "Flail Chest: >=3 أضلاع بموقعين / تمزق الحجاب", tone: "warn" };
        return { text: "تقييم التنفس: Auscultation + CXR + RR", tone: "info" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.58, y: 0.72 },
      p1: { x: 0.78, y: 0.72 },
      handleLabel: "اسحب فحص الصدر ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "الأنبوب الرغامي والاستنشاق",
        titleEn: "Aspiration & Endoscopy Removal",
        descIq: "استنشاق الأسنان أو الطقم المكسور أو القيء يسد التنفس ويستدعي التنظير endoscopy لاستخراجها.",
        syncKeywords: ["aspiration of teeth", "endoscopy"],
        posPct: { x: 52, y: 66 },
        color: "#FBBF24"
      },
      {
        id: "t2",
        labelAr: "جدار الصدر والفراغ الرابع",
        titleEn: "4th Intercostal Space (Chest Tube)",
        descIq: "الـ Pneumothorax والـ Hemothorax تعالج بأنبوب صدر في الفراغ الوربي الرابع أمام خط منتصف الإبط.",
        syncKeywords: ["fourth intercostal space", "midaxillary"],
        posPct: { x: 66, y: 77 },
        color: "#2DD4BF"
      },
      {
        id: "t3",
        labelAr: "مراقبة التنفس والسماعة",
        titleEn: "Auscultation, CXR & Respiratory Rate",
        descIq: "تقييم كفاءة التنفس بعد تأمين الهواء يتم بالسماعة وأشعة الصدر وحساب معدل التنفس.",
        syncKeywords: ["auscultation", "chest radiographs"],
        posPct: { x: 69, y: 20 },
        color: "#38BDF8"
      }
    ],
    scenarios: [
      {
        id: "sc-chesttube",
        labelAr: "1. Pneumothorax / Hemothorax وأنبوب الصدر",
        badgeEn: "Thoracostomy · 4th ICS Anterior Midaxillary",
        duration: 8,
        focus: { cx: 0.64, cy: 0.68, scale: 1.25 },
        highlightTargetId: "t2",
        defaultParam: 80,
        seeIq: "مراقبة جدار الصدر وموقع وضع أنبوب الصدر على الجانب في الفراغ الوربي الرابع أمام خط منتصف الإبط.",
        whyIq: "الاسترواح يفقد الصدر الضغط السلبي والدم يتجمع بالتجويف الجنبي فيجب تفريغهما سريعاً بأنبوب التصريف.",
        tipIq: "موقع Chest tube القياسي: fourth intercostal space anterior to the midaxillary line",
        tipEn: "Chest tube placed in 4th intercostal space anterior to midaxillary line."
      },
      {
        id: "sc-flail-endo",
        labelAr: "2. الصدر السائب وتمزق الحجاب والمنظار",
        badgeEn: "Flail Chest · Diaphragm · Endoscopy",
        duration: 8,
        focus: { cx: 0.58, cy: 0.55, scale: 1.15 },
        highlightTargetId: "t1",
        defaultParam: 45,
        seeIq: "تتبع مسار التنفس من الفم إلى الصدر والمراقبة الحيوية لكشف الضيق التنفسي والازرقاق وهبوط الضغط.",
        whyIq: "تمزق الحجاب يدفع أحشاء البطن فتضغط الرئة وتزيح المنصف للجهة المقابلة بينما كسر 3+ أضلاع بموقعين يسبب Flail chest.",
        tipIq: "Flail chest = 3+ أضلاع بموضعين | إزالة الطقم المستنشق = endoscopy",
        tipEn: "Flail chest: >=3 adjacent ribs in >=2 locations; endoscopy for aspirated dentures."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      const ptChest = toPx(0.66, 0.77);
      const ptMon = toPx(0.69, 0.20);
      h2.drawFocusAperture(ctx, { x: 0.64, y: 0.73 }, 0.22, 0.34);
      h2.drawFlowTrack(ctx, [ptChest, ptMon], t, "#38BDF8", { width: 2.2, pulseCount: 2, dashed: true });
      h2.drawShockRings(ctx, ptChest.x, ptChest.y, t, 42, "#2DD4BF");
      if (st.paramVal >= 70) {
        h2.drawCanvasPill(ctx, ptChest.x, ptChest.y - 44, "Chest Tube: 4th ICS Ant. Midaxillary ✓", "#2DD4BF");
      } else {
        h2.drawCanvasPill(ctx, ptChest.x, ptChest.y - 44, "Flail >=3 Ribs / Diaphragm Shift", "#FBBF24");
      }
    }
  },

  "p4-t2": {
    simId: "p4-circulation-intro-sim",
    imageUrl: IMG_CSPINE_CLINICAL,
    supportsXray: false,
    imageAlt: "IV fluid replacement setup and circulatory monitoring for panfacial trauma and pediatric hypovolemia",
    hudTitleAr: "مقدمة النزف بكسور الوجه والكسور الشاملة والأطفال",
    hudBadgeEn: "Closed Facial Fx vs Panfacial & Young Children",
    interactiveParam: {
      labelAr: "شدة النزف ومستوى الحجم داخل الأوعية (Intravascular Volume):",
      minLabel: "كسر وجه مغلق",
      maxLabel: "Panfacial / طفل",
      defaultVal: 30,
      formatReadout: (v) => {
        if (v >= 65) return { text: "Panfacial / طفل صغير: خطر Hypovolemia سريع!", tone: "warn" };
        return { text: "كسر مغلق معتاد: الصدمة النزفية نادرة ✓", tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.50, y: 0.54 },
      p1: { x: 0.85, y: 0.45 },
      handleLabel: "اسحب شدة النزف ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "كسور الوجه المغلقة",
        titleEn: "Relatively Closed Facial Fractures",
        descIq: "أغلب كسور هيكل الوجه إصابات مغلقة نسبياً فالنزف القاتل والصدمة النزفية غير معتادة فيها.",
        syncKeywords: ["relatively closed", "uncommon"],
        posPct: { x: 51, y: 53 },
        color: "#2DD4BF"
      },
      {
        id: "t2",
        labelAr: "تعويض الحجم الوعائي",
        titleEn: "Replacement of Intravascular Volume",
        descIq: "السيطرة النهائية على النزف تقترن دائماً بتعويض السوائل داخل الأوعية خاصة بالـ panfacial والأطفال.",
        syncKeywords: ["intravascular volume", "panfacial"],
        posPct: { x: 85, y: 26 },
        color: "#38BDF8"
      },
      {
        id: "t3",
        labelAr: "مراقبة الصدمة السريعة",
        titleEn: "Rapid Pediatric Hypovolemia Alert",
        descIq: "الأطفال الصغار يدخلون بسرعة كبيرة في نقص حجم الدم عند أي فقدان دم واضح.",
        syncKeywords: ["young children", "hypovolemia"],
        posPct: { x: 69, y: 20 },
        color: "#F87171"
      }
    ],
    scenarios: [
      {
        id: "sc-closed",
        labelAr: "1. الكسور المغلقة الاعتيادية vs Panfacial",
        badgeEn: "Closed Fractures vs Panfacial Blood Loss",
        duration: 8,
        focus: { cx: 0.55, cy: 0.46, scale: 1.15 },
        highlightTargetId: "t1",
        defaultParam: 25,
        seeIq: "الوجه والفكان تحت التقييم مع توفر خطوط السوائل والمراقبة جاهزة في الخلفية.",
        whyIq: "بينما لا تسبب الكسور الوجهية المعزولة صدمة نزفية عادة فإن كسور الوجه الشاملة Panfacial تسبب فقدان دم مهم سريرياً.",
        tipIq: "انتبه للاستثناء: كسور الوجه المغلقة نادراً ما تسبب صدمة لكن Panfacial والأطفال يختلفون",
        tipEn: "Significant blood loss can occur in panfacial fractures; children quickly develop hypovolemia."
      },
      {
        id: "sc-peds",
        labelAr: "2. سرعة حدوث Hypovolemia عند الأطفال الصغار",
        badgeEn: "Young Children · Rapid Hypovolemia",
        duration: 8,
        focus: { cx: 0.78, cy: 0.35, scale: 1.25 },
        highlightTargetId: "t2",
        defaultParam: 85,
        seeIq: "تركيز الكاميرا على أكياس المحاليل الوريدية ومراقب النبض والضغط الجاهز للتعويض الفوري.",
        whyIq: "صغر الكتلة الدموية عند الطفل الصغير يجعل أي نزف غير مسيطر عليه يترجم بسرعة إلى hypovolemia حادة.",
        tipIq: "أول ما تشوف طفل ينزف بالوجه تحضر مباشرة لتعويض السوائل ومراقبة علامات نقص الحجم",
        tipEn: "Definitive bleeding control + appropriate replacement of intravascular volume."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      const warn = st.paramVal >= 65;
      const col = warn ? "#F87171" : "#2DD4BF";
      h2.drawFocusAperture(ctx, warn ? { x: 0.80, y: 0.32 } : { x: 0.51, y: 0.53 }, 0.24, 0.32);
      h2.drawFlowTrack(ctx, [toPx(0.51, 0.53), toPx(0.85, 0.28)], t, col, { width: 2.6, pulseCount: 2, showTip: true });
      const pos = toPx(0.75, 0.38);
      if (warn) h2.drawShockRings(ctx, pos.x, pos.y, t, 46, "#F87171");
      h2.drawCanvasPill(ctx, pos.x, pos.y - 36, warn ? "Panfacial / Child: Rapid Hypovolemia!" : "Closed Facial Fx: Shock Unusual", col);
    }
  },

  "p5-t1": {
    simId: "p5-epistaxis-pack-sim",
    imageUrl: IMG_NASAL_MANDIBLE,
    supportsXray: false,
    imageAlt: "Sagittal anatomy of anterior nasal packing, inflated postnasal balloon catheter, and mandibular stay wire",
    hudTitleAr: "السيطرة على الرعاف والدك الأنفي الخلفي والكسور المزاحة",
    hudBadgeEn: "Anterior Pack · Postnasal Saline Balloon 24-48h",
    interactiveParam: {
      labelAr: "ضغط البالون الخلفي بالسلاين ومدة البقاء (Saline Inflation):",
      minLabel: "دك أمامي",
      maxLabel: "بالون خلفي 24-48h",
      defaultVal: 78,
      formatReadout: (v) => {
        if (v >= 60) return { text: "Postnasal Balloon: نفخ Saline لمدة 24-48h ✓", tone: "ok" };
        if (v >= 30) return { text: "سحب برفق للانحشار بالـ Post-nasal Space", tone: "info" };
        return { text: "Anterior Nasal Packing (رعاف الثلث الوسطي)", tone: "info" };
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
      }
    ],
    scenarios: [
      {
        id: "sc-postnasal",
        labelAr: "1. الرعاف الأمامي vs بالون البلعوم الأنفي الخلفي",
        badgeEn: "Anterior Packing vs Postnasal Balloon (24-48h)",
        duration: 8,
        focus: { cx: 0.46, cy: 0.42, scale: 1.4 },
        highlightTargetId: "t2",
        defaultParam: 80,
        seeIq: "تظهر الحشوة الأمامية في مقدمة الأنف وقسطرة البالون المنفوخة بالسلاين والمنحشرة داخل الفراغ الخلفي للأنف.",
        whyIq: "نزف الثلث الوسطي الغزير يسيل للخلف نحو البلعوم لذلك نمرر بالونين أو قسطرتين بوليتين عبر فتحتي الأنف وننفخهما بالسلاين لوقفه 24–48 ساعة.",
        tipIq: "البالون الخلفي ينتفخ بالـ saline وليس الهواء ويبقى 24 إلى 48 ساعة فقط",
        tipEn: "Inflated with saline, gently withdrawn to post-nasal space; kept 24-48 hours."
      },
      {
        id: "sc-hypovolemia",
        labelAr: "2. علامات نقص الحجم الـ 7 ورد الكسور النازفة",
        badgeEn: "7 Hypovolemia Signs · Tachycardia >100",
        duration: 8,
        focus: { cx: 0.42, cy: 0.58, scale: 1.18 },
        highlightTargetId: "t3",
        defaultParam: 45,
        seeIq: "النظرة الشاملة تربط كسر الفك المثبت بالسلك مع منطقة الفروة والأنف ومراقبة العلامات الحيوية.",
        whyIq: "تضيق ضغط النبض وتسارع القلب فوق 100 وتأخر امتلاء الشعيرات وهبوط البول والارتباك تكشف النزف الداخلي قبل هبوط الضغط.",
        tipIq: "Tachycardia بالبالغ > 100 | ضغط النبض = الانقباضي ناقص الانبساطي | الفروة: ضغط وخياط وملقط شريان",
        tipEn: "Tachycardia >100/min; narrowing pulse pressure (systolic minus diastolic)."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      const f = st.paramVal / 100;
      const ant = toPx(0.32, 0.36);
      const post = toPx(0.60, 0.48);
      h2.drawFocusAperture(ctx, f >= 0.5 ? { x: 0.58, y: 0.47 } : { x: 0.34, y: 0.36 }, 0.22, 0.32);
      h2.drawFlowTrack(ctx, [toPx(0.24, 0.41), ant, post], t, "#2DD4BF", { width: 2.6, pulseCount: 2, showTip: true });
      if (f >= 0.5) {
        h2.drawShockRings(ctx, post.x, post.y, t, 38, "#2DD4BF");
        h2.drawCanvasPill(ctx, post.x, post.y - 42, "Saline Balloon Wedged (24-48h) ✓", "#2DD4BF");
      } else {
        h2.drawCanvasPill(ctx, ant.x + 15, ant.y - 42, "Anterior Nasal Packing", "#FBBF24");
      }
    }
  },

  "p5-t2": {
    simId: "p5-embolization-sim",
    imageUrl: IMG_NASAL_MANDIBLE,
    supportsXray: false,
    imageAlt: "Midface vascular supply showing why external carotid ligation fails due to collateral circulation vs superselective embolization",
    hudTitleAr: "ربط الأوعية الدموية vs الانصمام الانتقائي الفائق",
    hudBadgeEn: "Ligation Collateral Failure vs Angiography Embolization",
    interactiveParam: {
      labelAr: "طريقة إيقاف النزف العميق المستعصي (Deep Control):",
      minLabel: "ربط السباتي",
      maxLabel: "Embolization انتقائي",
      defaultVal: 78,
      formatReadout: (v) => {
        if (v >= 55) return { text: "Superselective Embolization: قسطرة وتجلط موضعي ✓", tone: "ok" };
        return { text: "Ligation: قد يفشل بسبب Collateral Circulation!", tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.52, y: 0.78 },
      p1: { x: 0.44, y: 0.38 },
      handleLabel: "اسحب مسار القسطرة ⇅"
    },
    targets: [
      {
        id: "t1",
        labelAr: "الشبكة الغربالية والميدفيس",
        titleEn: "Ethmoidal & Midface Collateral Network",
        descIq: "تفرعات الشرايين الغربالية والوجهية متصلة بشبكة دوران جانبي تفتح طرقاً بديلة إذا رُبط جذع الشريان.",
        syncKeywords: ["ethmoidal arteries", "collateral circulation"],
        posPct: { x: 43, y: 37 },
        color: "#FBBF24"
      },
      {
        id: "t2",
        labelAr: "السباتي الخارجي والرقبة",
        titleEn: "External Carotid Artery Ligation",
        descIq: "ربط السباتي الخارجي قد يفشل بسبب تدفق الدم الراجع عبر التفرعات الجانبية.",
        syncKeywords: ["external carotid", "unsuccessful"],
        posPct: { x: 64, y: 84 },
        color: "#F87171"
      },
      {
        id: "t3",
        labelAr: "نقطة الانصمام الموجه",
        titleEn: "Catheter-Guided Angiography & Local Clotting",
        descIq: "قسطرة الأوعية تصل إلى نقطة النزف بالذات وتحقن مواداً تحفز التخثر موضعياً فتسده بنجاح.",
        syncKeywords: ["Superselective embolization", "angiography"],
        posPct: { x: 54, y: 45 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-ligation",
        labelAr: "1. فشل ربط الشرايين بسبب الدوران الجانبي",
        badgeEn: "Vessel Ligation · Collateral Circulation Bypass",
        duration: 8,
        focus: { cx: 0.48, cy: 0.56, scale: 1.2 },
        highlightTargetId: "t2",
        defaultParam: 22,
        seeIq: "الخطوط المتشابكة توضح التوصيلات الجانبية بين الشرايين العلوية والخلفية في الوجه والبلعوم الأنفي.",
        whyIq: "ربط external carotid أو ethmoidal arteries يغلق الشارع الرئيسي فقط فيلتف الدم عبر الشوارع الفرعية collateral circulation.",
        tipIq: "سبب فشل ربط external carotid و ethmoidal arteries دائماً هو collateral circulation",
        tipEn: "Ligation of external carotid & ethmoidal arteries can fail due to collateral circulation."
      },
      {
        id: "sc-embo",
        labelAr: "2. القسطرة والانصمام الانتقائي الفائق",
        badgeEn: "Superselective Embolization · Targeted Clot",
        duration: 8,
        focus: { cx: 0.51, cy: 0.44, scale: 1.4 },
        highlightTargetId: "t3",
        defaultParam: 85,
        seeIq: "دخول القسطرة الموجهة بالأشعة حتى الفرع النازف تحديداً وإغلاقه موضعياً بمواد مخثرة.",
        whyIq: "تحديد نقطة النزف بدقة عبر angiography وسدها من الداخل يمنع تدفق الدم من التفرعات الجانبية.",
        tipIq: "Superselective embolization يجمع: catheter-guided angiography + مواد تحفز التجلط موضعياً",
        tipEn: "Catheter-guided angiography identifies bleeding points -> local clotting materials."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      const embo = st.paramVal >= 55;
      if (embo) {
        h2.drawFocusAperture(ctx, { x: 0.52, y: 0.45 }, 0.22, 0.34);
        const pts = [toPx(0.64, 0.88), toPx(0.60, 0.65), toPx(0.54, 0.45), toPx(0.45, 0.38)];
        h2.drawFlowTrack(ctx, pts, t, "#2DD4BF", { width: 2.8, pulseCount: 2, showTip: true });
        const tp = toPx(0.45, 0.38);
        h2.drawShockRings(ctx, tp.x, tp.y, t, 36, "#2DD4BF");
        h2.drawCanvasPill(ctx, tp.x, tp.y - 34, "Local Clotting Induced ✓", "#2DD4BF");
      } else {
        h2.drawFocusAperture(ctx, { x: 0.50, y: 0.60 }, 0.26, 0.32);
        const p1 = [toPx(0.64, 0.85), toPx(0.52, 0.55), toPx(0.43, 0.37)];
        const p2 = [toPx(0.42, 0.27), toPx(0.43, 0.37)];
        h2.drawFlowTrack(ctx, p1, t, "#F87171", { width: 2.4, pulseCount: 2, dashed: true });
        h2.drawFlowTrack(ctx, p2, t, "#FBBF24", { width: 2.6, pulseCount: 2, showTip: true });
        const bp = toPx(0.43, 0.37);
        h2.drawCanvasPill(ctx, bp.x, bp.y - 34, "Bypass via Collateral Circulation!", "#F87171");
      }
    }
  },

  "p6-t1": {
    simId: "p6-resuscitation-sim",
    imageUrl: IMG_CSPINE_CLINICAL,
    supportsXray: false,
    imageAlt: "Trauma bay IV fluid resuscitation lines and vital signs monitoring",
    hudTitleAr: "الرقبة النافذة ومناطق النزف والإنعاش 3:1 وحدود البول",
    hudBadgeEn: "2 Large-Bore IVs · 3:1 Ratio · 2000 mL · Urine Output",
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
      p0: { x: 0.85, y: 0.24 },
      p1: { x: 0.85, y: 0.56 },
      handleLabel: "اسحب جرعة الإنعاش ⇅"
    },
    targets: [
      {
        id: "t1",
        labelAr: "الرقبة والأوعية الكبرى",
        titleEn: "Penetrating Neck Trauma & Great Vessels",
        descIq: "الطعنات النافذة بالرقبة قد تنزف داخلياً دون نزف خارجي وتسبب انتفاخاً سريعاً قاتلاً يخنق المريض.",
        syncKeywords: ["Penetrating neck trauma", "rapid neck swelling"],
        posPct: { x: 52, y: 69 },
        color: "#F87171"
      },
      {
        id: "t2",
        labelAr: "أكياس الإنعاش 3:1",
        titleEn: "Two Large-Bore IVs & 3:1 Crystalloid",
        descIq: "قسطرتان وريديتان كبيرتان بنسبة 3 مل محلول لكل 1 مل دم و 2000 مل للبالغ أو 20 مل/كغم للطفل ودم O سالب طارئ.",
        syncKeywords: ["two large-bore", "2000 mL"],
        posPct: { x: 86, y: 24 },
        color: "#2DD4BF"
      },
      {
        id: "t3",
        labelAr: "مراقبة إدرار البول",
        titleEn: "Urine Output (0.5 / 1 / 2 mL/kg/hr)",
        descIq: "البول مؤشر حساس لنتاج القلب وأقل من 0.5 بالغ أو 1 طفل أو 2 رضيع < سنة يعني نقص السوائل.",
        syncKeywords: ["Urine output", "0.5 mL/kg"],
        posPct: { x: 69, y: 20 },
        color: "#FBBF24"
      }
    ],
    scenarios: [
      {
        id: "sc-iv",
        labelAr: "1. القسطرتان الوريديتان والإنعاش 3:1 و 2000 mL",
        badgeEn: "2 Large-Bore IVs · 3:1 · Group O Negative",
        duration: 8,
        focus: { cx: 0.78, cy: 0.36, scale: 1.3 },
        highlightTargetId: "t2",
        defaultParam: 90,
        seeIq: "أكياس المحاليل الوريدية المعلقة ومضخات التسريب السريع بجانب شاشة مراقبة النبض وضغط الدم.",
        whyIq: "نحتاج 3 مل من المحلول البلوري لكل 1 مل دم مفقود لأن المحاليل تتوزع خارج الأوعية وعند الصدمة الجراحية نستخدم دم O سالب حتى يتوفر المطابق.",
        tipIq: "أرقام ذهبية: 2 large-bore IVs | نسبة 3:1 | بالغ 2000 mL وطفل 20 mL/kg | دم O negative",
        tipEn: "3 mL crystalloid : 1 mL blood | Adult bolus 2000 mL (20 mL/kg child) | O negative."
      },
      {
        id: "sc-neck-urine",
        labelAr: "2. انتفاخ الرقبة القاتل وحدود إدرار البول",
        badgeEn: "Neck Swelling · Urine <0.5 / <1 / <2",
        duration: 8,
        focus: { cx: 0.58, cy: 0.55, scale: 1.2 },
        highlightTargetId: "t1",
        defaultParam: 35,
        seeIq: "ربط منطقة الرقبة الخطرة مع شاشة الاستقرار الدموي ومراقبة إدرار البول عبر القسطرة البولية.",
        whyIq: "النزف الداخلي يتركز في الصدر والبطن وخلف الصفاق والحوض والعظام الطويلة والبول يكشف كفاية التروية الكلوية والقلبية.",
        tipIq: "نقص السوائل = البول أقل من 0.5 بالغ وأقل من 1 طفل وأقل من 2 رضيع < سنة",
        tipEn: "Urine <0.5 (adult) / <1 (child) / <2 (<1 yr) mL/kg/hr suggests inadequate fluid."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      const f = st.paramVal / 100;
      const col = f >= 0.75 ? "#2DD4BF" : f >= 0.45 ? "#FBBF24" : "#F87171";
      h2.drawFocusAperture(ctx, { x: 0.85, y: 0.36 }, 0.24, 0.32);
      h2.drawFlowTrack(ctx, [toPx(0.86, 0.22), toPx(0.85, 0.46), toPx(0.87, 0.68)], t, col, { width: 3, pulseCount: 3, showTip: true });
      const badgePt = toPx(0.76, 0.52);
      h2.drawCanvasPill(ctx, badgePt.x, badgePt.y, `Bolus ${Math.round(f * 2000)} mL (3:1)`, col);
    }
  },

  "p6-t2": {
    simId: "p6-avpu-pupil-sim",
    imageUrl: IMG_CSPINE_CLINICAL,
    supportsXray: false,
    imageAlt: "Rapid neurological assessment using AVPU scale and direct/consensual pupillary light reflex",
    hudTitleAr: "تقييم العجز العصبي السريع (AVPU) وفحص الحدقتين",
    hudBadgeEn: "D: AVPU Scale · Direct & Consensual Pupil Light",
    interactiveParam: {
      labelAr: "درجة استجابة المصاب على مقياس AVPU:",
      minLabel: "A واعي",
      maxLabel: "U لا يستجيب",
      defaultVal: 20,
      formatReadout: (v) => {
        if (v < 25) return { text: "A: Alert (صاحي ومدرك) ✓", tone: "ok" };
        if (v < 50) return { text: "V: Voice (يرد للأمر الكلامي)", tone: "info" };
        if (v < 75) return { text: "P: Painful Stimuli (يرد للألم فقط)", tone: "warn" };
        return { text: "U: Unresponsive (عديم الاستجابة!)", tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.44, y: 0.44 },
      p1: { x: 0.60, y: 0.44 },
      handleLabel: "اسحب درجة AVPU ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "العين وفحص الحدقة",
        titleEn: "Direct & Consensual Pupillary Reaction",
        descIq: "فحص تفاعل الحدقة للضوء مباشرة في نفس العين وتوافقياً في العين المقابلة مع التوثيق والتكرار.",
        syncKeywords: ["pupil reaction", "directly and consensually"],
        posPct: { x: 52, y: 49 },
        color: "#FBBF24"
      },
      {
        id: "t2",
        labelAr: "الاستجابة السمعية والألمية",
        titleEn: "AVPU: Alert, Voice, Painful, Unresponsive",
        descIq: "تقييم سريع من 4 نقاط يحدد درجة الوعي المبدئية فور الانتهاء من A و B و C.",
        syncKeywords: ["four-point AVPU", "Unresponsive"],
        posPct: { x: 48, y: 46 },
        color: "#2DD4BF"
      },
      {
        id: "t3",
        labelAr: "المراقبة المستمرة",
        titleEn: "Repeated Exam Until Stable",
        descIq: "تُعاد فحوصات الحدقة والوعي بانتظام على الشاشة السريرية لحين استقرار المصاب.",
        syncKeywords: ["until the patient is stable", "degree of head injury"],
        posPct: { x: 69, y: 20 },
        color: "#38BDF8"
      }
    ],
    scenarios: [
      {
        id: "sc-avpu",
        labelAr: "1. مقياس النقاط الأربع AVPU في المسح الأولي",
        badgeEn: "A-V-P-U · Rapid Neurological Disability",
        duration: 8,
        focus: { cx: 0.50, cy: 0.48, scale: 1.48 },
        highlightTargetId: "t2",
        defaultParam: 15,
        seeIq: "الطبيب يفحص استجابة المريض عند الرأس بتوجيه الكلام ثم المنبه المؤلم إذا لم يستجب.",
        whyIq: "في المسح الأولي D نحتاج أداة سريعة بالثواني لتصنيف الوعي قبل الدخول بحسابات جدول غلاسكو التفصيلية.",
        tipIq: "AVPU = Alert ثم Voice ثم Painful stimuli ثم Unresponsive وتُدمج مع فحص الحدقة",
        tipEn: "Four-point AVPU scale coupled with pupil reaction gives rapid head injury assessment."
      },
      {
        id: "sc-pupil",
        labelAr: "2. التفاعل المباشر والتوافقي للحدقة للضوء",
        badgeEn: "Direct & Consensual Light Reflex",
        duration: 8,
        focus: { cx: 0.52, cy: 0.49, scale: 1.7 },
        highlightTargetId: "t1",
        defaultParam: 60,
        seeIq: "تسليط حزمة ضوئية على العين لملاحظة انقباض الحدقة المباشر في العين المفحوصة والتوافقي في الأخرى.",
        whyIq: "التوثيق المبكر وتكرار الفحص يكشفان أي تغير طارئ يدل على نزف أو وذمة دماغية ضاغطة.",
        tipIq: "يجب توثيق استجابة الحدقة وفحصها مباشرة وتوافقياً بشكل متكرر حتى استقرار المريض",
        tipEn: "Document and repeatedly examine pupillary response directly and consensually until stable."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      const eye = toPx(0.52, 0.49);
      const idx = Math.min(3, Math.floor(st.paramVal / 25));
      const tags = ["A: Alert ✓", "V: Responds to Voice", "P: Painful Stimuli", "U: Unresponsive!"];
      const cols = ["#2DD4BF", "#38BDF8", "#FBBF24", "#F87171"];
      h2.drawFocusAperture(ctx, { x: 0.51, y: 0.48 }, 0.19, 0.36);
      h2.drawFlowTrack(ctx, [toPx(0.45, 0.42), eye], t, "#FBBF24", { width: 2.4, pulseCount: 2, showTip: true });
      h2.drawShockRings(ctx, eye.x, eye.y, t, 32, cols[idx]);
      h2.drawCanvasPill(ctx, eye.x + 12, eye.y - 40, tags[idx], cols[idx]);
    }
  },

  "p7-t1": {
    simId: "p7-pupil-gcs-sim",
    imageUrl: IMG_NASAL_MANDIBLE,
    supportsXray: false,
    imageAlt: "Sagittal cranial and orbital anatomy showing optic nerve, oculomotor nerve zone, and intracranial pressure relationship",
    hudTitleAr: "توسع الحدقة المماثل للجهة ومبادئ مقياس غلاسكو GCS",
    hudBadgeEn: "Ipsilateral Dilated Pupil · ICP · GCS 3-15 (<8 Unsafe)",
    interactiveParam: {
      labelAr: "درجة الضغط داخل القحف ومقياس غلاسكو (GCS Level):",
      minLabel: "GCS 3 غيبوبة/توسع",
      maxLabel: "GCS 15 واعي",
      defaultVal: 30,
      formatReadout: (v) => {
        const gcs = Math.round(3 + (v / 100) * 12);
        if (gcs < 8) return { text: `GCS = ${gcs} (<8): عاجز عن حماية مجرى الهواء!`, tone: "warn" };
        if (gcs < 13) return { text: `GCS = ${gcs}: اضطراب متوسط راقب الحدقة`, tone: "info" };
        return { text: `GCS = ${gcs} (واعي ومدرك) ✓`, tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.34, y: 0.16 },
      p1: { x: 0.62, y: 0.16 },
      handleLabel: "اسحب درجة GCS ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "مقلة العين والمنطقة الحجاجية",
        titleEn: "1. Direct Injury to the Eye",
        descIq: "أول سبب لتوسع الحدقة في نفس الجهة هو إصابة مباشرة في مقلة العين وعضلات القزحية.",
        syncKeywords: ["Direct injury to the eye", "Ipsilateral"],
        posPct: { x: 34, y: 24 },
        color: "#FBBF24"
      },
      {
        id: "t2",
        labelAr: "العصب البصري (CN II)",
        titleEn: "2. Optic Nerve Damage",
        descIq: "ثاني سبب هو أذية العصب البصري الذي يعطل الإحساس الوارد للضوء.",
        syncKeywords: ["Optic nerve damage"],
        posPct: { x: 46, y: 21 },
        color: "#38BDF8"
      },
      {
        id: "t3",
        labelAr: "ضغط العصب الثالث والجمجمة",
        titleEn: "3. Oculomotor Compression & High ICP",
        descIq: "ثالث سبب هو انضغاط العصب المحرك للعين CN III نتيجة ارتفاع الضغط داخل الجمجمة خاصة مع هبوط الوعي.",
        syncKeywords: ["Oculomotor nerve compression", "intracranial pressure"],
        posPct: { x: 58, y: 22 },
        color: "#F87171"
      }
    ],
    scenarios: [
      {
        id: "sc-ipsi",
        labelAr: "1. الأسباب الثلاثة للحدقة المتوسعة وارتفاع ICP",
        badgeEn: "3 Causes of Ipsilateral Dilating Pupil",
        duration: 8,
        focus: { cx: 0.47, cy: 0.24, scale: 1.45 },
        highlightTargetId: "t3",
        defaultParam: 28,
        seeIq: "التركيز على الدماغ وقاعدة الجمجمة الأمامية ومسار العصب البصري والعصب المحرك للعين خلف الحجاج.",
        whyIq: "ارتفاع الضغط داخل الجمجمة يدفع أنسجة الدماغ للأسفل فتضغط على العصب الثالث وتسبب توسع الحدقة بنفس الجهة مع هبوط الوعي.",
        tipIq: "أسباب توسع الحدقة بنفس الجهة: ضربة مباشرة للعين + أذية optic nerve + ضغط oculomotor nerve",
        tipEn: "Ipsilateral dilating pupil + decreased consciousness = sign of increased intracranial pressure."
      },
      {
        id: "sc-gcs-rule",
        labelAr: "2. حدود مقياس GCS (3–15) واستبعاد المقلدات",
        badgeEn: "GCS 3-15 · Exclude Hypoglycaemia/Alcohol/Drugs",
        duration: 8,
        focus: { cx: 0.52, cy: 0.30, scale: 1.18 },
        highlightTargetId: "t2",
        defaultParam: 32,
        seeIq: "مؤشر درجة الوعي يظهر عتبة الخطر أقل من 8 مع ربط الدماغ بمجرى الهواء في الأسفل.",
        whyIq: "يجب نفي هبوط السكر والكحول والمخدرات أولاً وكل مريض GCS مالته أقل من 8 يفقد منعكسات حماية مجرى الهواء.",
        tipIq: "نستبعد hypoglycaemia و alcohol و drug abuse | أقل مجموع 3 وأعلى 15 | تحت 8 غير آمن للمجرى",
        tipEn: "Exclude hypoglycaemia, alcohol, drug abuse. GCS < 8 unable to protect airway."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      const gcs = Math.round(3 + (st.paramVal / 100) * 12);
      const col = gcs < 8 ? "#F87171" : gcs < 13 ? "#FBBF24" : "#2DD4BF";
      h2.drawFocusAperture(ctx, { x: 0.47, y: 0.22 }, 0.22, 0.34);
      const brain = toPx(0.58, 0.20);
      const eye = toPx(0.34, 0.24);
      h2.drawFlowTrack(ctx, [brain, eye], t, col, { width: 2.8, pulseCount: 2, showTip: true });
      if (gcs < 8) h2.drawShockRings(ctx, brain.x, brain.y, t, 44, "#F87171");
      h2.drawCanvasPill(ctx, toPx(0.47, 0.10).x, toPx(0.47, 0.10).y, `GCS ${gcs}/15 ${gcs < 8 ? "(Airway Unprotected!)" : "✓"}`, col);
    }
  },

  "p7-t2": {
    simId: "p7-gcs-table-sim",
    imageUrl: IMG_CSPINE_CLINICAL,
    supportsXray: false,
    imageAlt: "Clinical neurological examination of eyes, verbal response, and motor posture for GCS scoring",
    hudTitleAr: "جدول مقياس غلاسكو الكامل (Eyes 4 + Verbal 5/T + Motor 6)",
    hudBadgeEn: "E(4) + V(5/T) + M(6) · Decorticate 3 vs Decerebrate 2",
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
        syncKeywords: ["Verbal", "Intubated patient"],
        posPct: { x: 54, y: 54 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "الحركة والذراع (Motor 6–1)",
        titleEn: "Motor: Decorticate (3) vs Decerebrate (2)",
        descIq: "يطيع 6 يحدد الألم 5 يسحب 4 ثني غير طبيعي Decorticate 3 تمدد Decerebrate 2 ولا استجابة 1.",
        syncKeywords: ["decorticate", "decerebrate"],
        posPct: { x: 64, y: 74 },
        color: "#F472B6"
      }
    ],
    scenarios: [
      {
        id: "sc-ev",
        labelAr: "1. محور العين (4) ومحور الكلام (5 أو T للمنبّب)",
        badgeEn: "Eyes 4-1 · Verbal 5-1 & Intubated T",
        duration: 8,
        focus: { cx: 0.51, cy: 0.51, scale: 1.45 },
        highlightTargetId: "t1",
        defaultParam: 80,
        seeIq: "مراقبة فتح جفون المريض وكلامه عند الفم مع ملاحظة أنبوب التنفس إذا كان منبباً.",
        whyIq: "إذا كان المريض منبّباً لا يستطيع الكلام فنضع حرف T في خانة Verbal بدلاً من تقييم خاطئ.",
        tipIq: "العيون أعلى درجة 4 والكلام أعلى درجة 5 وإذا منبّب ياخذ T",
        tipEn: "Eyes max 4 | Verbal max 5 (Intubated = T) | Motor max 6."
      },
      {
        id: "sc-motor",
        labelAr: "2. محور الحركة (6–1) وفرق Decorticate و Decerebrate",
        badgeEn: "Motor 6-1 · Decorticate 3 vs Decerebrate 2",
        duration: 8,
        focus: { cx: 0.64, cy: 0.72, scale: 1.25 },
        highlightTargetId: "t3",
        defaultParam: 40,
        seeIq: "متابعة استجابة الذراع واليد للمنبه عند المريض لتحديد الدرجة الحركية من 1 إلى 6.",
        whyIq: "الثني غير الطبيعي Decorticate ياخذ 3 أما التمدد للخارج Decerebrate فياخذ 2 وهو أخطر ويدل على أذية أعمق بجذع الدماغ.",
        tipIq: "احفظها: Decorticate = ثني غير طبيعي (3) | Decerebrate = تمدد غير طبيعي (2)",
        tipEn: "Abnormal flexion (decorticate) = 3; Extension (decerebrate) = 2."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      const m = Math.max(1, Math.min(6, Math.round(1 + (st.paramVal / 100) * 5)));
      const col = m <= 3 ? "#F87171" : m === 4 ? "#FBBF24" : "#2DD4BF";
      const arm = toPx(0.64, 0.74);
      h2.drawFocusAperture(ctx, { x: 0.60, y: 0.68 }, 0.25, 0.32);
      if (m <= 3) h2.drawShockRings(ctx, arm.x, arm.y, t, 42, col);
      h2.drawCanvasPill(ctx, arm.x, arm.y - 42, m === 3 ? "Decorticate Flexion (M3)" : m === 2 ? "Decerebrate Extension (M2)" : `Motor Score M${m}`, col);
    }
  },

  "p8-t1": {
    simId: "p8-exposure-vision-sim",
    imageUrl: IMG_NASAL_MANDIBLE,
    supportsXray: false,
    imageAlt: "Orbital and eye anatomy for assessing vision-threatening injuries, proptosis, and pupil reaction",
    hudTitleAr: "التعريض Logroll والمسح الثانوي وإصابات البصر الأربعة",
    hudBadgeEn: "Exposure + Logroll · Secondary Survey · Vision Threats",
    interactiveParam: {
      labelAr: "الضغط خلف المقلة وتهديد العصب البصري (Retrobulbar Pressure):",
      minLabel: "طبيعي سليم",
      maxLabel: "نزف خلف المقلة",
      defaultVal: 72,
      formatReadout: (v) => {
        if (v >= 65) return { text: "Retrobulbar Hemorrhage: خطر جحوظ وضغط بصري!", tone: "warn" };
        if (v >= 35) return { text: "فحص: Vision + Pupil + Proptosis + Eyelid", tone: "info" };
        return { text: "عين وجفن سليمان + حرارة غرفة دافئة ✓", tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.26, y: 0.24 },
      p1: { x: 0.44, y: 0.24 },
      handleLabel: "اسحب ضغط الحجاج ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "النزف خلف المقلة والجحوظ",
        titleEn: "Orbital Compartment Syndrome & Retrobulbar Hemorrhage",
        descIq: "تجمع الدم خلف العين يرفع ضغط الحجاج ويدفع المقلة للأمام (proptosis) ويهدد بالعمى.",
        syncKeywords: ["Orbital compartment", "retrobulbar hemorrhage"],
        posPct: { x: 35, y: 24 },
        color: "#F87171"
      },
      {
        id: "t2",
        labelAr: "العصب البصري الرضحي",
        titleEn: "Traumatic Optic Neuropathy",
        descIq: "إصابة العصب البصري تفقد المريض الإبصار وتؤثر في استجابة الحدقة للضوء.",
        syncKeywords: ["Traumatic optic neuropathy", "pupil size"],
        posPct: { x: 46, y: 21 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "سلامة المقلة والجفن",
        titleEn: "Open/Closed Globe & Eyelid Integrity",
        descIq: "فحص كل عين للتحقق من الرؤية والحدقة والجحوظ وسلامة الجفن المغطي للمقلة.",
        syncKeywords: ["eyelid integrity", "proptosis"],
        posPct: { x: 25, y: 24 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-vision",
        labelAr: "1. الإصابات الأربعة المهددة للبصر وفحص العين",
        badgeEn: "4 Vision Threats · Vision/Pupil/Proptosis/Eyelid",
        duration: 8,
        focus: { cx: 0.36, cy: 0.24, scale: 1.55 },
        highlightTargetId: "t1",
        defaultParam: 80,
        seeIq: "المنطقة الحجاجية والعصب البصري خلف العين مع مؤشر الضغط الذي يبرز إصابات البصر المهددة للنظر.",
        whyIq: "بمجرد استقرار المريض يكون الكشف المبكر عن النزف خلف المقلة واعتلال العصب البصري وتمزق المقلة أو الجفن حاسماً لإنقاذ البصر.",
        tipIq: "نفحص بالعين 4 شغلات: Vision بكل عين + Pupil size/reaction + Proptosis + Eyelid integrity",
        tipEn: "Initial assessment: vision in each eye, pupil size & reaction, proptosis, eyelid integrity."
      },
      {
        id: "sc-exposure",
        labelAr: "2. التعريض الدافئ و Logroll والمسح الثانوي",
        badgeEn: "Warm Exposure · Logroll · Secondary Survey",
        duration: 8,
        focus: { cx: 0.48, cy: 0.42, scale: 1.15 },
        highlightTargetId: "t3",
        defaultParam: 25,
        seeIq: "نظرة شاملة للرأس والعنق والعمود الفقري لتذكيرنا بفحص كل الجسم من الرأس للقدم في بيئة دافئة.",
        whyIq: "نزع الملابس الكامل في بيئة دافئة مع قلب المريض بـ logroll يكشف إصابات الظهر المخفية ثم يُدمج Pupil + GCS بالمسح الثانوي.",
        tipIq: "فحص الظهر بـ logroll والبيئة لازم warm والمسح الثانوي يجمع pupil reactions و GCS",
        tipEn: "Warm environment, back examined by logroll; secondary survey combines pupils + GCS."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      const warn = st.paramVal >= 65;
      const orb = toPx(0.35, 0.24);
      const col = warn ? "#F87171" : "#2DD4BF";
      h2.drawFocusAperture(ctx, { x: 0.35, y: 0.24 }, 0.20, 0.35);
      if (warn) {
        h2.drawFlowTrack(ctx, [toPx(0.45, 0.22), orb, toPx(0.24, 0.24)], t, "#F87171", { width: 2.8, pulseCount: 2, showTip: true });
        h2.drawShockRings(ctx, orb.x, orb.y, t, 40, "#F87171");
      }
      h2.drawCanvasPill(ctx, orb.x + 20, orb.y + 42, warn ? "Retrobulbar Pressure -> Proptosis!" : "Vision + Pupil + Eyelid OK ✓", col);
    }
  },

  "p8-t2": {
    simId: "p8-transfer-sim",
    imageUrl: IMG_CSPINE_CLINICAL,
    supportsXray: false,
    imageAlt: "Haemodynamically stable trauma patient prepared for early transfer with experienced anesthetist",
    hudTitleAr: "الساعة الذهبية وشروط النقل المبكر إلى المركز المتخصص",
    hudBadgeEn: "Golden Hour · Early Transfer · Anesthetist Escort",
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
        id: "sc-golden",
        labelAr: "1. مفهوم الساعة الذهبية وأهمية النقل المبكر",
        badgeEn: "Golden Hour · Early Appropriate Transfer",
        duration: 8,
        focus: { cx: 0.54, cy: 0.45, scale: 1.1 },
        highlightTargetId: "t3",
        defaultParam: 55,
        seeIq: "الفريق الطبي يثبت المريض على الحمالة المتنقلة بأقصى سرعة مع تجهيز أجهزة المراقبة والنقل.",
        whyIq: "ضياع الساعة الذهبية في موقع الحادث يؤخر الرعاية النهائية لذا يُعد النقل المبكر للمرفق المناسب أهم مساهم بنجاح النتيجة.",
        tipIq: "أغلب المرضى يقضون الـ golden hour بموقع الحادث | أهم عامل نجاح: early transfer لمركز مناسب",
        tipEn: "Early transfer to an appropriate care facility is the most important contributor to outcome."
      },
      {
        id: "sc-escort",
        labelAr: "2. شروط النقل الإجباري ووجود طبيب التخدير",
        badgeEn: "Stable Patient + Experienced Anesthetist",
        duration: 8,
        focus: { cx: 0.60, cy: 0.35, scale: 1.25 },
        highlightTargetId: "t1",
        defaultParam: 88,
        seeIq: "التحقق من استقرار العلامات الحيوية على الشاشة ووجود الطبيب عند رأس المريض لتأمين المجرى أثناء النقل.",
        whyIq: "النقل بدون استقرار هيموديناميكي أو بدون مخدر متمرس يعرض المصاب لتوقف تنفس أو صدمة قاتلة في سيارة الإسعاف.",
        tipIq: "شروط النقل من مستشفى الاستقبال الأولي: استقرار دموي وقلبي + مرافقة experienced anesthetist",
        tipEn: "Must be haemodynamically & cardiovascularly stable + send an experienced anesthetist."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      const ok = st.paramVal >= 70;
      const col = ok ? "#2DD4BF" : st.paramVal >= 40 ? "#FBBF24" : "#F87171";
      h2.drawFocusAperture(ctx, { x: 0.58, y: 0.36 }, 0.28, 0.30);
      h2.drawFlowTrack(ctx, [toPx(0.49, 0.50), toPx(0.69, 0.22), toPx(0.86, 0.24)], t, col, { width: 2.6, pulseCount: 2, showTip: true });
      const bp = toPx(0.69, 0.34);
      h2.drawCanvasPill(ctx, bp.x, bp.y, ok ? "Stable + Anesthetist Escort ✓" : "Stabilize Before Transfer!", col);
    }
  },

  "p9-t1": {
    simId: "p9-trimodal-sim",
    imageUrl: IMG_CSPINE_CLINICAL,
    supportsXray: false,
    imageAlt: "Emergency resuscitation and surgical readiness illustrating the trimodal distribution of trauma mortality",
    hudTitleAr: "قمم الوفيات الثلاثة والجراحة المنقذة للحياة قبل النقل",
    hudBadgeEn: "Trimodal Mortality · Peak 1 / Peak 2 Golden Hour / Peak 3",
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
      p0: { x: 0.22, y: 0.84 },
      p1: { x: 0.82, y: 0.84 },
      handleLabel: "اسحب قمم الوفيات ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "القمة 1: الدماغ والأوعية الكبرى",
        titleEn: "First Peak (Seconds or Minutes)",
        descIq: "إصابات بالغة جداً بالدماغ والقلب والأوعية الكبرى مثل الأبهر وتقع خلال ثوانٍ أو دقائق.",
        syncKeywords: ["first peak", "heart and great vessels"],
        posPct: { x: 48, y: 48 },
        color: "#F87171"
      },
      {
        id: "t2",
        labelAr: "القمة 2: الساعة الذهبية",
        titleEn: "Second Peak (Minutes to 1+ Hours)",
        descIq: "تحدث بسبب انسداد مجرى الهواء أو النزف أو إصابة الرأس وتُنقذ بالـ ATLS السريع في الساعة الذهبية.",
        syncKeywords: ["second peak", "golden hour"],
        posPct: { x: 64, y: 58 },
        color: "#2DD4BF"
      },
      {
        id: "t3",
        labelAr: "الجراحة المنقذة والقمة 3",
        titleEn: "Splenectomy Before Transfer & Peak 3",
        descIq: "جراحة منقذة كـ splenectomy قد تلزم قبل النقل وتحدث القمة الثالثة بعد أيام لأسابيع بـ sepsis وفشل الأعضاء.",
        syncKeywords: ["splenectomy", "sepsis"],
        posPct: { x: 84, y: 45 },
        color: "#FBBF24"
      }
    ],
    scenarios: [
      {
        id: "sc-peak2",
        labelAr: "1. القمة الأولى vs القمة الثانية (الساعة الذهبية)",
        badgeEn: "Peak 1 (Sec/Min) vs Peak 2 (Golden Hour)",
        duration: 8,
        focus: { cx: 0.54, cy: 0.52, scale: 1.18 },
        highlightTargetId: "t2",
        defaultParam: 48,
        seeIq: "الطاقم يعالج مجرى الهواء والنزف وإصابة الرأس بسرعة قصوى خلال الدقائق والساعة الأولى الحرجة.",
        whyIq: "القمة الأولى تحدث بثوانٍ ودقائق من أذية الدماغ والقلب بينما القمة الثانية هي ميدان الإنقاذ الحقيقي لنظام ATLS.",
        tipIq: "القمة الثانية (Golden hour) أسبابها: airway compromise + hemorrhage + head injury",
        tipEn: "Second peak (minutes to 1+ hr): airway compromise, hemorrhage, head injury."
      },
      {
        id: "sc-peak3",
        labelAr: "2. الجراحة المنقذة قبل النقل والقمة الثالثة",
        badgeEn: "Splenectomy · Peak 3 Sepsis & MOF",
        duration: 8,
        focus: { cx: 0.68, cy: 0.48, scale: 1.15 },
        highlightTargetId: "t3",
        defaultParam: 82,
        seeIq: "الاستعداد للتنبيب والجراحة المنقذة للحياة داخل المستشفى لمنع مضاعفات الإنتان المتأخرة.",
        whyIq: "تأمين الهواء وإيقاف النزف الداخلي بعملية مثل splenectomy قبل النقل يقللان حدوث sepsis وفشل الأعضاء بالقمة الثالثة.",
        tipIq: "مثال جراحة منقذة قبل النقل: splenectomy | القمة الثالثة: sepsis أو multi organs failure",
        tipEn: "Life-saving surgery e.g. splenectomy prior to transfer; Peak 3: sepsis or multi-organ failure."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      const f = st.paramVal / 100;
      const p1 = toPx(0.28, 0.80);
      const p2 = toPx(0.54, 0.72);
      const p3 = toPx(0.80, 0.78);
      h2.drawFlowTrack(ctx, [p1, p2, p3], t, "#38BDF8", { width: 2.5, pulseCount: 2, showTip: true });
      if (f < 0.33) {
        h2.drawFocusAperture(ctx, { x: 0.48, y: 0.48 }, 0.22, 0.34);
        h2.drawShockRings(ctx, p1.x, p1.y, t, 36, "#F87171");
        h2.drawCanvasPill(ctx, p1.x + 50, p1.y - 34, "Peak 1: Brain / Heart / Great Vessels", "#F87171");
      } else if (f < 0.68) {
        h2.drawFocusAperture(ctx, { x: 0.56, y: 0.56 }, 0.24, 0.32);
        h2.drawShockRings(ctx, p2.x, p2.y, t, 40, "#2DD4BF");
        h2.drawCanvasPill(ctx, p2.x, p2.y - 38, "Peak 2: Golden Hour (ATLS Saves Lives) ✓", "#2DD4BF");
      } else {
        h2.drawFocusAperture(ctx, { x: 0.78, y: 0.45 }, 0.24, 0.32);
        h2.drawShockRings(ctx, p3.x, p3.y, t, 36, "#FBBF24");
        h2.drawCanvasPill(ctx, p3.x - 45, p3.y - 36, "Peak 3: Sepsis / Multi-Organ Failure", "#FBBF24");
      }
    }
  },

  "p9-t2": {
    simId: "p9-prehospital-sim",
    imageUrl: IMG_CSPINE_CLINICAL,
    supportsXray: false,
    imageAlt: "Trained paramedical prehospital care team securing airway, cervical spine, and IV access before rapid ED transfer",
    hudTitleAr: "الرعاية ما قبل المستشفى (Prehospital Care) بالموقع",
    hudBadgeEn: "Paramedics · Airway+C-Spine · IV Fluids · Rapid ED Transfer",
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
      p0: { x: 0.46, y: 0.66 },
      p1: { x: 0.86, y: 0.46 },
      handleLabel: "اسحب خطوات المسعفين ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "مجرى الهواء والرقبة",
        titleEn: "1. Airway + Cervical Spine Control",
        descIq: "أول مهمة للمسعفين المدربين في موقع الحادث هي تأمين مجرى الهواء مع تثبيت الفقرات العنقية.",
        syncKeywords: ["airway with appropriate cervical spine", "paramedical"],
        posPct: { x: 52, y: 66 },
        color: "#2DD4BF"
      },
      {
        id: "t2",
        labelAr: "المدخل الوريدي والسوائل",
        titleEn: "2. IV Access & Fluid Resuscitation",
        descIq: "ثاني مهمة هي فتح مدخل وريدي مناسب والبدء بالإنعاش بالسوائل مباشرة.",
        syncKeywords: ["intravenous access", "fluid resuscitation"],
        posPct: { x: 85, y: 26 },
        color: "#38BDF8"
      },
      {
        id: "t3",
        labelAr: "التثبيت والنقل السريع للطوارئ",
        titleEn: "3. Stabilize Before Rapid Transfer to ED",
        descIq: "ثالث مهمة استقرار حالة المريض وتثبيته قبل نقله السريع إلى قسم الطوارئ.",
        syncKeywords: ["stabilizing", "emergency department"],
        posPct: { x: 40, y: 74 },
        color: "#FBBF24"
      }
    ],
    scenarios: [
      {
        id: "sc-paramedics",
        labelAr: "1. التدخل المهني في موقع الحادث (3 مهام)",
        badgeEn: "Scene of Event · Trained Paramedical Personnel",
        duration: 8,
        focus: { cx: 0.56, cy: 0.52, scale: 1.1 },
        highlightTargetId: "t1",
        defaultParam: 85,
        seeIq: "الحزمة المتكاملة للمسعف المدرب: طوق العنق واللوح الشوكي عند الرأس مع المداخل الوريدية والسوائل قبل الانطلاق لقسم الطوارئ.",
        whyIq: "الرعاية الفعالة تبدأ بمكان الحادث نفسه وليس عند باب المستشفى مما ينقذ المصاب قبل الوصول لقسم الطوارئ.",
        tipIq: "الـ Prehospital care تشمل: 1) Airway+C-spine 2) IV access+fluids 3) Stabilizing قبل النقل للـ ED",
        tipEn: "Airway + C-spine control, IV access & fluid resuscitation, stabilize before rapid ED transfer."
      },
      {
        id: "sc-ed-transfer",
        labelAr: "2. التوازن بين التثبيت والنقل السريع للـ ED",
        badgeEn: "Stabilize -> Rapid Transfer to ED",
        duration: 8,
        focus: { cx: 0.68, cy: 0.45, scale: 1.2 },
        highlightTargetId: "t3",
        defaultParam: 92,
        seeIq: "مسار متسلسل يربط تأمين الهواء والرقبة بالإنعاش الوريدي وصولاً للاستقرار التام والنقل السريع.",
        whyIq: "الجمع بين الإنعاش السريع في الموقع والنقل السريع يحفظ الساعة الذهبية ويقلل وفيات القمة الثانية.",
        tipIq: "الكادر المسؤول بالـ Prehospital care هم trained paramedical personnel في موقع الحادث",
        tipEn: "Active professional intervention at the scene by trained paramedical personnel."
      }
    ],
    drawOverlay(ctx, vw, vh, t, st, toPx, h2) {
      const step = st.paramVal < 35 ? 1 : st.paramVal < 70 ? 2 : 3;
      const pts = [toPx(0.52, 0.66), toPx(0.85, 0.28), toPx(0.41, 0.74)];
      h2.drawFlowTrack(ctx, pts, t, "#2DD4BF", { width: 2.6, pulseCount: 2, showTip: true });
      const activePt = pts[step - 1];
      h2.drawFocusAperture(ctx, step === 1 ? { x: 0.52, y: 0.64 } : step === 2 ? { x: 0.85, y: 0.30 } : { x: 0.54, y: 0.52 }, 0.24, 0.30);
      h2.drawShockRings(ctx, activePt.x, activePt.y, t, 38, "#2DD4BF");
      const msgs = ["1. Airway + C-Spine ✓", "2. IV Access + Fluids ✓", "3. Stabilized -> Rapid ED Transfer ✓"];
      h2.drawCanvasPill(ctx, toPx(0.58, 0.36).x, toPx(0.58, 0.36).y, msgs[step - 1], "#2DD4BF");
    }
  }
};

export {
  TOPIC_STUDIOS
};
