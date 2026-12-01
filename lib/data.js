export const SITE = {
  name: { en: "CoreShield Solutions", ar: "كور شيلد سوليوشنز" },
  phone: "0593109677",
  phoneIntl: "+966593109677",
  whatsapp: "966593109677",
  email: "Abedullahkhan1998@gmail.com",
  address: { en: "Al Wazarat, Riyadh, Saudi Arabia", ar: "الوزارات، الرياض، المملكة العربية السعودية" },
  hours: { en: "Sat – Thu, 5:00 AM – 5:00 PM", ar: "السبت – الخميس، ٥:٠٠ ص – ٥:٠٠ م" },
  hoursShort: { en: "SAT – THU, 5:00 AM – 5:00 PM", ar: "السبت – الخميس، ٥:٠٠ ص – ٥:٠٠ م" },
  mapEmbed: "https://www.google.com/maps?q=Al%20Wazarat,%20Riyadh,%20Saudi%20Arabia&output=embed",
  directions: "https://www.google.com/maps/dir/?api=1&destination=Al+Wazarat%2C+Riyadh%2C+Saudi%20Arabia",
  waLink: "https://wa.me/966593109677?text=Hello%20CoreShield%20Solutions%2C%20I%20would%20like%20to%20request%20a%20quote.",
  socials: {
    facebook: "https://www.facebook.com/share/1DAxgMSL4A/?mibextid=wwXIfr",
    instagram: "https://www.instagram.com/mian_abid_khan?igsi=MWtveTN2NHVubnd2bA%3D%3D&utm_source=qr",
    linkedin: "https://www.linkedin.com/in/abid-ullah-b8a446341?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
    x: "/contact",
  },
};

export const NAV = [
  { href: "/", label: { en: "Home", ar: "الرئيسية" } },
  { href: "/about", label: { en: "About", ar: "من نحن" } },
  { href: "/services", label: { en: "Services", ar: "الخدمات" } },
  { href: "/gallery", label: { en: "Gallery", ar: "المعرض" } },
  { href: "/contact", label: { en: "Contact", ar: "تواصل" } },
];

export const CTA = {
  quote: { en: "Get a Quote", ar: "طلب عرض سعر" },
  freeQuote: { en: "Get a Free Quote", ar: "احصل على عرض سعر مجاني" },
  viewWork: { en: "View Our Work", ar: "شاهد أعمالنا" },
  allServices: { en: "View all services", ar: "عرض كل الخدمات" },
  requestSimilar: { en: "Request similar work", ar: "طلب مشروع مشابه" },
  call: { en: "Call", ar: "اتصل" },
  whatsapp: { en: "WhatsApp", ar: "واتساب" },
};

export const STATS = [
  { value: 14, suffix: "+", label: { en: "Years of experience", ar: "سنة خبرة" } },
  { value: 680, suffix: "+", label: { en: "Projects completed", ar: "مشروع منجز" } },
  { value: 420000, suffix: " m²", label: { en: "Square metres covered", ar: "متر مربع منفذة" } },
  { value: 190, suffix: "+", label: { en: "Clients served", ar: "عميل" } },
];

