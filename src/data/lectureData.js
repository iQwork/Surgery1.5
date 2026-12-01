const ACADEMY_PAGES = [
  {
    pageNumber: 1,
    titleEn: "Maxillofacial Trauma: Etiology & ATLS Primary Survey",
    titleAr: "مقدمة إصابات الوجه والفكين وأسبابها وفلسفة الدعم المتقدم لحياة المصابين (ATLS)",
    subtitle: "صفحة 1 من 9 · المرحلة الخامسة / كلية طب الأسنان / جامعة بغداد / د. حسنين أحمد",
    topics: [
      {
        id: "p1-t1",
        indexLabel: "الموضوع 1 · صفحة 1",
        titleEn: "Etiology of Maxillofacial Trauma",
        titleAr: "المسببات الرئيسية لإصابات وكسور الوجه والفكين",
        simId: "p1-etiology-sim",
        simMode: "media",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): مسببات إصابات الوجه والفكين وآلية الصدمة",
        segments: [
          {
            enHtml: `<h4 data-en-cue="c0">MAXILLOFACIAL TRAUMA — Etiology:</h4>
            <ul>
              <li><mark class="hl-exam" data-pair="1" data-en-cue="c1">Road traffic accidents (RTA): the most frequent causes of facial fractures.</mark></li>
              <li><mark class="hl-class" data-pair="2" data-en-cue="c2">Assaults and interpersonal violence</mark></li>
              <li><mark class="hl-class" data-pair="3" data-en-cue="c3">Fall</mark></li>
              <li><mark class="hl-class" data-pair="4" data-en-cue="c4">Sport-related injuries.</mark></li>
              <li><mark class="hl-class" data-pair="5" data-en-cue="c5">Work-related accidents</mark></li>
              <li><mark class="hl-warn" data-pair="6" data-en-cue="c6">Gunshot or missile injuries; usually cause complex pattern of trauma characterized by bone and soft tissue loss and comminuted fractures of the facial bones.</mark></li>
            </ul>`,
            iqHtml: `<span class="iq-speaker-label" data-cue="c0">يعني المسببات اللي تسوي عندنا إصابات بالوجه والفكين:</span>
            <p data-cue="c1"><span data-aud-skip="1">1. </span><mark class="hl-exam" data-pair="1">يعني حوادث السير هي السبب الأكثر شيوعاً أكثر تكراراً وشيوعاً لكسور عظام الوجه</mark> يعني مثل واحد يسوق ولا سمح الله يسوي حوادث.</p>
            <p data-cue="c2"><span data-aud-skip="1">2. </span><mark class="hl-class" data-pair="2">يعني الاعتداءات والعنف الشخصي والمشاجرات</mark> مثل واحد ينضرب بوكس أو أداة حادة على وجهه.</p>
            <p data-cue="c3"><span data-aud-skip="1">3. </span><mark class="hl-class" data-pair="3">يعني السقوط من علو أو انزلاق</mark> خاصة عند الأطفال وكبار السن والعمال.</p>
            <p data-cue="c4"><span data-aud-skip="1">4. </span><mark class="hl-class" data-pair="4">يعني الإصابات الرياضية</mark> مثل كرة القدم أو الملاكمة من واحد يضرب الثاني.</p>
            <p data-cue="c5"><span data-aud-skip="1">5. </span><mark class="hl-class" data-pair="5">يعني حوادث العمل والمصانع والورش</mark> من توكع آلة حجمها يعني ثقيل على واحد أو يطفر جسم صلب بوجه العامل.</p>
            <p data-cue="c6"><span data-aud-skip="1">6. </span><mark class="hl-warn" data-pair="6">يعني إصابات الطلق الناري أو المقذوفات أو الشظايا هاي بالعادة تسبب نمط إصابة معقد يتميز بفقدان العظم والأنسجة الرخوة وكسور مفتتة لعظام الوجه</mark> يعني مو خط كسر بسيط لا العظم يتفتت قطع هواي وياها يعني ضياع باللحم يصير بالجلد.</p>`
          }
        ],
        audioSync: {
          src: "./src/assets/audio/p1_t1.m4a",
          srcFallback: "./src/assets/audio/p1_t1.aac",
          title: "الشرح الصوتي: المسببات الرئيسية لإصابات وكسور الوجه والفكين",
          duration: 104.62,
          peaks: [0.45, 0.75, 0.72, 0.69, 0.79, 0.68, 0.63, 0.37, 0.72, 0.73, 0.7, 0.67, 0.74, 0.56, 0.7, 0.87, 0.71, 0.68, 0.88, 0.73, 0.77, 0.77, 0.62, 0.69, 0.91, 0.83, 0.65, 0.7, 0.73, 0.82, 0.66, 0.81, 0.82, 0.72, 0.6, 0.57, 0.8, 0.76, 0.68, 0.94, 0.84, 0.78, 0.36, 0.91, 0.72, 0.69, 0.98, 0.69, 0.85, 0.93, 0.88, 0.42, 0.88, 0.69, 0.61, 0.82, 0.86, 0.81, 0.88, 0.76, 0.89, 0.92, 0.84, 0.69, 0.61, 0.76, 0.81, 0.77, 0.71, 0.69, 0.76, 0.79, 0.7, 0.54, 0.82, 0.73, 0.47, 0.82, 0.78, 0.75, 0.75, 0.84, 0.77, 0.73, 0.81, 0.82, 0.71, 0.81, 0.82, 0.78, 0.8, 0.85, 0.97, 0.79, 0.92, 0.59],
          chapters: [
            { title: "1. حوادث السير والأسباب الخمسة الأولى (RTA)", start: 0, end: 70.0, scIdx: 0, partKey: "t1" },
            { title: "2. الطلق الناري والكسور المفتتة", start: 70.0, end: 104.62, scIdx: 1, partKey: "t2" }
          ],
          cues: [
            {
              id: "c0", start: 0.93, end: 7.76, enStart: 0.93, enEnd: 3.52, iqStart: 3.86, iqEnd: 7.76,
              enAnchors: [[0.93, 0], [2.45, 0.72], [3.52, 1]],
              label: "MAXILLOFACIAL TRAUMA — Etiology"
            },
            {
              id: "c1", start: 8.98, end: 24.95, enStart: 8.98, enEnd: 14.68, iqStart: 15.27, iqEnd: 24.95,
              enAnchors: [[8.98, 0], [11.45, 0.4], [11.67, 0.4], [14.68, 1]],
              iqAnchors: [[15.27, 0], [18.37, 0.34], [18.75, 0.34], [21.8, 0.68], [22.13, 0.68], [24.95, 1]],
              label: "Road traffic accidents (RTA): الأكثر شيوعاً"
            },
            {
              id: "c2", start: 26.06, end: 36.69, enStart: 26.06, enEnd: 28.75, iqStart: 29.8, iqEnd: 36.69,
              iqAnchors: [[29.8, 0], [33.1, 0.52], [36.69, 1]],
              label: "Assaults and interpersonal violence"
            },
            {
              id: "c3", start: 37.61, end: 45.85, enStart: 37.61, enEnd: 38.53, iqStart: 39.02, iqEnd: 45.85,
              iqAnchors: [[39.02, 0], [42.3, 0.44], [42.58, 0.44], [45.85, 1]],
              label: "Fall — السقوط والانزلاق"
            },
            {
              id: "c4", start: 46.74, end: 56.06, enStart: 46.74, enEnd: 49.12, iqStart: 49.66, iqEnd: 56.06,
              iqAnchors: [[49.66, 0], [52.68, 0.67], [53.12, 0.67], [56.06, 1]],
              label: "Sport-related injuries"
            },
            {
              id: "c5", start: 56.58, end: 69.3, enStart: 56.58, enEnd: 58.82, iqStart: 59.13, iqEnd: 69.3,
              iqAnchors: [[59.13, 0], [63.4, 0.44], [63.62, 0.44], [64.6, 0.54], [64.96, 0.54], [69.3, 1]],
              label: "Work-related accidents"
            },
            {
              id: "c6", start: 70.46, end: 104.02, enStart: 70.46, enEnd: 83.23, iqStart: 84.08, iqEnd: 104.02,
              enAnchors: [[70.46, 0], [75.59, 0.45], [75.86, 0.45], [80.28, 0.83], [80.53, 0.83], [83.23, 1]],
              iqAnchors: [[84.08, 0], [92.48, 0.53], [92.95, 0.53], [96.68, 0.65], [97.25, 0.65], [98.76, 0.74], [99.24, 0.74], [104.02, 1]],
              label: "Gunshot or missile injuries: comminuted fractures"
            }
          ]
        },
        helperNote: "ملاحظة امتحان مهمة: إذا سألك الأستاذ شنو أكثر سبب شيوعاً لكسور الوجه فالجواب المباشر هو Road traffic accidents (RTA) أما إذا وصفلك حالة بيها bone and soft tissue loss مع comminuted fractures فالجواب مباشرة هو Gunshot or missile injuries.",
        review: {
          simpleWay: "مريض اجانا للطوارئ بوجه مضروب لو مكسور لازم نسأل شنو السبب؟ عدنا 6 أسباب رئيسية أولها وأكثرها شيوعاً حوادث الطرق RTA وبعدها العركات والسقوط والرياضة وحوادث الشغل وأخطرها وأكثرها تعقيداً الطلق الناري والشظايا اللي تفتت العظم وتضيع الأنسجة الرخوة",
          focusPoints: [
            "السبب الأول والأكثر شيوعاً لكسور الوجه هو Road traffic accidents (RTA)",
            "الأسباب الستة: RTA + Assaults and interpersonal violence + Fall + Sport-related + Work-related + Gunshot or missile injuries",
            "إصابات Gunshot or missile injuries تتميز بثلاث كلمات مفتاحية: complex pattern + bone and soft tissue loss + comminuted fractures"
          ],
          terms: [
            {
              en: "RTA (Road Traffic Accidents)",
              iq: "حوادث الطرق والسيارات وهي المسبب الأول والأكثر تكراراً لكسور عظام الوجه"
            },
            {
              en: "Comminuted fractures",
              iq: "كسور مفتتة ينكسر بيها العظم إلى عدة شظايا صغيرة وغالباً تصير بالطلق الناري والشظايا مع فقدان عظمي ونسيجي"
            }
          ],
          compare: {
            title: "مقارنة سريعة بين أكثر سبب شائع وأعقد سبب تدميراً",
            aLabel: "Road Traffic Accidents (RTA)",
            aText: "الأكثر تكراراً وشيوعاً (most frequent cause) لكسور عظام الوجه",
            bLabel: "Gunshot or Missile Injuries",
            bText: "نمط معقد مع bone and soft tissue loss و comminuted fractures"
          }
        }
      },
      {
        id: "p1-t2",
        indexLabel: "الموضوع 2 · صفحة 1",
        titleEn: "Advance Trauma Life Support (ATLS) & Primary Survey (ABCDE)",
        titleAr: "نظام الدعم المتقدم لحياة المصابين (ATLS) وفلسفة المسح الأولي (ABCDE)",
        simId: "p1-atls-abcde-sim",
        simMode: "media",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): تسلسل المسح الأولي والإنعاش ABCDE في ردهة الطوارئ",
        segments: [
          {
            enHtml: `<h4 data-en-cue="c0">Advance Trauma Life Support</h4>
            <p><mark class="hl-def" data-pair="1" data-en-cue="c1">The advanced trauma life support (ATLS) was developed by the American College of Surgeons Committee of Trauma to ensure a quick and efficient evaluation of the patient's injuries and almost-simultaneous lifesaving intervention.</mark> <mark class="hl-num" data-pair="2" data-en-cue="c2">System was created initially in the USA and rapidly taken up globally. At present, over 50 countries worldwide are actively providing the ATLS course to their physicians</mark></p>
            <h4 data-en-cue="c3">The steps in the ATLS philosophy</h4>
            <ul>
              <li><mark class="hl-exam" data-pair="3"><span data-en-cue="c4">Primary survey with simultaneous resuscitation</span> <span data-en-cue="c5">– identify And treat what is killing the patient</span></mark></li>
              <li><mark class="hl-class" data-pair="4" data-en-cue="c6">Secondary survey – proceed to identify all other injuries</mark></li>
              <li><mark class="hl-func" data-pair="5" data-en-cue="c7">Definitive care – develop a definitive management plan</mark></li>
            </ul>
            <h4 data-en-cue="c8">PRIMARY SURVEY AND RESUSCITATION</h4>
            <p><mark class="hl-def" data-pair="6" data-en-cue="c9">This is the heartbeat core of the ATLS system and constitutes the ABCDE of trauma care</mark></p>
            <ul>
              <li><mark class="hl-exam" data-pair="7" data-en-cue="c10">A – Airway maintenance and cervical spine protection</mark></li>
              <li><mark class="hl-func" data-pair="8" data-en-cue="c11">B – Breathing and ventilation</mark></li>
              <li><mark class="hl-cause" data-pair="9" data-en-cue="c12">C – Circulation with hemorrhage control</mark></li>
              <li><mark class="hl-class" data-pair="10" data-en-cue="c13">D – Disability: neurological status</mark></li>
              <li><mark class="hl-func" data-pair="11" data-en-cue="c14">E – Exposure: completely undress the patient and assess for other injuries</mark></li>
            </ul>`,
            iqHtml: `<span class="iq-speaker-label" data-cue="c0">نظام الدعم المتقدم لحياة المصابين ATLS:</span>
            <p data-cue="c1"><mark class="hl-def" data-pair="1">يعني نظام الدعم المتقدم لحياة المصابين اللي هو اختصار ATLS طورته لجنة اسمها لجنة الصدمات بكلية الجراحين الأمريكية حتى تضمن تقييم سريع وكفوء لإصابات المريض مع تدخل فوري منقذ للحياة بنفس اللحظة تقريباً</mark> يعني مو تفحص ساعة وبعدين تعالج لا تفحص وتعالج بنفس الوقت.</p>
            <p data-cue="c2"><mark class="hl-num" data-pair="2">يعني هذا النظام بالبداية سووه بأمريكا وانتشر بسرعة عالمية وحالياً أكثر من 50 دولة بالعالم جاي تقدم دورة كورس الأطباء بشكل فعال حتى يسووه</mark>.</p>
            <span class="iq-speaker-label" data-cue="c3">يعني إن شاء الله تعالى نبدي بهالخطوات:</span>
            <p data-cue="c4"><span data-aud-skip="1">■ </span><mark class="hl-exam" data-pair="3">يعني المسح الأولي مع الإنعاش المتزامن</mark></p>
            <p data-cue="c5"><mark class="hl-exam" data-pair="3">معناها تكشف وتعالج الشي اللي جاي يقتل المريض هسه حالاً</mark> مو تعوفه يعني تعرف السبب وتعوفه يتنفس مثلاً يعني عنده مشكلة بالتنفس وأنت تفحصه وتعوفه وتروح تخيط مثل جرح ثاني بالوجنة.</p>
            <p data-cue="c6"><span data-aud-skip="1">■ </span><mark class="hl-class" data-pair="4">يعني المسح الثانوي بعد ما يستقر المريض تكمل وتفحص حتى تحدد باقي الإصابات كلها من الراس للرجل</mark>.</p>
            <p data-cue="c7"><span data-aud-skip="1">■ </span><mark class="hl-func" data-pair="5">يعني الرعاية النهائية تخلي خطة علاج نهائية ومتكاملة لإصابات المريض</mark>.</p>
            <span class="iq-speaker-label" data-cue="c8">يعني المسح الأولي والإنعاش:</span>
            <p data-cue="c9"><mark class="hl-def" data-pair="6">يعني هذن الخطوتين هذا هو القلب النابض لهذا النظام وشكل حروف الـ ABCDE لرعاية الإصابات</mark> وبالترتيب التالي:</p>
            <p data-cue="c10"><mark class="hl-exam" data-pair="7">يعني الحفاظ على مجرى الهواء وحماية الفقرات العنقية</mark> بس دير بالك هو مو بس مجرى الهواء لا وياها حماية الرقبة بنفس الحرف مكتوب cervical spine protection.</p>
            <p data-cue="c11"><mark class="hl-func" data-pair="8">يعني التنفس والتهوية</mark> نتأكد الرئة جاي يدخللها هوا ويطلع.</p>
            <p data-cue="c12"><mark class="hl-cause" data-pair="9">يعني الدورة الدموية والسيطرة على النزف</mark> نوكف النزيف ونعوض السوائل والدم.</p>
            <p data-cue="c13"><mark class="hl-class" data-pair="10">يعني العجز أو الحالة العصبية</mark> نشوف وعي المريض وحدقة العين مالته.</p>
            <p data-cue="c14"><mark class="hl-func" data-pair="11">الترجمة الحرفية مالتها إنه التعرض والكشف الكامل</mark> يعني ننزع ملابس هذا المريض ونزحها بالكامل حتى ما نفوت أي إصابة مخفية جوا الملابس يعني مثلاً مضروب مثلاً برجله بالفخذ أماكن معينة ثانية فنجرده من ملابسه بالكامل.</p>`
          }
        ],
        audioSync: {
          src: "./src/assets/audio/p1_t2.m4a",
          srcFallback: "./src/assets/audio/p1_t2.aac",
          title: "الشرح الصوتي: نظام الدعم المتقدم ATLS وفلسفة ABCDE",
          duration: 272.62,
          peaks: [0.77, 0.66, 0.79, 0.81, 0.74, 0.84, 0.8, 0.82, 0.82, 0.82, 0.9, 0.89, 0.84, 0.9, 0.91, 0.86, 0.92, 0.67, 0.82, 0.77, 0.8, 0.84, 0.82, 0.75, 0.98, 0.84, 0.85, 0.88, 0.84, 0.76, 0.75, 0.77, 0.84, 0.65, 0.87, 0.68, 0.75, 0.82, 0.85, 0.86, 0.8, 0.76, 0.68, 0.84, 0.88, 0.76, 0.72, 0.71, 0.78, 0.72, 0.76, 0.74, 0.71, 0.38, 0.74, 0.68, 0.68, 0.72, 0.83, 0.8, 0.81, 0.85, 0.85, 0.79, 0.8, 0.84, 0.8, 0.76, 0.89, 0.64, 0.7, 0.77, 0.85, 0.72, 0.69, 0.77, 0.74, 0.82, 0.77, 0.72, 0.74, 0.66, 0.81, 0.72, 0.86, 0.84, 0.71, 0.78, 0.83, 0.83, 0.88, 0.83, 0.91, 0.86, 0.83, 0.82],
          chapters: [
            { title: "1. تعريف ATLS وفلسفة الخطوات + A و B", start: 0, end: 222.5, scIdx: 0, partKey: "t1" },
            { title: "2. التدرج إلى C و D و E", start: 222.5, end: 272.62, scIdx: 1, partKey: "t3" }
          ],
          cues: [
            {
              id: "c0", start: 0.6, end: 3.13, enStart: 0.6, enEnd: 3.13, iqStart: null, iqEnd: null,
              label: "Advance Trauma Life Support"
            },
            {
              id: "c1", start: 4.0, end: 43.03, enStart: 4.0, enEnd: 22.17, iqStart: 23.39, iqEnd: 43.03,
              enAnchors: [[4.0, 0], [7.64, 0.17], [7.99, 0.17], [11.31, 0.38], [11.94, 0.38], [18.0, 0.76], [18.2, 0.76], [22.17, 1]],
              iqAnchors: [[23.39, 0], [27.04, 0.21], [27.5, 0.21], [34.48, 0.42], [34.99, 0.42], [38.76, 0.62], [39.09, 0.62], [40.4, 0.78], [40.6, 0.78], [43.03, 1]],
              label: "ATLS: تعريف اللجنة والهدف السريع"
            },
            {
              id: "c2", start: 44.14, end: 81.94, enStart: 44.14, enEnd: 67.31, iqStart: 68.04, iqEnd: 81.94,
              enAnchors: [[44.14, 0], [49.7, 0.41], [50.74, 0.41], [57.0, 0.66], [57.24, 0.66], [59.7, 0.73], [60.1, 0.73], [67.31, 1]],
              iqAnchors: [[68.04, 0], [71.37, 0.28], [71.8, 0.28], [74.76, 0.43], [75.0, 0.43], [78.8, 0.65], [79.35, 0.65], [81.94, 1]],
              label: "USA & over 50 countries worldwide"
            },
            {
              id: "c3", start: 83.04, end: 89.93, enStart: 83.04, enEnd: 86.92, iqStart: 87.36, iqEnd: 89.93,
              label: "The steps in the ATLS philosophy"
            },
            {
              id: "c4", start: 91.46, end: 100.06, enStart: 91.46, enEnd: 95.36, iqStart: 96.37, iqEnd: 100.06,
              enAnchors: [[91.46, 0], [92.95, 0.36], [93.18, 0.36], [95.36, 1]],
              label: "Primary survey with simultaneous resuscitation"
            },
            {
              id: "c5", start: 101.16, end: 120.41, enStart: 101.16, enEnd: 104.68, iqStart: 105.44, iqEnd: 120.41,
              iqAnchors: [[105.44, 0], [109.57, 0.32], [109.84, 0.32], [111.66, 0.47], [112.14, 0.47], [115.04, 0.72], [115.27, 0.72], [120.41, 1]],
              label: "Identify and treat what is killing the patient"
            },
            {
              id: "c6", start: 122.12, end: 141.1, enStart: 122.12, enEnd: 128.07, iqStart: 129.07, iqEnd: 141.1,
              enAnchors: [[122.12, 0], [124.79, 0.3], [125.2, 0.3], [128.07, 1]],
              iqAnchors: [[129.07, 0], [132.28, 0.42], [132.75, 0.42], [136.22, 0.58], [136.5, 0.58], [141.1, 1]],
              label: "Secondary survey: all other injuries"
            },
            {
              id: "c7", start: 142.41, end: 159.52, enStart: 142.41, enEnd: 150.49, iqStart: 153.26, iqEnd: 159.52,
              enAnchors: [[142.41, 0], [144.73, 0.3], [145.02, 0.3], [146.98, 0.48], [148.63, 0.48], [150.49, 1]],
              iqAnchors: [[153.26, 0], [158.29, 0.84], [158.53, 0.84], [159.52, 1]],
              label: "Definitive care plan"
            },
            {
              id: "c8", start: 160.73, end: 166.86, enStart: 160.73, enEnd: 163.58, iqStart: 164.54, iqEnd: 166.86,
              label: "PRIMARY SURVEY AND RESUSCITATION"
            },
            {
              id: "c9", start: 168.01, end: 191.33, enStart: 168.01, enEnd: 175.26, iqStart: 175.6, iqEnd: 191.33,
              enAnchors: [[168.01, 0], [169.04, 0.08], [169.53, 0.08], [175.26, 1]],
              iqAnchors: [[175.6, 0], [178.22, 0.21], [179.31, 0.21], [181.88, 0.52], [182.76, 0.52], [187.92, 0.84], [188.16, 0.84], [191.33, 1]],
              label: "Heartbeat core: ABCDE of trauma care"
            },
            {
              id: "c10", start: 192.7, end: 212.76, enStart: 192.7, enEnd: 196.96, iqStart: 198.21, iqEnd: 212.76,
              enAnchors: [[192.7, 0], [194.12, 0.42], [194.62, 0.42], [196.96, 1]],
              iqAnchors: [[198.21, 0], [202.5, 0.34], [203.7, 0.34], [206.46, 0.57], [206.87, 0.57], [209.59, 0.78], [210.08, 0.78], [212.76, 1]],
              label: "A – Airway & cervical spine protection"
            },
            {
              id: "c11", start: 213.43, end: 221.45, enStart: 213.43, enEnd: 215.82, iqStart: 216.79, iqEnd: 221.45,
              enAnchors: [[213.43, 0], [214.7, 0.45], [214.93, 0.45], [215.82, 1]],
              label: "B – Breathing and ventilation"
            },
            {
              id: "c12", start: 222.92, end: 232.14, enStart: 222.92, enEnd: 225.61, iqStart: 226.66, iqEnd: 232.14,
              label: "C – Circulation with hemorrhage control"
            },
            {
              id: "c13", start: 233.25, end: 243.69, enStart: 233.25, enEnd: 235.8, iqStart: 237.5, iqEnd: 243.69,
              iqAnchors: [[237.5, 0], [240.31, 0.44], [240.59, 0.44], [243.69, 1]],
              label: "D – Disability: neurological status"
            },
            {
              id: "c14", start: 245.3, end: 271.49, enStart: 245.3, enEnd: 251.09, iqStart: 252.15, iqEnd: 271.49,
              enAnchors: [[245.3, 0], [246.12, 0.16], [246.84, 0.16], [251.09, 1]],
              iqAnchors: [[252.15, 0], [255.45, 0.24], [255.99, 0.24], [260.5, 0.46], [260.94, 0.46], [265.58, 0.67], [266.08, 0.67], [269.46, 0.88], [269.87, 0.88], [271.49, 1]],
              label: "E – Exposure: completely undress & assess"
            }
          ]
        },
        helperNote: "ركز على الترتيب: بالـ Primary survey نمشي بالـ ABCDE بالسرى لأن انسداد الـ Airway يكتل قبل مشاكل التنفس (B) ومشاكل الـ B تكتل قبل النزيف (C) وهكذا. ولا تنسى إن حرف A يشمل شغلتين: Airway + Cervical spine protection.",
        review: {
          simpleWay: "الـ ATLS طورته American College of Surgeons Committee of Trauma بالـ USA وهسه موجود بأكثر من 50 دولة وفكرته بسيطة: لا تتأخر على القاتل! تبدي بـ Primary survey تعالج بيه اللي يكتل المريض بترتيب ABCDE وبعدين Secondary survey لباقي الإصابات وبعدين Definitive care للخطة النهائية",
          focusPoints: [
            "مطور النظام: American College of Surgeons Committee of Trauma بأمريكا وينطوه بأكثر من 50 دولة",
            "الخطوات الثلاث: Primary survey with simultaneous resuscitation ثم Secondary survey ثم Definitive care",
            "حرف A مو فقط Airway وإنما Airway maintenance AND cervical spine protection",
            "الترتيب الكامل: A Airway+C-spine ثم B Breathing ثم C Circulation+hemorrhage ثم D Disability ثم E Exposure"
          ],
          terms: [
            {
              en: "Primary survey with simultaneous resuscitation",
              iq: "أول مسح سريع هدفه تحديد وعلاج التهديد القاتل فوراً بنظام ABCDE وبنفس وقت الإنعاش"
            },
            {
              en: "ATLS (Heartbeat core)",
              iq: "القلب النابض لنظام إنعاش المصابين هو الـ Primary survey ورمزه ABCDE"
            }
          ],
          compare: {
            title: "الفرق بين Primary Survey و Secondary Survey",
            aLabel: "Primary Survey",
            aText: "كشف وعلاج ما يقتل المريض فوراً عبر ABCDE مع إنعاش متزامن",
            bLabel: "Secondary Survey",
            bText: "تحديد وفحص جميع الإصابات الأخرى المتبقية بعد استقرار المريض"
          }
        }
      }
    ]
  },
  {
    pageNumber: 2,
    titleEn: "Reassessment (F), C-Spine Control & Airway Adjuncts",
    titleAr: "إعادة التقييم المتكرر (F) وحماية الفقرات العنقية وأساسيات فتح مجرى الهواء",
    subtitle: "صفحة 2 من 9 · المرحلة الخامسة / كلية طب الأسنان / جامعة بغداد / د. حسنين أحمد",
    topics: [
      {
        id: "p2-t1",
        indexLabel: "الموضوع 1 · صفحة 2",
        titleEn: "Point F, Cervical Spine Immobilization & Consciousness in Airway Patency",
        titleAr: "النقطة F وتثبيت الفقرات العنقية ودور مستوى الوعي في مجرى الهواء",
        simId: "p2-cspine-sim",
        simMode: "media",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): تثبيت الرقبة بالطوق العنقي وأشعة الفقرات السبعة C1-C7 + T1",
        segments: [
          {
            enHtml: `<p>To these, another point may be added:</p>
            <p><mark class="hl-exam" data-pair="1">F: Frequent Reassessment must be made</mark></p>
            <h4>Airway and cervical spine control</h4>
            <p><mark class="hl-def" data-pair="2">All patients who have been subjected to maxillofacial or head trauma should be presumed to have sustained a cervical spine injury until proven otherwise.</mark> <mark class="hl-warn" data-pair="3">The consequences of cervical spine damage can be so catastrophic that every effort should be made to prevent any further harm to the patient; therefore the cervical spine should be immobilized in the neutral position by means of a semirigid cervical collar or spinal board until definitive radiographs showing all seven cervical vertebrae and the first thoracic vertebra are taken to rule out cervical injury.</mark></p>
            <p><mark class="hl-cause" data-pair="4">The provision of an unobstructed airway is of prime importance in order to maintain cerebral oxygenation and to avoid hypercarbia with subsequent possible permanent cerebral impairment.</mark> <mark class="hl-exam" data-pair="5">The most important factor controlling the patency of the airway in a patient with facial injuries is the level of consciousness.</mark> <mark class="hl-diff" data-pair="6">A fully conscious and upright patient is usually able to maintain an adequate airway even with the presence of severe disruption of the facial skeleton. However, a semi- or unconscious patient will rapidly obstruct from the presence of blood and mucus in the airway, inability to cough or inability to adopt a posture to keep the airway clear. Progressive swelling will compound all these problems.</mark></p>`,
            iqHtml: `<span class="iq-speaker-label">نكمل حروف الـ ABCDE بحرف إضافي مهم جداً:</span>
            <p>وينضافلهن حرف سادس: <mark class="hl-exam" data-pair="1">F معناها لازم نسوي إعادة تقييم متكررة ومستمرة (Frequent Reassessment must be made)</mark> لأن حالة المصاب تتبدل بالدقائق مو بس بالساعات!</p>
            <span class="iq-speaker-label">هسه ندخل بتفاصيل الـ Airway وحماية الفقرات العنقية (Airway and cervical spine control):</span>
            <p><mark class="hl-def" data-pair="2">أي مريض يتعرض لإصابة بالوجه والفكين أو بالراس لازم نفترض إن عنده إصابة بالفقرات العنقية لحد ما يثبت العكس (presumed to have sustained a cervical spine injury until proven otherwise)</mark> يعني تعامله كأن رقبته مكسورة لو جبتله طوق من الأول.</p>
            <p><mark class="hl-warn" data-pair="3">لأن عواقب أذية الحبل الشوكي العنقي كارثية جداً (شلل رباعي أو موت) فلازم نبذل كل جهد حتى نمنع أي ضرر إضافي ولهذا نثبت الفقرات العنقية بالوضع المحايد (neutral position) بواسطة طوق عنقي شبه صلب (semirigid cervical collar) أو لوح العمود الفقري (spinal board) لحد ما ناخذ أشعة قطعية واضحة تطلع بيها كل الفقرات العنقية السبعة (C1-C7) والفقرة الصدرية الأولى (T1) حتى نستبعد وجود إصابة عنقية</mark> دير بالك بالامتحان يكولك بس 7 فقرات عنقية تراه ينصب عليك لازم وياها الـ first thoracic vertebra يعني T1!</p>
            <p><mark class="hl-cause" data-pair="4">توفير مجرى هوا مفتوح بدون انسداد إله الأولوية القصوى حتى نحافظ على أكسجة الدماغ (cerebral oxygenation) ونتجنب ارتفاع ثاني أوكسيد الكربون (hypercarbia) اللي ممكن يسبب ضرر دماغي دائم</mark>.</p>
            <p><mark class="hl-exam" data-pair="5">وشنو أهم عامل يتحكم بانفتاح مجرى الهواء عند مريض إصابات الوجه؟ هو مستوى الوعي (level of consciousness)</mark> هاي جملة أم الامتحانات!</p>
            <p><mark class="hl-diff" data-pair="6">المريض الواعي تماماً واللي كاعد بوضع منتصب (fully conscious and upright) بالعادة يكدر يحافظ على مجرى هوا كافي حتى لو عظام وجهه متهشمة بشدة. أما المريض شبه الواعي أو الفاقد للوعي (semi- or unconscious) فبسرعة ينسد مجرى الهوا مالته بسبب تجمع الدم والمخاط (blood and mucus) وعدم قدرته على القحّة (inability to cough) أو عدم قدرته ياخذ وضعية تخلي مجرى الهوا مفتوح والتورم المتزايد (progressive swelling) يجي يزيد الطين بلة ويضاعف المشاكل</mark>.</p>`
          }
        ],
        helperNote: "مصيدة امتحان كلاسيكية: في أشعة استبعاد إصابة الفقرات العنقية (Cervical spine clearance) لازم تطلع كل الفقرات السبعة C1 إلى C7 زائد الفقرة الصدرية الأولى T1 لأن مفصل C7-T1 هو أكثر مكان يتفوت بالتصوير إذا كانت الكتفين مغطيته.",
        review: {
          simpleWay: "كل مصاب وجه أو راس تعامله كأن رقبته مكسورة وتحطله semirigid cervical collar أو spinal board بالـ neutral position وما تشيله إلا بأشعة تطلع بيها الـ 7 cervical vertebrae + T1. وبالنسبة لمجرى الهوا فأهم عامل يخليه مفتوح هو الـ level of consciousness",
          focusPoints: [
            "حرف F يعني Frequent Reassessment must be made",
            "نثبت العنق بالـ neutral position بواسطة semirigid cervical collar أو spinal board لحين أخذ أشعة تظهر 7 cervical vertebrae + 1st thoracic vertebra (T1)",
            "هدف مجرى الهوا المفتوح: الحفاظ على cerebral oxygenation ومنع hypercarbia والضرر الدماغي الدائم",
            "أهم عامل يتحكم بـ patency of airway هو level of consciousness"
          ],
          terms: [
            {
              en: "Hypercarbia",
              iq: "تراكم وارتفاع CO2 بالدم بسبب انسداد مجرى الهواء ويؤدي لاحقاً إلى تلف دماغي دائم"
            },
            {
              en: "C1-C7 + T1 Radiograph",
              iq: "الأشعة المعتمدة لاستبعاد كسر الرقبة لازم تشوف بيها كل الفقرات العنقية السبعة مع الفقرة الصدرية الأولى"
            }
          ],
          compare: {
            title: "المريض الواعي والمنتصب vs فاقد/شبه فاقد الوعي",
            aLabel: "Fully Conscious & Upright",
            aText: "يحافظ على airway كافي رغم تهشم عظام الوجه الشديد",
            bLabel: "Semi- or Unconscious",
            bText: "ينسد بسرعة بالـ blood و mucus وعجز الـ cough وتغير الوضعية مع progressive swelling"
          }
        }
      },
      {
        id: "p2-t2",
        indexLabel: "الموضوع 2 · صفحة 2",
        titleEn: "Stepwise Airway Clearance: Chin Lift, Jaw Thrust, Oral Toilet & Airways",
        titleAr: "الخطوات المتدرجة لفتح مجرى الهواء وفحص الفم والأنابيب البلعومية والأنفية",
        simId: "p2-airway-steps-sim",
        simMode: "media",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): تكنيك Jaw Thrust وتنظيف الفم ومحاذير Nasopharyngeal Airway",
        segments: [
          {
            enHtml: `<h4>Several techniques exist to provide an unobstructed airway; these should be adopted in a logical stepwise manner:</h4>
            <ul>
              <li><mark class="hl-func" data-pair="1">Chin lift and jaw thrust help improve the airway, but may be difficult to do in a conscious patient with mandibular fractures.</mark></li>
              <li><mark class="hl-def" data-pair="2">Jaw thrust involves placing the fingers behind the angle of the mandible to push the jaw forwards and upwards while the thumbs push down on the chin or lower lip to open the mouth.</mark></li>
              <li><mark class="hl-exam" data-pair="3">A careful examination of the oral cavity should be made, any dentures or portions of broken dentures should be removed together with any avulsed teeth, or loose or broken teeth that are so mobile there is a risk of their being inhaled in addition to suction of secretions, blood and mucus to clear the airway.</mark></li>
              <li><mark class="hl-warn" data-pair="4">Insertion of oropharyngeal or nasopharyngeal airway can secure the airway, but they are not well tolerated by conscious patients due to stimulation of gag reflex. Nasopharyngeal airways are considered to be contraindicated if there is the possibility of anterior skull base fractures.</mark></li>
            </ul>`,
            iqHtml: `<span class="iq-speaker-label">شوف دكتور هاي التقنيات نمشي بيها بخطوات منطقية متدرجة (logical stepwise manner) من البسيط للأعمق:</span>
            <p>• <mark class="hl-func" data-pair="1">رفع الذقن (Chin lift) ودفع الفك (Jaw thrust) يساعدون بتحسين مجرى الهواء بس ممكن يكونون صعبين على المريض الواعي اللي عنده كسور بالفك السفلي (mandibular fractures)</mark> لأنه يتوجع وما يتحمل تلزم فكه المكسور.</p>
            <p>• <mark class="hl-def" data-pair="2">شلون نسوي الـ Jaw thrust؟ نخلي أصابعنا ورا زاوية الفك السفلي (behind the angle of the mandible) حتى ندفع الفك ليكدام وليفوك (forwards and upwards) وبنفس الوقت الإبهامين يضغطون ليجوا على الذقن أو الشفة السفلية حتى نفتح الحلك</mark> وهاي الطريقة المفضلة لما نشك بكسر الرقبة لأنها ما تحرك الفقرات العنقية.</p>
            <p>• <mark class="hl-exam" data-pair="3">لازم نسوي فحص دقيق للتجويف الفموي (oral cavity): أي طقم أسنان (dentures) أو قطع مكسورة من الطقم لازم نشيلها ويا الأسنان المقلوعة (avulsed teeth) أو الأسنان المكسورة والمخلخلة لدرجة ممكن يبلعها أو يستنشقها المريض (risk of being inhaled) بالإضافة إلى شفط الإفرازات والدم والمخاط (suction) لتنظيف مجرى الهوا</mark>.</p>
            <p>• <mark class="hl-warn" data-pair="4">إدخال أنبوب مجرى الهوا الفموي (oropharyngeal) أو الأنفي (nasopharyngeal airway) يكدر يثبت مجرى الهوا بس المرضى الواعين ما يتحملوه لأن يحفز منعكس التقيؤ (gag reflex). وانتبه كلش زين: الـ Nasopharyngeal airways ممنوعة تماماً (contraindicated) إذا اكو احتمال وجود كسور بقاعدة الجمجمة الأمامية (anterior skull base fractures)</mark> لأن الأنبوب ممكن يطب من الأنف ويعبر الكسر ويدخل جوا الدماغ!</p>`
          }
        ],
        helperNote: "الـ Nasopharyngeal airway ممنوع في كسور قاعدة الجمجمة الأمامية (anterior skull base fracture) لأن الصفيحة المصفوية (cribriform plate) مكسورة وقد يتسلل الأنبوب إلى داخل القحف! كذلك أي طقم أو سن مخلخل معرض للاستنشاق لازم يُزال فوراً.",
        review: {
          simpleWay: "نبدي بـ Chin lift و Jaw thrust (الأصابع ورا angle of mandible تدفع ليكدام وليفوك والإبهام يفتح الشفة السفلية) بس تصعب بالواعي المكسور فكه. بعدين نفحص الحلك ونشيل الـ dentures والـ avulsed أو loose teeth مع suction. وإذا احتاجينا Oropharyngeal أو Nasopharyngeal airway فالمريض الواعي يرفضهم بسبب الـ gag reflex والـ Nasopharyngeal ممنوع بـ anterior skull base fractures",
          focusPoints: [
            "Jaw thrust: الأصابع خلف angle of mandible لدفعه forwards and upwards والإبهام يضغط ليجوا على chin/lower lip",
            "تنظيف الفم: إزالة dentures و broken dentures و avulsed teeth و loose/broken teeth + suction للدم والمخاط",
            "المريض الواعي لا يتحمل oropharyngeal أو nasopharyngeal airway بسبب تحفيز gag reflex",
            "الـ Nasopharyngeal airway ممنوع (contraindicated) إذا اكو احتمال anterior skull base fractures"
          ],
          terms: [
            {
              en: "Jaw Thrust",
              iq: "دفع زاوية الفك السفلي للأمام والأعلى بالأصابع وفتح الفم بالإبهامين دون تحريك الرقبة"
            },
            {
              en: "Gag reflex",
              iq: "منعكس التقيؤ الذي يمنع المريض الواعي من تحمل أنابيب مجرى الهوا الفموية والأنفية"
            }
          ],
          compare: {
            title: "مقارنة بين Oropharyngeal و Nasopharyngeal Airway",
            aLabel: "Oropharyngeal Airway",
            aText: "يحفز gag reflex عند الواعي ولا يمر عبر قاعدة الجمجمة",
            bLabel: "Nasopharyngeal Airway",
            bText: "ممنوع تماماً (Contraindicated) عند الاشتباه بـ anterior skull base fracture"
          }
        }
      }
    ]
  },
  {
    pageNumber: 3,
    titleEn: "Advanced Airway, Bridle Wire, Cricothyroidotomy & Tracheostomy",
    titleAr: "إدارة التقيؤ وسلك التثبيت والتنبيب ومجرى الهواء الجراحي (Cricothyroidotomy & Tracheostomy)",
    subtitle: "صفحة 3 من 9 · المرحلة الخامسة / كلية طب الأسنان / جامعة بغداد / د. حسنين أحمد",
    topics: [
      {
        id: "p3-t1",
        indexLabel: "الموضوع 1 · صفحة 3",
        titleEn: "Spinal Board Vomiting, Bridle Wire, Endotracheal Intubation & Surgical Airway",
        titleAr: "التقيؤ على لوح التثبيت وسلك الكسور الأمامية والتنبيب الرغامي ومفهوم المجرى الجراحي",
        simId: "p3-airway-advanced-sim",
        simMode: "media",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): قلب المريض على اللوح وسلك التثبيت Bridle Wire والتنبيب",
        segments: [
          {
            enHtml: `<ul>
              <li><mark class="hl-warn" data-pair="1">Patients immobilized on a spinal board who vomit are in danger of aspiration as they cannot sit up to clear their airway. If such a patient is about to vomit they should be immediately turned on their side on the spinal board.</mark></li>
              <li><mark class="hl-func" data-pair="2">Temporary reduction and stabilization of anterior mandibular fractures with a (stay or bridle wire) around stable teeth on either side of the fracture if possible can reduce bleeding and support the mandible.</mark></li>
              <li><mark class="hl-cause" data-pair="3">Endotracheal intubation is necessary to secure airway if the patient has more severe damage, cannot maintain the airway, requires ventilation, when significant swelling is anticipated or in patients with multiple injuries with combined trauma to the head, face and chest.</mark></li>
              <li><mark class="hl-exam" data-pair="4">Emergency surgical airway is required when the airway cannot be secured by any other means. Surgical airway is obtained by cricothyroidotomy (also known as cricothyrotomy) or tracheostomy.</mark></li>
            </ul>`,
            iqHtml: `<span class="iq-speaker-label">نكمل الخطوات المتقدمة لفتح وحماية مجرى الهواء:</span>
            <p>• <mark class="hl-warn" data-pair="1">المرضى المثبتين على لوح العمود الفقري (spinal board) اللي يتقيؤون يكونون بخطر الاختناق والاستنشاق الرئوي (aspiration) لأنهم ما يكدرون يكعدون حتى ينظفون مجرى الهوا فإذا حسيت المريض على وشك التقيؤ لازم فوراً تقلبه على جانبه وهو مثبت على نفس الـ spinal board</mark> يعني تدير اللوح كله على صفحته حتى ما تلوح الرقبة وتنكسر.</p>
            <p>• <mark class="hl-func" data-pair="2">الرد المؤقت والتثبيت لكسور الفك السفلي الأمامية (anterior mandibular fractures) باستخدام سلك تثبيت يسموه (stay or bridle wire) ينلف حول أسنان ثابتة على جانبي خط الكسر إذا أمكن يقلل النزيف ويسند الفك السفلي</mark> لأن الفك المكسور بالوسط يخلي اللسان يركع ليورة ويسد البلعوم!</p>
            <p>• <mark class="hl-cause" data-pair="3">التنبيب الرغامي (Endotracheal intubation) يصير ضروري لتأمين مجرى الهوا إذا كان المريض عنده ضرر أشد أو ما يكدر يحافظ على مجرى الهوا أو يحتاج جهاز تنفس (ventilation) أو لما نتوقع تورم كبير قادم (significant swelling is anticipated) أو عند مرضى الإصابات المتعددة اللي عدهم صدمة مشتركة للراس والوجه والصدر</mark>.</p>
            <p>• <mark class="hl-exam" data-pair="4">مجرى الهواء الجراحي الطارئ (Emergency surgical airway) يصير مطلوب لما ما نكدر نأمن مجرى الهوا بأي طريقة ثانية ونحصله إما بفتح الغشاء الحلقي الدرقي (cricothyroidotomy أو يسموه cricothyrotomy) أو بفتح الرغامى (tracheostomy)</mark>.</p>`
          }
        ],
        helperNote: "الـ Bridle wire (أو stay wire) مو علاج نهائي هو إجراء طارئ مؤقت حول أسنان ثابتة على جانبي كسر الفك الأمامي حتى يسند اللسان ويقلل النزف لحد ما يدخل المريض للعمليات.",
        review: {
          simpleWay: "المربوط على الـ spinal board إذا تقيأ نقلبه هو واللوح على صفحته فوراً حتى ما يصير aspiration. وكسر الفك الأمامي نثبته مؤقتاً بـ stay أو bridle wire حول أسنان ثابتة. وإذا الإصابة قوية أو متوقعين swelling كبير نسوي endotracheal intubation وإذا انسدت كل الطرق نلجأ للـ surgical airway (cricothyroidotomy أو tracheostomy)",
          focusPoints: [
            "إذا تقيأ المريض على spinal board يُدار فوراً على جانبه مع اللوح لمنع aspiration",
            "الـ stay أو bridle wire يثبت anterior mandibular fractures مؤقتاً لتقليل النزف وإسناد الفك",
            "دواعي Endotracheal intubation: ضرر شديد أو عجز عن حفظ المجرى أو حاجة ventilation أو توقع significant swelling أو إصابات مشتركة head face and chest",
            "الـ Emergency surgical airway عند فشل كل الطرق: cricothyroidotomy (cricothyrotomy) أو tracheostomy"
          ],
          terms: [
            {
              en: "Stay or Bridle Wire",
              iq: "سلك معدني مؤقت يلتف حول أسنان ثابتة على جانبي كسر الفك السفلي الأمامي لتقليل النزف وإسناد الفك"
            },
            {
              en: "Endotracheal Intubation",
              iq: "إدخال أنبوب التنفس عبر الحنجرة إلى الرغامى لحماية المجرى عند التورم المتوقع أو الإصابات الشديدة"
            }
          ],
          compare: {
            title: "متى Endotracheal Intubation ومتى Surgical Airway؟",
            aLabel: "Endotracheal Intubation",
            aText: "إصابة شديدة أو توقع تورم أو حاجة تنفس صناعي مع إمكانية إدخال الأنبوب",
            bLabel: "Emergency Surgical Airway",
            bText: "عندما لا يمكن تأمين مجرى الهواء بأي وسيلة أخرى نهائياً"
          }
        }
      },
      {
        id: "p3-t2",
        indexLabel: "الموضوع 2 · صفحة 3",
        titleEn: "Cricothyroidotomy (Needle & Surgical), Surgical Tracheostomy & Indications (1–2)",
        titleAr: "فتح الغشاء الحلقي الدرقي (بالإبرة والجراحي) وفغر الرغامى الجراحي ودواعيه الأولى",
        simId: "p3-surgical-airway-sim",
        simMode: "media",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): مقارنة Cricothyroidotomy بالإبرة والجراحي مع Tracheostomy",
        segments: [
          {
            enHtml: `<p><mark class="hl-exam" data-pair="1">Cricothyroidotomy is the fastest and safest method of obtaining a surgical airway.</mark> <mark class="hl-num" data-pair="2">Needle cricothyroidotomy is a temporary procedure that is used to oxygenate patients (for approximately 45 minutes) while a definitive airway is being quickly prepared, in this procedure a cannula is introduced into the lumen of the trachea through the cricothyroid membrane to deliver oxygen.</mark></p>
            <p><mark class="hl-def" data-pair="3">In surgical cricothytoidotomy the cricothyroid membrane, which is usually superficial and palpable, is perforated with a scalpel blade. A standard tracheostomy tube can then be inserted and maintained in the usual manner.</mark> <mark class="hl-warn" data-pair="4">Some surgeons prefer to replace a cricothyroidotomy with a tracheostomy within 24 hours. This is because cricothyroidotomy has been reported to be associated with a higher risk of glottis and subglottic stenosis than tracheostomies.</mark></p>
            <p><mark class="hl-def" data-pair="5">Surgical tracheostomy; an incision is made halfway between cricoid cartilage and suprasternal notch, dissection continues down to the 2nd and 3rd tracheal rings, then a window is excised through the trachea and the tracheostomy tube is inserted and secured.</mark></p>
            <h4>Indications for tracheostomy in maxillofacial injuries</h4>
            <ol>
              <li><mark class="hl-cause" data-pair="6">When prolonged artificial ventilation is necessary (for example, associated head and chest injuries).</mark></li>
              <li><mark class="hl-cause" data-pair="7">To facilitate general anesthesia during surgical repair of complex facial injuries.</mark></li>
            </ol>`,
            iqHtml: `<span class="iq-speaker-label">ركز هنا كلش هواي لأن الأرقام والتفاصيل التشريحية بهذا الجزء تجي نصاً بالامتحان:</span>
            <p><mark class="hl-exam" data-pair="1">عملية الـ Cricothyroidotomy هي أسرع وأسلم طريقة للحصول على مجرى هواء جراحي (fastest and safest method)</mark>.</p>
            <p><mark class="hl-num" data-pair="2">النوع الأول Needle cricothyroidotomy هذا إجراء مؤقت نستخدمه حتى ننطي أوكسجين للمريض لمدة تقريباً 45 دقيقة بس! لحد ما نجهز مجرى هواء نهائي بسرعة وبهالإجراء ندخل كانيولا (cannula) إلى داخل تجويف الرغامى عبر الغشاء الحلقي الدرقي (cricothyroid membrane) حتى نوصل الأوكسجين</mark>.</p>
            <p><mark class="hl-def" data-pair="3">أما بالـ surgical cricothytoidotomy فالغشاء الحلقي الدرقي اللي بالعادة يكون سطحي وتكدر تتحسسه بإصبعك (superficial and palpable) نثقبه بشفرة المشرط (scalpel blade) وبعدين ندخل أنبوب التراكيوستومي القياسي ونثبته بالطريقة المعتادة</mark>.</p>
            <p><mark class="hl-warn" data-pair="4">وبعض الجراحين يفضلون يبدلون الـ cricothyroidotomy بـ tracheostomy خلال 24 ساعة. ليش؟ لأن الـ cricothyroidotomy انذكرت بالتقارير إن وياها خطورة أعلى لتضيق المزمار وما تحت المزمار (glottis and subglottic stenosis) مقارنة بالـ tracheostomies</mark>.</p>
            <p><mark class="hl-def" data-pair="5">هسه نجي للـ Surgical tracheostomy (الفتح الرغامي الجراحي): نسوي شق (incision) بمنتصف المسافة بين الغضروف الحلقي (cricoid cartilage) والثلمة فوق القص (suprasternal notch) ونكمل التسليخ ليجوا لحد الحلقة الرغامية الثانية والثالثة (2nd and 3rd tracheal rings) بعدين نقص نافذة (window) بالرغامى وندخل أنبوب التراكيوستومي ونثبته</mark>.</p>
            <span class="iq-speaker-label">دواعي الـ Tracheostomy بإصابات الوجه والفكين (أول نقطتين بصفحة 3 وتكملتها بصفحة 4):</span>
            <p>1. <mark class="hl-cause" data-pair="6">لما تكون التهوية الصناعية الطويلة ضرورية (prolonged artificial ventilation) مثل إصابات الراس والصدر المرافقة</mark>.</p>
            <p>2. <mark class="hl-cause" data-pair="7">حتى نسهل التخدير العام (general anesthesia) أثناء التصليح الجراحي لإصابات الوجه المعقدة</mark> لأن الجراح يشتغل بالفم والأنف فما يكدر المخدر يخلي الأنبوب بحلكه.</p>`
          }
        ],
        helperNote: "احفظ الثلاث أرقام الذهبية هنا: 45 دقيقة للـ Needle cricothyroidotomy | خلال 24 ساعة تحويله إلى Tracheostomy خوفاً من glottis & subglottic stenosis | الشق بين cricoid و suprasternal notch عند الحلقات الرغامية 2nd & 3rd.",
        review: {
          simpleWay: "أسرع وأسلم surgical airway هو Cricothyroidotomy: إذا بالإبرة ينطيك 45 دقيقة أوكسجين وإذا بالمشرط يثقب الـ cricothyroid membrane السطحي بس يبدلوه بـ Tracheostomy خلال 24 ساعة حتى ما يصير glottis & subglottic stenosis. أما الـ Surgical tracheostomy فينفتح بالوسط بين cricoid و suprasternal notch عند الـ 2nd و 3rd tracheal rings",
          focusPoints: [
            "أسرع وأسلم مجرى هواء جراحي: Cricothyroidotomy",
            "Needle cricothyroidotomy مؤقت للأكسجة لمدة تقريباً 45 minutes عبر cannula",
            "استبدال cricothyroidotomy بـ tracheostomy خلال 24 hours لتجنب glottis and subglottic stenosis",
            "Surgical tracheostomy: شق بالمنتصف بين cricoid cartilage و suprasternal notch عند 2nd and 3rd tracheal rings"
          ],
          terms: [
            {
              en: "Subglottic stenosis",
              iq: "تضيق مجرى الهوا تحت الأحبال الصوتية وهو خطر يرتفع عند إبقاء الـ cricothyroidotomy أكثر من 24 ساعة"
            },
            {
              en: "2nd & 3rd tracheal rings",
              iq: "الحلقتان الرغاميتان الثانية والثالثة اللتان يُفتح عندهما الشباك في عملية الـ surgical tracheostomy"
            }
          ],
          compare: {
            title: "مقارنة Cricothyroidotomy مقابل Surgical Tracheostomy",
            aLabel: "Cricothyroidotomy",
            aText: "أسرع وأسلم للطوارئ بالـ cricothyroid membrane (الإبرة 45 دقيقة) ويستبدل خلال 24 ساعة",
            bLabel: "Surgical Tracheostomy",
            bText: "مجرى نهائي بين cricoid و suprasternal notch عند الـ 2nd-3rd rings للتهوية الطويلة والتخدير"
          }
        }
      }
    ]
  },
  {
    pageNumber: 4,
    titleEn: "Tracheostomy (3–5), Breathing & Ventilation, and Circulation Intro",
    titleAr: "تتمة دواعي فغر الرغامى وإصابات الصدر المهددة للتنفس ومقدمة السيطرة على النزف",
    subtitle: "صفحة 4 من 9 · المرحلة الخامسة / كلية طب الأسنان / جامعة بغداد / د. حسنين أحمد",
    topics: [
      {
        id: "p4-t1",
        indexLabel: "الموضوع 1 · صفحة 4",
        titleEn: "Tracheostomy Indications (3–5) & Breathing and Ventilation (Chest Injuries)",
        titleAr: "دواعي فغر الرغامى (3–5) وتقييم التنفس وإصابات الصدر الخمسة والشفط بالمنظار",
        simId: "p4-chest-breathing-sim",
        simMode: "media",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): إصابات الصدر وتثبيت أنبوب الصدر بالفراغ الوربي الرابع",
        segments: [
          {
            enHtml: `<ol start="3">
              <li><mark class="hl-cause" data-pair="1">To ensure a safe postoperative recovery after extensive surgery.</mark></li>
              <li><mark class="hl-cause" data-pair="2">Following obstruction of the airway from laryngeal edema or occasionally direct injury to the base of the tongue and oropharynx.</mark></li>
              <li><mark class="hl-cause" data-pair="3">Following serious hemorrhage into the airway, particularly when a further secondary hemorrhage is a possibility.</mark></li>
            </ol>
            <h4>Breathing and ventilation</h4>
            <p><mark class="hl-func" data-pair="4">Once airway is secured, the efficiency of breathing and ventilation must be assessed by auscultation and chest radiographs. The respiratory rate should also be determined.</mark> Serious chest injuries that compromise ventilation are:</p>
            <ul>
              <li><mark class="hl-def" data-pair="5">Pneumothorax which develops from damage to the chest wall or laceration of the lung pleura, with a resulting loss of negative intrapleural pressure, it can be: open, closed or tension pneumothorax.</mark></li>
              <li><mark class="hl-def" data-pair="6">Hemothorax is the collection of blood in the pleural cavity.</mark></li>
              <li><mark class="hl-class" data-pair="7">Hemopneumothorax (which is hemothorax + pneumothorax)</mark></li>
            </ul>
            <p><mark class="hl-exam" data-pair="8">The emergency treatment of the majority of these conditions requires thoracostomy drainage with chest tube placed in the fourth intercostal space anterior to the midaxillary line.</mark></p>
            <ul>
              <li><mark class="hl-def" data-pair="9">Flail chest occurs when three or more adjacent ribs are fractured in at least two locations, resulting in a freely moving segment of chest wall during respirations.</mark></li>
              <li><mark class="hl-warn" data-pair="10">Diaphragmatic rupture may result in herniation of intraabdominal contents into the chest. This herniation results in compression of the lung and displacement of the mediastinum to the contralateral side, followed by marked respiratory distress, cyanosis, and hypotension.</mark></li>
            </ul>
            <p><mark class="hl-func" data-pair="11">Breathing problems may also arise following aspiration of teeth, dentures, vomit and other foreign materials. In this case endoscopy may be necessary to remove denture fragments or other foreign bodies.</mark></p>`,
            iqHtml: `<span class="iq-speaker-label">نكمل النقاط 3 و 4 و 5 من دواعي الـ Tracheostomy:</span>
            <p>3. <mark class="hl-cause" data-pair="1">حتى نضمن إفاقة آمنة بعد الجراحة الواسعة والكبيرة (safe postoperative recovery after extensive surgery)</mark>.</p>
            <p>4. <mark class="hl-cause" data-pair="2">بعد انسداد مجرى الهوا بسبب وذمة الحنجرة (laryngeal edema) أو أحياناً إصابة مباشرة لقاعدة اللسان والبلعوم الفموي (base of the tongue and oropharynx)</mark>.</p>
            <p>5. <mark class="hl-cause" data-pair="3">بعد نزيف خطير جوا مجرى الهوا خصوصاً لما يكون اكو احتمال يصير نزيف ثانوي مرة ثانية (secondary hemorrhage)</mark>.</p>
            <span class="iq-speaker-label">هسه ننتقل للحرف B بالـ ABCDE: التنفس والتهوية (Breathing and ventilation):</span>
            <p><mark class="hl-func" data-pair="4">بمجرد ما تأمّن مجرى الهوا لازم تقيم كفاءة التنفس والتهوية بالسماعة الطبية (auscultation) وأشعة الصدر (chest radiographs) وتقيس معدل التنفس (respiratory rate)</mark>. إصابات الصدر الخطيرة اللي تخرب التهوية هي:</p>
            <p>• <mark class="hl-def" data-pair="5">الاسترواح الصدري (Pneumothorax) يصير من ضرر بجدار الصدر أو تمزق بغشاء الجنب للرئة (lung pleura) وينتج عنه فقدان الضغط السلبي داخل الجنب (loss of negative intrapleural pressure) وممكن يكون مفتوح (open) أو مغلق (closed) أو ضاغط (tension pneumothorax)</mark>.</p>
            <p>• <mark class="hl-def" data-pair="6">تجمع الدم بالصدر (Hemothorax) هو تجمع الدم داخل التجويف الجنبي (pleural cavity)</mark>.</p>
            <p>• <mark class="hl-class" data-pair="7">الـ Hemopneumothorax (هو دم + هوا سوية يعني hemothorax + pneumothorax)</mark>.</p>
            <p><mark class="hl-exam" data-pair="8">العلاج الطارئ لأغلب هاي الحالات يتطلب تصريف فغر الصدر (thoracostomy drainage) بأنبوب صدر (chest tube) ينحط بالفراغ الوربي الرابع أمام خط منتصف الإبط (fourth intercostal space anterior to the midaxillary line)</mark> هذا السطر يجي بكل دور اول وثاني احفظه مثل اسمك!</p>
            <p>• <mark class="hl-def" data-pair="9">الصدر السائب أو المرن (Flail chest) يصير لما تنكسر ثلاث أضلاع متجاورة أو أكثر بمكانين على الأقل (three or more adjacent ribs fractured in at least two locations) فينتج جزء من جدار الصدر يتحرك بحرية وحده أثناء التنفس</mark>.</p>
            <p>• <mark class="hl-warn" data-pair="10">تمزق الحجاب الحاجز (Diaphragmatic rupture) ممكن يسبب انفتاق محتويات البطن إلى داخل الصدر. وهذا الانفتاق يضغط على الرئة ويدفع المنصف للجهة المقابلة (displacement of mediastinum to contralateral side) ويتبعه ضيق تنفس حاد وازرقاق (cyanosis) وهبوط ضغط (hypotension)</mark>.</p>
            <p><mark class="hl-func" data-pair="11">مشاكل التنفس ممكن تصير همين بعد استنشاق (aspiration) الأسنان أو أطقم الأسنان أو القيء أو أجسام غريبة ثانية. وبهالحالة ممكن نحتاج تنظير القصبات (endoscopy) حتى نشيل قطع الطقم أو الأجسام الغريبة</mark>.</p>`
          }
        ],
        helperNote: "ثوابت امتحانية بصفحة 4: موقع أنبوب الصدر هو 4th intercostal space anterior to the midaxillary line | تعريف Flail chest هو 3 أضلاع متجاورة أو أكثر مكسورة بموقعين على الأقل | إزالة قطع الطقم المستنشقة بالرئة تتم بالـ endoscopy.",
        review: {
          simpleWay: "بعد ما أمنا الـ A نفحص الـ B بالسماعة و chest radiographs و respiratory rate. عدنا Pneumothorax و Hemothorax و Hemopneumothorax ونعالجهم بـ chest tube بالـ 4th intercostal space anterior to midaxillary line. وعدنا Flail chest (3 أضلاع متجاورة بمكانين) و Diaphragmatic rupture يدفع الـ mediastinum للجهة الثانية وإذا المريض بلع طقم أو سن نسوي endoscopy",
          focusPoints: [
            "دواعي التراكيوستومي 3–5: إفاقة آمنة بعد جراحة كبيرة + laryngeal edema أو أذية قاعدة اللسان + نزف خطير مع احتمال secondary hemorrhage",
            "تقييم التنفس: auscultation + chest radiographs + respiratory rate",
            "مكان أنبوب الصدر (Chest tube): fourth intercostal space anterior to the midaxillary line",
            "Flail chest: 3 or more adjacent ribs fractured in at least 2 locations | استنشاق الأجسام الغريبة: endoscopy"
          ],
          terms: [
            {
              en: "4th Intercostal Space (Anterior to Midaxillary Line)",
              iq: "الموقع القياسي لوضع أنبوب الصدر chest tube لعلاج pneumothorax و hemothorax"
            },
            {
              en: "Flail chest",
              iq: "كسر 3 أضلاع متجاورة أو أكثر في موقعين على الأقل فينفصل جزء من جدار الصدر ويتحرك وحده"
            }
          ],
          compare: {
            title: "مقارنة بين Flail Chest و Diaphragmatic Rupture",
            aLabel: "Flail Chest",
            aText: "كسر 3+ أضلاع متجاورة بمكانين وتكوين قطعة جدار صدر حرة الحركة",
            bLabel: "Diaphragmatic Rupture",
            bText: "فتق أحشاء البطن للصدر وضغط الرئة وإزاحة المنصف للجهة المقابلة مع ازرقاق وهبوط ضغط"
          }
        }
      },
      {
        id: "p4-t2",
        indexLabel: "الموضوع 2 · صفحة 4",
        titleEn: "Circulation and Hemorrhage Control (Facial Fractures & Pediatric Hypovolemia)",
        titleAr: "مقدمة الدورة الدموية والسيطرة على النزف وخطورة النزف عند الأطفال",
        simId: "p4-circulation-intro-sim",
        simMode: "media",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): مقارنة نزف كسور الوجه المغلقة vs الكسور الشاملة والأطفال",
        segments: [
          {
            enHtml: `<h4>Circulation and hemorrhage control</h4>
            <p><mark class="hl-func" data-pair="1">Definitive bleeding control is essential, along with appropriate replacement of intravascular volume.</mark> <mark class="hl-diff" data-pair="2">The majority of fractures of the facial skeleton are relatively closed injuries and life-threatening hemorrhage is uncommon and hemorrhagic shock is unusual but clinically significant blood loss can occur in patients with panfacial fractures.</mark> <mark class="hl-warn" data-pair="3">Blood loss in young children can quickly result in hypovolemia. The parameters reflecting the degree of hypovolemia are:</mark></p>`,
            iqHtml: `<span class="iq-speaker-label">نختم صفحة 4 ببداية حرف C: الدورة الدموية والسيطرة على النزيف (Circulation and hemorrhage control):</span>
            <p><mark class="hl-func" data-pair="1">السيطرة النهائية على النزيف ضرورية جداً وياها تعويض مناسب لحجم السوائل داخل الأوعية الدموية (intravascular volume)</mark>.</p>
            <p><mark class="hl-diff" data-pair="2">أغلب كسور هيكل الوجه تعتبر إصابات مغلقة نسبياً (relatively closed injuries) ولهذا النزيف المهدد للحياة مو شائع (uncommon) والصدمة النزفية غير معتادة (hemorrhagic shock is unusual) بس فقدان دم مهم سريرياً ممكن يصير عند المرضى اللي عدهم كسور وجه شاملة (panfacial fractures)</mark> يعني كسر بسيط بالوجنة ما يدخلك بصدمة نزفية بس إذا الوجه كله مكسر من فوك ليجوا فاكيد ينزف هواي!</p>
            <p><mark class="hl-warn" data-pair="3">وفقدان الدم عند الأطفال الصغار ممكن يسبب هبوط حجم الدم (hypovolemia) بسرعة كبيرة</mark> لأن حجم دم الطفل أصلاً قليل فكمية دم صغيرة تسوي كارثة. وبصفحة 5 راح ناخذ المؤشرات السبعة اللي تقيس بيها درجة الـ hypovolemia.</p>`
          }
        ],
        helperNote: "إذا شفت مريض كسر وجه بسيط وعنده hemorrhagic shock قوية فلا تتهم كسر الوجه وحده! دور فوراً عن نزف داخلي بالصدر أو البطن أو الحوض أو العظام الطويلة لأن كسور الوجه لوحدها نادراً ما تسبب صدمة نزفية إلا بالـ panfacial fractures أو عند الأطفال.",
        review: {
          simpleWay: "السيطرة على النزف تحتاج توقيف دم + تعويض intravascular volume. أغلب كسور الوجه closed injuries والنزف المهدد للحياة بيها قليل والصدمة النزفية مو شائعة إلا بحالتين: panfacial fractures وعند young children لأن الطفل بسرعة يدخل بـ hypovolemia",
          focusPoints: [
            "أساس الـ Circulation: definitive bleeding control + replacement of intravascular volume",
            "أغلب كسور الوجه relatively closed فـ life-threatening hemorrhage نادر و hemorrhagic shock غير معتادة",
            "استثناء مهم: panfacial fractures تسبب فقدان دم مهم سريرياً و young children يدخلون بسرعة في hypovolemia"
          ],
          terms: [
            {
              en: "Panfacial fractures",
              iq: "كسور تشمل جميع أثلاث الوجه معاً وتكون استثناءً تسبب فقدان دم مهم سريرياً"
            },
            {
              en: "Hypovolemia",
              iq: "نقص حجم السوائل والدم داخل الأوعية ويحدث بسرعة بالغة عند الأطفال الصغار بعد النزف"
            }
          ],
          compare: {
            title: "كسور الوجه الاعتيادية vs Panfacial & Young Children",
            aLabel: "Ordinary Facial Fractures",
            aText: "إصابات مغلقة نسبياً والنزف المهدد للحياة والصدمة النزفية نادرة",
            bLabel: "Panfacial / Young Children",
            bText: "فقدان دم مهم سريرياً في الـ panfacial وتطور سريع لـ hypovolemia بالأطفال"
          }
        }
      }
    ]
  },
  {
    pageNumber: 5,
    titleEn: "Hypovolemia Parameters, Bleeding Control, Epistaxis & Embolization",
    titleAr: "علامات نقص الحجم والسيطرة على النزف الخارجي والرعاف والدك الأنفي والانصمام",
    subtitle: "صفحة 5 من 9 · المرحلة الخامسة / كلية طب الأسنان / جامعة بغداد / د. حسنين أحمد",
    topics: [
      {
        id: "p5-t1",
        indexLabel: "الموضوع 1 · صفحة 5",
        titleEn: "Parameters of Hypovolemia, Wound/Fracture Control & Anterior/Postnasal Packing",
        titleAr: "المؤشرات السبعة لنقص الحجم والسيطرة على نزف الجروح والكسور والدك الأنفي الخلفي",
        simId: "p5-epistaxis-pack-sim",
        simMode: "media",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): الدك الأنفي الأمامي والبالون الخلفي وسلك كسر الفك",
        segments: [
          {
            enHtml: `<ul>
              <li><mark class="hl-num" data-pair="1">Tachycardia; defined as heart rate greater than 100 beats/min in an adult.</mark></li>
              <li><mark class="hl-warn" data-pair="2">Hypotension</mark></li>
              <li><mark class="hl-exam" data-pair="3">Narrowing pulse pressure (systolic minus diastolic)</mark></li>
              <li><mark class="hl-warn" data-pair="4">Tachypnea</mark></li>
              <li><mark class="hl-warn" data-pair="5">Delayed capillary return</mark></li>
              <li><mark class="hl-warn" data-pair="6">Falling urinary output</mark></li>
              <li><mark class="hl-warn" data-pair="7">Deteriorating mental status (i.e., increasing confusion)</mark></li>
            </ul>
            <p><mark class="hl-func" data-pair="8">The source of bleeding can be external or internal, bleeding can occur from external wounds, such as the scalp which can be controlled by direct manual pressure on the wound or by suturing. Obvious bleeding vessels should be secured with artery forceps, ligated if possible.</mark></p>
            <p><mark class="hl-func" data-pair="9">Another source of bleeding can occur from grossly displaced fracture of the mandible or midface, this can be controlled by manual reduction of the fracture and temporary immobilization either manually, or by means of a stay wire.</mark></p>
            <p><mark class="hl-def" data-pair="10">Epistaxis occurs due to injury to the middle third of the face, it usually stops spontaneously or is easily controlled by lightly packing the nose (anterior nasal packing).</mark></p>
            <p><mark class="hl-exam" data-pair="11">In some cases profuse bleeding into the nasopharynx may occur, in such cases postnasal pack is needed, specifically designed nasal balloons or packs are used or two urinary catheters can be used. Each is passed via both nostrils into the pharynx, inflated with saline and then gently withdrawn until the balloon wedges in the post-nasal space. Packs should be kept in situ for 24-48 hours.</mark></p>`,
            iqHtml: `<span class="iq-speaker-label">شوف دكتور هاي المؤشرات السبعة اللي تقيس بيها درجة الـ hypovolemia:</span>
            <p>1. <mark class="hl-num" data-pair="1">تسارع نبض القلب (Tachycardia) ويعني معدل نبض القلب أكثر من 100 ضربة بالدقيقة عند البالغ</mark>.</p>
            <p>2. <mark class="hl-warn" data-pair="2">هبوط ضغط الدم (Hypotension)</mark> بس دير بالك هاذي علامة متأخرة نسبياً.</p>
            <p>3. <mark class="hl-exam" data-pair="3">تضيق ضغط النبض (Narrowing pulse pressure) يعني الفرق بين الضغط الانقباضي والانبساطي (systolic minus diastolic) يقل</mark> مثلاً يصير 100/80 بدل 120/80.</p>
            <p>4. <mark class="hl-warn" data-pair="4">تسارع التنفس (Tachypnea)</mark>.</p>
            <p>5. <mark class="hl-warn" data-pair="5">تأخر امتلاء الشعيرات الدموية (Delayed capillary return)</mark> من تضغط عالظفر يتأخر يرجع أحمر.</p>
            <p>6. <mark class="hl-warn" data-pair="6">تناقص إدرار البول (Falling urinary output)</mark>.</p>
            <p>7. <mark class="hl-warn" data-pair="7">تدهور الحالة الذهنية (Deteriorating mental status يعني زيادة الارتباك confusion)</mark>.</p>
            <span class="iq-speaker-label">هسه شلون نوكف مصادر النزف المختلفة بالوجه والراس؟</span>
            <p><mark class="hl-func" data-pair="8">مصدر النزيف ممكن يكون خارجي أو داخلي: الجروح الخارجية مثل فروة الراس (scalp) نسيطر عليها بالضغط اليدوي المباشر على الجرح (direct manual pressure) أو بالخياطة (suturing) والأوعية النازفة الواضحة نلزمها بملاقط الشرايين (artery forceps) ونربطها إذا أمكن</mark>.</p>
            <p><mark class="hl-func" data-pair="9">مصدر ثاني للنزف هو الكسر المزاح بشدة (grossly displaced fracture) بالفك السفلي أو منتصف الوجه وهذا نسيطر عليه بالرد اليدوي للكسر (manual reduction) والتثبيت المؤقت إما باليد أو بواسطة سلك تثبيت (stay wire)</mark>.</p>
            <p><mark class="hl-def" data-pair="10">الرعاف (Epistaxis) يصير بسبب إصابة للثلث الوسطي من الوجه (middle third of the face) وبالعادة يتوقف تلقائياً أو نسيطر عليه بسهولة بدك خفيف للأنف (anterior nasal packing)</mark>.</p>
            <p><mark class="hl-exam" data-pair="11">لكن ببعض الحالات يصير نزف غزير للبلعوم الأنفي (nasopharynx) وهنا نحتاج دك أنفي خلفي (postnasal pack) نستخدم بيه بالونات أو حشوات أنفية مصممة خصيصاً أو نكدر نستخدم قسطرتين بوليتين (two urinary catheters / Foley): نمرر كل وحدة عبر فتحتي الأنف للبلعوم وننفخها بسلاين (saline) وبعدين نسحبها برفق لحد ما ينحشر البالون بالفراغ الخلفي للأنف (post-nasal space) وتنترك الحشوات بمكانها لمدة 24 إلى 48 ساعة</mark>.</p>`
          }
        ],
        helperNote: "لا تنفخ بالون الـ postnasal pack بالهواء لأن الهواء يتسرب! لازم ينتفخ بالـ normal saline وينترك بمكانه 24–48 ساعة مو أكثر حتى لا يسوي نخر ببطانة الأنف أو التهاب أذن وسطى.",
        review: {
          simpleWay: "مؤشرات الـ hypovolemia سبعة تحفظها مثل اسمك: Tachycardia >100 و Hypotension و Narrowing pulse pressure و Tachypnea و Delayed capillary return و Falling urinary output و Deteriorating mental status. النزف الخارجي بالضغط والخياط والـ artery forceps والكسر المزاح بـ manual reduction و stay wire والرعاف الخفيف بـ anterior packing أما النزف الغزير للـ nasopharynx فيحتاج postnasal pack بالـ saline لمدة 24-48 ساعة",
          focusPoints: [
            "Tachycardia = HR > 100 beats/min in adult | Pulse pressure = systolic minus diastolic",
            "نزف الـ scalp: direct manual pressure أو suturing والوعاء الواضح بـ artery forceps ثم ligation",
            "نزف displaced mandible/midface: manual reduction + immobilization يدوياً أو بـ stay wire",
            "نزف nasopharynx الغزير: postnasal pack (أو two urinary catheters) ينتفخ بـ saline ويبقى 24-48 hours"
          ],
          terms: [
            {
              en: "Narrowing pulse pressure",
              iq: "انخفاض الفرق بين الضغط الانقباضي والانبساطي وهو علامة مبكرة على نقص حجم الدم"
            },
            {
              en: "Postnasal pack (24-48 hours)",
              iq: "بالون أو قسطرة بولية تنفخ بالـ saline وتسحب برفق لتسد الفراغ الخلفي للأنف وتبقى 24 إلى 48 ساعة"
            }
          ],
          compare: {
            title: "نزف الأنف الأمامي (Epistaxis) vs النزف الغزير للـ Nasopharynx",
            aLabel: "Anterior Epistaxis",
            aText: "إصابة بالثلث الوسطي ويتوقف تلقائياً أو بـ anterior nasal packing خفيف",
            bLabel: "Profuse Nasopharyngeal Bleed",
            bText: "يحتاج postnasal pack أو قسطرتين بوليتين بالـ saline لمدة 24-48 ساعة"
          }
        }
      },
      {
        id: "p5-t2",
        indexLabel: "الموضوع 2 · صفحة 5",
        titleEn: "Uncommon Bleeding Control: Vessel Ligation & Superselective Embolization",
        titleAr: "الوسائل غير الشائعة للسيطرة على النزيف: ربط الشرايين والانصمام الانتقائي الفائق",
        simId: "p5-embolization-sim",
        simMode: "media",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): فشل ربط الشريان السباتي الخارجي مقابل القسطرة والـ Embolization",
        segments: [
          {
            enHtml: `<h4>Additional uncommon bleeding control measures include;</h4>
            <p><mark class="hl-warn" data-pair="1">ligation of the vessels like the external carotid artery and ethmoidal arteries, but these measures can be unsuccessful due to the collateral circulation.</mark></p>
            <p><mark class="hl-exam" data-pair="2">Superselective embolization involves catheter-guided angiography used to identify bleeding points then using of a number of materials designed to stimulate clotting locally.</mark></p>`,
            iqHtml: `<span class="iq-speaker-label">شوف دكتور وإذا كل الطرق البسيطة والدك الأنفي ما وكفوا النزف ننتقل للطرق النادرة وغير الشائعة (uncommon bleeding control measures):</span>
            <p>1. <mark class="hl-warn" data-pair="1">ربط الأوعية الدموية (ligation of the vessels) مثل الشريان السباتي الخارجي (external carotid artery) والشرايين الغربالية (ethmoidal arteries) لكن انتبه: هاي الإجراءات ممكن تفشل وما توكف النزف بسبب وجود الدوران الجانبي والتفرعات الجانبية (collateral circulation)</mark> لأن شبكة شرايين الوجه تتوصل ببعضها من اليمين واليسار ومن الـ internal carotid فإذا سددت الطريق الرئيسي الدم يفتر من الشارع الفرعي ويرجع ينزف!</p>
            <p>2. <mark class="hl-exam" data-pair="2">الانصمام الانتقائي الفائق (Superselective embolization) يشمل تصوير الأوعية الموجه بالقسطرة (catheter-guided angiography) حتى نحدد نقاط النزف بالضبط وبعدين نستخدم مجموعة من المواد المصممة لتحفيز التجلط موضعياً (stimulate clotting locally)</mark> يعني نفوت بالقسطرة لحد الفرع الصغير اللي ينزف بالذات ونسده من جوا فما يلحك الدم يلتف من الـ collateral!</p>`
          }
        ],
        helperNote: "سؤال امتحان متكرر: ليش ربط الـ external carotid artery أحياناً يفشل بإيقاف نزف الوجه؟ الجواب في كلمتين: collateral circulation. والبديل الأدق والأنجح هو Superselective embolization عبر catheter-guided angiography.",
        review: {
          simpleWay: "إذا ما وكف النزف بالضغط والدك نروح للطرق غير الشائعة: ربط الشريان مثل external carotid و ethmoidal arteries بس غالباً يفشل بسبب الـ collateral circulation. الحل الأدق هو Superselective embolization بقسطرة angiography نكشف بيها نقطة النزف ونحقن مواد تحفز التجلط موضعياً",
          focusPoints: [
            "Ligation يشمل: external carotid artery و ethmoidal arteries",
            "سبب فشل الـ Ligation: وجود الـ collateral circulation الغزيرة بالوجه",
            "Superselective embolization: catheter-guided angiography لتحديد النقطة ثم مواد تحفز التجلط موضعياً"
          ],
          terms: [
            {
              en: "Collateral circulation",
              iq: "شبكة التوصيلات الشريانية الجانبية بين الجهتين والداخل والخارج وهي سبب فشل ربط الشريان السباتي الخارجي"
            },
            {
              en: "Superselective embolization",
              iq: "سد الشريان النازف موضعياً بمواد مخثرة بعد تحديده بدقة عبر القسطرة الشعاعية للأوعية"
            }
          ],
          compare: {
            title: "ربط الأوعية الجراحي vs الانصمام الانتقائي الفائق",
            aLabel: "Vessel Ligation",
            aText: "ربط external carotid أو ethmoidal arteries وقد يفشل بسبب collateral circulation",
            bLabel: "Superselective Embolization",
            bText: "قسطرة angiography تحدد مكان النزف بدقة وتحقن مواد محفزة للتجلط موضعياً"
          }
        }
      }
    ]
  },
  {
    pageNumber: 6,
    titleEn: "Neck Trauma, IV Resuscitation, Urine Output & AVPU Scale",
    titleAr: "إصابات الرقبة النافذة وتعويض السوائل ومراقبة البول ومقياس الوعي السريع AVPU",
    subtitle: "صفحة 6 من 9 · المرحلة الخامسة / كلية طب الأسنان / جامعة بغداد / د. حسنين أحمد",
    topics: [
      {
        id: "p6-t1",
        indexLabel: "الموضوع 1 · صفحة 6",
        titleEn: "Penetrating Neck Trauma, Internal Hemorrhage, IV Access, Fluid Ratio & Urine Output",
        titleAr: "إصابات الرقبة النافذة ومناطق النزف الداخلي والإنعاش الوريدي وحدود إدرار البول",
        simId: "p6-resuscitation-sim",
        simMode: "media",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): الإنعاش الوريدي 3:1 و 2000 mL ونسب إدرار البول",
        segments: [
          {
            enHtml: `<p><mark class="hl-warn" data-pair="1">Penetrating neck trauma from sharp injuries can cause internal bleeding from damage to the great vessels without signs of external hemorrhage. This is potentially serious, as the consequences of rapid neck swelling can be fatal. Patients showing signs of neck swelling or patients who show signs of hemodynamic instability should have protection of the airway and control of hemorrhage.</mark> <mark class="hl-class" data-pair="2">The major areas of internal hemorrhage in patients with multiple trauma are the chest, abdomen, retroperitoneum, pelvis, and long bones.</mark></p>
            <p><mark class="hl-exam" data-pair="3">Adequate intravenous access is essential; typically, two large-bore peripheral venous catheters are placed to administer fluid, blood, and plasma.</mark> <mark class="hl-num" data-pair="4">The resuscitation fluid can be crystalloid, colloid, or blood, if crystalloid is used, it should be transfused in the ratio of 3 mL of crystalloid to 1 mL blood; an appropriate initial bolus in an adult patient would be 2000 mL transfused as quickly as possible (or 20 mL/kg in the child).</mark> <mark class="hl-func" data-pair="5">The response of the patient can be assessed, and further fluid can be transfused depending on the patient's response. In some cases of surgical shock group 0 negative blood transfusion can be used until type-specific blood is made available.</mark></p>
            <p><mark class="hl-def" data-pair="6">Urine output is a sensitive indicator of cardiac output. Therefore, placement of a urinary catheter is essential in all significant trauma patients.</mark> <mark class="hl-num" data-pair="7">Urine output levels below 0.5 mL/kg body weight per hour for an adult, 1 mL/kg body weight per hour for a child and 2 mL/kg body weight per hour for a child younger than 1 year old suggest inadequate fluid replacement.</mark></p>`,
            iqHtml: `<span class="iq-speaker-label">شوف هنا التحذير الخطير بإصابات الرقبة النافذة ومناطق النزيف الداخلي الخمسة:</span>
            <p><mark class="hl-warn" data-pair="1">إصابات الرقبة النافذة من الأدوات الحادة (penetrating neck trauma) ممكن تسبب نزيف داخلي من تضرر الأوعية الكبيرة (great vessels) بدون ما تشوف أي دم يطلع لبره! وهاي حالة خطيرة جداً لأن عواقب انتفاخ الرقبة السريع (rapid neck swelling) ممكن تكون قاتلة لأنها تعصر القصبة الهوائية. فالمرضى اللي عدهم انتفاخ بالرقبة أو عدم استقرار بالدورة الدموية لازم فوراً نحميلهم مجرى الهوا ونسيطر على النزف</mark>.</p>
            <p><mark class="hl-class" data-pair="2">وشنو هي المناطق الخمسة الرئيسية للنزف الداخلي عند مصاب الإصابات المتعددة؟ الصدر (chest) والبطن (abdomen) وخلف الصفاق (retroperitoneum) والحوض (pelvis) والعظام الطويلة (long bones)</mark> احفظهن خمسة لا تنقص ولا وحدة!</p>
            <span class="iq-speaker-label">هسه نجي لقاعدة الإنعاش بالسوائل والدم (أهم أرقام المحاضرة):</span>
            <p><mark class="hl-exam" data-pair="3">المدخل الوريدي الكافي ضروري جداً وبالعادة نخلي قسطرتين وريديتين محيطيتين كبيرتي الحجم (two large-bore peripheral venous catheters) حتى ننطي سوائل ودم وبلازما بسرعة</mark>.</p>
            <p><mark class="hl-num" data-pair="4">سائل الإنعاش ممكن يكون crystalloid أو colloid أو دم. وإذا استخدمنا crystalloid فلازم ينعطى بنسبة 3 مل crystalloid لكل 1 مل دم مفقود (3:1). والجرعة الأولية المناسبة (initial bolus) للمريض البالغ هي 2000 mL تنعطى بأسرع وقت ممكن (أو 20 mL/kg عند الطفل)</mark>.</p>
            <p><mark class="hl-func" data-pair="5">بعدها نقيم استجابة المريض وننطي سوائل إضافية حسب استجابته. وببعض حالات الصدمة الجراحية نكدر ننطي دم فصيلة O سالب (group O negative blood) لحد ما يتوفر الدم المطابق لفصيلة المريض</mark>.</p>
            <span class="iq-speaker-label">وشلون نعرف سوائلنا كفت لو بعد المريض عطشان؟ من البول!</span>
            <p><mark class="hl-def" data-pair="6">إدرار البول (Urine output) هو مؤشر حساس لنتاج القلب (cardiac output) ولهذا تركيب قسطرة بولية ضروري عند جميع مرضى الصدمات المهمة</mark>.</p>
            <p><mark class="hl-num" data-pair="7">الأرقام الحدية: إذا قل إدرار البول عن 0.5 mL/kg/hour بالبالغ أو أقل من 1 mL/kg/hour بالطفل أو أقل من 2 mL/kg/hour بالطفل الأصغر من سنة وحدة فهذا يشير إن تعويض السوائل غير كافي (inadequate fluid replacement)</mark>.</p>`
          }
        ],
        helperNote: "لا تخربط بين الأرقام الذهبية: نسبة Crystalloid إلى الدم هي 3:1 | الجرعة الأولية للبالغ 2000 mL وللطفل 20 mL/kg | الدم الطارئ هو O negative | إدرار البول الكافي: 0.5 بالغ و 1 طفل و 2 رضيع أقل من سنة.",
        review: {
          simpleWay: "الطعنة بالرقبة تسوي نزف داخلي بالـ great vessels وانتفاخ يخنق المريض. مناطق النزف الداخلي خمسة: chest و abdomen و retroperitoneum و pelvis و long bones. نركب two large-bore catheters وننطي crystalloid بنسبة 3:1 بجرعة 2000 mL للبالغ و 20 mL/kg للطفل ولو طارئ دم O negative. ومقياسنا هو الـ urine output: أقل من 0.5 للبالغ و 1 للطفل و 2 لأقل من سنة يعني بعده ناقص سوائل",
          focusPoints: [
            "5 مناطق للنزف الداخلي: Chest + Abdomen + Retroperitoneum + Pelvis + Long bones",
            "نضع two large-bore peripheral venous catheters | نسبة الـ crystalloid للدم = 3:1",
            "Initial bolus: 2000 mL للبالغ و 20 mL/kg للطفل | دم الطوارئ: Group O negative",
            "حدود إدرار البول غير الكافي: <0.5 mL/kg/h بالغ | <1 mL/kg/h طفل | <2 mL/kg/h رضيع < سنة"
          ],
          terms: [
            {
              en: "3:1 Crystalloid-to-Blood Ratio",
              iq: "تعويض كل 1 مل دم مفقود بـ 3 مل من محلول crystalloid لأن السوائل تتوزع خارج الأوعية أيضاً"
            },
            {
              en: "Group O Negative Blood",
              iq: "فصيلة الدم الطارئة المعطاة في الصدمة الجراحية لحين تجهيز الدم المطابق لفصيلة المريض"
            }
          ],
          compare: {
            title: "حدود إدرار البول الدنيا (Urine Output Thresholds)",
            aLabel: "Adult vs Child (>1 yr)",
            aText: "البالغ 0.5 mL/kg/hr والطفل 1 mL/kg/hr",
            bLabel: "Infant (< 1 year old)",
            bText: "الرضيع أقل من سنة واحدة يحتاج 2 mL/kg/hr على الأقل"
          }
        }
      },
      {
        id: "p6-t2",
        indexLabel: "الموضوع 2 · صفحة 6",
        titleEn: "Disability Due to Neurological Deficit (AVPU Scale & Pupillary Reaction)",
        titleAr: "تقييم العجز العصبي السريع بمقياس AVPU وفحص رد فعل الحدقة المباشر والتوافقي",
        simId: "p6-avpu-pupil-sim",
        simMode: "media",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): مقياس AVPU الرباعي واستجابة الحدقة للضوء",
        segments: [
          {
            enHtml: `<h4>Disability due to neurological deficit</h4>
            <p><mark class="hl-def" data-pair="1">A rapid assessment of the patient's neurological disability can be made by noting the patient's response on the four-point AVPU scale:</mark></p>
            <ul>
              <li><mark class="hl-class" data-pair="2">A: Alert.</mark></li>
              <li><mark class="hl-class" data-pair="3">V: Voice, able to respond to verbal command.</mark></li>
              <li><mark class="hl-class" data-pair="4">P: respond to Painful stimuli.</mark></li>
              <li><mark class="hl-class" data-pair="5">U: Unresponsive.</mark></li>
            </ul>
            <p><mark class="hl-exam" data-pair="6">This, coupled with an assessment of the pupil reaction, allows rapid assessment of the degree of head injury. Documenting the pupillary response and repeatedly examining the pupillary response to light directly and consensually until the patient is stable are important.</mark></p>`,
            iqHtml: `<span class="iq-speaker-label">نختم صفحة 6 بالحرف D وهو العجز العصبي (Disability due to neurological deficit):</span>
            <p><mark class="hl-def" data-pair="1">التقييم السريع للعجز العصبي عند المريض ينعمل بملاحظة استجابة المريض على مقياس النقاط الأربع AVPU</mark> هذا المقياس سريع بالثواني نسويه بالـ Primary survey قبل ما نفوت بتفاصيل الـ GCS:</p>
            <p><mark class="hl-class" data-pair="2">A معناها Alert: المريض واعي وصاحي تماماً</mark>.</p>
            <p><mark class="hl-class" data-pair="3">V معناها Voice: يستجيب للأوامر الكلامية من تناديه يحجي أو يفتح عينه</mark>.</p>
            <p><mark class="hl-class" data-pair="4">P معناها Painful stimuli: ما يرد على الصوت بس يستجيب للمنبه المؤلم</mark>.</p>
            <p><mark class="hl-class" data-pair="5">U معناها Unresponsive: لا صوت ولا ألم ما يستجيب نهائياً</mark>.</p>
            <p><mark class="hl-exam" data-pair="6">هذا الفحص ويا فحص استجابة حدقة العين (pupil reaction) يسمحلنا بتقييم سريع لدرجة إصابة الراس. ولازم نوثق استجابة الحدقة ونعيد فحص استجابة الحدقة للضوء بشكل مباشر (directly) وبشكل توافقي للعين الثانية (consensually) بشكل متكرر لحد ما يستقر المريض</mark>.</p>`
          }
        ],
        helperNote: "شنو الفرق بين Direct و Consensual light reflex؟ من تضرب ضو بالعين اليمين وتتقلص حدقة العين اليمين هذا Direct ومن تتقلص حدقة العين اليسار بنفس اللحظة هذا Consensual واختلال واحد منهم يدلنا وين صاير القطع أو الضغط العصبي.",
        review: {
          simpleWay: "بالحرف D نقيس الوعي بسرعة بأربع حروف AVPU يعني صاحي Alert لو يرد عالصوت Voice لو عالألم Painful لو ما يستجيب Unresponsive ونفحص وياها حدقة العين بالضو بشكل مباشر وتوافقي ونعيد الفحص باستمرار",
          focusPoints: [
            "AVPU أربع درجات بالترتيب: A Alert | V Voice | P Painful stimuli | U Unresponsive",
            "يرتبط AVPU مع فحص pupil reaction لتقدير درجة إصابة الراس بسرعة",
            "يجب توثيق وإعادة فحص الحدقة للضوء بشكل direct و consensual باستمرار حتى استقرار المريض"
          ],
          terms: [
            {
              en: "AVPU Scale",
              iq: "مقياس تقييم عصبي سريع من 4 نقاط يجرى أثناء المسح الأولي لتحديد مستوى الوعي"
            },
            {
              en: "Direct & Consensual Pupil Reaction",
              iq: "تقلص حدقة العين المفحوصة بالضوء وتقلص حدقة العين الأخرى تلقائياً في الوقت نفسه"
            }
          ],
          compare: {
            title: "الفحص السريع في Primary vs التفصيلي في Secondary",
            aLabel: "AVPU + Pupil Reaction",
            aText: "تقييم سريع جداً بأربع نقاط أثناء الـ Primary Survey (D)",
            bLabel: "Glasgow Coma Scale (GCS)",
            bText: "مقياس موضوعي رقمي من 3 إلى 15 للتقييم الدقيق والمتابعة المستمرة"
          }
        }
      }
    ]
  },
  {
    pageNumber: 7,
    titleEn: "Ipsilateral Dilating Pupil & Glasgow Coma Scale (GCS)",
    titleAr: "توسع الحدقة في نفس الجهة ومقياس غلاسكو للغيبوبة وجدول الدرجات الكامل",
    subtitle: "صفحة 7 من 9 · المرحلة الخامسة / كلية طب الأسنان / جامعة بغداد / د. حسنين أحمد",
    topics: [
      {
        id: "p7-t1",
        indexLabel: "الموضوع 1 · صفحة 7",
        titleEn: "Ipsilateral Dilating Pupil & Glasgow Coma Scale (GCS) Principles",
        titleAr: "أسباب توسع الحدقة المماثل للجهة ومبادئ مقياس غلاسكو للغيبوبة وعتبة الـ 8",
        simId: "p7-pupil-gcs-sim",
        simMode: "media",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): أسباب توسع الحدقة الثلاثة وعلاقة الضغط داخل القحف بعتبة GCS < 8",
        segments: [
          {
            enHtml: `<p>Ipsilateral dilating pupil after maxillofacial trauma may be due to:</p>
            <ul>
              <li><mark class="hl-cause" data-pair="1">Direct injury to the eye</mark></li>
              <li><mark class="hl-cause" data-pair="2">Optic nerve damage</mark></li>
              <li><mark class="hl-cause" data-pair="3">Oculomotor nerve compression</mark></li>
            </ul>
            <p><mark class="hl-warn" data-pair="4">It may be a sign of an increase in intracranial pressure especially when combined with decreased level of consciousness.</mark></p>
            <h4>Glasgow coma scale</h4>
            <p><mark class="hl-def" data-pair="5">It is a method of neurological assessment of the level of consciousness; it provides a reliable, objective way of recording the conscious state of a patient. It can be used for initial evaluation as well as regularly recording improving or deteriorating status.</mark> <mark class="hl-warn" data-pair="6">It should be noted, however, that hypoglycaemia, alcohol and drug abuse may also alter the level of consciousness and should also be excluded.</mark> <mark class="hl-num" data-pair="7">Points are awarded using the criteria given in the scale to give a total score between 3 (deeply unconscious and unresponsive) and 15 (fully conscious, alert and orientated).</mark> <mark class="hl-exam" data-pair="8">Any patient with a GCS score of less than 8 should be considered as unable to protect their airway.</mark></p>`,
            iqHtml: `<span class="iq-speaker-label">سؤال عيادي كلش مهم: إذا شفت حدقة عين وحدة متوسعة بنفس جهة الضربة (Ipsilateral dilating pupil) شنو الأسباب الثلاثة؟</span>
            <p>• <mark class="hl-cause" data-pair="1">إصابة مباشرة للعين نفسها (Direct injury to the eye)</mark>.</p>
            <p>• <mark class="hl-cause" data-pair="2">ضرر بالعصب البصري (Optic nerve damage - CN II)</mark>.</p>
            <p>• <mark class="hl-cause" data-pair="3">انضغاط العصب المحرك للعين (Oculomotor nerve compression - CN III)</mark>.</p>
            <p><mark class="hl-warn" data-pair="4">وهالتوسع ممكن يكون علامة خطر على ارتفاع الضغط داخل الجمجمة (increase in intracranial pressure) خصوصاً لما يندمج ويا هبوط بمستوى الوعي</mark> لأن انفتاق الفص الصدغي يضغط على العصب الثالث ويوسع الحدقة!</p>
            <span class="iq-speaker-label">هسه نجي لمقياس غلاسكو للغيبوبة (Glasgow coma scale - GCS):</span>
            <p><mark class="hl-def" data-pair="5">هو طريقة تقييم عصبية لمستوى الوعي توفر أسلوب موثوق وموضوعي (reliable objective way) لتسجيل حالة وعي المريض ونستعمله للتقييم الأولي وكذلك لتسجيل التحسن أو التدهور بانتظام</mark>.</p>
            <p><mark class="hl-warn" data-pair="6">بس دير بالك: هبوط السكر (hypoglycaemia) والكحول (alcohol) وتعاطي المخدرات (drug abuse) همين يغيرون مستوى الوعي ولازم نستبعدهم</mark> مو كل واحد مدوخ يعني راسه مضروب يجوز هابط سكره!</p>
            <p><mark class="hl-num" data-pair="7">النقاط تنجمع من الجدول حتى تنطي مجموع كلي يتراوح بين 3 (غيبوبة عميقة وعدم استجابة) و 15 (واعي تماماً وصاحي ومدرك للزمان والمكان)</mark> يعني أقل درجة بالدنيا 3 مو صفر!</p>
            <p><mark class="hl-exam" data-pair="8">وأي مريض مجموع الـ GCS مالته أقل من 8 (less than 8) لازم نعتبره غير قادر على حماية مجرى الهوا مالته</mark> يعني قاعدة ذهبية: Less than 8 = Intubate!</p>`
          }
        ],
        helperNote: "الـ GCS مستحيل يكون أقل من 3 حتى لو المريض ميت لأن أقل درجة بكل خانة هي 1 (1+1+1=3). ولا تنسى استبعاد الثلاثي المقلد لغيبوبة الراس: Hypoglycaemia + Alcohol + Drug abuse.",
        review: {
          simpleWay: "توسع حدقة بنفس الجهة سببه 3 شغلات: ضربة مباشرة للعين أو ضرر optic nerve أو ضغط oculomotor nerve وممكن يدل على ارتفاع intracranial pressure ويا نزول الوعي. والـ GCS يقيس الوعي من 3 إلى 15 بعد ما نستبعد hypoglycaemia والكحول والمخدرات وأقل من 8 يعني ما يكدر يحمي مجرى الهوا",
          focusPoints: [
            "3 أسباب لـ ipsilateral dilating pupil: Direct injury to the eye + Optic nerve damage + Oculomotor nerve compression",
            "توسع الحدقة مع هبوط الوعي يشير إلى increase in intracranial pressure (ICP)",
            "استبعاد المقلدات الثلاثة للغيبوبة: hypoglycaemia و alcohol و drug abuse",
            "مجموع GCS بين 3 و 15 وأي مريض GCS < 8 غير قادر على حماية مجرى الهواء"
          ],
          terms: [
            {
              en: "Oculomotor nerve compression",
              iq: "انضغاط العصب القحفي الثالث بسبب ارتفاع الضغط داخل الجمجمة ويسبب توسع الحدقة بنفس الجهة"
            },
            {
              en: "GCS < 8",
              iq: "عتبة الخطر التي يُعتبر عندها المريض عاجزاً عن حماية مجرى الهواء ويحتاج تنبيباً"
            }
          ],
          compare: {
            title: "درجات الـ GCS الحدية",
            aLabel: "Minimum (3) vs Threshold (<8)",
            aText: "3 تعني deeply unconscious و أقل من 8 تعني عجز عن حماية الـ airway",
            bLabel: "Maximum (15)",
            bText: "تعني fully conscious alert and orientated تماماً"
          }
        }
      },
      {
        id: "p7-t2",
        indexLabel: "الموضوع 2 · صفحة 7",
        titleEn: "Glasgow Coma Scale (GCS) Scoring Table (Eyes, Verbal, Motor)",
        titleAr: "جدول درجات مقياس غلاسكو الكامل (فتح العين والكلام والحركة)",
        simId: "p7-gcs-table-sim",
        simMode: "media",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): مختبر حساب نقاط GCS (E + V + M) والتفريق بين Decorticate و Decerebrate",
        segments: [
          {
            enHtml: `<table style="width:100%; border-collapse:collapse; font-size:0.9rem;">
              <thead>
                <tr style="border-bottom:2px solid var(--border-strong); text-align:left;">
                  <th style="padding:8px 6px;">Component</th>
                  <th style="padding:8px 6px;">Response</th>
                  <th style="padding:8px 6px;">Score</th>
                </tr>
              </thead>
              <tbody>
                <tr><td rowspan="4" style="padding:6px; font-weight:700; vertical-align:top;">Eyes open</td><td style="padding:6px;"><mark class="hl-num" data-pair="1">Spontaneously</mark></td><td style="padding:6px; font-weight:700;">4</td></tr>
                <tr><td style="padding:6px;">To verbal command</td><td style="padding:6px; font-weight:700;">3</td></tr>
                <tr><td style="padding:6px;">To painful stimulus</td><td style="padding:6px; font-weight:700;">2</td></tr>
                <tr style="border-bottom:1px solid var(--border-hairline);"><td style="padding:6px;">Do not open</td><td style="padding:6px; font-weight:700;">1</td></tr>

                <tr><td rowspan="6" style="padding:6px; font-weight:700; vertical-align:top;">Verbal</td><td style="padding:6px;"><mark class="hl-num" data-pair="2">Normal oriented conversation</mark></td><td style="padding:6px; font-weight:700;">5</td></tr>
                <tr><td style="padding:6px;">Confused</td><td style="padding:6px; font-weight:700;">4</td></tr>
                <tr><td style="padding:6px;">Inappropriate/words only</td><td style="padding:6px; font-weight:700;">3</td></tr>
                <tr><td style="padding:6px;">Sounds only</td><td style="padding:6px; font-weight:700;">2</td></tr>
                <tr><td style="padding:6px;">No sounds</td><td style="padding:6px; font-weight:700;">1</td></tr>
                <tr style="border-bottom:1px solid var(--border-hairline);"><td style="padding:6px;"><mark class="hl-exam" data-pair="3">Intubated patient</mark></td><td style="padding:6px; font-weight:700;">T</td></tr>

                <tr><td rowspan="6" style="padding:6px; font-weight:700; vertical-align:top;">Motor</td><td style="padding:6px;"><mark class="hl-num" data-pair="4">Obeys commands</mark></td><td style="padding:6px; font-weight:700;">6</td></tr>
                <tr><td style="padding:6px;">Localises to pain</td><td style="padding:6px; font-weight:700;">5</td></tr>
                <tr><td style="padding:6px;">Withdrawal/flexion</td><td style="padding:6px; font-weight:700;">4</td></tr>
                <tr><td style="padding:6px;"><mark class="hl-warn" data-pair="5">Abnormal flexion (decorticate)</mark></td><td style="padding:6px; font-weight:700;">3</td></tr>
                <tr><td style="padding:6px;"><mark class="hl-warn" data-pair="6">Extension (decerebrate)</mark></td><td style="padding:6px; font-weight:700;">2</td></tr>
                <tr><td style="padding:6px;">No motor response</td><td style="padding:6px; font-weight:700;">1</td></tr>
              </tbody>
            </table>`,
            iqHtml: `<span class="iq-speaker-label">هسه نحفظ جدول الـ GCS كامل لأن يجيك سؤال تحسب بيه الدرجة لمريض:</span>
            <p>1. <mark class="hl-num" data-pair="1">فتح العينين (Eyes open - من 4 درجات):</mark> يفتح عيونه تلقائياً (Spontaneously = 4) | من تحجي وياه يفتحها (To verbal command = 3) | من تقرصه يتألم يفتحها (To painful stimulus = 2) | ما يفتح أبد (Do not open = 1).</p>
            <p>2. <mark class="hl-num" data-pair="2">الاستجابة الكلامية (Verbal - من 5 درجات):</mark> يحجي طبيعي ومدرك للزمان والمكان (Normal oriented conversation = 5) | يحجي جمل بس مخربط ومشوش (Confused = 4) | كلمات متفرقة غير مناسبة (Inappropriate/words only = 3) | بس أصوات وونين بدون كلمات (Sounds only = 2) | ما يطلع أي صوت (No sounds = 1).</p>
            <p>★ <mark class="hl-exam" data-pair="3">وإذا المريض منبّب بالرغامى وما يكدر يحجي؟ نكتب حرف T (Intubated patient = T)</mark> لا تنساها!</p>
            <p>3. <mark class="hl-num" data-pair="4">الاستجابة الحركية (Motor - من 6 درجات):</mark> ينفذ الأوامر ترفع ايدك يرفعها (Obeys commands = 6) | يحدد مكان الألم ويدفع ايدك من تقرصه (Localises to pain = 5) | يسحب ايده للوراء (Withdrawal/flexion = 4) | <mark class="hl-warn" data-pair="5">ثني غير طبيعي باتجاه الصدر يسموه Decorticate (Abnormal flexion = 3)</mark> | <mark class="hl-warn" data-pair="6">تمدد غير طبيعي وتيبس الأطراف للخارج يسموه Decerebrate (Extension = 2)</mark> | ماكو أي حركة (No motor response = 1).</p>`
          }
        ],
        helperNote: "طريقة حفظ سهلة لجدول الـ GCS: العين 4 + الكلام 5 + الحركة 6 = 15. وبـ Motor فرق بين 3 و 2: Decorticate فيها حرف C يعني يثني ايده نحو الـ Core/Chest (درجة 3) أما Decerebrate فهي أسوأ ويمد ايده بعيداً (درجة 2).",
        review: {
          simpleWay: "الجدول يتكون من Eyes 4 درجات و Verbal 5 درجات (و T إذا منبّب) و Motor 6 درجات. بالامتحان ينطوك سيناريو وتجمع الأرقام: مثلاً يفتح عيونه للألم (2) ويطلع أصوات بس (2) ويثني ثني غير طبيعي Decorticate (3) فالمجموع 7 يعني أقل من 8 ويحتاج تنبيب",
          focusPoints: [
            "Eyes (4): Spontaneously 4 / Verbal 3 / Painful 2 / None 1",
            "Verbal (5): Oriented 5 / Confused 4 / Words 3 / Sounds 2 / None 1 / Intubated T",
            "Motor (6): Obeys 6 / Localises 5 / Withdrawal 4 / Abnormal flexion decorticate 3 / Extension decerebrate 2 / None 1"
          ],
          terms: [
            {
              en: "Decorticate (Abnormal flexion = 3)",
              iq: "ثني غير طبيعي للذراعين نحو الصدر يدل على أذية دماغية أعلى من مستوى جذع الدماغ"
            },
            {
              en: "Decerebrate (Extension = 2)",
              iq: "تمدد وتيبس غير طبيعي للأطراف وهو أخطر من الـ decorticate ويدل على أذية بجذع الدماغ"
            }
          ],
          compare: {
            title: "مقارنة Decorticate (3) vs Decerebrate (2)",
            aLabel: "Abnormal Flexion (Decorticate = 3)",
            aText: "ثني غير طبيعي للأطراف العليا نحو الصدر وياخذ 3 درجات",
            bLabel: "Extension (Decerebrate = 2)",
            bText: "تمدد وتيبس الأطراف للخارج وهو الأسوأ وياخذ درجتين فقط"
          }
        }
      }
    ]
  },
  {
    pageNumber: 8,
    titleEn: "Exposure, Secondary Survey, Vision Threatening Injuries & Transfer",
    titleAr: "التعريض وفحص الظهر بالـ Logroll والمسح الثانوي وإصابات العين والساعة الذهبية",
    subtitle: "صفحة 8 من 9 · المرحلة الخامسة / كلية طب الأسنان / جامعة بغداد / د. حسنين أحمد",
    topics: [
      {
        id: "p8-t1",
        indexLabel: "الموضوع 1 · صفحة 8",
        titleEn: "Exposure & Environment Control, Secondary Survey & Vision Threatening Injuries",
        titleAr: "التعريض البيئي وتقنية Logroll والمسح الثانوي والإصابات الأربعة المهددة للبصر",
        simId: "p8-exposure-vision-sim",
        simMode: "media",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): فحص العيون الأربعة المهددة للبصر وحماية المريض أثناء Exposure",
        segments: [
          {
            enHtml: `<h4>Exposure and environment control</h4>
            <p><mark class="hl-func" data-pair="1">All trauma patients must be fully exposed. Therefore the environment must be warm and appropriately protected to ensure that the patient suffers no further harm by being exposed to the surrounding ambient temperature.</mark> <mark class="hl-exam" data-pair="2">The patient should be fully examined including an examination of the back, if necessary, by using a logroll technique to ensure that otherwise hidden areas have been inspected.</mark></p>
            <h4>Secondary survey</h4>
            <p><mark class="hl-def" data-pair="3">It is important at all stages of the management of the trauma victim that reassessment is regularly carried out to ensure that the patient is still stable and to detect any early deterioration. This head-to-toe examination involves examination of all body systems.</mark> <mark class="hl-func" data-pair="4">Once the patient is stabilized and after adequate resuscitation a detailed assessment of the level of head injury is made using a combination of the pupil reactions and the Glasgow Coma Scale.</mark></p>
            <h4>Vision threatening injuries</h4>
            <p>These include:</p>
            <ol>
              <li><mark class="hl-warn" data-pair="5">Orbital compartment syndrome and retrobulbar hemorrhage.</mark></li>
              <li><mark class="hl-warn" data-pair="6">Traumatic optic neuropathy.</mark></li>
              <li><mark class="hl-warn" data-pair="7">Open and closed globe injuries.</mark></li>
              <li><mark class="hl-warn" data-pair="8">Loss of eyelid integrity.</mark></li>
            </ol>
            <p><mark class="hl-exam" data-pair="9">Once the patient is stabilized early recognition of vision threatening injuries is essential. The initial assessment examines vision in each eye, pupil size and reaction to light, presence of proptosis and eyelid integrity</mark></p>`,
            iqHtml: `<span class="iq-speaker-label">نكمل حرف E الأخير بالـ Primary survey وبعده الـ Secondary survey وإصابات العين الخطرة:</span>
            <p><mark class="hl-func" data-pair="1">التعريض والسيطرة على البيئة (Exposure and environment control): جميع مرضى الصدمات لازم يتجردون من ملابسهم بالكامل. ولهذا لازم تكون الغرفة دافئة ومحمية بشكل مناسب حتى المريض ما يتأذى أكثر من برودة الجو المحيط (hypothermia)</mark> لأن المريض المجرد من ملابسه والنازف بسرعة يبرد والبرد يخرب تخثر الدم!</p>
            <p><mark class="hl-exam" data-pair="2">المريض لازم ينفحص بالكامل بما فيه فحص الظهر إذا احتاج الأمر باستخدام تقنية الدحرجة الخشبية (logroll technique) حتى نتأكد إن المناطق المخفية تم فحصها كلها</mark> يعني فريق من 4 أشخاص يقلبون المريض كأنه جذع شجرة قطعة وحدة حتى ما تتحرك الفقرات.</p>
            <span class="iq-speaker-label">هسه نجي للمسح الثانوي (Secondary survey):</span>
            <p><mark class="hl-def" data-pair="3">مهم بكل مراحل علاج المصاب إن إعادة التقييم تصير بانتظام حتى نتأكد المريض بعده مستقر ونكشف أي تدهور مبكر. وهذا الفحص من الراس للرجل (head-to-toe examination) يشمل فحص جميع أجهزة الجسم</mark>.</p>
            <p><mark class="hl-func" data-pair="4">بمجرد ما يستقر المريض وبعد الإنعاش الكافي نسوي تقييم تفصيلي لمستوى إصابة الراس باستخدام مزيج من ردود فعل الحدقة (pupil reactions) ومقياس غلاسكو للغيبوبة (Glasgow Coma Scale)</mark>.</p>
            <span class="iq-speaker-label">وبالوجه والفكين عدنا 4 إصابات تهدد البصر (Vision threatening injuries) لازم ما تفوتنا:</span>
            <p>1. <mark class="hl-warn" data-pair="5">متلازمة الحيز الحجاجي والنزف خلف المقلة (Orbital compartment syndrome and retrobulbar hemorrhage)</mark> الدم يتجمع ورا العين ويدفعها ليكدام ويعصر العصب البصري.</p>
            <p>2. <mark class="hl-warn" data-pair="6">اعتلال العصب البصري الرضحي (Traumatic optic neuropathy)</mark>.</p>
            <p>3. <mark class="hl-warn" data-pair="7">إصابات مقلة العين المفتوحة والمغلقة (Open and closed globe injuries)</mark>.</p>
            <p>4. <mark class="hl-warn" data-pair="8">فقدان سلامة الجفن (Loss of eyelid integrity)</mark> لأن العين تنشف وتتقرح بدون جفن يغطيها.</p>
            <p><mark class="hl-exam" data-pair="9">بمجرد استقرار المريض فالتعرف المبكر على إصابات البصر ضروري جداً. والتقييم الأولي يفحص: النظر بكل عين + حجم الحدقة وتفاعلها للضو + وجود جحوظ العين (proptosis) + وسلامة الجفن (eyelid integrity)</mark>.</p>`
          }
        ],
        helperNote: "اربط كلمة Logroll بفحص الظهر وحفظ العمود الفقري أثناء Exposure. واربط الـ 4 علامات اللي نفحصها بالعين بالفحص الأولي: Vision + Pupil size/reaction + Proptosis + Eyelid integrity.",
        review: {
          simpleWay: "بالـ Exposure ننزع ملابس المريض بغرفة دافية ونفحص ظهره بـ logroll technique حتى ما نفوت شي. بالـ Secondary survey نفحص الجسم من الراس للرجل ونجمع pupil reactions + GCS. وبموضوع العين عدنا 4 إصابات تهدد النظر أهمها orbital compartment syndrome / retrobulbar hemorrhage ونفحص 4 شغلات: النظر بكل عين والحدقة والـ proptosis وسلامة الجفن",
          focusPoints: [
            "Exposure يتطلب غرفة warm and appropriately protected وفحص الظهر بـ logroll technique",
            "Secondary survey = head-to-toe examination + مزيج pupil reactions و GCS بعد الاستقرار",
            "4 إصابات تهدد البصر: Orbital compartment syndrome/retrobulbar hemorrhage + Traumatic optic neuropathy + Open/closed globe injuries + Loss of eyelid integrity",
            "التقييم الأولي للعين يفحص: Vision in each eye + Pupil size/reaction + Proptosis + Eyelid integrity"
          ],
          terms: [
            {
              en: "Logroll technique",
              iq: "قلب المريض ككتلة واحدة مستقيمة لفحص الظهر دون ثني أو تحريك العمود الفقري"
            },
            {
              en: "Retrobulbar hemorrhage & Proptosis",
              iq: "نزف خلف مقلة العين يدفعها للأمام (جحوظ proptosis) ويضغط العصب البصري مهدداً البصر"
            }
          ],
          compare: {
            title: "تقييم الرأس في المسح الثانوي vs تقييم العين المهددة للبصر",
            aLabel: "Head Injury in Secondary Survey",
            aText: "مزيج من Pupil reactions + Glasgow Coma Scale (GCS)",
            bLabel: "Vision Threatening Assessment",
            bText: "Vision لكل عين + Pupil size/reaction + Proptosis + Eyelid integrity"
          }
        }
      },
      {
        id: "p8-t2",
        indexLabel: "الموضوع 2 · صفحة 8",
        titleEn: "Definitive Care and Transfer (Golden Hour & Transfer Prerequisites)",
        titleAr: "الرعاية النهائية والساعة الذهبية وشروط نقل المصاب بين المستشفيات",
        simId: "p8-transfer-sim",
        simMode: "media",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): الساعة الذهبية وشروط استقرار المريض قبل النقل ووجود المخدر",
        segments: [
          {
            enHtml: `<h4>Definitive care and transfer</h4>
            <p><mark class="hl-func" data-pair="1">it is important to recognize that there should be as little delay as possible in reaching this stage.</mark> <mark class="hl-exam" data-pair="2">Much has been made of the ‘golden hour’ concept, and one often finds that the majority of patients spend this hour at the scene of injury. Increasingly, it is recognized that early transfer to an appropriate care facility is the most important contributor to successful outcome.</mark> <mark class="hl-warn" data-pair="3">When it becomes mandatory to transfer the patient from the initial receiving hospital, the patient must be haemodynamically and cardiovascularly stable. An experienced anesthetist should be sent with the patient, the</mark></p>`,
            iqHtml: `<span class="iq-speaker-label">نختم صفحة 8 بموضوع حرج جداً وهو الرعاية النهائية والنقل (Definitive care and transfer):</span>
            <p><mark class="hl-func" data-pair="1">من المهم جداً ندرك إنه لازم يكون اكو أقل تأخير ممكن للوصول لمرحلة الرعاية النهائية</mark>.</p>
            <p><mark class="hl-exam" data-pair="2">انحجى هواي عن مفهوم الساعة الذهبية (golden hour) وغالباً نلكي أغلب المرضى يضيعون هاي الساعة بموقع الحادث نفسه! وبشكل متزايد انعرف إن النقل المبكر إلى مرفق رعاية مناسب ومؤهل (early transfer to an appropriate care facility) هو المساهم الأهم في نجاح النتيجة وإنقاذ المريض</mark>.</p>
            <p><mark class="hl-warn" data-pair="3">ولما يصير إجباري ننقل المريض من مستشفى الاستقبال الأولي لمركز متخصص فلازم المريض يكون مستقر من ناحية الدورة الدموية والقلب والأوعية (haemodynamically and cardiovascularly stable) ولازم يندز ويا المريض طبيب تخدير متمرس وخبرة (experienced anesthetist)</mark> وتكملة الجملة تجي بأول سطر من صفحة 9.</p>`
          }
        ],
        helperNote: "الخطأ القاتل بالنقل: إنك تنقل مريض غير مستقر أو تنقله بسيارة إسعاف بدون طبيب تخدير متمرس! أول شيء تستقر دورته الدموية وتأمّن مجرى الهوا وبعدين تنقله مبكراً للمركز المتخصص.",
        review: {
          simpleWay: "الساعة الذهبية هي أهم وقت للإنقاذ بس للأسف أغلب المرضى يقضوها بمكان الحادث. أهم عامل ينجح العلاج هو الـ early transfer لمركز مناسب بس بشرط يكون المريض haemodynamically و cardiovascularly stable ويرافقه experienced anesthetist",
          focusPoints: [
            "أغلب المرضى يضيعون الـ golden hour في موقع الحادث (scene of injury)",
            "أهم مساهم لنجاح النتيجة: early transfer to an appropriate care facility",
            "شروط النقل الإلزامي: استقرار المريض haemodynamically & cardiovascularly + مرافقة experienced anesthetist"
          ],
          terms: [
            {
              en: "Golden Hour",
              iq: "الساعة الأولى الحرجة بعد الإصابة التي يحدد التقييم والإنعاش والنقل خلالها مصير المريض"
            },
            {
              en: "Experienced Anesthetist Escort",
              iq: "وجوب إرسال طبيب تخدير ذي خبرة مع المصاب عند نقله بين المستشفيات لحماية مجرى الهواء"
            }
          ],
          compare: {
            title: "الوضع الحالي بالميدان vs المطلوب في الساعة الذهبية",
            aLabel: "Common Reality",
            aText: "أغلب المرضى يقضون الساعة الذهبية في موقع الحادث بدون مركز متخصص",
            bLabel: "Optimal Standard",
            bText: "نقل مبكر لمرفق مناسب بعد استقرار الدورة الدموية وبمرافقة طبيب تخدير خبير"
          }
        }
      }
    ]
  },
  {
    pageNumber: 9,
    titleEn: "Pre-Transfer Surgery, Trimodal Mortality & Prehospital Care",
    titleAr: "الجراحة المنقذة قبل النقل وتوزيع الوفيات ثلاثي القمم والرعاية قبل المستشفى",
    subtitle: "صفحة 9 من 9 · المرحلة الخامسة / كلية طب الأسنان / جامعة بغداد / د. حسنين أحمد",
    topics: [
      {
        id: "p9-t1",
        indexLabel: "الموضوع 1 · صفحة 9",
        titleEn: "Pre-Transfer Stabilization & Trimodal Distribution of Trauma Mortality",
        titleAr: "تأمين مجرى الهواء والجراحة المنقذة قبل النقل والتوزيع ثلاثي القمم لوفيات الصدمات",
        simId: "p9-trimodal-sim",
        simMode: "media",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): قمم الوفيات الثلاثة (ثواني ودقائق / ساعات / أيام وأسابيع)",
        segments: [
          {
            enHtml: `<p><mark class="hl-func" data-pair="1">airway should be secured and the patient intubated if necessary. Life-saving surgery, e.g. splenectomy, may need to be performed prior to transfer for other injuries.</mark></p>
            <h4>Preliminary management of maxillofacial injuries</h4>
            <p><mark class="hl-def" data-pair="2">Mortality from trauma has a tri modal distribution with three clearly defined peaks.</mark></p>
            <ol>
              <li><mark class="hl-warn" data-pair="3">The first peak in mortality is within seconds or minutes of the event, when the degree of injury received is the most severe such as severe injury to the brain and the major cardiovascular structures, such as the heart and great vessels.</mark></li>
              <li><mark class="hl-exam" data-pair="4">The second peak occurs some minutes to 1 or more hours after the event. Death is attributed to unrecognized serious complications, such as airway compromise, hemorrhage, and head injury. The golden hour of care after injury is characterized by the need for rapid assessment and resuscitation.</mark></li>
              <li><mark class="hl-warn" data-pair="5">The third peak occurs days to weeks after the event, when sepsis or multi organs failure occur and lead to death.</mark></li>
            </ol>`,
            iqHtml: `<span class="iq-speaker-label">تكملة شروط النقل من صفحة 8 مع قمم الوفيات الثلاثة:</span>
            <p><mark class="hl-func" data-pair="1">لازم مجرى الهوا يكون مؤمّن والمريض منبّب (intubated) إذا احتاج الأمر. وممكن نحتاج نسوي جراحة منقذة للحياة مثل استئصال الطحال (splenectomy) قبل ما ننقل المريض لعلاج إصابات ثانية</mark> يعني إذا طحاله منفجر وينزف بالبطن مستحيل تحوله لمستشفى جراحة الوجه قبل ما توكف نزف بطنه!</p>
            <span class="iq-speaker-label">هسه نجي لقمم الوفيات الثلاثة بالإصابات (Tri modal distribution of mortality):</span>
            <p><mark class="hl-def" data-pair="2">الوفيات الناتجة عن الصدمات إلها توزيع ثلاثي القمم (tri modal distribution) بثلاث قمم واضحة المعالم</mark>:</p>
            <p>1. <mark class="hl-warn" data-pair="3">القمة الأولى للوفيات (First peak) تصير خلال ثواني أو دقائق من الحادث (within seconds or minutes) لما تكون درجة الإصابة أشد ما يمكن مثل إصابة بليغة بالدماغ أو التراكيب القلبية الوعائية الكبرى مثل القلب والأوعية الكبيرة (heart and great vessels)</mark> ذولة بالعادة ما تلحك عليهم إلا بالوقاية وحزام الأمان.</p>
            <p>2. <mark class="hl-exam" data-pair="4">القمة الثانية (Second peak) تصير بعد دقائق إلى ساعة أو أكثر من الحادث (minutes to 1 or more hours). والوفاة هنا تنعزى لمضاعفات خطيرة غير مكتشفة مثل انسداد مجرى الهوا (airway compromise) والنزيف (hemorrhage) وإصابة الراس (head injury). وهاي هي الساعة الذهبية (golden hour) للعناية اللي تتميز بالحاجة لتقييم وإنعاش سريع</mark> وهاي القمة اللي شغلنا كأطباء طوارئ وATLS ينقذها!</p>
            <p>3. <mark class="hl-warn" data-pair="5">القمة الثالثة (Third peak) تصير بعد أيام إلى أسابيع من الحادث (days to weeks) لما يصير تسمم الدم (sepsis) أو فشل الأعضاء المتعدد (multi organs failure) ويؤدي للوفاة</mark> وتقل إذا سوينا إنعاش وجراحة صح من البداية.</p>`
          }
        ],
        helperNote: "الـ Golden Hour تقع بالضبط في القمة الثانية (Second peak) للوفيات! وأسباب الموت فيها ثلاثة: Airway compromise + Hemorrhage + Head injury. أما القمة الثالثة فأسبابها اثنان: Sepsis + Multi-organ failure.",
        review: {
          simpleWay: "قبل النقل لازم الـ airway مؤمّن ومنبّب إذا لازم ولو اكو جراحة منقذة للحياة مثل splenectomy تنعمل قبل النقل. والوفيات عدها 3 قمم: الأولى بثواني ودقائق (دماغ وقلب وأوعية كبرى) والثانية بدقائق لساعة+ وهي الـ golden hour (انسداد هواء ونزف وإصابة راس) والثالثة بأيام لأسابيع (sepsis و multi-organ failure)",
          focusPoints: [
            "قبل النقل: تأمين وتنبيب الـ airway + جراحة منقذة للحياة مثل splenectomy عند اللزوم",
            "Peak 1 (seconds or minutes): إصابة شديدة بـ brain والـ heart و great vessels",
            "Peak 2 (minutes to 1+ hours = Golden Hour): airway compromise + hemorrhage + head injury",
            "Peak 3 (days to weeks): sepsis أو multi organs failure"
          ],
          terms: [
            {
              en: "Trimodal Mortality Distribution",
              iq: "توزيع وفيات الصدمات على ثلاث قمم زمنية: فورية بالثواني ثم الساعة الذهبية ثم متأخرة بعد أيام"
            },
            {
              en: "Splenectomy prior to transfer",
              iq: "مثال لجراحة منقذة للحياة يجب إجراؤها لإيقاف النزف الداخلي قبل نقل المريض لمركز آخر"
            }
          ],
          compare: {
            title: "القمة الثانية (Golden Hour) vs القمة الثالثة المتأخرة",
            aLabel: "Second Peak (Minutes to 1+ hr)",
            aText: "airway compromise + hemorrhage + head injury وتُنقَذ بالـ ATLS السريع",
            bLabel: "Third Peak (Days to Weeks)",
            bText: "sepsis + multi organs failure في العناية المركزة لاحقاً"
          }
        }
      },
      {
        id: "p9-t2",
        indexLabel: "الموضوع 2 · صفحة 9",
        titleEn: "Prehospital Care by Trained Paramedical Personnel",
        titleAr: "الرعاية ما قبل المستشفى (Prehospital Care) بواسطة المسعفين المدربين في موقع الحادث",
        simId: "p9-prehospital-sim",
        simMode: "media",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): حزمة التدخل الميداني الثلاثية قبل النقل لقسم الطوارئ",
        segments: [
          {
            enHtml: `<p><mark class="hl-def" data-pair="1">Prehospital care involves delivering active professional intervention and emergency measures at the scene of the event by trained paramedical personnel.</mark> <mark class="hl-exam" data-pair="2">This active prehospital care encompasses securing an airway with appropriate cervical spine control, securing appropriate intravenous access and initiating fluid resuscitation, and stabilizing the patient before rapid transfer to an emergency department.</mark></p>`,
            iqHtml: `<span class="iq-speaker-label">وآخر فقرة بالمحاضرة هي ختام المسك: شنو دور المسعفين بالميدان (Prehospital care)؟</span>
            <p><mark class="hl-def" data-pair="1">الرعاية ما قبل المستشفى (Prehospital care) تشمل تقديم تدخل مهني فعّال وإجراءات طارئة بمكان الحادث نفسه (at the scene of the event) بواسطة كوادر إسعاف مدربة ومؤهلة (trained paramedical personnel)</mark> يعني مو بس يركضون يشيلون المريض عشوائياً بالسيارة!</p>
            <p><mark class="hl-exam" data-pair="2">وهاي الرعاية الفعّالة قبل المستشفى تشمل ثلاث شغلات جوهرية: أولاً تأمين مجرى الهوا مع السيطرة المناسبة على الفقرات العنقية (securing an airway with appropriate cervical spine control) وثانياً تأمين مدخل وريدي مناسب وبدء الإنعاش بالسوائل (securing IV access and initiating fluid resuscitation) وثالثاً تثبيت واستقرار حالة المريض قبل النقل السريع لقسم الطوارئ (stabilizing the patient before rapid transfer to an emergency department)</mark>.</p>`
          }
        ],
        helperNote: "هاي النقاط الثلاث بالـ Prehospital care تلخص كل فلسفة المحاضرة: 1) Airway + C-spine control 2) IV access + Fluid resuscitation 3) Stabilization قبل النقل السريع لـ Emergency Department.",
        review: {
          simpleWay: "الـ Prehospital care يعني شغل الكادر الإسعافي المدرب بمكان الحادث نفسه: يأمنون الـ airway ويثبتون الرقبة ويفتحون IV access ويبدون الـ fluid resuscitation ويستقر المريض قبل ما ينقلوه بسرعة لقسم الطوارئ",
          focusPoints: [
            "من يقوم بها: trained paramedical personnel في مكان الحادث (at the scene of the event)",
            "المهام الأساسية: (1) airway with cervical spine control (2) IV access & fluid resuscitation (3) stabilizing before rapid transfer to ED"
          ],
          terms: [
            {
              en: "Prehospital Care",
              iq: "التدخل الإسعافي المهني في موقع الحادث بواسطة مسعفين مدربين قبل الوصول للمستشفى"
            },
            {
              en: "Rapid Transfer to ED",
              iq: "النقل السريع إلى قسم الطوارئ بعد تثبيت مجرى الهواء والعنق والبدء بالسوائل الوريدية"
            }
          ],
          compare: {
            title: "النقل العشوائي الخاطئ vs الـ Active Prehospital Care",
            aLabel: "Scoop & Run العشوائي",
            aText: "رفع المصاب دون طوق عنق أو تأمين مجرى هواء مما يضاعف خطر الشلل والاختناق",
            bLabel: "Active Prehospital Care",
            bText: "Airway + C-spine control + IV access + Fluid resuscitation + Stabilization ثم نقل سريع للـ ED"
          }
        }
      }
    ]
  }
];

