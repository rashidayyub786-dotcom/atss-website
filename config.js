/* =========================================================
   SCHOOL CONFIG — change only this file to make a new
   school's website (name, logo, colours, campuses, text).
   Each text has { en: "...", ur: "..." }.
   ========================================================= */
window.SCHOOL = {
  short: "ATSS",
  name: { en: "Al-Tarbiyyah School System", ur: "التربیہ سکول سسٹم" },
  slogan: { en: "Every child is a star of the future", ur: "ہر بچہ مستقبل کا ستارہ" },
  logo: "assets/logo-256.png",
  /* THEME: pick one name from THEMES below, or set "custom" and fill colors */
  theme: "royal",
  colors: { primary: "#1e3a8a", accent: "#f59e0b", green: "#15803d", deep: "#0f1e4d" },  // used when theme is "custom"
  showThemePicker: true,             // demo button to try themes; set false on the live school site
  city: { en: "Haripur, Khyber Pakhtunkhwa, Pakistan", ur: "ہری پور، خیبر پختونخوا، پاکستان" },
  mapQuery: "Haripur, Khyber Pakhtunkhwa, Pakistan",
  whatsapp: "923343832766",          // international format, no + or dashes
  whatsappText: "0334-3832766",
  phone: "03169199383",
  phoneText: "0316-9199383",
  email: "",                          // optional
  facebook: "",                       // optional page link

  hero: {
    tag: { en: "Admissions Open — Session 2027-28", ur: "داخلے جاری ہیں — سیشن 2027-28" },
    title: { en: "Where every child learns to shine", ur: "جہاں ہر بچہ چمکنا سیکھتا ہے" },
    text: {
      en: "Quality education from Playgroup to Grade 10 across three campuses in Haripur — with caring teachers, the KPK Abbottabad Board curriculum and modern digital learning.",
      ur: "ہری پور کے تین کیمپسوں میں پلے گروپ سے دسویں جماعت تک معیاری تعلیم — شفیق اساتذہ، کے پی کے ایبٹ آباد بورڈ کا نصاب اور جدید ڈیجیٹل تعلیم کے ساتھ۔"
    }
  },

  stats: [
    { n: "3", en: "Campuses", ur: "کیمپس" },
    { n: "PG–10", en: "Playgroup to Matric", ur: "پلے گروپ تا میٹرک" },
    { n: "3", en: "Terms a year", ur: "سال میں ٹرم" },
    { n: "100%", en: "Personal attention", ur: "ذاتی توجہ" }
  ],

  about: {
    title: { en: "About Our School", ur: "ہمارے اسکول کے بارے میں" },
    text: {
      en: "Al-Tarbiyyah School System is built on one belief: every child is a star of the future. We combine strong academics with Islamic values, good manners and confidence, so our students grow into responsible, successful citizens.",
      ur: "التربیہ سکول سسٹم ایک یقین پر قائم ہے: ہر بچہ مستقبل کا ستارہ ہے۔ ہم مضبوط تعلیم کے ساتھ اسلامی اقدار، اچھے اخلاق اور خود اعتمادی کو جوڑتے ہیں تاکہ ہمارے طلبہ ذمہ دار اور کامیاب شہری بنیں۔"
    },
    points: [
      { icon: "book", en: "KPK Abbottabad Board curriculum", ur: "کے پی کے ایبٹ آباد بورڈ کا نصاب" },
      { icon: "target", en: "National Curriculum SLO-based teaching and tracking", ur: "قومی نصاب کے SLO کے مطابق تدریس اور جانچ" },
      { icon: "moon", en: "Nazra Quran and Islamiyat in every primary class", ur: "ہر پرائمری جماعت میں ناظرہ قرآن اور اسلامیات" },
      { icon: "monitor", en: "Computer classes from Grade 1 to 10", ur: "پہلی سے دسویں جماعت تک کمپیوٹر کی تعلیم" },
      { icon: "phone", en: "Digital diary and daily updates for parents", ur: "والدین کے لیے ڈیجیٹل ڈائری اور روزانہ اطلاعات" },
      { icon: "shield", en: "Separate, safe campuses for girls and boys", ur: "طالبات اور طلبہ کے لیے الگ اور محفوظ کیمپس" }
    ]
  },

  campuses: [
    { no: "1", color: "#db2777", icon: "girl", photo: "",
      name: { en: "Girls Campus", ur: "گرلز کیمپس" },
      text: { en: "A safe, caring environment where girls study with confidence up to Grade 10.", ur: "محفوظ اور شفیق ماحول جہاں طالبات دسویں جماعت تک اعتماد سے پڑھتی ہیں۔" } },
    { no: "2", color: "#2563eb", icon: "boy", photo: "",
      name: { en: "Boys Campus", ur: "بوائز کیمپس" },
      text: { en: "Disciplined, active learning for boys with science and computer groups.", ur: "طلبہ کے لیے نظم و ضبط والی فعال تعلیم، سائنس اور کمپیوٹر گروپ کے ساتھ۔" } },
    { no: "3", color: "#16a34a", icon: "blocks", photo: "",   /* campus building photo, e.g. assets/photos/girls.jpg */
      name: { en: "Montessori Campus", ur: "مونٹیسوری کیمپس" },
      text: { en: "Playful early years for Playgroup, Nursery and Prep — learning by doing.", ur: "پلے گروپ، نرسری اور پریپ کے لیے کھیل کھیل میں ابتدائی تعلیم۔" } }
  ],

  classes: [
    { level: { en: "Early Years", ur: "ابتدائی جماعتیں" }, grades: { en: "Playgroup · Nursery · Prep", ur: "پلے گروپ · نرسری · پریپ" },
      subjects: { en: ["Urdu", "English", "Maths", "General Knowledge", "Nazra", "Drawing"], ur: ["اردو", "انگریزی", "ریاضی", "جنرل نالج", "ناظرہ", "ڈرائنگ"] } },
    { level: { en: "Primary", ur: "پرائمری" }, grades: { en: "Grade 1 – 5", ur: "جماعت اول تا پنجم" },
      subjects: { en: ["Urdu", "English", "Maths", "Islamiyat", "Science", "Nazra Quran", "Computer", "Social Studies (4–5)"], ur: ["اردو", "انگریزی", "ریاضی", "اسلامیات", "سائنس", "ناظرہ قرآن", "کمپیوٹر", "معاشرتی علوم (4–5)"] } },
    { level: { en: "Middle", ur: "مڈل" }, grades: { en: "Grade 6 – 7", ur: "جماعت ششم تا ہفتم" },
      subjects: { en: ["Urdu", "English", "Maths", "Islamiyat", "Science", "Computer", "Geography", "History"], ur: ["اردو", "انگریزی", "ریاضی", "اسلامیات", "سائنس", "کمپیوٹر", "جغرافیہ", "تاریخ"] } },
    { level: { en: "Secondary (Matric)", ur: "سیکنڈری (میٹرک)" }, grades: { en: "Grade 8 – 10 · Science-Computer & Science-Biology", ur: "جماعت ہشتم تا دہم · سائنس کمپیوٹر اور سائنس بیالوجی" },
      subjects: { en: ["Physics", "Chemistry", "Biology", "Maths", "Computer Science", "Urdu", "English", "Pakistan Studies"], ur: ["فزکس", "کیمسٹری", "بیالوجی", "ریاضی", "کمپیوٹر سائنس", "اردو", "انگریزی", "مطالعہ پاکستان"] } }
  ],

  admissions: {
    steps: [
      { en: "Visit the campus or message us on WhatsApp", ur: "کیمپس تشریف لائیں یا واٹس ایپ پر رابطہ کریں" },
      { en: "Fill the admission form", ur: "داخلہ فارم پُر کریں" },
      { en: "Short assessment / interview", ur: "مختصر جائزہ / انٹرویو" },
      { en: "Confirm admission and get the books list", ur: "داخلہ کنفرم کریں اور کتابوں کی فہرست لیں" }
    ],
    session: { en: "Session runs 1 April – 31 March in three terms. Six-day week, Friday half day.", ur: "تعلیمی سیشن یکم اپریل سے 31 مارچ تک تین ٹرم میں ہوتا ہے۔ ہفتے میں چھ دن، جمعہ آدھا دن۔" }
  },

  /* News & announcements (newest first). date: YYYY-MM-DD */
  news: [
    { date: "2026-12-21", en: "Admissions open for Session 2027-28", ur: "سیشن 2027-28 کے لیے داخلے جاری ہیں",
      text: { en: "The new session starts on 1 April. Visit any campus or send us a WhatsApp message to reserve a seat.", ur: "نیا سیشن یکم اپریل سے شروع ہوگا۔ سیٹ محفوظ کرنے کے لیے کسی بھی کیمپس تشریف لائیں یا واٹس ایپ کریں۔" } },
    { date: "2026-12-20", en: "Winter vacation: 1 – 15 January", ur: "موسم سرما کی تعطیلات: یکم تا 15 جنوری",
      text: { en: "School stays closed from 1 to 15 January. Vacation homework booklets are given to every class.", ur: "یکم سے 15 جنوری تک اسکول بند رہے گا۔ ہر جماعت کو چھٹیوں کے کام کا کتابچہ دیا جائے گا۔" } }
  ],

  /* Downloads: put the PDF in assets/downloads/ and write its path in file. Empty file shows "Coming soon". */
  downloads: [
    { icon: "form", file: "", en: "Admission Form", ur: "داخلہ فارم" },
    { icon: "book", file: "", en: "School Prospectus", ur: "اسکول پراسپیکٹس" },
    { icon: "list", file: "", en: "Books List", ur: "کتابوں کی فہرست" },
    { icon: "calendar", file: "", en: "Academic Calendar", ur: "تعلیمی کیلنڈر" }
  ],

  /* Parent portal links to the school's own apps */
  portal: [
    { icon: "chart", url: "https://schoolos-pro.rashidayyub786.workers.dev", en: "Results & Report Cards", ur: "رزلٹ اور رپورٹ کارڈ",
      text: { en: "Term results, marks and attendance through SchoolOS Pro.", ur: "SchoolOS Pro کے ذریعے ٹرم رزلٹ، نمبر اور حاضری۔" } },
    { icon: "diary", url: "https://rashidayyub786-dotcom.github.io/atss-diary/", en: "Homework & Diary", ur: "ہوم ورک اور ڈائری",
      text: { en: "Daily homework, diary notes and lesson updates from teachers.", ur: "اساتذہ کی طرف سے روزانہ ہوم ورک، ڈائری اور اسباق کی اطلاع۔" } }
  ],

  /* Gallery: add your own photos like { src: "assets/gallery/sports.jpg", en: "Sports Day", ur: "کھیلوں کا دن" } */
  gallery: [
    { icon: "school", en: "Our School Building", ur: "ہماری اسکول کی عمارت" },
    { icon: "users", en: "Our Students", ur: "ہمارے طلبہ" },
    { icon: "trophy", en: "Prize Distribution", ur: "تقسیم انعامات" },
    { icon: "run", en: "Sports Day", ur: "کھیلوں کا دن" },
    { icon: "flask", en: "Science Exhibition", ur: "سائنس نمائش" },
    { icon: "monitor", en: "Computer Lab", ur: "کمپیوٹر لیب" },
    { icon: "blocks", en: "Montessori Activities", ur: "مونٹیسوری سرگرمیاں" },
    { icon: "flag", en: "National Days", ur: "قومی دن" }
  ]
};

/* Ready-made colour themes: primary (main), accent (buttons/highlights), green (second colour), deep (dark background) */
window.THEMES = {
  royal:   { name: { en: "Royal Blue", ur: "شاہی نیلا" },   primary: "#1e3a8a", accent: "#f59e0b", green: "#15803d", deep: "#0f1e4d" },
  emerald: { name: { en: "Emerald", ur: "زمردی سبز" },     primary: "#065f46", accent: "#fbbf24", green: "#059669", deep: "#022c22" },
  maroon:  { name: { en: "Maroon", ur: "مہرون" },          primary: "#7f1d1d", accent: "#f59e0b", green: "#b45309", deep: "#3b0a0a" },
  purple:  { name: { en: "Purple", ur: "جامنی" },          primary: "#5b21b6", accent: "#facc15", green: "#db2777", deep: "#2e1065" },
  teal:    { name: { en: "Teal", ur: "فیروزی" },           primary: "#0f766e", accent: "#fb923c", green: "#0284c7", deep: "#042f2e" },
  gold:    { name: { en: "Black & Gold", ur: "سیاہ اور سنہری" }, primary: "#1f2937", accent: "#d4a017", green: "#a16207", deep: "#0b0f19" }
};