const S = (slug, n, icon, img, title, short, desc, uses) => ({ slug, n, icon, img, title, short, desc, uses });
export const SERVICES = [
  S("epoxy-self-leveling", "01", "droplets", "/images/svc-self-leveling.webp",
    { en: "Epoxy Self-Leveling", ar: "إيبوكسي ذاتي التسوية" },
    { en: "Seamless, perfectly flat resin floors for demanding industrial spaces.", ar: "أرضيات راتنجية سلسة ومستوية تمامًا للمساحات الصناعية." },
    { en: "A high-build resin system poured at 2–3 mm that flows out into a perfectly level, joint-free surface. Ideal where hygiene, flatness tolerance and heavy traffic all matter.", ar: "نظام راتنجي عالي السماكة يُصب بسماكة ٢-٣ مم ليشكل سطحًا مستويًا تمامًا بلا فواصل. مثالي حيث تهم النظافة والاستواء وحركة المرور الكثيفة." },
    [{ en: "Warehouses & logistics halls", ar: "المستودعات وصالات اللوجستيات" }, { en: "Food & pharma production", ar: "مصانع الأغذية والأدوية" }, { en: "Showrooms & clean rooms", ar: "صالات العرض والغرف النظيفة" }]),
  S("epoxy-flooring", "02", "layers", "/images/svc-epoxy-flooring.webp",
    { en: "Epoxy Flooring", ar: "أرضيات الإيبوكسي" },
    { en: "Chemical-resistant coated floors built to survive forklifts and spills.", ar: "أرضيات مطلية مقاومة للكيماويات تتحمل الرافعات والانسكابات." },
    { en: "Multi-coat epoxy build-ups engineered for abrasion, impact and chemical resistance, with anti-slip and line-marking options for safe operations.", ar: "طبقات إيبوكسي متعددة مصممة لمقاومة التآكل والصدمات والمواد الكيميائية، مع خيارات مانعة للانزلاق وخطوط تنظيمية." },
    [{ en: "Car parks & workshops", ar: "المواقف والورش" }, { en: "Factories & plant rooms", ar: "المصانع وغرف المعدات" }, { en: "Commercial kitchens", ar: "المطابخ التجارية" }]),
  S("epoxy-terrazzo", "03", "sparkles", "/images/svc-terrazzo.webp",
    { en: "Epoxy Terrazzo", ar: "تيرازو الإيبوكسي" },
    { en: "Architectural aggregate floors with a mirror-polished finish.", ar: "أرضيات معمارية بحصى ملون وتلميع مرآوي." },
    { en: "Custom-blended marble, glass or metal aggregate set in epoxy, ground and polished to a seamless architectural finish that lasts decades.", ar: "خلطات مخصصة من الرخام أو الزجاج أو المعدن ضمن الإيبوكسي، تُجلى وتُلمّع لتشكل سطحًا معماريًا يدوم عقودًا." },
    [{ en: "Hotel & office lobbies", ar: "بهو الفنادق والمكاتب" }, { en: "Retail malls", ar: "المراكز التجارية" }, { en: "Hospitals & airports", ar: "المستشفيات والمطارات" }]),
  S("concrete-grinding-polishing", "04", "disc", "/images/svc-grinding.webp",
    { en: "Concrete Grinding & Polishing", ar: "جلي وتلميع الخرسانة" },
    { en: "Mechanically polished concrete — low maintenance, high gloss.", ar: "خرسانة ملمّعة ميكانيكيًا — صيانة أقل ولمعان أعلى." },
    { en: "Diamond grinding, densifying and multi-pass polishing that turns an existing slab into a dust-free, light-reflective floor without adding a coating.", ar: "جلي بالألماس وتقوية وتلميع متعدد المراحل يحوّل البلاطة القائمة إلى أرضية خالية من الغبار وعاكسة للضوء دون طبقات إضافية." },
    [{ en: "Retail & showrooms", ar: "التجزئة وصالات العرض" }, { en: "Warehouse slabs", ar: "بلاطات المستودعات" }, { en: "Surface prep before coating", ar: "تجهيز السطح قبل الطلاء" }]),
  S("waterproofing", "05", "shield", "/images/svc-waterproofing.webp",
    { en: "Waterproofing", ar: "العزل المائي" },
    { en: "Roof, basement and wet-area systems that stop leaks for good.", ar: "أنظمة عزل للأسطح والقبو والمناطق الرطبة توقف التسريب نهائيًا." },
    { en: "Liquid-applied membranes, bituminous sheets and cementitious systems, installed with correct detailing at upstands, drains and joints — where most leaks actually start.", ar: "أغشية سائلة وصفائح بيتومينية وأنظمة إسمنتية، مع تفاصيل دقيقة عند الحواف والمصارف والفواصل حيث تبدأ معظم التسريبات." },
    [{ en: "Roofs & terraces", ar: "الأسطح والشرفات" }, { en: "Basements & retaining walls", ar: "الأقبية والجدران الاستنادية" }, { en: "Wet areas & swimming pools", ar: "المناطق الرطبة والمسابح" }]),
  S("hdpe-lining", "06", "waves", "/images/svc-hdpe.webp",
    { en: "HDPE Lining", ar: "تبطين HDPE" },
    { en: "Welded geomembrane containment for reservoirs and pits.", ar: "تبطين جيوممبرين ملحوم للخزانات والحفر." },
    { en: "Thermally welded HDPE geomembrane with seam testing, delivering long-life containment against water loss and ground contamination.", ar: "غشاء HDPE ملحوم حراريًا مع اختبار اللحامات، لاحتواء طويل الأمد يمنع فقد المياه وتلوث التربة." },
    [{ en: "Water reservoirs & lagoons", ar: "خزانات المياه والبحيرات" }, { en: "Landfill & containment pits", ar: "المرادم وحفر الاحتواء" }, { en: "Irrigation canals", ar: "قنوات الري" }]),
  S("grp-lining", "07", "container", "/images/svc-grp.webp",
    { en: "GRP Lining", ar: "تبطين الفيبر جلاس GRP" },
    { en: "Fibreglass lining for potable water tanks and aggressive tanks.", ar: "تبطين فيبرجلاس لخزانات مياه الشرب والخزانات الكيميائية." },
    { en: "Glass-reinforced polyester laminate applied in-situ for a monolithic, chemically resistant lining suitable for potable water and process tanks.", ar: "طبقة بوليستر مقواة بالزجاج تُنفذ في الموقع لتشكل تبطينًا متجانسًا مقاومًا للكيماويات ومناسبًا لمياه الشرب." },
    [{ en: "Potable water tanks", ar: "خزانات مياه الشرب" }, { en: "Chemical & effluent tanks", ar: "خزانات الكيماويات والصرف" }, { en: "Pump rooms & sumps", ar: "غرف المضخات والآبار" }]),
  S("micro-cement", "08", "brush", "/images/svc-microcement.webp",
    { en: "Micro Cement", ar: "المايكرو سمنت" },
    { en: "Seamless 3 mm finish for floors, walls and stairs.", ar: "تشطيب سلس بسماكة ٣ مم للأرضيات والجدران والدرج." },
    { en: "A thin polymer-modified cement finish applied over existing surfaces — no demolition, no joints, and a refined matte or satin look in any colour.", ar: "تشطيب إسمنتي رقيق معدّل بالبوليمر يُطبق فوق الأسطح القائمة — دون هدم أو فواصل، بمظهر مطفي أو ساتان بأي لون." },
    [{ en: "Villas & apartments", ar: "الفلل والشقق" }, { en: "Cafés & boutiques", ar: "المقاهي والمتاجر" }, { en: "Bathrooms & stairs", ar: "دورات المياه والدرج" }]),
];