const PAGE_REVIEWS = {
  1: {
    title: "مراجعة مركزة صفحة 1: أسباب كسور الوجه ونظام ATLS وخطوات ABCDE",
    simpleWay: "اكثر سبب لكسور الوجه هو RTA وأخطرها الطلق الناري اللي يسوي comminuted fractures مع ضياع عظمي ونسيجي. ونظام ATLS طورته American College of Surgeons بأمريكا وموجود بأكثر من 50 دولة وفلسفته تعالج القاتل أولاً بـ Primary survey مع ABCDE وبعدين Secondary و Definitive",
    takeaways: [
      "الأسباب الستة: RTA (الأكثر شيوعاً) + Assaults + Fall + Sport + Work + Gunshot/missile (comminuted + bone/soft tissue loss)",
      "الـ ATLS طورته American College of Surgeons Committee of Trauma وينعطى بأكثر من 50 دولة",
      "فلسفة ATLS: Primary survey with simultaneous resuscitation ثم Secondary survey ثم Definitive care",
      "A = Airway + C-spine protection | B = Breathing | C = Circulation + hemorrhage | D = Disability | E = Exposure"
    ],
    traps: [
      "انتبه: حرف A يشمل Airway maintenance AND cervical spine protection مو مجرى الهواء فقط",
      "لا تخلط بين الهدف من Primary survey (تعالج القاتل الآن) و Secondary survey (تكتشف باقي الإصابات لاحقاً)"
    ]
  },
  2: {
    title: "مراجعة مركزة صفحة 2: حرف F وحماية العنق وتقنيات فتح مجرى الهواء",
    simpleWay: "نضيف حرف F يعني Frequent Reassessment. كل مصاب وجه أو راس عنده إصابة رقبة لحد ما تثبت أشعة C1-C7 + T1 العكس. وأهم عامل يحفظ المجرى هو level of consciousness. نفتح المجرى بالتدريج: Chin lift و Jaw thrust وفحص الحلك والـ suction والأنابيب",
    takeaways: [
      "F: Frequent Reassessment | تثبيت الرقبة بالـ neutral position بـ semirigid collar أو spinal board",
      "أشعة الرقبة لازم تشوف كل 7 cervical vertebrae + 1st thoracic vertebra (T1)",
      "أهم عامل يتحكم بـ patency of airway هو level of consciousness",
      "Nasopharyngeal airway ممنوع (contraindicated) مع احتمال anterior skull base fractures والواعي ما يتحملهم بسبب gag reflex"
    ],
    traps: [
      "مصيدة عدد الفقرات بالأشعة: مو بس 7 فقرات عنقية بل 7 cervical vertebrae + first thoracic vertebra (T1)",
      "منعكس التقيؤ gag reflex يمنع تحمل Oropharyngeal/Nasopharyngeal بالواعي بينما كسر قاعدة الجمجمة الأمامية يمنع الـ Nasopharyngeal تحديداً"
    ]
  },
  3: {
    title: "مراجعة مركزة صفحة 3: التقيؤ على اللوح وسلك Bridle والـ Cricothyroidotomy",
    simpleWay: "اللي يتقيأ على الـ spinal board نديره على صفحته فوراً. كسر الفك الأمامي نثبته بـ stay/bridle wire. وإذا فشل كل شي نسوي Surgical airway: الـ Cricothyroidotomy أسرع وأسلم (الإبرة 45 دقيقة) ونبدله بـ Tracheostomy خلال 24 ساعة حتى ما يصير glottis & subglottic stenosis",
    takeaways: [
      "القيء على spinal board: يُقلب المريض على جانبه فوراً لمنع aspiration",
      "Anterior mandibular fractures: stay or bridle wire حول أسنان ثابتة لتقليل النزف وإسناد الفك",
      "Needle cricothyroidotomy يعطي أكسجين لحوالي 45 minutes | الاستبدال بـ tracheostomy خلال 24 hours",
      "Surgical tracheostomy: شق بالمنتصف بين cricoid cartilage و suprasternal notch عند 2nd and 3rd tracheal rings"
    ],
    traps: [
      "ليش نبدل Cricothyroidotomy بـ Tracheostomy خلال 24 ساعة؟ بسبب ارتفاع خطر glottis and subglottic stenosis",
      "لا تخلط بين موضع Cricothyroidotomy (الـ cricothyroid membrane السطحي) وموضع Tracheostomy (عند 2nd-3rd tracheal rings)"
    ]
  },
  4: {
    title: "مراجعة مركزة صفحة 4: دواعي Tracheostomy وإصابات الصدر وبداية Circulation",
    simpleWay: "بعد الـ A نفحص الـ B بالسماعة و chest radiographs و respiratory rate. عدنا Pneumothorax و Hemothorax وعلاجهم chest tube بالفراغ الرابع أمام خط منتصف الإبط. والـ Flail chest كسر 3+ أضلاع بموقعين. والـ Circulation تركز على إن كسور الوجه قليلاً ما تسوي صدمة نزفية إلا بـ panfacial والأطفال",
    takeaways: [
      "Chest tube placement: fourth intercostal space anterior to the midaxillary line",
      "Flail chest: 3 or more adjacent ribs fractured in at least 2 locations",
      "Diaphragmatic rupture: انفتاق البطن للصدر + ضغط الرئة + إزاحة mediastinum للجهة المقابلة + ازرقاق وهبوط ضغط",
      "استنشاق أسنان أو طقم أو قيء: قد نحتاج endoscopy لإزالة الأجسام الغريبة"
    ],
    traps: [
      "موقع أنبوب الصدر الدقيق: 4th intercostal space ANTERIOR to midaxillary line (مو posterior ولا 2nd ICS)",
      "الـ Panfacial fractures والأطفال الصغار هم الاستثناء لقاعدة قلة النزف الخطير بكسور الهيكل الوجهي"
    ]
  },
  5: {
    title: "مراجعة مركزة صفحة 5: علامات الـ Hypovolemia والسيطرة على النزف والانصمام",
    simpleWay: "مؤشرات نقص الحجم 7 منها Tachycardia >100 و Narrowing pulse pressure. النزف الخارجي بالضغط والخياط و artery forceps والكسر بالرد اليدوي و stay wire والرعاف بـ anterior packing أما النزف الغزير للـ nasopharynx بـ postnasal pack بالـ saline لمدة 24-48 ساعة وإذا ما وكف فالـ Embolization أنجح من الربط",
    takeaways: [
      "Tachycardia بالبالغ = HR > 100 beats/min | Pulse pressure = systolic minus diastolic",
      "Postnasal pack: بالونات أو two urinary catheters تنتفخ بـ saline وتسحب للـ post-nasal space لمدة 24-48 hours",
      "ربط external carotid أو ethmoidal arteries ممكن يفشل بسبب collateral circulation",
      "Superselective embolization: catheter-guided angiography + مواد تحفز التجلط موضعياً"
    ],
    traps: [
      "مدة بقاء الـ postnasal pack هي 24-48 ساعة وتُنفخ بالـ saline مو بالهواء",
      "سبب فشل ربط الشريان السباتي الخارجي دائماً هو الـ collateral circulation"
    ]
  },
  6: {
    title: "مراجعة مركزة صفحة 6: الرقبة النافذة والإنعاش 3:1 وإدرار البول و AVPU",
    simpleWay: "الطعنة بالرقبة تسبب انتفاخ قاتل من نزف great vessels. مناطق النزف الداخلي 5. الإنعاش بـ 2 large-bore catheters ونسبة crystalloid 3:1 (2000 mL بالغ و 20 mL/kg طفل) ودم O negative. وإدرار البول الطبيعي فوق 0.5 بالغ و 1 طفل و 2 رضيع. والـ AVPU أربع درجات مع فحص الحدقة المباشر والتوافقي",
    takeaways: [
      "5 مناطق نزف داخلي: chest + abdomen + retroperitoneum + pelvis + long bones",
      "نسبة 3 mL crystalloid إلى 1 mL blood | البالغ 2000 mL والطفل 20 mL/kg | دم الطوارئ O negative",
      "إدرار البول غير الكافي: <0.5 (بالغ) أو <1 (طفل) أو <2 (أقل من سنة) mL/kg/hour",
      "AVPU: Alert / Voice / Painful stimuli / Unresponsive + فحص direct و consensual للحدقة"
    ],
    traps: [
      "انتبه لنسبة الـ crystalloid للدم: 3 مل محلول لكل 1 مل دم (مو 1:1 ولا 2:1)",
      "انتبه لوحدات وأرقام البول حسب العمر: 0.5 بالغ ثم يتضاعف إلى 1 للطفل ثم يتضاعف إلى 2 للرضيع أقل من سنة"
    ]
  },
  7: {
    title: "مراجعة مركزة صفحة 7: الحدقة المتوسعة ومقياس غلاسكو للغيبوبة GCS",
    simpleWay: "توسع الحدقة بنفس الجهة سببه إصابة مباشرة بالعين أو العصب الثاني أو ضغط العصب الثالث ويدل على ارتفاع الضغط القحفي. والـ GCS يمتد من 3 إلى 15 (E4 + V5 + M6) بعد استبعاد السكر والكحول والمخدرات وأقل من 8 ما يحمي مجرى الهوا",
    takeaways: [
      "3 أسباب لـ ipsilateral dilating pupil: direct eye injury + optic nerve damage + oculomotor nerve compression",
      "نستبعد hypoglycaemia و alcohol و drug abuse قبل الجزم بأن هبوط الوعي سببه إصابة راس",
      "مجموع GCS بين 3 و 15 | أي مريض GCS < 8 غير قادر على حماية مجرى الهواء",
      "حرف T للـ Intubated patient | Decorticate = 3 | Decerebrate = 2"
    ],
    traps: [
      "أقل درجة بالـ GCS هي 3 وليس صفراً والدرجة التامة 15",
      "المريض المنبّب ياخذ T بدل درجة الـ Verbal ولا تتألف له درجة كلام"
    ]
  },
  8: {
    title: "مراجعة مركزة صفحة 8: Exposure والـ Logroll وإصابات البصر والساعة الذهبية",
    simpleWay: "نكشف المريض بغرفة دافية ونفحص الظهر بـ logroll. بالـ Secondary survey نفحص كل الجسم مع pupil و GCS. عدنا 4 إصابات تهدد البصر نفحص لها 4 شغلات بالعين. وبـ Definitive care لازم نقل مبكر للمركز المناسب والمريض مستقر ومعاه طبيب تخدير خبير",
    takeaways: [
      "Exposure بغرفة دافية ومحمية + فحص الظهر بـ logroll technique",
      "4 إصابات مهددة للبصر: Orbital compartment syndrome/retrobulbar hemorrhage + Traumatic optic neuropathy + Open/closed globe + Eyelid integrity",
      "التقييم الأولي للعين: vision in each eye + pupil size/reaction + proptosis + eyelid integrity",
      "شروط النقل: استقرار haemodynamic & cardiovascular + مرافقة experienced anesthetist"
    ],
    traps: [
      "أغلب المرضى يقضون الـ golden hour بموقع الحادث نفسه وهذا سبب تأخر الوصول للـ definitive care",
      "ممنوع نقل مريض غير مستقر أو بدون experienced anesthetist"
    ]
  },
  9: {
    title: "مراجعة مركزة صفحة 9: قمم الوفيات الثلاثة والرعاية ما قبل المستشفى",
    simpleWay: "قبل النقل نامن الـ airway ونسوي الجراحة المنقذة مثل splenectomy. وفيات الصدمات 3 قمم: الأولى بثواني ودقائق (دماغ وقلب) والثانية بساعة وهي الـ golden hour (هوا ونزف وراس) والثالثة بأيام لأسابيع (sepsis وفشل أعضاء). والـ Prehospital care يبدأ بالموقع عبر المسعفين",
    takeaways: [
      "قبل النقل: airway مؤمّن ومنبّب إذا لزم + جراحة منقذة مثل splenectomy",
      "Trimodal mortality: Peak 1 (seconds/minutes) | Peak 2 (minutes to 1+ hr = golden hour) | Peak 3 (days/weeks = sepsis/MOF)",
      "Prehospital care بالموقع بواسطة trained paramedical personnel: airway+C-spine + IV access+fluids + stabilization قبل النقل السريع للـ ED"
    ],
    traps: [
      "الساعة الذهبية (Golden hour) تقع في القمة الثانية للوفيات وليس الأولى",
      "الـ Sepsis و multi organs failure يسببان القمة الثالثة بعد أيام إلى أسابيع"
    ]
  }
};