export const WHY = [
  { icon: "users", title: { en: "In-house crews, no subcontracting", ar: "فرق داخلية بدون مقاولين من الباطن" },
    text: { en: "The team that quotes your job is the team on site — consistent standards and a single point of accountability.", ar: "الفريق الذي يقدّم العرض هو نفسه الذي يعمل في الموقع — معايير ثابتة ومسؤولية واحدة." } },
  { icon: "ruler", title: { en: "Spec-driven surface preparation", ar: "تحضير السطح حسب المواصفات" },
    text: { en: "Shot blasting, diamond grinding and moisture testing before any coating goes down. Failures start at the substrate.", ar: "فحص الرطوبة، الجلي بالألماس، وتجهيز السطح قبل أي طبقة. معظم الأعطال تبدأ من القاعدة." } },
  { icon: "clock", title: { en: "Work around your operations", ar: "العمل ضمن جدول عملياتك" },
    text: { en: "Night, weekend and phased shifts for live warehouses, kitchens and malls so your business never stops.", ar: "نوبات ليلية وعطل نهاية الأسبوع والعمل على مراحل في المستودعات والمطابخ والمراكز التجارية لتستمر أعمالك." } },
  { icon: "badge", title: { en: "Documented QA and warranty", ar: "جودة موثقة وضمان" },
    text: { en: "Thickness checks, adhesion pull tests and photo records handed over with up to a 5-year workmanship warranty.", ar: "فحوصات السماكة والالتصاق وسجلات الصور تُسلّم مع ضمان تنفيذ يصل إلى 5 سنوات." } },
];

const G = (img, cat, loc, alt) => ({ img, cat, loc, alt });
export const GALLERY = [
  G("/images/before.webp", "epoxy-flooring", { en: "Warehouse before resurfacing", ar: "مستودع قبل التجديد" }, { en: "Worn, stained warehouse slab before epoxy coating", ar: "بلاطة مستودع متآكلة ومتسخة قبل الطلاء الإيبوكسي" }),
  G("/images/after.webp", "epoxy-flooring", { en: "Warehouse after resurfacing", ar: "مستودع بعد التجديد" }, { en: "Finished epoxy-coated warehouse floor with a smooth, high-gloss finish", ar: "أرضية مستودع مطلية بالإيبوكسي مع تشطيب أملس ولامع" }),
  G("/images/svc-epoxy-flooring.webp", "epoxy-flooring", { en: "Jeddah, Makkah Province", ar: "جدة، منطقة مكة المكرمة" }, { en: "Glossy grey epoxy warehouse floor with safety line markings", ar: "أرضية مستودع إيبوكسي رمادية لامعة مع خطوط أمان" }),
  G("/images/hero-poster.webp", "epoxy-flooring", { en: "Dammam, Eastern Province", ar: "الدمام، المنطقة الشرقية" }, { en: "Metallic copper marbled epoxy showroom floor", ar: "أرضية إيبوكسي نحاسية معدنية في صالة عرض" }),
  G("/images/why-us.webp", "epoxy-flooring", { en: "Makkah", ar: "مكة المكرمة" }, { en: "Underground car park with new epoxy coating and yellow markings", ar: "موقف سيارات تحت الأرض بطلاء إيبوكسي جديد" }),
  G("/images/svc-waterproofing.webp", "waterproofing", { en: "Madinah", ar: "المدينة المنورة" }, { en: "Worker rolling liquid waterproofing membrane on a rooftop", ar: "عامل يطبق غشاء عزل مائي سائل على السطح" }),
  G("/images/gal-3.webp", "waterproofing", { en: "Al Khobar, Eastern Province", ar: "الخبر، المنطقة الشرقية" }, { en: "Torch-applied membrane on a basement retaining wall", ar: "غشاء عزل يُلصق بالحرارة على جدار قبو" }),
  G("/images/svc-grinding.webp", "grinding", { en: "Jubail, Eastern Province", ar: "الجبيل، المنطقة الشرقية" }, { en: "Operator running a concrete grinding and polishing machine", ar: "عامل يشغل ماكينة جلي وتلميع الخرسانة" }),
  G("/images/svc-terrazzo.webp", "terrazzo", { en: "Taif, Makkah Province", ar: "الطائف، منطقة مكة المكرمة" }, { en: "Polished epoxy terrazzo lobby floor with colourful aggregate", ar: "أرضية تيرازو إيبوكسي ملمعة بحصى ملون" }),
  G("/images/gal-4.webp", "epoxy-flooring", { en: "Yanbu, Madinah Province", ar: "ينبع، منطقة المدينة المنورة" }, { en: "Commercial kitchen with seamless anti-slip epoxy floor", ar: "مطبخ تجاري بأرضية إيبوكسي سلسة مانعة للانزلاق" }),
  G("/images/svc-hdpe.webp", "lining", { en: "Abha, Asir Province", ar: "أبها، منطقة عسير" }, { en: "HDPE geomembrane liner installed in a water reservoir", ar: "تبطين HDPE مركب في خزان مياه" }),
  G("/images/svc-grp.webp", "lining", { en: "Tabuk", ar: "تبوك" }, { en: "White GRP fibreglass lining inside a concrete water tank", ar: "تبطين فيبرجلاس أبيض داخل خزان مياه خرساني" }),
  G("/images/svc-microcement.webp", "micro-cement", { en: "Hail", ar: "حائل" }, { en: "Seamless grey micro cement wall and floor finish", ar: "تشطيب مايكرو سمنت رمادي سلس للجدران والأرضية" }),
  G("/images/svc-self-leveling.webp", "epoxy-flooring", { en: "Buraidah, Al Qassim Province", ar: "بريدة، منطقة القصيم" }, { en: "Self-levelling epoxy being spread with a spiked roller", ar: "إيبوكسي ذاتي التسوية يُفرد برول مسنن" }),
];

export const CLIENTS = [
  { name: "Alfanar", img: "/images/client-alfanar.webp" },
  { name: "Nesma", img: "/images/client-nesma.webp" },
  { name: "SSG Sulaimania", img: "/images/client-ssg.webp" },
  { name: "Colt", img: "/images/client-colt.webp" },
  { name: "LBN", img: "/images/client-lbn.webp" },
  { name: "NBL", img: "/images/client-nbl.webp" },
  { name: "SBG", img: "/images/client-sbg.webp" },
];