const TOPIC_CHAPTER_DEFAULTS = {
  "p1-t1": [
    { title: "1. حوادث السير (الأكثر شيوعاً RTA)", scIdx: 0, partKey: "t1" },
    { title: "2. الطلق الناري والكسور المفتتة", scIdx: 1, partKey: "t2" }
  ],
  "p1-t2": [
    { title: "1. الأولوية الأولى: A ثم B", scIdx: 0, partKey: "t1" },
    { title: "2. التدرج إلى C و D و E", scIdx: 1, partKey: "t3" }
  ],
  "p2-t1": [
    { title: "1. التثبيت بالوضع المحايد ومراقبة الوعي", scIdx: 0, partKey: "t1" },
    { title: "2. أشعة الفقرات السبع + الصدرية الأولى T1", scIdx: 1, partKey: "t4" }
  ],
  "p2-t2": [
    { title: "1. مناورة Jaw Thrust وتنظيف التجويف الفموي", scIdx: 0, partKey: "t1" },
    { title: "2. مانع استعمال Nasopharyngeal Airway", scIdx: 1, partKey: "t4" }
  ],
  "p3-t1": [
    { title: "1. سلك التثبيت المؤقت Bridle Wire", scIdx: 0, partKey: "t1" },
    { title: "2. القيء على اللوح الشوكي ودواعي التنبيب", scIdx: 1, partKey: "t3" }
  ],
  "p3-t2": [
    { title: "1. Cricothyroidotomy (بالإبرة 45m وبالمشرط)", scIdx: 0, partKey: "t2" },
    { title: "2. Surgical Tracheostomy (الحلقة 2 و 3)", scIdx: 1, partKey: "t4" }
  ],
  "p4-t1": [
    { title: "1. Pneumothorax / Hemothorax وأنبوب الصدر", scIdx: 0, partKey: "t2" },
    { title: "2. الصدر السائب وتمزق الحجاب والمنظار", scIdx: 1, partKey: "t1" }
  ],
  "p4-t2": [
    { title: "1. الكسور المغلقة الاعتيادية vs Panfacial", scIdx: 0, partKey: "t1" },
    { title: "2. سرعة حدوث Hypovolemia عند الأطفال الصغار", scIdx: 1, partKey: "t2" }
  ],
  "p5-t1": [
    { title: "1. الرعاف الأمامي vs بالون البلعوم الأنفي الخلفي", scIdx: 0, partKey: "t2" },
    { title: "2. علامات نقص الحجم الـ 7 ورد الكسور النازفة", scIdx: 1, partKey: "t3" }
  ],
  "p5-t2": [
    { title: "1. فشل ربط الشرايين بسبب الدوران الجانبي", scIdx: 0, partKey: "t2" },
    { title: "2. القسطرة والانصمام الانتقائي الفائق", scIdx: 1, partKey: "t3" }
  ],
  "p6-t1": [
    { title: "1. القسطرتان الوريديتان والإنعاش 3:1 و 2000 mL", scIdx: 0, partKey: "t2" },
    { title: "2. انتفاخ الرقبة القاتل وحدود إدرار البول", scIdx: 1, partKey: "t1" }
  ],
  "p6-t2": [
    { title: "1. مقياس النقاط الأربع AVPU في المسح الأولي", scIdx: 0, partKey: "t2" },
    { title: "2. التفاعل المباشر والتوافقي للحدقة للضوء", scIdx: 1, partKey: "t1" }
  ],
  "p7-t1": [
    { title: "1. الأسباب الثلاثة للحدقة المتوسعة وارتفاع ICP", scIdx: 0, partKey: "t3" },
    { title: "2. حدود مقياس GCS (3–15) واستبعاد المقلدات", scIdx: 1, partKey: "t2" }
  ],
  "p7-t2": [
    { title: "1. محور العين (4) ومحور الكلام (5 أو T للمنبّب)", scIdx: 0, partKey: "t1" },
    { title: "2. محور الحركة (6–1) وفرق Decorticate و Decerebrate", scIdx: 1, partKey: "t3" }
  ],
  "p8-t1": [
    { title: "1. الإصابات الأربعة المهددة للبصر وفحص العين", scIdx: 0, partKey: "t1" },
    { title: "2. التعريض الدافئ و Logroll والمسح الثانوي", scIdx: 1, partKey: "t3" }
  ],
  "p8-t2": [
    { title: "1. مفهوم الساعة الذهبية وأهمية النقل المبكر", scIdx: 0, partKey: "t3" },
    { title: "2. شروط النقل الإجباري ووجود طبيب التخدير", scIdx: 1, partKey: "t1" }
  ],
  "p9-t1": [
    { title: "1. القمة الأولى vs القمة الثانية (الساعة الذهبية)", scIdx: 0, partKey: "t2" },
    { title: "2. الجراحة المنقذة قبل النقل والقمة الثالثة", scIdx: 1, partKey: "t3" }
  ],
  "p9-t2": [
    { title: "1. التدخل المهني في موقع الحادث (3 مهام)", scIdx: 0, partKey: "t1" },
    { title: "2. التوازن بين التثبيت والنقل السريع للـ ED", scIdx: 1, partKey: "t3" }
  ]
};

function stripCueLabelTags(html) {
  return String(html || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function makeDefaultPeaks(count, seedStr) {
  let hash = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    hash ^= seedStr.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const peaks = [];
  for (let i = 0; i < count; i++) {
    hash ^= (i + 1) * 374761393;
    hash = Math.imul(hash, 1274126177);
    const v = 0.22 + ((hash >>> 0) % 72) / 100;
    peaks.push(Number(v.toFixed(2)));
  }
  return peaks;
}

ACADEMY_PAGES.forEach((page) => {
  page.topics.forEach((topic) => {
    const cuesMap = /* @__PURE__ */ new Map();
    topic.segments.forEach((seg) => {
      if (seg.enHtml && !seg.enHtml.includes("data-en-cue=")) {
        seg.enHtml = seg.enHtml.replace(/<mark\b([^>]*?)data-pair="(\d+)"([^>]*)>([\s\S]*?)<\/mark>/g, (full, pre, pid, post, inner) => {
          const cid = "c" + pid;
          if (!cuesMap.has(cid)) {
            const clean = stripCueLabelTags(inner);
            cuesMap.set(cid, clean.length > 64 ? clean.slice(0, 61) + "..." : clean);
          }
          return `<mark${pre}data-pair="${pid}" data-en-cue="${cid}"${post}>${inner}</mark>`;
        });
      }
      if (seg.iqHtml && !seg.iqHtml.includes("data-cue=")) {
        seg.iqHtml = seg.iqHtml.replace(/<p>([\s\S]*?)<\/p>/g, (full, inner) => {
          const pairMatches = Array.from(inner.matchAll(/data-pair="(\d+)"/g));
          if (pairMatches.length === 1) {
            return `<p data-cue="c${pairMatches[0][1]}">${inner}</p>`;
          }
          if (pairMatches.length > 1) {
            const tagged = inner.replace(/<mark\b([^>]*?)data-pair="(\d+)"([^>]*)>/g, (m, pre, pid, post) => {
              return `<mark${pre}data-pair="${pid}" data-cue="c${pid}"${post}>`;
            });
            return `<p>${tagged}</p>`;
          }
          return full;
        });
      }
    });
    if (!topic.audioSync) {
      const cueEntries = Array.from(cuesMap.entries());
      let cursorSec = 0;
      const cues = cueEntries.map(([id, label]) => {
        const start = Number(cursorSec.toFixed(2));
        const dur = Math.max(4, Math.min(9, Number((label.length * 0.11 + 2.5).toFixed(2))));
        cursorSec += dur + 0.18;
        return {
          id,
          start,
          end: Number((start + dur).toFixed(2)),
          label
        };
      });
      const totalDur = Math.max(12, Math.ceil(cursorSec));
      const rawChaps = TOPIC_CHAPTER_DEFAULTS[topic.id] || [
        { title: "1. العرض الأساسي للموضوع", scIdx: 0, partKey: "t1" },
        { title: "2. التفاصيل السريرية والامتحان", scIdx: 1, partKey: "t2" }
      ];
      const step = totalDur / rawChaps.length;
      const chapters = rawChaps.map((ch, idx) => ({
        title: ch.title,
        start: Number((idx * step).toFixed(2)),
        end: Number(((idx + 1) * step).toFixed(2)),
        scIdx: ch.scIdx,
        partKey: ch.partKey
      }));
      topic.audioSync = {
        src: "",
        srcFallback: "",
        title: "الشرح الصوتي: " + topic.titleAr,
        duration: totalDur,
        peaks: makeDefaultPeaks(96, topic.id),
        chapters,
        cues
      };
    }
  });
});

export {
  ACADEMY_PAGES,
  PAGE_REVIEWS
};