export const TESTIMONIALS = [
  { initials: "AF", name: { en: "Ahmed Al-Faisal", ar: "أحمد الفيصل" }, role: { en: "Facility Manager, Logistics Park", ar: "مدير مرافق، مجمع لوجستي" },
    quote: { en: "They resurfaced 6,000 m² of warehouse floor over two weekends with zero disruption to our operations. Flatness and finish were exactly to spec.", ar: "أعادوا تنفيذ ٦٠٠٠ م² من أرضية المستودع خلال عطلتين دون أي تعطيل للعمل. الاستواء والتشطيب مطابقان تمامًا للمواصفات." } },
  { initials: "SK", name: { en: "Saad Al-Qahtani", ar: "سعد القحطاني" }, role: { en: "Main Contractor, Residential Towers", ar: "مقاول رئيسي، أبراج سكنية" },
    quote: { en: "Basement waterproofing was detailed properly at every penetration. Two rainy seasons later, still completely dry.", ar: "تم تنفيذ عزل القبو بتفاصيل دقيقة عند كل اختراق. بعد موسمين ممطرين، لا يزال جافًا تمامًا." } },
  { initials: "NM", name: { en: "Noura Al-Mutairi", ar: "نورة المطيري" }, role: { en: "Owner, Café & Retail Fit-out", ar: "مالكة، مقهى ومحل تجزئة" },
    quote: { en: "The micro cement finish transformed the space without demolition. Clean crew, clear timeline, honest pricing.", ar: "غيّر المايكرو سمنت شكل المكان دون هدم. فريق نظيف وجدول واضح وأسعار صادقة." } },
  { initials: "RH", name: { en: "Rashid Al-Harbi", ar: "راشد الحربي" }, role: { en: "Project Engineer, Water Utility", ar: "مهندس مشروع، مرافق مياه" },
    quote: { en: "GRP lining on three potable tanks passed inspection first time. Documentation and QA reports were thorough.", ar: "اجتاز تبطين GRP لثلاثة خزانات مياه الفحص من أول مرة. التوثيق وتقارير الجودة كانت دقيقة." } },
];

export const FAQS = [
  { q: { en: "How long does a typical project take?", ar: "كم تستغرق مدة المشروع عادة؟" },
    a: { en: "Most epoxy and polishing jobs under 1,000 m² are completed in 3–5 working days including surface preparation and curing. Waterproofing and tank lining timelines depend on drying conditions — we confirm exact dates in your written quote.", ar: "معظم أعمال الإيبوكسي والتلميع تحت ١٠٠٠ م² تُنجز خلال ٣-٥ أيام عمل شاملة التحضير والمعالجة. أعمال العزل والتبطين تعتمد على ظروف الجفاف، ونؤكد التواريخ في عرض السعر الكتابي." } },
  { q: { en: "Do you offer free site visits?", ar: "هل تقدمون زيارة موقع مجانية؟" },
    a: { en: "Yes. Site visits and measurements anywhere in Riyadh are free with no obligation. You receive a detailed written quote within 24–48 hours of the visit.", ar: "نعم. زيارة الموقع والقياس داخل الرياض مجانية ودون التزام، وتستلم عرض سعر تفصيلي خلال ٢٤-٤٨ ساعة." } },
  { q: { en: "What warranty do you provide?", ar: "ما الضمان الذي تقدمونه؟" },
    a: { en: "Workmanship is warranted for up to 5 years depending on the system, with manufacturer material warranties supplied in writing on handover.", ar: "نضمن التنفيذ حتى ٥ سنوات حسب النظام المستخدم، مع ضمانات المواد من المصنّع مكتوبة عند التسليم." } },
  { q: { en: "Which areas do you serve?", ar: "ما المناطق التي تخدمونها؟" },
    a: { en: "All of Riyadh and surrounding districts, plus project work across the Central Region including Al Kharj, Al Majma'ah and Dhurma.", ar: "كامل الرياض والأحياء المحيطة، إضافة إلى مشاريع في المنطقة الوسطى تشمل الخرج والمجمعة وضرما." } },
  { q: { en: "Can you work outside business hours?", ar: "هل تعملون خارج أوقات الدوام؟" },
    a: { en: "Yes — night and weekend shifts are standard for live facilities such as malls, kitchens and warehouses so your operations never stop.", ar: "نعم — نعمل بنوبات ليلية وفي نهاية الأسبوع للمنشآت العاملة مثل المولات والمطابخ والمستودعات دون توقف أعمالكم." } },
];
