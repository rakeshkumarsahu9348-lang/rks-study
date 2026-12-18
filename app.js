/* RKS study (UGC/NET/JRF) — Application Logic (app.js) */

// 1. CORE CONFIGURATION
const APP_ID = typeof __app_id !== "undefined" ? __app_id : "rks-study-ugc-net";
const ADMIN_EMAIL = "rakeshkumarsahu9348@gmail.com";
const ADMIN_PASS = "Rks@8456";
const SETS_PER_UNIT = 50;

let HOSTING_CONFIG = {
  firebaseConfig: {
    apiKey: "AIzaSyCftagVsazrMYFf8hocvipvZiiSXlufFpA",
    authDomain: "rks-study-ugc-net.firebaseapp.com",
    projectId: "rks-study-ugc-net",
    storageBucket: "rks-study-ugc-net.firebasestorage.app",
    messagingSenderId: "919611160189",
    appId: "1:919611160189:web:efba78da88a2273f362314",
    measurementId: "G-MGQYGMD1TW"
  },
  geminiApiKey: "",
  upiId: "8456072626-6@ibl",
  whatsapp: "918456072626",
  founderPhoto: "",
  paymentQr: ""
};

// 2. COURSE & SYLLABUS STRUCTURE (0 HARDCODED QUESTIONS!)
const PAPER_META = {
  paper1: { badge: "UGC NET PAPER 1", title: "UGC NET Paper 1 (General Paper)", fullPlan: "paper1_1m" },
  paper2_odia: { badge: "PAPER 2 • CODE 23", title: "UGC NET Paper 2 — Odia (ଓଡ଼ିଆ)", fullPlan: "paper2_1m" },
  paper2_education: { badge: "PAPER 2 • CODE 09", title: "UGC NET Paper 2 — Education", fullPlan: "paper2_education_1m" },
  paper2_history: { badge: "PAPER 2 • CODE 06", title: "UGC NET Paper 2 — History", fullPlan: "paper2_history_1m" },
  pg_odia: { badge: "CPET PG ENTRANCE", title: "PG Entrance (CPET) — Odia (ଓଡ଼ିଆ)", fullPlan: "pg_1m" },
  pg_polsci: { badge: "CPET PG ENTRANCE", title: "PG Entrance (CPET) — Political Science", fullPlan: "pg_1m" },
  pg_education: { badge: "CPET PG ENTRANCE", title: "PG Entrance (CPET) — Education", fullPlan: "pg_1m" },
  pg_history: { badge: "CPET PG ENTRANCE", title: "PG Entrance (CPET) — History", fullPlan: "pg_1m" },
  bed_odisha: { badge: "ODISHA STATE B.ED", title: "Odisha State B.Ed Entrance", fullPlan: "bed_1m" }
};

const PAPER_UNITS = {
  paper1: [
    { title: "Unit 1: Teaching Aptitude", desc: "Concept, Levels of Teaching, Learner Characteristics, Evaluation" },
    { title: "Unit 2: Research Aptitude", desc: "Types, Methods, Steps of Research, Thesis & Ethics" },
    { title: "Unit 3: Comprehension", desc: "Reading Passages & Critical Inference Questions" },
    { title: "Unit 4: Communication", desc: "Effective Communication, Barriers, Mass Media" },
    { title: "Unit 5: Mathematical Reasoning", desc: "Number Series, Percentage, Ratio, Profit & Loss, Speed" },
    { title: "Unit 6: Logical Reasoning", desc: "Syllogism, Deductive/Inductive, Indian Logic (Pramanas)" },
    { title: "Unit 7: Data Interpretation", desc: "Tables, Bar/Pie/Line Charts, Quantitative Analysis" },
    { title: "Unit 8: ICT", desc: "Digital Initiatives, Internet, Hardware, Software & Security" },
    { title: "Unit 9: People, Dev. & Environment", desc: "SDGs, Climate Change, Pollution, Solar & Protocols" },
    { title: "Unit 10: Higher Education System", desc: "Ancient India, NEP 2020, UGC, NAAC, Governance" }
  ],
  paper2_odia: [
    { title: "Unit 1: ଓଡ଼ିଆ ଭାଷାର ଉତ୍ପତ୍ତି ଓ ବିକାଶ", desc: "ଭାଷାତତ୍ତ୍ୱ, ଧ୍ୱନି, ରୂପତତ୍ତ୍ୱ, ଶବ୍ଦଭଣ୍ଡାର ଓ ଲିପି" },
    { title: "Unit 2: ପ୍ରାଚୀନ ଓ ମଧ୍ୟଯୁଗୀୟ ସାହିତ୍ୟ", desc: "ଚର୍ଯ୍ୟାପଦ, ସାରଳା ଦାସ ଓ ପଞ୍ଚସଖା ସାହିତ୍ୟ" },
    { title: "Unit 3: ରୀତିଯୁଗୀୟ କାବ୍ୟ ଓ ପଦାବଳୀ", desc: "ଉପେନ୍ଦ୍ର ଭଞ୍ଜ, ଦୀନକୃଷ୍ଣ, ଅଭିମନ୍ୟୁ, କବିସୂର୍ଯ୍ୟ ଓ ଗୋପାଳକୃଷ୍ଣ" },
    { title: "Unit 4: ଆଧୁନିକ ଓଡ଼ିଆ କବିତା", desc: "ରାଧାନାଥ, ଗଙ୍ଗାଧର, ମଧୁସୂଦନ, ସତ୍ୟବାଦୀ, ସବୁଜ ଓ ଆଧୁନିକ" },
    { title: "Unit 5: ଓଡ଼ିଆ ଉପନ୍ୟାସ ସାହିତ୍ୟ", desc: "ଫକୀରମୋହନ, ଗୋପୀନାଥ ମହାନ୍ତି, ସୁରେନ୍ଦ୍ର ମହାନ୍ତି, କାହ୍ନୁଚରଣ" },
    { title: "Unit 6: ଓଡ଼ିଆ କ୍ଷୁଦ୍ରଗଳ୍ପ", desc: "ରେବତୀରୁ ସମକାଳୀନ ଓଡ଼ିଆ ଗଳ୍ପଧାରା" },
    { title: "Unit 7: ଓଡ଼ିଆ ନାଟକ ଓ ରଙ୍ଗମଞ୍ଚ", desc: "ରାମଶଙ୍କର, କାଳୀଚରଣ, ମନୋରଞ୍ଜନ ଦାସ, ବିଜୟ ମିଶ୍ର" },
    { title: "Unit 8: ଓଡ଼ିଆ ପ୍ରବନ୍ଧ, ଜୀବନୀ ଓ ସମାଲୋଚନା", desc: "ବିଶ୍ୱନାଥ କର, ଗୋପୀନାଥ ନନ୍ଦ, ନଟବର ସାମନ୍ତରାୟ" },
    { title: "Unit 9: ଭାରତୀୟ ଓ ପାଶ୍ଚାତ୍ୟ ସାହିତ୍ୟତତ୍ତ୍ୱ", desc: "ରସ, ଧ୍ୱନି, ଅଳଙ୍କାର, ଔଚିତ୍ୟ ଓ ପାଶ୍ଚାତ୍ୟ ବାଦ" },
    { title: "Unit 10: ଓଡ଼ିଆ ଲୋକସାହିତ୍ୟ ଓ ସଂସ୍କୃତି", desc: "ଲୋକଗୀତ, ଲୋକକଥା, ପ୍ରବାଦ, ଢଗଢମାଳି ଓ ଲୋକନାଟକ" }
  ],
  paper2_education: [
    { title: "Unit 1: Educational Studies", desc: "Indian & Western Philosophy, Sociology of Education" },
    { title: "Unit 2: History, Politics & Economics of Education", desc: "Committees, Commissions & Policy Frameworks" },
    { title: "Unit 3: Learner & Learning Process", desc: "Growth, Cognitive Theories, Intelligence & Guidance" },
    { title: "Unit 4: Teacher Education", desc: "NCTE, Pre-service & In-service Teacher Development" },
    { title: "Unit 5: Curriculum Studies", desc: "Models, Design, Instructional System & Evaluation" },
    { title: "Unit 6: Research in Education", desc: "Quantitative, Qualitative, Mixed Designs & Statistics" },
    { title: "Unit 7: Pedagogy, Andragogy & Assessment", desc: "Pedagogical Analysis, Rubrics & Portfolio Assessment" },
    { title: "Unit 8: Technology in/for Education", desc: "Instructional Design, MOOCs, OER & E-Learning" },
    { title: "Unit 9: Educational Management & Leadership", desc: "Administration, TQM, Change Management & Quality" },
    { title: "Unit 10: Inclusive Education", desc: "RPWD Act, Diverse Learners, Assistive Tech & Barriers" }
  ],
  paper2_history: [
    { title: "Unit 1: Negotiating the Sources", desc: "Archaeological, Literary, Pre-History & Harappan" },
    { title: "Unit 2: From State to Empire", desc: "Mahajanapadas, Mauryas, Ashoka, Sangam Age" },
    { title: "Unit 3: Emergence of Regional Kingdoms", desc: "Guptas, Pallavas, Chalukyas, Cholas & Economy" },
    { title: "Unit 4: Source of Medieval Indian History", desc: "Delhi Sultanate, Vijayanagara & Bahmani Kingdoms" },
    { title: "Unit 5: Administration & Economy (Medieval)", desc: "Mughal Empire, Mansabdari, Jagirdari & Trade" },
    { title: "Unit 6: Society & Culture (Medieval)", desc: "Bhakti, Sufi Movements, Art & Architecture" },
    { title: "Unit 7: Sources of Modern Indian History", desc: "British Expansion, Revolt of 1857, Economic Impact" },
    { title: "Unit 8: Colonial Economy & Social Reform", desc: "Land Revenue, Drain of Wealth, Renaissance" },
    { title: "Unit 9: Rise of Indian Nationalism", desc: "INC, Gandhian Era, Revolutionary Movement & Freedom" },
    { title: "Unit 10: Historical Method & Historiography", desc: "Research Methodology, Archives & Schools of History" }
  ],
  pg_odia: [
    { title: "Unit 1: ଓଡ଼ିଆ ଭାଷାର ଇତିହାସ ଓ ବ୍ୟାକରଣ", desc: "CPET Entrance — ଧ୍ୱନି, ଶବ୍ଦ, ବ୍ୟାକରଣ" },
    { title: "Unit 2: ପ୍ରାଚୀନ ଓ ସାରଳା ସାହିତ୍ୟ", desc: "CPET Entrance — ଚର୍ଯ୍ୟାପଦ, ସାରଳା, ପଞ୍ଚସଖା" },
    { title: "Unit 3: ରୀତିଯୁଗୀୟ ସାହିତ୍ୟ", desc: "CPET Entrance — ଭଞ୍ଜ, ଦୀନକୃଷ୍ଣ, ଅଭିମନ୍ୟୁ, କବିସୂର୍ଯ୍ୟ" },
    { title: "Unit 4: ଆଧୁନିକ କାବ୍ୟ ଓ କବିତା", desc: "CPET Entrance — ରାଧାନାଥରୁ ସମକାଳୀନ କବିତା" },
    { title: "Unit 5: କଥାସାହିତ୍ୟ ଓ ନାଟକ", desc: "CPET Entrance — ଉପନ୍ୟାସ, ଗଳ୍ପ ଓ ନାଟକ" },
    { title: "Unit 6: ସାହିତ୍ୟତତ୍ତ୍ୱ ଓ ଲୋକସାହିତ୍ୟ", desc: "CPET Entrance — ରସ, ଅଳଙ୍କାର, ଛନ୍ଦ ଓ ଲୋକସଂସ୍କୃତି" }
  ],
  pg_polsci: [
    { title: "Unit 1: Political Theory & Ideologies", desc: "CPET Entrance — Core Concepts & Thinkers" },
    { title: "Unit 2: Indian Constitution & Polity", desc: "CPET Entrance — FR, DPSP, Parliament, Judiciary" },
    { title: "Unit 3: Western & Indian Political Thought", desc: "CPET Entrance — Classical to Modern Thinkers" },
    { title: "Unit 4: Public Administration", desc: "CPET Entrance — Principles, Civil Services & Local Govt" },
    { title: "Unit 5: International Relations", desc: "CPET Entrance — Cold War, UN & Indian Foreign Policy" }
  ],
  pg_education: [
    { title: "Unit 1: Philosophical Foundations", desc: "CPET Entrance — Indian & Western Schools" },
    { title: "Unit 2: Sociological Foundations", desc: "CPET Entrance — Social Change, Equity & Culture" },
    { title: "Unit 3: Educational Psychology", desc: "CPET Entrance — Learning, Memory, Intelligence" },
    { title: "Unit 4: Measurement, Evaluation & Statistics", desc: "CPET Entrance — Tests, Mean, Median, SD, Correlation" },
    { title: "Unit 5: Contemporary Issues & ICT", desc: "CPET Entrance — NEP 2020, Inclusive Ed & EdTech" }
  ],
  pg_history: [
    { title: "Unit 1: Ancient Indian History", desc: "CPET Entrance — Indus, Vedic, Maurya, Gupta" },
    { title: "Unit 2: Medieval Indian History", desc: "CPET Entrance — Delhi Sultanate, Mughals, Bhakti-Sufi" },
    { title: "Unit 3: Modern Indian History", desc: "CPET Entrance — British Rule, 1857 & Freedom Struggle" },
    { title: "Unit 4: History of Odisha", desc: "CPET Entrance — Kalinga, Kharavela, Gajapatis, Paika Bidroha" },
    { title: "Unit 5: World History Basics", desc: "CPET Entrance — Renaissance, French Rev, World Wars" }
  ],
  bed_odisha: [
    { title: "Unit 1: English Language & Comprehension", desc: "Grammar, Vocabulary, Usage & Unseen Passage" },
    { title: "Unit 2: General Awareness", desc: "Everyday Science, Political System, Current Affairs" },
    { title: "Unit 3: Reasoning (Verbal & Non-Verbal)", desc: "Series, Analogy, Coding, Blood Relation & Puzzles" },
    { title: "Unit 4: Teaching Aptitude", desc: "Classroom Management, Learner Psychology & NEP" },
    { title: "Unit 5: Odia Language (ଓଡ଼ିଆ)", desc: "ଓଡ଼ିଆ ବ୍ୟାକରଣ, ପଦପ୍ରକରଣ, ଅଶୁଦ୍ଧି ସଂଶୋଧନ ଓ ବୋଧଜ୍ଞାନ" },
    { title: "Unit 6: History & Political Science", desc: "Indian Freedom Movement, Constitution & Governance" },
    { title: "Unit 7: Geography & Economics", desc: "India & Odisha Geography, Resources & Economy" },
    { title: "Unit 8: Physical & Biological Science / Math", desc: "General Science & Basic Quantitative Aptitude" }
  ]
};

const CHSE_PLUS2_DATA = {
  year1: [
    {
      id: "y1_mil_odia",
      icon: "📗",
      name: "MIL ଓଡ଼ିଆ (ସାହିତ୍ୟ ଜ୍ୟୋତି)",
      books: ["ସାହିତ୍ୟ ଜ୍ୟୋତି (+2 ପ୍ରଥମ ବର୍ଷ — CHSE)", "ଓଡ଼ିଆ ବ୍ୟାକରଣ ଓ ରଚନା"],
      units: [
        {
          title: "Unit 1: ଗଦ୍ୟ ସାହିତ୍ୟ (ପ୍ରବନ୍ଧ)",
          topics: [
            "ପୁଷ୍ପପୁରରେ ବର୍ଷାବରଣ (କୃଷ୍ଣଚନ୍ଦ୍ର ପାଣିଗ୍ରାହୀ)",
            "ତିନିତୁଣ୍ଡରେ (ଭୁବନେଶ୍ୱର ବେହେରା)",
            "ଇତିହାସ (ବିଶ୍ୱନାଥ କର)",
            "ସ୍ୱାଧୀନତା ପରବର୍ତ୍ତୀ ଓଡ଼ିଆ ପ୍ରବନ୍ଧ"
          ]
        },
        {
          title: "Unit 2: ପଦ୍ୟ ସାହିତ୍ୟ (କବିତା)",
          topics: [
            "ବଡ଼ପଣ (ରାଧାନାଥ ରାୟ)",
            "ତପସ୍ୱିନୀର ପତ୍ର (ଗଙ୍ଗାଧର ମେହେର)",
            "ବନ୍ଦୀର ବିରହ ବ୍ୟଥା (ଗୋପବନ୍ଧୁ ଦାସ)",
            "ବାର୍ତ୍ତା (ଗୋପବନ୍ଧୁ ଦାସ)"
          ]
        },
        {
          title: "Unit 3: କ୍ଷୁଦ୍ରଗଳ୍ପ ଓ ଏକାଙ୍କିକା",
          topics: [
            "ରେବତୀ / ସଭ୍ୟ ଜମିଦାର (ଫକୀରମୋହନ ସେନାପତି)",
            "ପତାକା ଉତ୍ତୋଳନ (ସୁରେନ୍ଦ୍ର ମହାନ୍ତି)",
            "ଆକାଶ କଇଁଆ (ମନୋଜ ଦାସ)",
            "ଏକାଙ୍କିକା ପାଠ"
          ]
        },
        {
          title: "Unit 4: ବ୍ୟାକରଣ, ରଚନା ଓ ବୋଧଜ୍ଞାନ",
          topics: [
            "ବିଶେଷ୍ୟ, ସର୍ବନାମ, ବିଶେଷଣ ଓ କ୍ରିୟା",
            "ବିପରୀତାର୍ଥବୋଧକ ଓ ସମାର୍ଥବୋଧକ ଶବ୍ଦ",
            "ବାକ୍ୟ ସଂଶୋଧନ ଓ ଛନ୍ଦ-ଅଳଙ୍କାର",
            "ପ୍ରବନ୍ଧ, ଚିଠି, ଦରଖାସ୍ତ ଓ ବୋଧଜ୍ଞାନ"
          ]
        }
      ]
    },
    {
      id: "y1_english",
      icon: "📘",
      name: "Compulsory English",
      books: ["Invitation to English — Books 1, 2, 3 & 4 (+2 1st Year)"],
      units: [
        {
          title: "Unit 1: Prose",
          topics: [
            "Standing Up for Yourself",
            "The Legend Behind a Legend",
            "The Golden Touch",
            "In London Minus Six"
          ]
        },
        {
          title: "Unit 2: Poetry",
          topics: [
            "Stopping by Woods on a Snowy Evening",
            "Of a Questionable Conviction",
            "Inchcape Rock",
            "To My True Friend"
          ]
        },
        {
          title: "Unit 3: Non-Detailed Study",
          topics: [
            "Three Questions (Leo Tolstoy)",
            "After Twenty Years (O. Henry)",
            "The Open Window (Saki)"
          ]
        },
        {
          title: "Unit 4: Grammar & Writing",
          topics: [
            "Reading Comprehension & Note-Making",
            "Tense, Voice & Narration",
            "Report, Letter & Essay Writing"
          ]
        }
      ]
    },
    {
      id: "y1_polsci",
      icon: "⚖️",
      name: "ରାଜନୀତି ବିଜ୍ଞାନ (Political Science)",
      books: ["ରାଜନୈତିକ ତତ୍ତ୍ୱ ଓ ଭାରତୀୟ ସମ୍ବିଧାନ (+2 ପ୍ରଥମ ବର୍ଷ — CHSE)"],
      units: [
        {
          title: "Unit 1: ରାଜନୈତିକ ତତ୍ତ୍ୱର ମୂଳଭିତ୍ତି",
          topics: [
            "ରାଜନୀତି ଓ ରାଜନୀତି ବିଜ୍ଞାନର ଅର୍ଥ ଓ ପରିସର",
            "ରାଷ୍ଟ୍ରର ଉପାଦାନ ଓ ସାର୍ବଭୌମତ୍ୱ",
            "ଅଧିକାର ଓ କର୍ତ୍ତବ୍ୟ"
          ]
        },
        {
          title: "Unit 2: ମୌଳିକ ରାଜନୈତିକ ଧାରଣା",
          topics: [
            "ସ୍ୱାଧୀନତା (Liberty) ଓ ସମାନତା (Equality)",
            "ନ୍ୟାୟ (Justice) ଓ ଧର୍ମନିରପେକ୍ଷତା",
            "ନାଗରିକତା (Citizenship)"
          ]
        },
        {
          title: "Unit 3: ଭାରତୀୟ ସମ୍ବିଧାନ",
          topics: [
            "ସମ୍ବିଧାନର ନିର୍ମାଣ ଓ ପ୍ରସ୍ତାବନା",
            "ମୌଳିକ ଅଧିକାର (Fundamental Rights)",
            "ରାଷ୍ଟ୍ରନୀତି ନିର୍ଦ୍ଦେଶକ ତତ୍ତ୍ୱ (DPSP)"
          ]
        },
        {
          title: "Unit 4: ସରକାରର ଅଙ୍ଗସମୂହ",
          topics: [
            "ବ୍ୟବସ୍ଥାପିକା (ସଂସଦ ଓ ବିଧାନସଭା)",
            "କାର୍ଯ୍ୟପାଳିକା (ରାଷ୍ଟ୍ରପତି ଓ ପ୍ରଧାନମନ୍ତ୍ରୀ)",
            "ନ୍ୟାୟପାଳିକା (ସୁପ୍ରିମକୋର୍ଟ ଓ ହାଇକୋର୍ଟ)"
          ]
        }
      ]
    },
    {
      id: "y1_history",
      icon: "🏛️",
      name: "ଇତିହାସ (History)",
      books: ["ବିଶ୍ୱ ଇତିହାସ (+2 ପ୍ରଥମ ବର୍ଷ — CHSE Odisha)"],
      units: [
        {
          title: "Unit 1: ପ୍ରାଚୀନ ସଭ୍ୟତା",
          topics: [
            "ଇତିହାସର ଅର୍ଥ ଓ ପ୍ରାସଙ୍ଗିକତା (ହେରୋଡୋଟସ୍, ଥୁସିଡାଇଡିସ୍, କାର୍ଲ ମାର୍କସ୍)",
            "ମେସୋପଟାମିଆ ଓ ମିଶରୀୟ ସଭ୍ୟତା",
            "ଚୀନ ସଭ୍ୟତା"
          ]
        },
        {
          title: "Unit 2: ଶାସ୍ତ୍ରୀୟ ଯୁଗ",
          topics: [
            "ପ୍ରାଚୀନ ଗ୍ରୀସ ସଭ୍ୟତା",
            "ରୋମାନ୍ ସାମ୍ରାଜ୍ୟ",
            "ପାର୍ସୀ ସାମ୍ରାଜ୍ୟ"
          ]
        },
        {
          title: "Unit 3: ମଧ୍ୟଯୁଗୀୟ ବିଶ୍ୱ",
          topics: [
            "ସାମନ୍ତବାଦ (Feudalism)",
            "ନବଜାଗରଣ (Renaissance)",
            "ଧର୍ମ ସଂସ୍କାର ଆନ୍ଦୋଳନ"
          ]
        },
        {
          title: "Unit 4: ଆଧୁନିକ ବିପ୍ଳବ",
          topics: [
            "ଶିଳ୍ପ ବିପ୍ଳବ",
            "ଆମେରିକୀୟ ଓ ଫରାସୀ ବିପ୍ଳବ",
            "ରୁଷ ବିପ୍ଳବ"
          ]
        }
      ]
    },
    {
      id: "y1_education",
      icon: "🎓",
      name: "ଶିକ୍ଷା (Education)",
      books: ["ଶିକ୍ଷାର ମୂଳଭିତ୍ତି (+2 ପ୍ରଥମ ବର୍ଷ — CHSE)"],
      units: [
        {
          title: "Unit 1: ଶିକ୍ଷାର ଅର୍ଥ ଓ ଲକ୍ଷ୍ୟ",
          topics: [
            "ଶିକ୍ଷାର ସଂଜ୍ଞା, ପ୍ରକୃତି ଓ ପରିସର",
            "ଶିକ୍ଷାର ବ୍ୟକ୍ତିଗତ ଓ ସାମାଜିକ ଲକ୍ଷ୍ୟ"
          ]
        },
        {
          title: "Unit 2: ଶିକ୍ଷାର ସଂସ୍ଥାସମୂହ",
          topics: [
            "ଔପଚାରିକ (Formal) ଶିକ୍ଷା ସଂସ୍ଥା",
            "ଅନୌପଚାରିକ (Informal) ଓ ନିରୌପଚାରିକ ଶିକ୍ଷା"
          ]
        },
        {
          title: "Unit 3: ଶିଶୁର ବୃଦ୍ଧି ଓ ବିକାଶ",
          topics: [
            "ଶାରୀରିକ ଓ ମାନସିକ ବିକାଶ",
            "ସାମାଜିକ ଓ ଆବେଗିକ ବିକାଶ"
          ]
        },
        {
          title: "Unit 4: ଶିକ୍ଷଣ ଓ ଅଭିପ୍ରେରଣା",
          topics: [
            "ଶିକ୍ଷଣର ପ୍ରକୃତି ଓ ନିୟମ",
            "ଅଭିପ୍ରେରଣା (Motivation) ଓ ସ୍ମୃତି"
          ]
        }
      ]
    },
    {
      id: "y1_opt_odia",
      icon: "✍️",
      name: "ଇଚ୍ଛାଧୀନ ଓଡ଼ିଆ (Optional Odia)",
      books: ["ସାହିତ୍ୟ ସୌରଭ (+2 ପ୍ରଥମ ବର୍ଷ — CHSE)"],
      units: [
        {
          title: "Unit 1: ପ୍ରାଚୀନ ଓ ମଧ୍ୟଯୁଗୀୟ କବିତା",
          topics: [
            "ଚର୍ଯ୍ୟାପଦ ଓ ସାରଳା ସାହିତ୍ୟ",
            "ପଞ୍ଚସଖା ସାହିତ୍ୟ"
          ]
        },
        {
          title: "Unit 2: ଆଧୁନିକ ଓଡ଼ିଆ କବିତା",
          topics: [
            "ରାଧାନାଥ, ମଧୁସୂଦନ ଓ ଗଙ୍ଗାଧର",
            "ସତ୍ୟବାଦୀ ଓ ସବୁଜ ଯୁଗ"
          ]
        },
        {
          title: "Unit 3: ଗଦ୍ୟ, ପ୍ରବନ୍ଧ ଓ ନାଟକ",
          topics: [
            "ଓଡ଼ିଆ ପ୍ରବନ୍ଧର ବିକାଶ",
            "ଓଡ଼ିଆ ନାଟକ ଓ ରଙ୍ଗମଞ୍ଚ"
          ]
        },
        {
          title: "Unit 4: ଛନ୍ଦ, ଅଳଙ୍କାର ଓ ରସ",
          topics: [
            "ଛନ୍ଦ (ଭଗବତବାଣୀ, ବଙ୍ଗଳାଶ୍ରୀ, ନଟବାଣୀ)",
            "ଅଳଙ୍କାର ଓ ରସ ତତ୍ତ୍ୱ"
          ]
        }
      ]
    },
    {
      id: "y1_economics",
      icon: "📊",
      name: "ଅର୍ଥନୀତି (Economics)",
      books: ["ଭାରତୀୟ ଅର୍ଥନୈତିକ ବିକାଶ ଓ ପରିସଂଖ୍ୟାନ (+2 ପ୍ରଥମ ବର୍ଷ — CHSE)"],
      units: [
        {
          title: "Unit 1: ଭାରତୀୟ ଅର୍ଥନୀତିର ପରିଚୟ",
          topics: [
            "ସ୍ୱାଧୀନତା ପୂର୍ବରୁ ଭାରତୀୟ ଅର୍ଥନୀତି",
            "ପଞ୍ଚବାର୍ଷିକ ଯୋଜନା"
          ]
        },
        {
          title: "Unit 2: କୃଷି, ଶିଳ୍ପ ଓ ସଂସ୍କାର",
          topics: [
            "କୃଷି ଓ ଶିଳ୍ପ ବିକାଶ",
            "୧୯୯୧ ଅର୍ଥନୈତିକ ସଂସ୍କାର (LPG)"
          ]
        },
        {
          title: "Unit 3: ଦାରିଦ୍ର୍ୟ ଓ ନିଯୁକ୍ତି",
          topics: [
            "ଦାରିଦ୍ର୍ୟ ଓ ବେକାରୀ",
            "ମାନବ ସମ୍ବଳ ବିକାଶ ଓ ଗ୍ରାମୀଣ ବିକାଶ"
          ]
        },
        {
          title: "Unit 4: ପ୍ରାଥମିକ ପରିସଂଖ୍ୟାନ",
          topics: [
            "ତଥ୍ୟ ସଂଗ୍ରହ ଓ ସାରଣୀକରଣ",
            "ମାଧ୍ୟକ, ମଧ୍ୟମା ଓ ବହୁଳକ (Mean, Median, Mode)"
          ]
        }
      ]
    }
  ],
  year2: [
    {
      id: "y2_mil_odia",
      icon: "📗",
      name: "MIL ଓଡ଼ିଆ (ସାହିତ୍ୟ ଜ୍ୟୋତି — Board)",
      books: ["ସାହିତ୍ୟ ଜ୍ୟୋତି (+2 ଦ୍ୱିତୀୟ ବର୍ଷ ବୋର୍ଡ — CHSE)", "ଓଡ଼ିଆ ବ୍ୟାକରଣ ଓ ରଚନା"],
      units: [
        {
          title: "Unit 1: ପ୍ରବନ୍ଧ ସାହିତ୍ୟ",
          topics: [
            "ଇତିହାସ (ବିଶ୍ୱନାଥ କର)",
            "ପୁଷ୍ପପୁରରେ ବର୍ଷାବରଣ (କୃଷ୍ଣଚନ୍ଦ୍ର ପାଣିଗ୍ରାହୀ)",
            "ତିନିତୁଣ୍ଡରେ (ଭୁବନେଶ୍ୱର ବେହେରା)"
          ]
        },
        {
          title: "Unit 2: କବିତା ସାହିତ୍ୟ",
          topics: [
            "ବଡ଼ପଣ (ରାଧାନାଥ ରାୟ)",
            "ତପସ୍ୱିନୀର ପତ୍ର (ଗଙ୍ଗାଧର ମେହେର)",
            "ବନ୍ଦୀର ବିରହ ବ୍ୟଥା (ଗୋପବନ୍ଧୁ ଦାସ)",
            "ବାର୍ତ୍ତା (ଗୋପବନ୍ଧୁ ଦାସ)",
            "ପିଙ୍ଗଳାର ସୂର୍ଯ୍ୟାସ୍ତ"
          ]
        },
        {
          title: "Unit 3: କ୍ଷୁଦ୍ରଗଳ୍ପ",
          topics: [
            "ସଭ୍ୟ ଜମିଦାର (ଫକୀରମୋହନ ସେନାପତି)",
            "ପତାକା ଉତ୍ତୋଳନ (ସୁରେନ୍ଦ୍ର ମହାନ୍ତି)",
            "ଆକାଶ କଇଁଆ (ମନୋଜ ଦାସ)"
          ]
        },
        {
          title: "Unit 4: ବ୍ୟାକରଣ, ରଚନା ଓ ବୋଧଜ୍ଞାନ",
          topics: [
            "ବୋଧଜ୍ଞାନ (Comprehension)",
            "ପ୍ରବନ୍ଧ ଲିଖନ ଓ ଦରଖାସ୍ତ",
            "ବିଶେଷଣ, ବିପରୀତ ଓ ସମାର୍ଥବୋଧକ ଶବ୍ଦ",
            "ଭ୍ରମ ସଂଶୋଧନ ଓ ରୂଢ଼ି ପ୍ରୟୋଗ"
          ]
        }
      ]
    },
    {
      id: "y2_english",
      icon: "📘",
      name: "Compulsory English (Board)",
      books: ["Invitation to English — Books 1, 2, 3 & 4 (+2 2nd Year Board)"],
      units: [
        {
          title: "Unit 1: Prose",
          topics: [
            "My Greatest Olympic Prize",
            "On Examinations",
            "The Portrait of a Lady"
          ]
        },
        {
          title: "Unit 2: Poetry",
          topics: [
            "Daffodils",
            "The Ballad of Father Gilligan",
            "A Psalm of Life",
            "Television"
          ]
        },
        {
          title: "Unit 3: Non-Detailed Study",
          topics: [
            "The Doctor's Word",
            "The Nightingale and the Rose",
            "Mystery of the Missing Cap"
          ]
        },
        {
          title: "Unit 4: Writing & Grammar",
          topics: [
            "Unseen Passage & Note-Making",
            "Report Writing & Essay Writing",
            "Grammar & Error Correction"
          ]
        }
      ]
    },
    {
      id: "y2_polsci",
      icon: "⚖️",
      name: "ରାଜନୀତି ବିଜ୍ଞାନ (Board)",
      books: ["ଭାରତରେ ଗଣତନ୍ତ୍ର ଓ ବିଶ୍ୱ ରାଜନୀତି (+2 ଦ୍ୱିତୀୟ ବର୍ଷ — CHSE)"],
      units: [
        {
          title: "Unit 1: ଭାରତରେ ଗଣତନ୍ତ୍ର",
          topics: [
            "ଗଣତନ୍ତ୍ରର ଅର୍ଥ, ପ୍ରକାରଭେଦ ଓ ଆହ୍ୱାନ",
            "ରାଜନୈତିକ ଦଳ ଓ ଦଳୀୟ ବ୍ୟବସ୍ଥା"
          ]
        },
        {
          title: "Unit 2: ସଂଘୀୟ ବ୍ୟବସ୍ଥା ଓ ସ୍ୱାୟତ୍ତ ଶାସନ",
          topics: [
            "କେନ୍ଦ୍ର-ରାଜ୍ୟ ସମ୍ପର୍କ",
            "ପଞ୍ଚାୟତିରାଜ ଓ ପୌରସଂସ୍ଥା"
          ]
        },
        {
          title: "Unit 3: ଜାତି ଗଠନର ଆହ୍ୱାନ",
          topics: [
            "ସାମ୍ପ୍ରଦାୟିକତାବାଦ ଓ ଜାତିବାଦ",
            "ଆଞ୍ଚଳିକତାବାଦ ଓ ନକ୍ସଲବାଦ"
          ]
        },
        {
          title: "Unit 4: ଆନ୍ତର୍ଜାତୀୟ ସମ୍ପର୍କ",
          topics: [
            "ଭାରତର ବୈଦେଶିକ ନୀତି",
            "ମିଳିତ ଜାତିସଂଘ (UN) ଓ ବିଶ୍ୱ ଶାନ୍ତି"
          ]
        }
      ]
    },
    {
      id: "y2_history",
      icon: "🏛️",
      name: "ଇତିହାସ (Board)",
      books: ["ଭାରତ ଇତିହାସ — ଡ. ହରିହର ପଣ୍ଡା (+2 ଦ୍ୱିତୀୟ ବର୍ଷ — CHSE)"],
      units: [
        {
          title: "Unit 1: ପ୍ରାଚୀନ ଭାରତ",
          topics: [
            "ଭାରତ ଇତିହାସର ଉପାଦାନ",
            "ହରପ୍ପା ଓ ମହେଞ୍ଜୋଦାରୋ ସଭ୍ୟତା",
            "ବୈଦିକ ଯୁଗ, ଜୈନ ଧର୍ମ ଓ ବୌଦ୍ଧ ଧର୍ମ"
          ]
        },
        {
          title: "Unit 2: ସାମ୍ରାଜ୍ୟ ଓ ମଧ୍ୟଯୁଗ",
          topics: [
            "ମୌର୍ଯ୍ୟ ସାମ୍ରାଜ୍ୟ ଓ ଗୁପ୍ତ ଯୁଗ",
            "ଦିଲ୍ଲୀ ସୁଲତାନାତ୍",
            "ମୋଗଲ ଶାସନ ବ୍ୟବସ୍ଥା"
          ]
        },
        {
          title: "Unit 3: ବ୍ରିଟିଶ ଶାସନ ଓ ସଂସ୍କାର",
          topics: [
            "ବ୍ରିଟିଶ ବିସ୍ତାର ଓ ଭୂ-ରାଜସ୍ୱ ନୀତି",
            "ସାମାଜିକ-ଧର୍ମୀୟ ସଂସ୍କାର ଆନ୍ଦୋଳନ",
            "୧୮୫୭ ମସିହାର ମହାବିଦ୍ରୋହ"
          ]
        },
        {
          title: "Unit 4: ଜାତୀୟ ଆନ୍ଦୋଳନ",
          topics: [
            "ଭାରତୀୟ ଜାତୀୟ କଂଗ୍ରେସ ଓ ଗାନ୍ଧିଯୁଗ",
            "ଭାରତ ଛାଡ଼ ଆନ୍ଦୋଳନ",
            "ଦେଶ ବିଭାଜନ ଓ ସମ୍ବିଧାନ ନିର୍ମାଣ"
          ]
        }
      ]
    },
    {
      id: "y2_education",
      icon: "🎓",
      name: "ଶିକ୍ଷା (Board)",
      books: ["ଶିକ୍ଷାବିତ୍ ଓ ସମକାଳୀନ ଶିକ୍ଷା (+2 ଦ୍ୱିତୀୟ ବର୍ଷ — CHSE)"],
      units: [
        {
          title: "Unit 1: ଶିକ୍ଷାବିତ୍ (Educational Thinkers)",
          topics: [
            "ମହାତ୍ମା ଗାନ୍ଧୀ (ମୌଳିକ ଶିକ୍ଷା)",
            "ଗୋପବନ୍ଧୁ ଦାସ (ସତ୍ୟବାଦୀ ବନବିଦ୍ୟାଳୟ)",
            "ରବୀନ୍ଦ୍ରନାଥ ଟାଗୋର (ଶାନ୍ତିନିକେତନ)",
            "ଜନ୍ ଡିୱେ (ପ୍ରୟୋଗବାଦ)"
          ]
        },
        {
          title: "Unit 2: ଶିକ୍ଷଣ ଓ ଅଭିପ୍ରେରଣା",
          topics: [
            "ପ୍ରାଚୀନ ଅନୁବନ୍ଧନ (Classical Conditioning)",
            "କ୍ରିୟାତ୍ମକ ଅନୁବନ୍ଧନ (Operant Conditioning)",
            "ଅନ୍ତର୍ଦୃଷ୍ଟି ଶିକ୍ଷଣ (Insightful Learning)"
          ]
        },
        {
          title: "Unit 3: ସମକାଳୀନ ଧାରା",
          topics: [
            "ସମନ୍ୱିତ ଶିକ୍ଷା (Inclusive Education)",
            "ପରିବେଶ ଓ ମୂଲ୍ୟବୋଧ ଶିକ୍ଷା",
            "ଜାତୀୟ ଶିକ୍ଷା ନୀତି (NEP 2020)"
          ]
        },
        {
          title: "Unit 4: ଶିକ୍ଷାରେ ପରିସଂଖ୍ୟାନ",
          topics: [
            "ବାରମ୍ବାରତା ବଣ୍ଟନ (Frequency Distribution)",
            "ମାଧ୍ୟକ, ମଧ୍ୟମା ଓ ବହୁଳକ (Mean, Median, Mode)"
          ]
        }
      ]
    },
    {
      id: "y2_opt_odia",
      icon: "✍️",
      name: "ଇଚ୍ଛାଧୀନ ଓଡ଼ିଆ (Board)",
      books: ["ସାହିତ୍ୟ ସୌରଭ / ସାହିତ୍ୟ ଦୀପ୍ତି (+2 ଦ୍ୱିତୀୟ ବର୍ଷ — CHSE)"],
      units: [
        {
          title: "Unit 1: ପ୍ରାଚୀନ ଓ ମଧ୍ୟଯୁଗୀୟ କାବ୍ୟ",
          topics: [
            "ପର୍ଶୁରାମ ଭେଟ (ବଳରାମ ଦାସ)",
            "ସରହ ସୁନ୍ଦରୀ (ଅଚ୍ୟୁତାନନ୍ଦ ଦାସ)"
          ]
        },
        {
          title: "Unit 2: ରୀତିଯୁଗୀୟ ଓ ଆଧୁନିକ କବିତା",
          topics: [
            "ରୀତି କାବ୍ୟଧାରା",
            "ଆଧୁନିକ ଓଡ଼ିଆ କବିତା"
          ]
        },
        {
          title: "Unit 3: ପ୍ରବନ୍ଧ, ଗଳ୍ପ ଓ ନାଟକ",
          topics: [
            "ଓଡ଼ିଆ ପ୍ରବନ୍ଧ ଓ ସମାଲୋଚନା",
            "କ୍ଷୁଦ୍ରଗଳ୍ପ ଓ ନାଟ୍ୟ ସାହିତ୍ୟ"
          ]
        },
        {
          title: "Unit 4: ରସ, ଛନ୍ଦ ଓ ଅଳଙ୍କାର",
          topics: [
            "ରସ ତତ୍ତ୍ୱ",
            "ଛନ୍ଦ ଓ ଅଳଙ୍କାର"
          ]
        }
      ]
    },
    {
      id: "y2_economics",
      icon: "📊",
      name: "ଅର୍ଥନୀତି (Board)",
      books: ["ବ୍ୟଷ୍ଟି ଓ ସମଷ୍ଟି ଅର୍ଥନୀତି (+2 ଦ୍ୱିତୀୟ ବର୍ଷ — CHSE)"],
      units: [
        {
          title: "Unit 1: ଉପଭୋକ୍ତା ଆଚରଣ ଓ ଚାହିଦା",
          topics: [
            "ଉପଯୋଗିତା ବିଶ୍ଳେଷଣ",
            "ଚାହିଦା ନିୟମ ଓ ଚାହିଦାର ସ୍ଥିତିସ୍ଥାପକତା"
          ]
        },
        {
          title: "Unit 2: ଉତ୍ପାଦନ ଓ ବଜାର ରୂପ",
          topics: [
            "ଉତ୍ପାଦନ ଫଳନ, ଖର୍ଚ୍ଚ ଓ ଆୟ",
            "ପୂର୍ଣ୍ଣ ପ୍ରତିଯୋଗିତା ଓ ଏକଚାଟିଆ ବଜାର"
          ]
        },
        {
          title: "Unit 3: ସମଷ୍ଟି ଅର୍ଥନୀତି",
          topics: [
            "ଜାତୀୟ ଆୟ (National Income)",
            "ମୁଦ୍ରା, ବ୍ୟାଙ୍କିଙ୍ଗ ଓ ମୁଦ୍ରାସ୍ଫୀତି"
          ]
        },
        {
          title: "Unit 4: ସାର୍ବଜନୀନ ଅର୍ଥବ୍ୟବସ୍ଥା",
          topics: [
            "ସରକାରୀ ବଜେଟ୍ ଓ ରାଜସ୍ୱ ନୀତି",
            "ବୈଦେଶିକ ଦେୟ ସନ୍ତୁଳନ (BoP)"
          ]
        }
      ]
    }
  ]
};

const PLUS3_SUBJECTS = [
  { id: "p3_odia", name: "Odia (ଓଡ଼ିଆ)", icon: "📗" },
  { id: "p3_polsci", name: "Political Science (PSC)", icon: "⚖️" },
  { id: "p3_eco", name: "Economics (Eco)", icon: "📊" },
  { id: "p3_edu", name: "Education", icon: "🎓" },
  { id: "p3_hist", name: "History", icon: "🏛️" }
];

const PRICING_PLANS = {
  unit: { title: "Single Unit Unlock (Paper 1 or Paper 2 • All 50 Sets)", amount: 15, validity: "Valid for 1 Month", days: 30, group: "ugc", desc: "Unlocks all 50 Sets in this selected Unit (Paper 1 or Paper 2) for 1 Month (30 days)." },
  paper1_1m: { title: "Only UGC NET Paper 1 (All 10 Units)", amount: 100, validity: "Valid for 1 Month", days: 30, group: "ugc", desc: "Unlocks all 10 Units × 50 Sets of Paper 1 only for 1 Month." },
  paper2_1m: { title: "Only UGC NET Paper 2 (All 10 Units)", amount: 100, validity: "Valid for 1 Month", days: 30, group: "ugc", desc: "Unlocks all 10 Units × 50 Sets of your chosen Paper 2 subject only for 1 Month." },
  combo_1m: { title: "Paper 1 + Paper 2 Combo — 1 Month", amount: 150, validity: "Valid for 1 Month", days: 30, group: "ugc", desc: "Complete Paper 1 + Paper 2 (All 20 Units × 50 Sets) for 1 Month." },
  combo_2m: { title: "Paper 1 + Paper 2 Combo — 2 Months (+ Next Updates)", amount: 200, validity: "Valid for 2 Months", days: 60, group: "ugc", desc: "Paper 1 + Paper 2 for 2 Months + Access to Next Question Updates!" },
  combo_6m: { title: "Paper 1 + Paper 2 Combo — 6 Months (+ Updates & PDFs)", amount: 400, validity: "Valid for 6 Months", days: 180, group: "ugc", desc: "Paper 1 + Paper 2 for 6 Months + Access to Next Updates & Study PDFs!" },
  combo_life: { title: "Paper 1 + Paper 2 Lifetime VIP (Latest Updates, Notes & PDFs)", amount: 499, validity: "Lifetime Validity", days: 36500, group: "ugc", desc: "Lifetime access to Paper 1 + All Paper 2 subjects, Latest Updates, Notes & PDFs forever!" },
  plus3_1m: { title: "+3 Graduation (6 Semesters) — 1 Month", amount: 50, validity: "Valid for 1 Month", days: 30, group: "plus3", desc: "All 5 Subjects × 6 Semesters Notes, Q&A & PDFs." },
  plus3_6m: { title: "+3 Graduation (6 Semesters) — 6 Months", amount: 180, validity: "Valid for 6 Months", days: 180, group: "plus3", desc: "All 5 Subjects × 6 Semesters for 6 months." },
  plus3_1y: { title: "+3 Graduation (6 Semesters) — 1 Year", amount: 250, validity: "Valid for 1 Year", days: 365, group: "plus3", desc: "All 5 Subjects × 6 Semesters for 1 year." },
  plus3_life: { title: "+3 Graduation (6 Semesters) — Lifetime", amount: 400, validity: "Lifetime Validity", days: 36500, group: "plus3", desc: "Permanent Lifetime access to all +3 courses & updates!" },
  pg_1m: { title: "PG Entrance (CPET Odisha) — 1 Month", amount: 100, validity: "Valid for 1 Month", days: 30, group: "pg", desc: "All 4 PG Entrance Subjects (50 Sets/Unit + Notes & PDFs)." },
  pg_6m: { title: "PG Entrance (CPET Odisha) — 6 Months", amount: 200, validity: "Valid for 6 Months", days: 180, group: "pg", desc: "6 Months complete PG Entrance CPET preparation." },
  pg_1y: { title: "PG Entrance (CPET Odisha) — 1 Year", amount: 300, validity: "Valid for 1 Year", days: 365, group: "pg", desc: "1 Year complete PG Entrance CPET preparation." },
  pg_life: { title: "PG Entrance (CPET Odisha) — Lifetime", amount: 499, validity: "Lifetime Validity", days: 36500, group: "pg", desc: "Lifetime access to all PG CPET subjects, sets & PDFs!" },
  bed_1m: { title: "Odisha State B.Ed Entrance — 1 Month", amount: 100, validity: "Valid for 1 Month", days: 30, group: "bed", desc: "All 8 Odisha B.Ed Units (Short Q&A, Notes, PDFs & Sets)." },
  bed_6m: { title: "Odisha State B.Ed Entrance — 6 Months", amount: 250, validity: "Valid for 6 Months", days: 180, group: "bed", desc: "6 Months Odisha State B.Ed complete access." },
  bed_1y: { title: "Odisha State B.Ed Entrance — 1 Year", amount: 320, validity: "Valid for 1 Year", days: 365, group: "bed", desc: "1 Full Year Odisha State B.Ed complete access." }
};

// 3. CLEAN EMPTY QUESTION BANK (0 HARDCODED QUESTIONS)
const BASE_QBANK = {};
function initEmptyQuestionBanks() {
  Object.keys(PAPER_UNITS).forEach(pk => {
    BASE_QBANK[pk] = {};
    (PAPER_UNITS[pk] || []).forEach((_, idx) => { BASE_QBANK[pk][idx] = []; });
  });
}
initEmptyQuestionBanks();

// 4. GLOBAL STATE (IN-MEMORY + FIREBASE CLOUD SYNC)
let db = null;
let auth = null;
let isCloudReady = false;
let currentUser = null;
let allUsersMap = {};
let allPaymentsList = [];
let allNotifsList = [];
let customQBank = {};
let externalQBank = {};
let externalLoadedKeys = new Set();
let plus2CloudContent = {};
let plus3CustomUnits = {};
let courseCloudContent = {};
let setHistoryMap = {};
let shownPopupIds = new Set();
let livePopupPaymentId = null;
let failedLoginAttempts = {};
let pendingEmailFix = "";
let sharedAudioCtx = null;
let adminPollTimer = null;
let lastKnownPendingIds = new Set();
const SESSION_STORAGE_KEY = "rks_study_active_session_v1";
const LOCAL_USER_BACKUP_KEY = "rks_study_user_backup_v2";
const LOCAL_PAYMENTS_KEY = "rks_study_payments_cache_v2";
const LOCAL_NOTIFS_KEY = "rks_study_notifs_cache_v2";
const LOCAL_USERS_KEY = "rks_study_users_cache_v2";
const LOCAL_CONFIG_KEY = "rks_study_hosting_cfg_v2";
let paymentBroadcastChannel = null;
let activeViewId = "view-dashboard";
let viewHistoryStack = ["view-dashboard"];
let activePaperKey = "paper1";
let activeUnitIndex = 0;
let activeSetNumber = 1;
let activePlus2Year = "year1";
let activePlus3SubjId = "p3_odia";
let activePlus3Sem = 1;
let currentPayContext = { planKey: "unit", paperKey: "paper1", unitIndex: 0 };
let quizState = { questions: [], answers: [], currentIdx: 0, timerSec: 600, timerId: null };
let authMode = "login";
const DEVICE_ID_STORAGE_KEY = "rks_study_device_id_v1";
const LOCAL_LOGIN_LOGS_KEY = "rks_study_login_logs_cache_v1";
let allLoginLogsList = [];
let loginLogFilter = "all";
let loginLogSearch = "";
let pendingActionAfterLogin = null;
let adminPollTick = 0;

function requireLogin(msg = "Please Login or Create a Free Account first!", resumeFn = null) {
  if (currentUser && currentUser.email) return true;
  pendingActionAfterLogin = typeof resumeFn === "function" ? resumeFn : null;
  showToast(msg, "🔐");
  openAuthModal("login");
  return false;
}

function getOrCreateDeviceId() {
  try {
    let existing = localStorage.getItem(DEVICE_ID_STORAGE_KEY);
    if (existing && /^DEV-[A-Z0-9-]+$/.test(existing)) return existing;
    existing = "DEV-" + Math.random().toString(36).slice(2, 6).toUpperCase() + "-" + Date.now().toString(36).slice(-4).toUpperCase();
    localStorage.setItem(DEVICE_ID_STORAGE_KEY, existing);
    return existing;
  } catch {
    return "DEV-TEMP-" + Math.random().toString(36).slice(2, 6).toUpperCase();
  }
}

async function collectDeviceInfo() {
  const ua = String(navigator.userAgent || "");
  const platform = String(navigator.platform || "");
  const uaLow = ua.toLowerCase();
  const maxTouch = Number(navigator.maxTouchPoints || 0);
  const screen = (window.screen && window.screen.width && window.screen.height)
    ? `${window.screen.width}x${window.screen.height}` : "Unknown";
  let deviceType = "Desktop / Laptop";
  if (/ipad|tablet|playbook|silk/i.test(ua) || (/android/i.test(ua) && !/mobile/i.test(ua)) || (platform === "MacIntel" && maxTouch > 1)) {
    deviceType = "Tablet";
  } else if (/mobi|iphone|ipod|android.*mobile|windows phone|opera mini/i.test(ua)) {
    deviceType = "Mobile";
  }
  let os = "Unknown OS", model = "";
  const androidM = ua.match(/Android\s+([0-9.]+)/i);
  const iosM = ua.match(/(?:iPhone|iPad|iPod).*OS\s+([0-9_]+)/i);
  const winM = ua.match(/Windows NT\s+([0-9.]+)/i);
  if (androidM) {
    os = `Android ${androidM[1]}`;
    const mm = ua.match(/Android\s+[0-9.]+;\s*([^;)]+)/i);
    if (mm && mm[1]) {
      const cand = mm[1].replace(/\s*Build\/.*$/i, "").trim();
      if (cand && cand.toLowerCase() !== "k" && cand.length < 40) model = cand;
    }
  } else if (iosM) {
    os = `iOS ${iosM[1].replace(/_/g, ".")}`;
    model = /ipad/i.test(ua) ? "iPad" : (/iphone/i.test(ua) ? "iPhone" : "iPod");
  } else if (winM) {
    os = winM[1] === "10.0" ? "Windows 10/11" : `Windows (${winM[1]})`;
    model = "Windows PC";
  } else if (/CrOS/i.test(ua)) { os = "ChromeOS"; model = "Chromebook"; }
  else if (/Mac OS X/i.test(ua)) { os = "macOS"; model = "Mac"; }
  else if (/Linux/i.test(ua)) { os = "Linux"; model = "Linux PC"; }
  try {
    if (navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) {
      const ch = await navigator.userAgentData.getHighEntropyValues(["model", "platform", "platformVersion"]);
      if (ch && ch.model && String(ch.model).trim()) model = String(ch.model).trim();
      if (ch && ch.platform === "Windows" && ch.platformVersion) {
        const maj = parseInt(String(ch.platformVersion).split(".")[0], 10);
        if (!isNaN(maj)) os = maj >= 13 ? "Windows 11" : "Windows 10";
      }
      if (ch && ch.platform === "Android" && ch.platformVersion) {
        const maj = String(ch.platformVersion).split(".")[0];
        if (maj && maj !== "0") os = `Android ${maj}`;
      }
    }
  } catch {}
  if (!model) model = deviceType === "Mobile" ? "Smartphone" : (deviceType === "Tablet" ? "Tablet" : "Desktop / Laptop");
  let browser = "Browser", bm = null;
  if ((bm = ua.match(/SamsungBrowser\/([0-9.]+)/i))) browser = `Samsung Internet ${bm[1].split(".")[0]}`;
  else if ((bm = ua.match(/EdgA?\/([0-9.]+)/i))) browser = `Edge ${bm[1].split(".")[0]}`;
  else if ((bm = ua.match(/OPR\/([0-9.]+)/i))) browser = `Opera ${bm[1].split(".")[0]}`;
  else if ((bm = ua.match(/Firefox\/([0-9.]+)/i))) browser = `Firefox ${bm[1].split(".")[0]}`;
  else if ((bm = ua.match(/Chrome\/([0-9.]+)/i)) && !uaLow.includes("edg")) browser = `Chrome ${bm[1].split(".")[0]}`;
  else if ((bm = ua.match(/Version\/([0-9.]+).*Safari/i))) browser = `Safari ${bm[1].split(".")[0]}`;
  else if (uaLow.includes("wv") || uaLow.includes("whatsapp")) browser = "In-App Browser";
  return {
    deviceId: getOrCreateDeviceId(),
    deviceType,
    deviceModel: model,
    os,
    browser,
    screen,
    userAgent: ua.slice(0, 220),
    deviceSummary: `${deviceType} • ${model} • ${os} • ${browser}`
  };
}

function mergeLoginLogsLists(listA = [], listB = []) {
  const map = new Map();
  [...listB, ...listA].forEach(item => {
    if (!item || !item.id) return;
    map.set(item.id, item);
  });
  return Array.from(map.values())
    .sort((a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0))
    .slice(0, 300);
}

function persistLoginLogsLocal() {
  try {
    localStorage.setItem(LOCAL_LOGIN_LOGS_KEY, JSON.stringify(allLoginLogsList.slice(0, 250)));
  } catch {}
}

function loadLoginLogsLocal() {
  try {
    const raw = JSON.parse(localStorage.getItem(LOCAL_LOGIN_LOGS_KEY) || "[]");
    if (Array.isArray(raw) && raw.length) {
      allLoginLogsList = mergeLoginLogsLists(allLoginLogsList, raw);
    }
  } catch {}
}

async function recordUserLoginEvent(userObj, eventType = "login", preCollectedDevice = null) {
  if (!userObj || !userObj.email) return null;
  const email = userObj.email.trim().toLowerCase();
  const now = Date.now();
  const dev = preCollectedDevice || await collectDeviceInfo();
  const existingDevices = { ...(userObj.devices || {}) };
  const isNewDeviceForUser = !existingDevices[dev.deviceId];
  const prevDevCount = Object.keys(existingDevices).length;
  const prevDevRec = existingDevices[dev.deviceId] || {};

  existingDevices[dev.deviceId] = {
    deviceId: dev.deviceId,
    deviceType: dev.deviceType,
    deviceModel: dev.deviceModel,
    os: dev.os,
    browser: dev.browser,
    screen: dev.screen,
    deviceSummary: dev.deviceSummary,
    firstLoginAt: prevDevRec.firstLoginAt || now,
    lastLoginAt: now,
    loginCount: Number(prevDevRec.loginCount || 0) + 1
  };

  userObj.devices = existingDevices;
  userObj.lastDevice = {
    deviceId: dev.deviceId,
    deviceType: dev.deviceType,
    deviceModel: dev.deviceModel,
    os: dev.os,
    browser: dev.browser,
    screen: dev.screen,
    deviceSummary: dev.deviceSummary
  };
  userObj.lastLoginAt = now;
  userObj.lastSeenAt = now;
  userObj.loginCount = Number(userObj.loginCount || 0) + 1;

  const logId = `log_${now}_${Math.random().toString(36).slice(2, 6)}`;
  const logEntry = {
    id: logId,
    email,
    name: userObj.name || email,
    isAdmin: !!userObj.isAdmin,
    eventType,
    deviceId: dev.deviceId,
    deviceType: dev.deviceType,
    deviceModel: dev.deviceModel,
    os: dev.os,
    browser: dev.browser,
    screen: dev.screen,
    deviceSummary: dev.deviceSummary,
    userAgent: dev.userAgent,
    createdAt: now
  };

  allLoginLogsList = mergeLoginLogsLists([logEntry], allLoginLogsList);
  persistLoginLogsLocal();

  if (isCloudReady && db && window._FB_SDK) {
    try {
      await window._FB_SDK.setDoc(cloudDocRef("login_logs", logId), logEntry);
    } catch {}
    if (!userObj.isAdmin) {
      try {
        await window._FB_SDK.setDoc(cloudDocRef("users", email), {
          email,
          name: userObj.name || email,
          devices: userObj.devices,
          lastDevice: userObj.lastDevice,
          lastLoginAt: userObj.lastLoginAt,
          lastSeenAt: userObj.lastSeenAt,
          loginCount: userObj.loginCount
        }, { merge: true });
      } catch {}
      if (eventType === "signup" || (isNewDeviceForUser && prevDevCount >= 1)) {
        const nid = `notif_dev_${now}_${Math.random().toString(36).slice(2, 5)}`;
        const nText = eventType === "signup"
          ? `🆕 New Signup: ${userObj.name || email} (${email}) — ${dev.deviceSummary} [${dev.deviceId}]`
          : `⚠️ Multi-Device Login: ${userObj.name || email} (${email}) logged in on NEW device #${prevDevCount + 1}: ${dev.deviceSummary} [${dev.deviceId}]`;
        const nObj = { id: nid, text: nText, createdAt: now, read: false };
        allNotifsList = [nObj, ...allNotifsList.filter(x => x.id !== nid)];
        persistLocalPaymentsAndNotifs();
        try { await window._FB_SDK.setDoc(cloudDocRef("notifs", nid), nObj); } catch {}
      }
    }
  }
  return logEntry;
}

function computeEmailDeviceStats() {
  const byEmail = {};
  const addDevice = (email, name, isAdmin, devObj, ts) => {
    const em = String(email || "").trim().toLowerCase();
    if (!em) return;
    if (!byEmail[em]) byEmail[em] = { email: em, name: name || em, isAdmin: !!isAdmin, devices: {}, lastLoginAt: 0 };
    if (name && byEmail[em].name === em) byEmail[em].name = name;
    if (isAdmin) byEmail[em].isAdmin = true;
    const did = devObj && devObj.deviceId ? devObj.deviceId : "";
    if (did) {
      const prev = byEmail[em].devices[did] || {};
      byEmail[em].devices[did] = {
        deviceId: did,
        deviceSummary: devObj.deviceSummary || prev.deviceSummary || `${devObj.deviceType || "Device"} • ${devObj.os || ""} • ${devObj.browser || ""}`,
        lastLoginAt: Math.max(Number(prev.lastLoginAt || 0), Number(ts || devObj.lastLoginAt || 0))
      };
    }
    byEmail[em].lastLoginAt = Math.max(byEmail[em].lastLoginAt, Number(ts || 0));
  };

  Object.values(allUsersMap || {}).forEach(u => {
    if (!u || !u.email) return;
    const em = u.email.toLowerCase();
    const isAdm = !!u.isAdmin || em === ADMIN_EMAIL.toLowerCase();
    if (u.devices && typeof u.devices === "object") {
      Object.values(u.devices).forEach(d => addDevice(em, u.name, isAdm, d, d.lastLoginAt || u.lastLoginAt));
    } else {
      addDevice(em, u.name, isAdm, u.lastDevice || null, u.lastLoginAt);
    }
  });

  allLoginLogsList.forEach(l => {
    if (!l || !l.email) return;
    addDevice(l.email, l.name, l.isAdmin, l, l.createdAt);
  });

  return byEmail;
}

async function syncCurrentUserFromCloud() {
  if (!currentUser || !currentUser.email || currentUser.isAdmin) return;
  if (!isCloudReady || !db || !window._FB_SDK) return;
  try {
    const em = currentUser.email.toLowerCase();
    const snap = await window._FB_SDK.getDoc(cloudDocRef("users", em));
    if (snap.exists()) {
      currentUser = mergeUserRecords(currentUser, snap.data());
      currentUser.email = em;
      currentUser.isAdmin = false;
      setHistoryMap = { ...(currentUser.setHistory || {}) };
      allUsersMap[em] = currentUser;
      saveSessionToMemory();
      persistLocalPaymentsAndNotifs();
      updateUserNavUI();
    }
  } catch {}
}

async function refreshAdminUsersFromCloud() {
  if (!currentUser || !currentUser.isAdmin) return;
  if (isCloudReady && db && window._FB_SDK) {
    try {
      const uSnap = await window._FB_SDK.getDocs(cloudColRef("users"));
      uSnap.forEach(d => {
        const data = d.data() || {};
        const em = String(data.email || d.id || "").trim().toLowerCase();
        if (!em) return;
        allUsersMap[em] = mergeUserRecords(allUsersMap[em] || {}, { ...data, email: em });
      });
      persistLocalPaymentsAndNotifs();
    } catch {}
  }
}

async function refreshAdminLoginLogs(showMsg = false) {
  if (!currentUser || !currentUser.isAdmin) return;
  loadLoginLogsLocal();
  if (isCloudReady && db && window._FB_SDK) {
    await refreshAdminUsersFromCloud();
    try {
      const lSnap = await window._FB_SDK.getDocs(cloudColRef("login_logs"));
      const fetched = [];
      lSnap.forEach(d => fetched.push({ id: d.id, ...d.data() }));
      if (fetched.length) {
        allLoginLogsList = mergeLoginLogsLists(fetched, allLoginLogsList);
        persistLoginLogsLocal();
      }
    } catch {}
  }
  renderAdminLoginLogs();
  if (activeViewId === "view-admin") renderAdminUsers();
  if (showMsg) showToast(isCloudReady ? "📱 Login & Device logs synced!" : "Local device logs refreshed!", "🔄");
}

function setLoginLogFilter(filter) {
  loginLogFilter = filter;
  ["all", "today", "multi", "signup", "mobile", "desktop"].forEach(f => {
    const btn = document.getElementById(`dev-filter-${f}`);
    if (btn) btn.classList.toggle("active", f === filter);
  });
  renderAdminLoginLogs();
}

function onLoginLogSearchInput(val) {
  loginLogSearch = String(val || "").trim().toLowerCase();
  renderAdminLoginLogs();
}

function filterLogsByEmail(email) {
  const inp = document.getElementById("admin-login-search");
  if (inp) inp.value = email;
  loginLogSearch = String(email || "").trim().toLowerCase();
  setLoginLogFilter("all");
}

function renderAdminLoginLogs() {
  const listEl = document.getElementById("admin-login-logs-list");
  if (!listEl) return;
  const emailStats = computeEmailDeviceStats();
  const studentEntries = Object.values(emailStats).filter(e => !e.isAdmin);
  const multiEntries = studentEntries.filter(e => Object.keys(e.devices).length >= 2);
  const multiEmails = new Set(multiEntries.map(e => e.email));

  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);
  const todayMs = todayStart.getTime();
  const todayLogins = allLoginLogsList.filter(l => Number(l.createdAt || 0) >= todayMs).length;

  const setElText = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = String(v); };
  setElText("dev-stat-students", studentEntries.length);
  setElText("dev-stat-logins", allLoginLogsList.length);
  setElText("dev-stat-today", todayLogins);
  setElText("dev-stat-multi", multiEntries.length);

  const alertBox = document.getElementById("admin-multidevice-alerts");
  if (alertBox) {
    if (multiEntries.length > 0) {
      alertBox.classList.remove("hidden");
      alertBox.innerHTML = `
        <div class="bg-rose-50 border-2 border-rose-300 rounded-2xl p-3.5 space-y-2">
          <div class="text-xs font-black text-rose-900">⚠️ Multi-Device Alerts (${multiEntries.length} Student Email(s))</div>
          <div class="space-y-1.5">
            ${multiEntries.slice(0, 10).map(m => {
              const devs = Object.values(m.devices);
              const safeEmail = escapeHtml(m.email);
              return `
                <div class="bg-white border border-rose-200 rounded-xl px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <div class="min-w-0">
                    <span class="font-black text-slate-900">${escapeHtml(m.name)}</span>
                    <span class="text-rose-700 font-bold break-all"> (${safeEmail})</span>
                    <span class="ml-1 bg-rose-600 text-white text-[9px] font-black px-2 py-0.5 rounded-full">${devs.length} Devices</span>
                    <div class="text-[10px] text-slate-600 mt-0.5">${devs.map(d => escapeHtml(d.deviceSummary)).join(" &nbsp;|&nbsp; ")}</div>
                  </div>
                  <button type="button" onclick="filterLogsByEmail('${escJsAttr(m.email)}')" class="bg-rose-100 hover:bg-rose-200 text-rose-900 font-black px-2.5 py-1 rounded-lg text-[10px] shrink-0">View Logs</button>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      `;
    } else {
      alertBox.classList.add("hidden");
      alertBox.innerHTML = "";
    }
  }

  let rows = [...allLoginLogsList];
  if (loginLogFilter === "today") rows = rows.filter(r => Number(r.createdAt || 0) >= todayMs);
  else if (loginLogFilter === "multi") rows = rows.filter(r => multiEmails.has(String(r.email || "").toLowerCase()));
  else if (loginLogFilter === "signup") rows = rows.filter(r => r.eventType === "signup");
  else if (loginLogFilter === "mobile") rows = rows.filter(r => /mobile|tablet/i.test(String(r.deviceType || "")));
  else if (loginLogFilter === "desktop") rows = rows.filter(r => /desktop|laptop/i.test(String(r.deviceType || "")));

  if (loginLogSearch) {
    rows = rows.filter(r => [
      r.email, r.name, r.deviceType, r.deviceModel, r.os, r.browser, r.deviceId, r.screen, r.eventType
    ].some(v => String(v || "").toLowerCase().includes(loginLogSearch)));
  }

  if (!rows.length) {
    listEl.innerHTML = '<div class="text-xs text-slate-500 text-center py-6 bg-slate-50 border border-slate-200 rounded-2xl">Abhi is filter mein koi login/device record nahi hai.</div>';
    return;
  }

  listEl.innerHTML = rows.map(r => {
    const em = String(r.email || "").toLowerCase();
    const isMulti = !r.isAdmin && multiEmails.has(em);
    const devCount = (emailStats[em] && Object.keys(emailStats[em].devices).length) || 1;
    const isMob = /mobile/i.test(String(r.deviceType || ""));
    const isTab = /tablet/i.test(String(r.deviceType || ""));
    const devIcon = isMob ? "📱" : (isTab ? "📲" : "💻");
    const badgeCls = r.isAdmin
      ? "bg-slate-900 text-amber-300"
      : (r.eventType === "signup" ? "bg-emerald-100 text-emerald-800" : "bg-sky-100 text-sky-900");
    const badgeTxt = r.isAdmin ? "ADMIN" : (r.eventType === "signup" ? "SIGNUP" : "LOGIN");
    return `
      <div class="bg-white border ${isMulti ? 'border-rose-300' : 'border-sky-200'} rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs shadow-sm">
        <div class="min-w-0 space-y-1">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="${badgeCls} text-[9px] font-black px-2 py-0.5 rounded-full uppercase">${badgeTxt}</span>
            <span class="font-black text-slate-900">${escapeHtml(r.name || "Student")}</span>
            <span class="text-indigo-700 font-bold break-all">(${escapeHtml(r.email)})</span>
            ${isMulti ? `<span class="bg-rose-600 text-white text-[9px] font-black px-2 py-0.5 rounded-full">⚠️ ${devCount} Devices</span>` : ""}
          </div>
          <div class="text-slate-700 font-semibold">${devIcon} ${escapeHtml(r.deviceSummary || `${r.deviceType} • ${r.os} • ${r.browser}`)}</div>
          <div class="flex flex-wrap gap-x-3 gap-y-0.5 text-[10px] text-slate-500 font-mono">
            <span>ID: <strong>${escapeHtml(r.deviceId || "N/A")}</strong></span>
            <span>Screen: ${escapeHtml(r.screen || "Unknown")}</span>
          </div>
        </div>
        <div class="text-[10px] font-bold text-slate-500 shrink-0 sm:text-right">
          <div>${new Date(r.createdAt || Date.now()).toLocaleDateString()}</div>
          <div>${new Date(r.createdAt || Date.now()).toLocaleTimeString()}</div>
        </div>
      </div>
    `;
  }).join("");
}

function exportLoginLogsCsv() {
  if (!allLoginLogsList.length) {
    showToast("No login logs to export yet.", "ℹ️");
    return;
  }
  const csvEsc = (val) => `"${String(val == null ? "" : val).replace(/"/g, '""').replace(/[\r\n]+/g, " ")}"`;
  const headers = ["Date Time", "Event", "Role", "Name", "Email", "Device Type", "Model", "OS", "Browser", "Screen", "Device ID"];
  const lines = [headers.map(csvEsc).join(",")];
  allLoginLogsList.forEach(r => {
    lines.push([
      new Date(r.createdAt || Date.now()).toLocaleString(),
      r.eventType || "login",
      r.isAdmin ? "ADMIN" : "STUDENT",
      r.name || "",
      r.email || "",
      r.deviceType || "",
      r.deviceModel || "",
      r.os || "",
      r.browser || "",
      r.screen || "",
      r.deviceId || ""
    ].map(csvEsc).join(","));
  });
  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `rks_study_login_device_logs_${Date.now()}.csv`;
  a.click();
  showToast("Login & Device Logs CSV exported!", "⬇️");
}

// 5. UTILITIES & TOAST
function escapeHtml(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escJsAttr(str) {
  return escapeHtml(String(str == null ? "" : str)
    .replace(/\\/g, "\\\\")
    .replace(/'/g, "\\'")
    .replace(/\r?\n/g, " "));
}

let toastTimer = null;
function showToast(msg, icon = "✨") {
  const box = document.getElementById("toast-box");
  const msgEl = document.getElementById("toast-msg");
  const iconEl = document.getElementById("toast-icon");
  if (!box || !msgEl || !iconEl) return;
  iconEl.textContent = icon;
  msgEl.textContent = msg;
  box.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => box.classList.add("hidden"), 3800);
}

function copyTextValue(val, label = "Text") {
  try {
    const ta = document.createElement("textarea");
    ta.value = val;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    showToast(`${label} copied: ${val}`, "📋");
  } catch {
    showToast(`${label}: ${val}`, "📋");
  }
}

function copyUPIId() {
  copyTextValue(HOSTING_CONFIG.upiId || "8456072626-6@ibl", "UPI ID");
}

// 6. VIEW NAVIGATION & BACK BUTTON PROTECTION
const ALL_VIEWS = [
  "view-dashboard", "view-plus2-hub", "view-plus3-hub", "view-pg-hub",
  "view-bed-hub", "view-paper-hub", "view-unit-sets", "view-quiz",
  "view-result", "view-admin"
];

let isHandlingPopState = false;

function showView(viewId, pushToHistory = true) {
  if (viewId !== "view-dashboard" && !requireLogin("Please Login or Create a Free Account first!")) {
    return;
  }
  ALL_VIEWS.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle("hidden", id !== viewId);
  });
  const changed = activeViewId !== viewId;
  activeViewId = viewId;
  if (pushToHistory && changed && !isHandlingPopState) {
    // Prevent duplicate adjacent entries
    if (viewHistoryStack[viewHistoryStack.length - 1] !== viewId) {
      viewHistoryStack.push(viewId);
    }
    try {
      const targetHash = viewId === "view-dashboard" ? "#home" : "#" + viewId;
      if (window.location.hash !== targetHash) {
        history.pushState({ rksView: viewId }, "", targetHash);
      }
    } catch {}
  }
  const backBtn = document.getElementById("nav-back-btn");
  if (backBtn) backBtn.classList.toggle("hidden", viewId === "view-dashboard");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goHome() {
  if (quizState.timerId) { clearInterval(quizState.timerId); quizState.timerId = null; }
  viewHistoryStack = ["view-dashboard"];
  showView("view-dashboard", false);
  try { history.replaceState({ rksView: "view-dashboard" }, "", "#home"); } catch {}
}

function handleSmartBack() {
  if (quizState.timerId) { clearInterval(quizState.timerId); quizState.timerId = null; }
  // Deterministic parent mapping so back never loops!
  if (activeViewId === "view-quiz" || activeViewId === "view-result") {
    viewHistoryStack = viewHistoryStack.filter(v => v !== "view-quiz" && v !== "view-result");
    openUnitSets(activePaperKey, activeUnitIndex);
    return;
  }
  if (activeViewId === "view-unit-sets") {
    viewHistoryStack = viewHistoryStack.filter(v => v !== "view-unit-sets");
    backToPaperHub();
    return;
  }
  if (["view-paper-hub", "view-plus2-hub", "view-plus3-hub", "view-pg-hub", "view-bed-hub", "view-admin"].includes(activeViewId)) {
    goHome();
    return;
  }
  if (viewHistoryStack.length > 1) {
    viewHistoryStack.pop();
    const prev = viewHistoryStack[viewHistoryStack.length - 1] || "view-dashboard";
    showView(prev, false);
  } else {
    goHome();
  }
}

window.addEventListener("popstate", (ev) => {
  isHandlingPopState = true;
  try {
    const stateView = ev.state && ev.state.rksView;
    if (stateView && ALL_VIEWS.includes(stateView) && stateView !== activeViewId) {
      if (quizState.timerId && stateView !== "view-quiz") {
        clearInterval(quizState.timerId);
        quizState.timerId = null;
      }
      showView(stateView, false);
    } else if (activeViewId !== "view-dashboard") {
      handleSmartBack();
    }
  } finally {
    isHandlingPopState = false;
  }
});

// 7. STRICT EMAIL VALIDATION, AUTH & PERSISTENT SESSION
const BLOCKED_TEMP_DOMAINS = new Set([
  "tempmail.com", "10minutemail.com", "mailinator.com", "guerrillamail.com",
  "yopmail.com", "trashmail.com", "fakeinbox.com", "sharklasers.com", "example.com", "test.com"
]);
const TYPO_DOMAIN_MAP = {
  "gmial.com": "gmail.com", "gmal.com": "gmail.com", "gamil.com": "gmail.com",
  "gmail.co": "gmail.com", "gmail.con": "gmail.com", "gnail.com": "gmail.com",
  "yaho.com": "yahoo.com", "yahoo.con": "yahoo.com", "outlok.com": "outlook.com", "hotmal.com": "hotmail.com"
};

function validateStrictEmail(rawEmail) {
  const email = String(rawEmail || "").trim().toLowerCase();
  const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!re.test(email)) return { ok: false, msg: "Please enter a valid Email ID (e.g. yourname@gmail.com)." };
  const parts = email.split("@");
  const domain = parts[1] || "";
  if (TYPO_DOMAIN_MAP[domain]) {
    return { ok: false, suggestion: `${parts[0]}@${TYPO_DOMAIN_MAP[domain]}`, msg: `Typo detected! Did you mean ${parts[0]}@${TYPO_DOMAIN_MAP[domain]}?` };
  }
  if (BLOCKED_TEMP_DOMAINS.has(domain)) {
    return { ok: false, msg: "Temporary/disposable email domains are not allowed. Use your real Gmail/Email ID." };
  }
  return { ok: true, email };
}

function checkEmailTypoSuggestion(val) {
  const wrap = document.getElementById("auth-email-suggestion");
  const txt = document.getElementById("auth-email-suggestion-text");
  if (!wrap || !txt) return;
  const res = validateStrictEmail(val);
  if (res.suggestion) {
    pendingEmailFix = res.suggestion;
    txt.textContent = `Did you mean ${res.suggestion}?`;
    wrap.classList.remove("hidden");
  } else {
    pendingEmailFix = "";
    wrap.classList.add("hidden");
  }
}

function applyEmailTypoFix() {
  if (!pendingEmailFix) return;
  const inp = document.getElementById("auth-email");
  if (inp) inp.value = pendingEmailFix;
  pendingEmailFix = "";
  const wrap = document.getElementById("auth-email-suggestion");
  if (wrap) wrap.classList.add("hidden");
}

function toggleAuthPasswordVisibility() {
  const passEl = document.getElementById("auth-pass");
  const btn = document.getElementById("auth-pass-eye-btn");
  if (!passEl || !btn) return;
  const isHidden = passEl.type === "password";
  passEl.type = isHidden ? "text" : "password";
  btn.textContent = isHidden ? "🙈" : "👁️";
}

function openAuthModal(mode = "login") {
  switchAuthMode(mode);
  const err = document.getElementById("auth-error-box");
  const info = document.getElementById("auth-info-box");
  if (err) err.classList.add("hidden");
  if (info) info.classList.add("hidden");
  const m = document.getElementById("auth-modal");
  m.classList.remove("hidden");
  m.classList.add("flex");
}

function closeAuthModal(keepPending = false) {
  if (!keepPending) pendingActionAfterLogin = null;
  const m = document.getElementById("auth-modal");
  m.classList.add("hidden");
  m.classList.remove("flex");
}

function switchAuthMode(mode) {
  authMode = mode;
  const isReg = mode === "register";
  document.getElementById("auth-register-fields").classList.toggle("hidden", !isReg);
  document.getElementById("auth-tab-login").className = !isReg
    ? "bg-sky-600 text-white font-black text-xs py-2.5 rounded-xl"
    : "text-slate-700 font-bold text-xs py-2.5 rounded-xl";
  document.getElementById("auth-tab-register").className = isReg
    ? "bg-sky-600 text-white font-black text-xs py-2.5 rounded-xl"
    : "text-slate-700 font-bold text-xs py-2.5 rounded-xl";
  document.getElementById("auth-submit-btn").textContent = isReg ? "Create Account & Continue →" : "Login Now →";
}

function mergeUserRecords(baseRec = {}, incomingRec = {}) {
  const mergedUnlocks = { ...(baseRec.unlocks || {}) };
  Object.entries(incomingRec.unlocks || {}).forEach(([k, v]) => {
    mergedUnlocks[k] = Math.max(Number(mergedUnlocks[k] || 0), Number(v || 0));
  });
  const mergedHistory = { ...(baseRec.setHistory || {}), ...(incomingRec.setHistory || {}) };
  const mergedDevices = { ...(baseRec.devices || {}) };
  Object.entries(incomingRec.devices || {}).forEach(([did, d]) => {
    if (!d || typeof d !== "object") return;
    const prev = mergedDevices[did] || {};
    mergedDevices[did] = {
      ...prev,
      ...d,
      firstLoginAt: (prev.firstLoginAt && d.firstLoginAt) ? Math.min(prev.firstLoginAt, d.firstLoginAt) : (prev.firstLoginAt || d.firstLoginAt || 0),
      lastLoginAt: Math.max(Number(prev.lastLoginAt || 0), Number(d.lastLoginAt || 0)),
      loginCount: Math.max(Number(prev.loginCount || 0), Number(d.loginCount || 0))
    };
  });
  return {
    ...baseRec,
    ...incomingRec,
    unlocks: mergedUnlocks,
    setHistory: mergedHistory,
    devices: mergedDevices,
    lastLoginAt: Math.max(Number(baseRec.lastLoginAt || 0), Number(incomingRec.lastLoginAt || 0)),
    loginCount: Math.max(Number(baseRec.loginCount || 0), Number(incomingRec.loginCount || 0))
  };
}

function saveSessionToMemory() {
  if (!currentUser) return;
  try {
    sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(currentUser));
    localStorage.setItem(LOCAL_USER_BACKUP_KEY, JSON.stringify(currentUser));
    window.name = "RKS_SESS:" + JSON.stringify({ email: currentUser.email, name: currentUser.name, isAdmin: !!currentUser.isAdmin });
  } catch {}
}

function restoreSessionFromMemory() {
  let restored = null;
  try {
    const s = sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (s) restored = JSON.parse(s);
  } catch {}
  if (!restored) {
    try {
      const l = localStorage.getItem(LOCAL_USER_BACKUP_KEY);
      if (l) restored = JSON.parse(l);
    } catch {}
  }
  if (!restored && window.name && window.name.startsWith("RKS_SESS:")) {
    try { restored = JSON.parse(window.name.slice(9)); } catch {}
  }
  if (restored && restored.email) {
    const em = restored.email.toLowerCase();
    const storedRec = allUsersMap[em] || {};
    currentUser = mergeUserRecords(storedRec, restored);
    currentUser.isAdmin = em === ADMIN_EMAIL.toLowerCase();
    setHistoryMap = { ...(currentUser.setHistory || {}) };
    updateUserNavUI();
    if (currentUser.isAdmin) {
      startAdminLivePolling();
      checkAdminLivePayments();
    }
  }
}

function updateUserNavUI() {
  const loginBtn = document.getElementById("nav-login-btn");
  const userPill = document.getElementById("nav-user-pill");
  const adminBtn = document.getElementById("nav-admin-btn");
  const founderUpload = document.getElementById("founder-photo-upload-wrap");
  const dashCount = document.getElementById("dashboard-unlocked-count");

  if (currentUser) {
    loginBtn.classList.add("hidden");
    userPill.classList.remove("hidden");
    userPill.classList.add("flex");
    document.getElementById("nav-user-name").textContent = currentUser.name || currentUser.email;
    document.getElementById("nav-user-role").textContent = currentUser.isAdmin ? "ADMIN" : "STUDENT";
    adminBtn.classList.toggle("hidden", !currentUser.isAdmin);
    if (founderUpload) founderUpload.classList.toggle("hidden", !currentUser.isAdmin);
    if (dashCount) {
      const activeCount = Object.values(currentUser.unlocks || {}).filter(exp => Number(exp) > Date.now()).length;
      dashCount.textContent = currentUser.isAdmin ? "👑 Admin Full Access" : (activeCount > 0 ? `🔓 ${activeCount} Active Plan(s)` : "✅ Logged In • Set 1 FREE");
    }
  } else {
    loginBtn.classList.remove("hidden");
    userPill.classList.add("hidden");
    userPill.classList.remove("flex");
    adminBtn.classList.add("hidden");
    if (founderUpload) founderUpload.classList.add("hidden");
    if (dashCount) dashCount.textContent = "Login • Set 1 FREE";
  }
}

function logoutUser() {
  currentUser = null;
  setHistoryMap = {};
  pendingActionAfterLogin = null;
  if (adminPollTimer) { clearInterval(adminPollTimer); adminPollTimer = null; }
  try {
    sessionStorage.removeItem(SESSION_STORAGE_KEY);
    localStorage.removeItem(LOCAL_USER_BACKUP_KEY);
    window.name = "";
  } catch {}
  ["chse-syllabus-modal", "pdf-reader-modal", "payment-modal", "admin-pdf-upload-modal", "live-payment-popup"].forEach(id => {
    const el = document.getElementById(id);
    if (el) { el.classList.add("hidden"); el.classList.remove("flex"); }
  });
  const frame = document.getElementById("pdf-reader-frame");
  if (frame) frame.src = "";
  const aiDrawer = document.getElementById("ai-drawer");
  if (aiDrawer) { aiDrawer.classList.add("hidden"); aiDrawer.classList.remove("flex"); }
  clearAIChat();
  updateUserNavUI();
  checkAdminLivePayments();
  goHome();
  showToast("Logged out safely.", "👋");
}

async function handleAuthSubmit(ev) {
  ev.preventDefault();
  const errBox = document.getElementById("auth-error-box");
  const infoBox = document.getElementById("auth-info-box");
  errBox.classList.add("hidden");
  infoBox.classList.add("hidden");

  const rawEmail = (document.getElementById("auth-email").value || "").trim().toLowerCase();
  const pass = (document.getElementById("auth-pass").value || "").trim();
  const nameVal = (document.getElementById("auth-name").value || "").trim();

  const check = validateStrictEmail(rawEmail);
  if (!check.ok) {
    errBox.textContent = check.msg;
    errBox.classList.remove("hidden");
    return;
  }
  const email = check.email;

  // Cooldown check
  const failRec = failedLoginAttempts[email];
  if (failRec && failRec.until > Date.now()) {
    const secs = Math.ceil((failRec.until - Date.now()) / 1000);
    errBox.textContent = `Too many failed attempts. Please wait ${secs}s and try again.`;
    errBox.classList.remove("hidden");
    return;
  }

  // Admin login check
  if (email === ADMIN_EMAIL.toLowerCase()) {
    if (pass !== ADMIN_PASS) {
      const cnt = ((failRec && failRec.count) || 0) + 1;
      failedLoginAttempts[email] = { count: cnt, until: cnt >= 5 ? Date.now() + 30000 : 0 };
      errBox.textContent = "Incorrect Admin password!";
      errBox.classList.remove("hidden");
      return;
    }
    delete failedLoginAttempts[email];
    const adminResume = pendingActionAfterLogin;
    pendingActionAfterLogin = null;
    const admDev = await collectDeviceInfo();
    currentUser = { email, name: "Rakesh Kumar Sahu", isAdmin: true, unlocks: {}, setHistory: {}, devices: {} };
    await recordUserLoginEvent(currentUser, "login", admDev);
    saveSessionToMemory();
    updateUserNavUI();
    closeAuthModal(true);
    startAdminLivePolling();
    await refreshPaymentsFromCloud(false);
    await refreshAdminLoginLogs(false);
    checkAdminLivePayments();
    showToast("Welcome back, Rakesh Sir (Admin)!", "🛡️");
    if (typeof adminResume === "function") adminResume();
    return;
  }

  // Fetch latest user record from cloud if available
  let existingRec = allUsersMap[email] || null;
  if (isCloudReady && db && window._FB_SDK) {
    try {
      const snap = await window._FB_SDK.getDoc(cloudDocRef("users", email));
      if (snap.exists()) {
        existingRec = mergeUserRecords(existingRec || {}, snap.data());
        allUsersMap[email] = existingRec;
      }
    } catch {}
  }

  if (authMode === "login") {
    if (!existingRec || !existingRec.password) {
      switchAuthMode("register");
      infoBox.textContent = "Account not found for this email. Please enter your Full Name to create your new account!";
      infoBox.classList.remove("hidden");
      return;
    }
    if (existingRec.password !== pass) {
      const cnt = ((failRec && failRec.count) || 0) + 1;
      failedLoginAttempts[email] = { count: cnt, until: cnt >= 5 ? Date.now() + 30000 : 0 };
      errBox.textContent = "Incorrect password! Please try again.";
      errBox.classList.remove("hidden");
      return;
    }
    delete failedLoginAttempts[email];
    const loginResume = pendingActionAfterLogin;
    pendingActionAfterLogin = null;
    const stuDev = await collectDeviceInfo();
    currentUser = mergeUserRecords(existingRec, { email, isAdmin: false });
    await recordUserLoginEvent(currentUser, "login", stuDev);
    allUsersMap[email] = currentUser;
    persistLocalPaymentsAndNotifs();
    setHistoryMap = { ...(currentUser.setHistory || {}) };
    saveSessionToMemory();
    updateUserNavUI();
    closeAuthModal(true);
    showToast(`Welcome back, ${currentUser.name || email}!`, "✅");
    if (typeof loginResume === "function") loginResume();
    return;
  }

  // Register mode
  if (!nameVal) {
    errBox.textContent = "Please enter your Full Name.";
    errBox.classList.remove("hidden");
    return;
  }
  if (pass.length < 6) {
    errBox.textContent = "Password must be at least 6 characters long.";
    errBox.classList.remove("hidden");
    return;
  }
  if (existingRec && existingRec.password) {
    switchAuthMode("login");
    errBox.textContent = "An account already exists with this email. Please Login with your password.";
    errBox.classList.remove("hidden");
    return;
  }

  const signupResume = pendingActionAfterLogin;
  pendingActionAfterLogin = null;
  const regDev = await collectDeviceInfo();
  const newUser = mergeUserRecords(existingRec || {}, {
    email,
    name: nameVal,
    password: pass,
    isAdmin: false,
    createdAt: Date.now(),
    unlocks: (existingRec && existingRec.unlocks) || {},
    setHistory: (existingRec && existingRec.setHistory) || {},
    devices: (existingRec && existingRec.devices) || {}
  });
  await recordUserLoginEvent(newUser, "signup", regDev);
  allUsersMap[email] = newUser;
  persistLocalPaymentsAndNotifs();

  if (isCloudReady && db && window._FB_SDK) {
    try {
      await window._FB_SDK.setDoc(cloudDocRef("users", email), newUser, { merge: true });
    } catch {}
    try {
      if (auth && window._FB_SDK.createUserWithEmailAndPassword) {
        const cred = await window._FB_SDK.createUserWithEmailAndPassword(auth, email, pass);
        if (cred && cred.user && window._FB_SDK.sendEmailVerification) {
          await window._FB_SDK.sendEmailVerification(cred.user);
        }
      }
    } catch {}
  }

  currentUser = newUser;
  setHistoryMap = { ...(currentUser.setHistory || {}) };
  saveSessionToMemory();
  updateUserNavUI();
  closeAuthModal(true);
  showToast(`Account created! Welcome, ${nameVal}!`, "🎉");
  if (typeof signupResume === "function") signupResume();
}

// 8. ACCESS / SUBSCRIPTION CHECKS
function hasValidPlan(planKey) {
  if (!currentUser) return false;
  if (currentUser.isAdmin) return true;
  const unlocks = currentUser.unlocks || {};
  return Number(unlocks[planKey] || 0) > Date.now();
}

function isUnitUnlocked(paperKey, unitIndex) {
  if (!currentUser) return false;
  if (currentUser.isAdmin) return true;
  if (hasValidPlan(`unit_${paperKey}_${unitIndex}`)) return true;
  if (paperKey === "paper1" && (hasValidPlan("paper1_1m") || hasValidPlan("combo_1m") || hasValidPlan("combo_2m") || hasValidPlan("combo_6m") || hasValidPlan("combo_life"))) return true;
  if (paperKey.startsWith("paper2_") && (hasValidPlan("paper2_1m") || hasValidPlan(`${paperKey}_1m`) || hasValidPlan("combo_1m") || hasValidPlan("combo_2m") || hasValidPlan("combo_6m") || hasValidPlan("combo_life"))) return true;
  if (paperKey.startsWith("pg_") && (hasValidPlan("pg_1m") || hasValidPlan("pg_6m") || hasValidPlan("pg_1y") || hasValidPlan("pg_life"))) return true;
  if (paperKey === "bed_odisha" && (hasValidPlan("bed_1m") || hasValidPlan("bed_6m") || hasValidPlan("bed_1y"))) return true;
  return false;
}

function isPlus3Unlocked() {
  if (!currentUser) return false;
  if (currentUser.isAdmin) return true;
  return hasValidPlan("plus3_1m") || hasValidPlan("plus3_6m") || hasValidPlan("plus3_1y") || hasValidPlan("plus3_life");
}

// 9. MULTI-PART JSON QUESTION LOADER
function getUnitAllQuestions(paperKey, unitIndex) {
  const key = `${paperKey}_u${unitIndex + 1}`;
  const base = (BASE_QBANK[paperKey] && BASE_QBANK[paperKey][unitIndex]) || [];
  const ext = externalQBank[key] || [];
  const cust = customQBank[key] || [];
  const seen = new Set();
  const merged = [];
  [...ext, ...cust, ...base].forEach(item => {
    if (!item || !item.q) return;
    const norm = String(item.q).trim().toLowerCase();
    if (!norm || seen.has(norm)) return;
    seen.add(norm);
    merged.push(item);
  });
  return merged;
}

async function loadExternalUnitJson(paperKey, unitIndex, force = false) {
  const unitNum = unitIndex + 1;
  const cacheKey = `${paperKey}_u${unitNum}`;
  if (!force && externalLoadedKeys.has(cacheKey)) return externalQBank[cacheKey] || [];
  const urls = [`questions/${paperKey}_u${unitNum}.json`];
  for (let p = 2; p <= 15; p++) urls.push(`questions/${paperKey}_u${unitNum}_part${p}.json`);

  const collected = [];
  const seen = new Set();
  await Promise.all(urls.map(async (u) => {
    try {
      const resp = await fetch(u + "?v=" + Math.floor(Date.now() / 60000));
      if (!resp.ok) return;
      const data = await resp.json();
      if (data && data.sets && typeof data.sets === "object") {
        Object.keys(data.sets).sort((a, b) => Number(a) - Number(b)).forEach(sk => {
          const arr = data.sets[sk];
          if (Array.isArray(arr)) {
            arr.forEach(qObj => {
              if (qObj && qObj.q) {
                const norm = String(qObj.q).trim().toLowerCase();
                if (!seen.has(norm)) { seen.add(norm); collected.push(qObj); }
              }
            });
          }
        });
      } else if (Array.isArray(data)) {
        data.forEach(qObj => {
          if (qObj && qObj.q) {
            const norm = String(qObj.q).trim().toLowerCase();
            if (!seen.has(norm)) { seen.add(norm); collected.push(qObj); }
          }
        });
      }
    } catch {}
  }));
  externalQBank[cacheKey] = collected;
  externalLoadedKeys.add(cacheKey);
  return collected;
}

// 10. PAPER HUBS, UNIT SETS & QUIZ ENGINE
function openPaperHub(paperKey) {
  if (!requireLogin("Please Login first to access UGC NET courses!", () => openPaperHub(paperKey))) return;
  activePaperKey = paperKey;
  if (paperKey.startsWith("pg_")) { openPgHub(paperKey); return; }
  if (paperKey === "bed_odisha") { openBedHub(); return; }
  const meta = PAPER_META[paperKey] || { badge: "COURSE", title: paperKey, fullPlan: "paper1_1m" };
  document.getElementById("hub-paper-badge").textContent = meta.badge;
  document.getElementById("hub-paper-title").textContent = meta.title;
  const unlockBtn = document.getElementById("hub-unlock-paper-btn");
  if (unlockBtn) {
    unlockBtn.onclick = () => openPaymentModal(meta.fullPlan, paperKey);
  }
  const units = PAPER_UNITS[paperKey] || [];
  document.getElementById("hub-units-grid").innerHTML = units.map((u, idx) => {
    const unlocked = isUnitUnlocked(paperKey, idx);
    return `
      <div onclick="openUnitSets('${paperKey}', ${idx})" class="card-3d cursor-pointer rounded-3xl p-5 flex flex-col justify-between gap-3">
        <div class="space-y-1.5">
          <div class="flex items-center justify-between gap-2">
            <span class="bg-sky-100 text-sky-900 text-[10px] font-black px-2.5 py-0.5 rounded-full">UNIT ${idx + 1}</span>
            <span class="${unlocked ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-900'} text-[10px] font-black px-2.5 py-0.5 rounded-full">${unlocked ? '🔓 Unlocked' : '🔒 ₹15 / Month'}</span>
          </div>
          <h3 class="text-sm sm:text-base font-black text-slate-900">${escapeHtml(u.title)}</h3>
          <p class="text-xs text-slate-600">${escapeHtml(u.desc)}</p>
        </div>
        <div class="flex items-center justify-between pt-2 border-t border-sky-100 text-xs font-extrabold text-sky-700">
          <span>50 Practice Sets</span>
          <span>Open &rarr;</span>
        </div>
      </div>
    `;
  }).join("");
  showView("view-paper-hub");
}

function backToPaperHub() {
  if (activePaperKey.startsWith("pg_")) openPgHub(activePaperKey);
  else if (activePaperKey === "bed_odisha") openBedHub();
  else openPaperHub(activePaperKey);
}

async function openUnitSets(paperKey, unitIndex) {
  if (!requireLogin("Please Login first to view Practice Sets & PDFs!", () => openUnitSets(paperKey, unitIndex))) return;
  activePaperKey = paperKey;
  activeUnitIndex = unitIndex;
  const u = (PAPER_UNITS[paperKey] || [])[unitIndex] || { title: `Unit ${unitIndex + 1}` };
  document.getElementById("sets-unit-title").textContent = u.title;
  const unlocked = isUnitUnlocked(paperKey, unitIndex);
  const unlockBtn = document.getElementById("sets-unlock-unit-btn");
  if (unlockBtn) {
    unlockBtn.classList.toggle("hidden", unlocked);
    unlockBtn.textContent = "🔓 ₹15 / Month";
    unlockBtn.onclick = () => openPaymentModal("unit", paperKey, unitIndex);
  }

  showView("view-unit-sets");
  document.getElementById("sets-grid").innerHTML = '<div class="col-span-full text-center text-xs font-bold text-slate-500 py-8">⏳ Loading practice sets...</div>';
  await loadExternalUnitJson(paperKey, unitIndex);

  const allQs = getUnitAllQuestions(paperKey, unitIndex);
  let html = "";
  for (let s = 1; s <= SETS_PER_UNIT; s++) {
    const isFree = s === 1;
    const canOpen = isFree || unlocked;
    const histKey = `${paperKey}_u${unitIndex + 1}_s${s}`;
    const hist = setHistoryMap[histKey];
    const hasQs = allQs.length >= (s - 1) * 10 + 1;
    html += `
      <button onclick="startQuizSet(${s})" class="card-3d text-left rounded-2xl p-3.5 flex flex-col justify-between gap-2 ${canOpen ? 'border-sky-200' : 'opacity-90 border-amber-200'}">
        <div class="flex items-center justify-between">
          <span class="text-xs font-black text-slate-900">Set ${s}</span>
          <span class="text-xs">${hist ? '✅' : (isFree ? '🆓' : (unlocked ? '🔓' : '🔒'))}</span>
        </div>
        <div class="text-[10px] font-bold ${hist ? 'text-emerald-700' : (canOpen ? 'text-sky-700' : 'text-amber-800')}">
          ${hist ? `Score: ${hist.score}/${hist.total}` : (isFree ? 'FREE (Login)' : (unlocked ? (hasQs ? 'Ready' : 'Coming Soon') : '₹15 / Month'))}
        </div>
      </button>
    `;
  }
  document.getElementById("sets-grid").innerHTML = html;
  renderUnitPdfsSection(paperKey, unitIndex);
}

function startQuizSet(setNum) {
  if (!requireLogin("Please Login first to attempt any Practice Set (Set 1 FREE)!", () => startQuizSet(setNum))) return;
  const unlocked = isUnitUnlocked(activePaperKey, activeUnitIndex);
  if (setNum > 1 && !unlocked) {
    openPaymentModal("unit", activePaperKey, activeUnitIndex);
    return;
  }
  const histKey = `${activePaperKey}_u${activeUnitIndex + 1}_s${setNum}`;
  if (setHistoryMap[histKey]) {
    activeSetNumber = setNum;
    renderQuizResult(setHistoryMap[histKey]);
    return;
  }
  const allQs = getUnitAllQuestions(activePaperKey, activeUnitIndex);
  const start = (setNum - 1) * 10;
  const slice = allQs.slice(start, start + 10);
  if (!slice.length) {
    showToast(`Set ${setNum} questions are being updated. Try earlier sets!`, "ℹ️");
    return;
  }
  activeSetNumber = setNum;
  quizState = {
    questions: slice,
    answers: new Array(slice.length).fill(-1),
    currentIdx: 0,
    timerSec: slice.length * 60,
    timerId: null
  };
  const meta = PAPER_META[activePaperKey] || { title: activePaperKey };
  document.getElementById("quiz-header-meta").textContent = `${meta.title} • Unit ${activeUnitIndex + 1} • Set ${setNum}`;
  document.getElementById("quiz-header-title").textContent = `Practice Set ${setNum}`;
  renderQuizQuestion();
  showView("view-quiz");
  try {
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    const sel = window.getSelection && window.getSelection();
    if (sel && sel.removeAllRanges) sel.removeAllRanges();
  } catch {}
  if (quizState.timerId) clearInterval(quizState.timerId);
  quizState.timerId = setInterval(() => {
    quizState.timerSec--;
    const m = String(Math.max(0, Math.floor(quizState.timerSec / 60))).padStart(2, "0");
    const s = String(Math.max(0, quizState.timerSec % 60)).padStart(2, "0");
    const el = document.getElementById("quiz-timer");
    if (el) el.textContent = `${m}:${s}`;
    if (quizState.timerSec <= 0) submitQuiz(true);
  }, 1000);
}

function renderQuizQuestion() {
  const idx = quizState.currentIdx;
  const qObj = quizState.questions[idx];
  if (!qObj) return;
  document.getElementById("quiz-q-counter").textContent = `Question ${idx + 1} of ${quizState.questions.length}`;
  document.getElementById("quiz-q-tag").textContent = qObj.tag || "NTA Pattern";
  const pBox = document.getElementById("quiz-passage-box");
  if (qObj.passage) {
    document.getElementById("quiz-passage-title").textContent = qObj.passageTitle || "📖 Reading Passage";
    document.getElementById("quiz-passage-text").innerHTML = escapeHtml(qObj.passage).replace(/\n/g, "<br>");
    pBox.classList.remove("hidden");
  } else {
    pBox.classList.add("hidden");
  }
  document.getElementById("quiz-q-text").innerHTML = escapeHtml(qObj.q).replace(/\n/g, "<br>");
  const chosen = Number.isInteger(quizState.answers[idx]) ? quizState.answers[idx] : -1;
  document.getElementById("quiz-options").innerHTML = (qObj.opts || []).map((opt, oi) => `
    <button type="button" onclick="this.blur(); selectQuizOption(${oi})" class="quiz-opt-btn text-xs sm:text-sm font-semibold ${chosen === oi ? 'is-selected' : ''}">
      <span class="quiz-opt-badge">${String.fromCharCode(65 + oi)}</span>
      <span class="flex-1 break-words">${escapeHtml(opt)}</span>
      <span class="quiz-opt-check" aria-hidden="true">✓</span>
    </button>
  `).join("");

  try {
    const sel = window.getSelection && window.getSelection();
    if (sel && sel.removeAllRanges) sel.removeAllRanges();
    const quizSection = document.getElementById("view-quiz");
    if (document.activeElement && document.activeElement.blur && quizSection && quizSection.contains(document.activeElement)) {
      document.activeElement.blur();
    }
  } catch {}

  const totalQ = quizState.questions.length;
  const isFirst = idx === 0;
  const isLast = idx >= totalQ - 1;
  const prevBtn = document.getElementById("quiz-prev-btn");
  const nextBtn = document.getElementById("quiz-next-btn");
  const submitBtn = document.getElementById("quiz-submit-btn");
  if (prevBtn) {
    prevBtn.disabled = isFirst;
    prevBtn.classList.toggle("opacity-45", isFirst);
    prevBtn.classList.toggle("cursor-not-allowed", isFirst);
  }
  if (nextBtn) nextBtn.classList.toggle("hidden", isLast);
  if (submitBtn) submitBtn.classList.toggle("hidden", !isLast);
  const ansCount = quizState.answers.filter(a => Number.isInteger(a) && a >= 0).length;
  const progEl = document.getElementById("quiz-progress-note");
  if (progEl) {
    progEl.textContent = isLast
      ? `Answered: ${ansCount} / ${totalQ} • Set complete! Neeche Submit Test par click karein.`
      : `Answered: ${ansCount} / ${totalQ}`;
  }

  document.getElementById("quiz-palette").innerHTML = quizState.questions.map((_, i) => `
    <button type="button" onclick="this.blur(); jumpQuizQ(${i})" class="h-9 rounded-xl font-black text-xs border ${i === idx ? 'bg-sky-600 text-white border-sky-700' : (quizState.answers[i] >= 0 ? 'bg-emerald-100 text-emerald-800 border-emerald-300' : 'bg-white text-slate-700 border-slate-200')}">${i + 1}</button>
  `).join("");
}

function selectQuizOption(oi) {
  quizState.answers[quizState.currentIdx] = oi;
  renderQuizQuestion();
}
function jumpQuizQ(i) { quizState.currentIdx = i; renderQuizQuestion(); }
function prevQuizQ() { if (quizState.currentIdx > 0) { quizState.currentIdx--; renderQuizQuestion(); } }
function nextQuizQ() { if (quizState.currentIdx < quizState.questions.length - 1) { quizState.currentIdx++; renderQuizQuestion(); } }

async function submitQuiz(auto = false) {
  if (quizState.timerId) { clearInterval(quizState.timerId); quizState.timerId = null; }
  let score = 0;
  quizState.questions.forEach((q, i) => { if (quizState.answers[i] === q.ans) score++; });
  const total = quizState.questions.length;
  const histObj = {
    paperKey: activePaperKey,
    unitIndex: activeUnitIndex,
    setNum: activeSetNumber,
    score,
    total,
    answers: [...quizState.answers],
    questions: quizState.questions,
    completedAt: Date.now()
  };
  const histKey = `${activePaperKey}_u${activeUnitIndex + 1}_s${activeSetNumber}`;
  setHistoryMap[histKey] = histObj;
  if (currentUser) {
    currentUser.setHistory = { ...(currentUser.setHistory || {}), [histKey]: histObj };
    allUsersMap[currentUser.email.toLowerCase()] = currentUser;
    saveSessionToMemory();
    persistLocalPaymentsAndNotifs();
    if (isCloudReady && db && window._FB_SDK && !currentUser.isAdmin) {
      try { await window._FB_SDK.setDoc(cloudDocRef("users", currentUser.email.toLowerCase()), currentUser, { merge: true }); } catch {}
    }
  }
  renderQuizResult(histObj);
  showToast(auto ? "Time up! Test auto-submitted." : "Test submitted & permanently saved!", "🏆");
}

function renderQuizResult(hist) {
  const acc = hist.total ? Math.round((hist.score / hist.total) * 100) : 0;
  document.getElementById("res-title").textContent = `Set ${hist.setNum} Result`;
  document.getElementById("res-meta-date").textContent = `Completed: ${new Date(hist.completedAt || Date.now()).toLocaleString()}`;
  document.getElementById("res-score").textContent = `${hist.score} / ${hist.total}`;
  document.getElementById("res-acc").textContent = `${acc}%`;
  document.getElementById("res-review-list").innerHTML = (hist.questions || []).map((q, i) => {
    const userAns = hist.answers ? hist.answers[i] : -1;
    const ok = userAns === q.ans;
    return `
      <div class="glass-water rounded-2xl p-4 space-y-2 border-l-4 ${ok ? 'border-emerald-500' : 'border-rose-500'}">
        <div class="text-xs sm:text-sm font-black text-slate-900">Q${i + 1}. ${escapeHtml(q.q)}</div>
        <div class="text-xs font-bold ${ok ? 'text-emerald-700' : 'text-rose-700'}">Your Answer: ${userAns >= 0 && q.opts[userAns] ? escapeHtml(q.opts[userAns]) : 'Not Attempted'}</div>
        <div class="text-xs font-extrabold text-emerald-800">Correct Answer: ${q.opts[q.ans] ? escapeHtml(q.opts[q.ans]) : ''}</div>
      </div>
    `;
  }).join("");
  showView("view-result");
}

// 11. +2 ARTS, +3, PG CPET & B.ED HUBS
function openPlus2Hub() {
  if (!requireLogin("Please Login first to access CHSE +2 Arts (FREE)!", () => openPlus2Hub())) return;
  selectPlus2Year(activePlus2Year);
  showView("view-plus2-hub");
}

function selectPlus2Year(yr) {
  if (!requireLogin("Please Login first to access CHSE +2 Arts!", () => selectPlus2Year(yr))) return;
  activePlus2Year = yr;
  document.getElementById("plus2-card-y1").classList.toggle("border-sky-500", yr === "year1");
  document.getElementById("plus2-card-y2").classList.toggle("border-emerald-500", yr === "year2");
  document.getElementById("plus2-selected-year-heading").textContent = yr === "year1" ? "📘 +2 1st Year Arts" : "📗 +2 2nd Year Arts (Board)";
  const list = CHSE_PLUS2_DATA[yr] || [];
  document.getElementById("chse-subjects-grid").innerHTML = list.map(s => `
    <div onclick="openChseSubjectModal('${yr}', '${s.id}')" class="card-3d cursor-pointer rounded-2xl p-4 space-y-2">
      <div class="text-2xl">${s.icon}</div>
      <div class="text-sm font-black text-slate-900">${escapeHtml(s.name)}</div>
      <div class="text-[11px] font-bold text-sky-700">Books, Syllabus, Q&amp;A &amp; PDFs &rarr;</div>
    </div>
  `).join("");
}

let activeChseModalCtx = { yr: "", subjId: "" };
function openChseSubjectModal(yr, subjId) {
  if (!requireLogin("Please Login first to view Books, Q&A & PDFs!", () => openChseSubjectModal(yr, subjId))) return;
  activeChseModalCtx = { yr, subjId };
  const subj = (CHSE_PLUS2_DATA[yr] || []).find(x => x.id === subjId);
  if (!subj) return;
  const isAdm = currentUser && currentUser.isAdmin;
  const units = subj.units || [];

  const unitsHtml = units.map((u, uIdx) => {
    const unitKey = `${subjId}_u${uIdx + 1}`;
    const uPdfs = (courseCloudContent[unitKey] && courseCloudContent[unitKey].pdfs) || [];
    const topicsHtml = (u.topics || []).map((tName, tIdx) => {
      const topicKey = `${subjId}_u${uIdx + 1}_t${tIdx + 1}`;
      const tPdfs = (courseCloudContent[topicKey] && courseCloudContent[topicKey].pdfs) || [];
      return `
        <div class="bg-white border border-slate-200 rounded-xl p-3 space-y-2">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="text-xs font-extrabold text-slate-900">📌 ${escapeHtml(tName)}</div>
            <div class="flex items-center gap-1.5">
              ${isAdm ? `<button type="button" onclick="openUniversalPdfUpload('${escJsAttr(topicKey)}', '${escJsAttr(subj.name + " • " + u.title + " • " + tName)}')" class="btn-3d bg-emerald-600 text-white font-black text-[10px] px-2.5 py-1 rounded-lg">➕ PDF</button>` : ""}
            </div>
          </div>
          ${tPdfs.length ? `<div class="grid sm:grid-cols-2 gap-1.5">${buildPdfCardsHtml(topicKey, tPdfs)}</div>` : `<div class="text-[10px] text-slate-400">Is topic ka PDF abhi upload nahi hua hai.</div>`}
        </div>
      `;
    }).join("");

    return `
      <div class="bg-indigo-50/60 border border-indigo-200 rounded-2xl p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="text-xs sm:text-sm font-black text-indigo-950">${escapeHtml(u.title)}</div>
          ${isAdm ? `<button type="button" onclick="openUniversalPdfUpload('${escJsAttr(unitKey)}', '${escJsAttr(subj.name + " • " + u.title)}')" class="btn-3d bg-indigo-600 text-white font-black text-[10px] px-2.5 py-1 rounded-lg">➕ Unit PDF</button>` : ""}
        </div>
        ${uPdfs.length ? `<div class="grid sm:grid-cols-2 gap-2">${buildPdfCardsHtml(unitKey, uPdfs)}</div>` : ""}
        <div class="space-y-2">${topicsHtml}</div>
      </div>
    `;
  }).join("");

  const extraP2 = plus2CloudContent[subjId] || { qas: [], pdfs: [] };
  const extraUni = courseCloudContent[subjId] || { notes: [], pdfs: [] };
  const mergedPdfs = [...(extraUni.pdfs || []), ...(extraP2.pdfs || [])];

  document.getElementById("chse-modal-badge").textContent = yr === "year1" ? "CHSE +2 1ST YEAR (ODIA)" : "CHSE +2 2ND YEAR BOARD (ODIA)";
  document.getElementById("chse-modal-title").textContent = subj.name;
  document.getElementById("chse-modal-body").innerHTML = `
    <div class="bg-sky-50 rounded-2xl p-3.5 space-y-1"><div class="text-xs font-black text-sky-900">📚 Official CHSE Books</div><ul class="list-disc pl-5 text-xs text-slate-700">${subj.books.map(b => `<li>${escapeHtml(b)}</li>`).join("")}</ul></div>
    <div class="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-3.5 space-y-2">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="text-xs font-black text-emerald-900">📄 Full Book / Subject PDFs (${mergedPdfs.length})</div>
        ${isAdm ? `<button type="button" onclick="openUniversalPdfUpload('${escJsAttr(subjId)}', '${escJsAttr(subj.name)}')" class="btn-3d bg-emerald-600 text-white font-black text-[11px] px-3 py-1 rounded-xl">➕ Upload Subject PDF</button>` : ""}
      </div>
      <div class="grid sm:grid-cols-2 gap-2">${buildPdfCardsHtml(subjId, mergedPdfs)}</div>
    </div>
    <div class="space-y-3">${unitsHtml}</div>
    ${extraP2.qas && extraP2.qas.length ? `<div class="space-y-2"><div class="text-xs font-black text-slate-900">📝 Important Exam Q&amp;A</div>${extraP2.qas.map(item => `<div class="bg-white border border-slate-200 rounded-xl p-3 text-xs"><div class="font-black text-slate-900">${escapeHtml(item.q)}</div><div class="text-slate-700 mt-1">${escapeHtml(item.a)}</div></div>`).join("")}</div>` : ""}
  `;
  const m = document.getElementById("chse-syllabus-modal");
  m.classList.remove("hidden");
  m.classList.add("flex");
}

function closeChseSyllabusModal() {
  const m = document.getElementById("chse-syllabus-modal");
  m.classList.add("hidden");
  m.classList.remove("flex");
}

function openPlus3Hub() {
  if (!requireLogin("Please Login first to access +3 Graduation courses!", () => openPlus3Hub())) return;
  renderPlus3Hub();
  showView("view-plus3-hub");
}

function renderPlus3Hub() {
  const addBtn = document.getElementById("plus3-admin-add-unit-btn");
  if (addBtn) addBtn.classList.toggle("hidden", !(currentUser && currentUser.isAdmin));
  document.getElementById("plus3-subject-tabs").innerHTML = PLUS3_SUBJECTS.map(s => `
    <button onclick="activePlus3SubjId='${s.id}'; renderPlus3Hub();" class="px-3.5 py-2 rounded-xl text-xs font-black ${activePlus3SubjId === s.id ? 'bg-indigo-600 text-white shadow' : 'bg-white border border-sky-200 text-slate-700'}">${s.icon} ${s.name}</button>
  `).join("");
  document.getElementById("plus3-sem-tabs").innerHTML = [1, 2, 3, 4, 5, 6].map(n => `
    <button onclick="activePlus3Sem=${n}; renderPlus3Hub();" class="py-2 rounded-xl text-xs font-black ${activePlus3Sem === n ? 'bg-sky-600 text-white shadow' : 'bg-white border border-sky-200 text-slate-700'}">Sem ${n}</button>
  `).join("");
  const subj = PLUS3_SUBJECTS.find(s => s.id === activePlus3SubjId) || PLUS3_SUBJECTS[0];
  document.getElementById("plus3-sem-heading").textContent = `${subj.name} — Semester ${activePlus3Sem} Units`;
  const baseUnits = ["Unit 1: Core Foundations", "Unit 2: Classical & Historical Context", "Unit 3: Analytical Studies", "Unit 4: Contemporary Perspectives"];
  const customKey = `${activePlus3SubjId}_s${activePlus3Sem}`;
  const units = [...baseUnits, ...(plus3CustomUnits[customKey] || [])];
  const unlocked = isPlus3Unlocked();
  document.getElementById("plus3-units-grid").innerHTML = units.map((ut, idx) => `
    <div onclick="openPlus3UnitContent('${escJsAttr(customKey + '_u' + idx)}', '${escJsAttr(ut)}')" class="card-3d cursor-pointer rounded-2xl p-4 space-y-2">
      <div class="flex items-center justify-between"><span class="text-[10px] font-black text-indigo-700 uppercase">SEM ${activePlus3Sem}</span><span class="text-xs">${unlocked || idx === 0 ? '🔓' : '🔒'}</span></div>
      <div class="text-sm font-black text-slate-900">${escapeHtml(ut)}</div>
      <div class="text-[11px] font-bold text-sky-700">Notes, Q&amp;A &amp; PDFs &rarr;</div>
    </div>
  `).join("");
}

let activePlus3ModalCtx = { unitKey: "", title: "" };
function openPlus3UnitContent(unitKey, title) {
  if (!requireLogin("Please Login first to view +3 Unit Notes & PDFs!", () => openPlus3UnitContent(unitKey, title))) return;
  if (!isPlus3Unlocked() && !unitKey.endsWith("_u0")) {
    openPaymentModal("plus3_1m", "plus3");
    return;
  }
  activePlus3ModalCtx = { unitKey, title };
  const data = courseCloudContent[unitKey] || { notes: [], pdfs: [] };
  const isAdm = currentUser && currentUser.isAdmin;
  document.getElementById("chse-modal-badge").textContent = "+3 GRADUATION";
  document.getElementById("chse-modal-title").textContent = title;
  document.getElementById("chse-modal-body").innerHTML = `
    <div class="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 space-y-2.5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="text-xs font-black text-emerald-900">📄 Unit Study PDFs (${(data.pdfs || []).length})</div>
        ${isAdm ? `<button type="button" onclick="openUniversalPdfUpload('${escJsAttr(unitKey)}', '${escJsAttr(title)}')" class="btn-3d bg-emerald-600 text-white font-black text-[11px] px-3 py-1.5 rounded-xl">➕ Upload PDF (Admin)</button>` : ''}
      </div>
      <div class="grid sm:grid-cols-2 gap-2">${buildPdfCardsHtml(unitKey, data.pdfs || [])}</div>
    </div>
    ${data.notes && data.notes.length ? data.notes.map(n => `<div class="bg-sky-50 border border-sky-200 rounded-xl p-3 text-xs"><div class="font-black text-slate-900">${escapeHtml(n.q)}</div><div class="text-slate-700 mt-1">${escapeHtml(n.a)}</div></div>`).join("") : '<div class="text-xs text-slate-500">Notes for this unit will be uploaded soon by Rakesh Sir.</div>'}
  `;
  const m = document.getElementById("chse-syllabus-modal");
  m.classList.remove("hidden");
  m.classList.add("flex");
}

function renderPgDashboardCards() {
  const grid = document.getElementById("pg-subjects-grid");
  if (!grid) return;
  const pgList = [
    { key: "pg_odia", icon: "📗", title: "PG Odia (ଓଡ଼ିଆ)", desc: "6 Units • 50 Sets/Unit" },
    { key: "pg_polsci", icon: "⚖️", title: "PG Political Science", desc: "5 Units • 50 Sets/Unit" },
    { key: "pg_education", icon: "🎓", title: "PG Education", desc: "5 Units • 50 Sets/Unit" },
    { key: "pg_history", icon: "🏛️", title: "PG History", desc: "5 Units • 50 Sets/Unit" }
  ];
  grid.innerHTML = pgList.map(p => `
    <div onclick="openPgHub('${p.key}')" class="card-3d cursor-pointer rounded-2xl p-4 space-y-1.5">
      <div class="text-2xl">${p.icon}</div>
      <div class="text-sm font-black text-slate-900">${p.title}</div>
      <div class="text-xs text-slate-600">${p.desc}</div>
    </div>
  `).join("");
}

function openPgHub(paperKey) {
  if (!requireLogin("Please Login first to access PG Entrance (CPET)!", () => openPgHub(paperKey))) return;
  activePaperKey = paperKey;
  const meta = PAPER_META[paperKey] || { title: "PG Entrance" };
  document.getElementById("pg-hub-title").textContent = meta.title;
  const upBtn = document.getElementById("pg-admin-upload-btn");
  if (upBtn) upBtn.classList.toggle("hidden", !(currentUser && currentUser.isAdmin));
  const data = courseCloudContent[paperKey] || { notes: [], pdfs: [] };
  document.getElementById("pg-notes-pdf-box").innerHTML = `
    <div class="bg-sky-50 border border-sky-200 rounded-2xl p-4 text-xs space-y-2">
      <div class="font-black text-sky-900">📝 Study Notes (${data.notes.length})</div>
      ${data.notes.length ? data.notes.map(n => `<div><strong>${escapeHtml(n.q)}</strong><p class="text-slate-600">${escapeHtml(n.a)}</p></div>`).join("") : '<div class="text-slate-500">No notes uploaded yet.</div>'}
    </div>
    <div class="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-xs space-y-2">
      <div class="flex items-center justify-between gap-2">
        <div class="font-black text-emerald-900">📄 Study PDFs (${(data.pdfs || []).length})</div>
        ${currentUser && currentUser.isAdmin ? `<button type="button" onclick="openUniversalPdfUpload('${escJsAttr(paperKey)}', '${escJsAttr(meta.title)}')" class="btn-3d bg-emerald-600 text-white font-black text-[10px] px-2.5 py-1 rounded-lg">➕ Upload PDF</button>` : ''}
      </div>
      <div class="grid gap-2">${buildPdfCardsHtml(paperKey, data.pdfs || [])}</div>
    </div>
  `;
  const units = PAPER_UNITS[paperKey] || [];
  document.getElementById("pg-units-grid").innerHTML = units.map((u, idx) => `
    <div onclick="openUnitSets('${paperKey}', ${idx})" class="card-3d cursor-pointer rounded-2xl p-4 space-y-1.5">
      <div class="text-[10px] font-black text-purple-700">UNIT ${idx + 1}</div>
      <div class="text-sm font-black text-slate-900">${escapeHtml(u.title)}</div>
      <div class="text-xs text-slate-600">${escapeHtml(u.desc)}</div>
    </div>
  `).join("");
  showView("view-pg-hub");
}

function openBedHub() {
  if (!requireLogin("Please Login first to access Odisha State B.Ed Entrance!", () => openBedHub())) return;
  activePaperKey = "bed_odisha";
  const units = PAPER_UNITS.bed_odisha || [];
  document.getElementById("bed-units-grid").innerHTML = units.map((u, idx) => `
    <div onclick="openUnitSets('bed_odisha', ${idx})" class="card-3d cursor-pointer rounded-2xl p-4 space-y-1.5">
      <div class="text-[10px] font-black text-teal-700">UNIT ${idx + 1}</div>
      <div class="text-sm font-black text-slate-900">${escapeHtml(u.title)}</div>
      <div class="text-xs text-slate-600">${escapeHtml(u.desc)}</div>
    </div>
  `).join("");
  renderBedPdfsSection();
  showView("view-bed-hub");
}

// 12. PAYMENT MODAL, SCREENSHOT COMPRESSION & LIVE ADMIN ALERTS
function openPaymentModal(planKey = "unit", paperKey = activePaperKey, unitIndex = activeUnitIndex) {
  if (!requireLogin("Please Login first to unlock plans!", () => openPaymentModal(planKey, paperKey, unitIndex))) return;
  currentPayContext = { planKey, paperKey, unitIndex };
  document.getElementById("pay-form-body").classList.remove("hidden");
  document.getElementById("pay-success-box").classList.add("hidden");
  document.getElementById("pay-screenshot-input").value = "";
  document.getElementById("pay-utr-input").value = "";
  document.getElementById("pay-upi-display").textContent = HOSTING_CONFIG.upiId || "8456072626-6@ibl";
  document.getElementById("pay-phonepe-display").textContent = "+" + (HOSTING_CONFIG.whatsapp || "918456072626");
  renderPaymentPlanSelector(planKey);
  const m = document.getElementById("payment-modal");
  m.classList.remove("hidden");
  m.classList.add("flex");
}

function renderPaymentPlanSelector(selectedKey) {
  const selPlan = PRICING_PLANS[selectedKey] || PRICING_PLANS.unit;
  currentPayContext.planKey = selectedKey;
  const group = selPlan.group || "ugc";
  const keys = Object.keys(PRICING_PLANS).filter(k => PRICING_PLANS[k].group === group);
  document.getElementById("pay-plan-selector").innerHTML = keys.map(k => {
    const p = PRICING_PLANS[k];
    const mrp = Math.round(p.amount / 0.3);
    const active = k === selectedKey;
    return `
      <button type="button" onclick="renderPaymentPlanSelector('${k}')" class="text-left p-2.5 rounded-2xl border-2 text-xs transition ${active ? 'border-indigo-600 bg-indigo-50 text-indigo-950' : 'border-slate-200 bg-white text-slate-700'}">
        <div class="flex items-center justify-between gap-1">
          <span class="font-black text-sm text-emerald-700">₹${p.amount}</span>
          <span class="bg-rose-100 text-rose-700 text-[9px] font-black px-1.5 py-0.5 rounded-md">70% OFF</span>
        </div>
        <div class="text-[10px] text-slate-400 line-through font-bold">MRP ₹${mrp}</div>
        <div class="text-[10px] font-bold leading-tight mt-0.5">${escapeHtml(p.validity)}</div>
      </button>
    `;
  }).join("");
  const selMrp = Math.round(selPlan.amount / 0.3);
  document.getElementById("pay-plan-title").textContent = selPlan.title;
  document.getElementById("pay-plan-validity").textContent = `${selPlan.validity} • 🎉 New Year 70% OFF (ନୂତନ ବର୍ଷ ଅଫର୍)`;
  const mrpEl = document.getElementById("pay-amount-mrp");
  if (mrpEl) mrpEl.textContent = `₹${selMrp}`;
  document.getElementById("pay-amount-offer").textContent = `₹${selPlan.amount}`;
  document.getElementById("pay-benefits-box").innerHTML = `<strong>Plan Benefits:</strong> ${escapeHtml(selPlan.desc)}<div class="mt-1 text-emerald-800 font-bold">🎉 ନୂତନ ବର୍ଷର ସ୍ୱତନ୍ତ୍ର ଅଫର୍ — ସମସ୍ତ କୋର୍ସ ଉପରେ 70% ରିହାତି!</div>`;
  const upiId = encodeURIComponent(HOSTING_CONFIG.upiId || "8456072626-6@ibl");
  document.getElementById("pay-upi-deeplink").href = `upi://pay?pa=${upiId}&pn=RKS%20study&am=${selPlan.amount}&cu=INR`;
}

function sendPaymentWhatsAppAlert() {
  const plan = PRICING_PLANS[currentPayContext.planKey] || PRICING_PLANS.unit;
  const utr = (document.getElementById("pay-utr-input").value || "").trim() || "Screenshot Attached";
  const em = currentUser ? currentUser.email : "";
  const nm = currentUser ? currentUser.name : "Student";
  const txt = encodeURIComponent(`Hello Rakesh Sir (RKS study), I paid ₹${plan.amount} for ${plan.title}. Name: ${nm}, Email: ${em}, UTR: ${utr}. Please unlock my account.`);
  window.open(`https://wa.me/${HOSTING_CONFIG.whatsapp || "918456072626"}?text=${txt}`, "_blank");
}

function closePaymentModal() {
  const m = document.getElementById("payment-modal");
  m.classList.add("hidden");
  m.classList.remove("flex");
}

// Auto-compress any large mobile screenshot (< 200 KB JPEG) so Firestore & localStorage NEVER reject it
function compressImageToDataUrl(file, maxWidth = 900, quality = 0.65) {
  return new Promise((resolve) => {
    if (!file) { resolve(""); return; }
    const reader = new FileReader();
    reader.onerror = () => resolve("");
    reader.onload = () => {
      const rawUrl = reader.result || "";
      const img = new Image();
      img.onerror = () => resolve(rawUrl.length < 450000 ? rawUrl : "");
      img.onload = () => {
        try {
          const scale = img.width > maxWidth ? (maxWidth / img.width) : 1;
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          let out = canvas.toDataURL("image/jpeg", quality);
          if (out.length > 350000) out = canvas.toDataURL("image/jpeg", 0.45);
          if (out.length > 450000) out = canvas.toDataURL("image/jpeg", 0.30);
          resolve(out);
        } catch {
          resolve(rawUrl.length < 450000 ? rawUrl : "");
        }
      };
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
  });
}

function mergePaymentsLists(listA = [], listB = []) {
  const map = new Map();
  [...listB, ...listA].forEach(item => {
    if (!item || !item.id) return;
    const prev = map.get(item.id);
    if (!prev) {
      map.set(item.id, item);
    } else {
      const mergedStatus = (prev.status && prev.status !== "pending") ? prev.status : (item.status || prev.status || "pending");
      map.set(item.id, {
        ...prev,
        ...item,
        status: mergedStatus,
        screenshot: item.screenshot || prev.screenshot || ""
      });
    }
  });
  return Array.from(map.values()).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
}

function persistLocalPaymentsAndNotifs() {
  try {
    localStorage.setItem(LOCAL_PAYMENTS_KEY, JSON.stringify(allPaymentsList.slice(0, 60)));
    localStorage.setItem(LOCAL_NOTIFS_KEY, JSON.stringify(allNotifsList.slice(0, 60)));
    localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(allUsersMap));
  } catch {}
}

function loadLocalPaymentsAndNotifs() {
  try {
    const savedCfg = localStorage.getItem(LOCAL_CONFIG_KEY);
    if (savedCfg) {
      const parsedCfg = JSON.parse(savedCfg);
      if (parsedCfg && typeof parsedCfg === "object") {
        const safeFb = (parsedCfg.firebaseConfig && parsedCfg.firebaseConfig.apiKey)
          ? parsedCfg.firebaseConfig
          : HOSTING_CONFIG.firebaseConfig;
        HOSTING_CONFIG = {
          ...HOSTING_CONFIG,
          ...parsedCfg,
          firebaseConfig: safeFb,
          upiId: parsedCfg.upiId || HOSTING_CONFIG.upiId,
          whatsapp: parsedCfg.whatsapp || HOSTING_CONFIG.whatsapp
        };
      }
    }
  } catch {}
  try {
    const savedPays = JSON.parse(localStorage.getItem(LOCAL_PAYMENTS_KEY) || "[]");
    if (Array.isArray(savedPays) && savedPays.length) {
      allPaymentsList = mergePaymentsLists(allPaymentsList, savedPays);
    }
  } catch {}
  try {
    const savedNotifs = JSON.parse(localStorage.getItem(LOCAL_NOTIFS_KEY) || "[]");
    if (Array.isArray(savedNotifs) && savedNotifs.length) {
      const map = new Map();
      [...savedNotifs, ...allNotifsList].forEach(n => { if (n && (n.id || n.createdAt)) map.set(n.id || String(n.createdAt), n); });
      allNotifsList = Array.from(map.values()).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    }
  } catch {}
  try {
    const savedUsers = JSON.parse(localStorage.getItem(LOCAL_USERS_KEY) || "{}");
    if (savedUsers && typeof savedUsers === "object") {
      Object.keys(savedUsers).forEach(em => {
        allUsersMap[em] = mergeUserRecords(allUsersMap[em] || {}, savedUsers[em]);
      });
    }
  } catch {}
}

function initLivePaymentChannel() {
  try {
    if ("BroadcastChannel" in window && !paymentBroadcastChannel) {
      paymentBroadcastChannel = new BroadcastChannel("rks_live_payments_v2");
      paymentBroadcastChannel.onmessage = (ev) => {
        const msg = ev.data || {};
        if (msg.type === "NEW_PAYMENT" && msg.payment) {
          allPaymentsList = mergePaymentsLists([msg.payment], allPaymentsList);
          if (msg.notif) allNotifsList = [msg.notif, ...allNotifsList.filter(x => x.id !== msg.notif.id)];
          persistLocalPaymentsAndNotifs();
          checkAdminLivePayments();
          if (activeViewId === "view-admin") {
            renderAdminPayments();
            renderAdminNotifs();
          }
        }
      };
    }
  } catch {}

  window.addEventListener("storage", (e) => {
    if (e.key === LOCAL_PAYMENTS_KEY || e.key === LOCAL_NOTIFS_KEY) {
      loadLocalPaymentsAndNotifs();
      checkAdminLivePayments();
      if (activeViewId === "view-admin") {
        renderAdminPayments();
        renderAdminNotifs();
      }
    }
  });
}

async function submitPaymentProof() {
  const fileInput = document.getElementById("pay-screenshot-input");
  const utr = (document.getElementById("pay-utr-input").value || "").trim();
  const submitBtn = document.getElementById("pay-submit-btn");
  const plan = PRICING_PLANS[currentPayContext.planKey] || PRICING_PLANS.unit;

  if (!fileInput.files || !fileInput.files[0]) {
    showToast("Please attach your payment screenshot first!", "⚠️");
    return;
  }

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "⏳ Compressing & Sending Proof...";
  }

  const compressedImg = await compressImageToDataUrl(fileInput.files[0], 900, 0.65);

  const payId = "pay_" + Date.now();
  const studentEmail = (currentUser.email || "").trim().toLowerCase();
  const studentName = currentUser.name || studentEmail;
  const payObj = {
    id: payId,
    email: studentEmail,
    studentName,
    planKey: currentPayContext.planKey,
    paperKey: currentPayContext.paperKey,
    unitIndex: currentPayContext.unitIndex,
    planTitle: plan.title,
    amount: plan.amount,
    utr: utr || "Screenshot Attached",
    screenshot: compressedImg,
    status: "pending",
    createdAt: Date.now()
  };

  const notifId = "notif_pay_" + Date.now();
  const notifObj = {
    id: notifId,
    text: `💳 Payment Received: ${studentName} (${studentEmail}) — ₹${plan.amount} for ${plan.title} [UTR: ${payObj.utr}]`,
    createdAt: Date.now(),
    read: false
  };

  allPaymentsList = mergePaymentsLists([payObj], allPaymentsList);
  allNotifsList = [notifObj, ...allNotifsList.filter(x => x.id !== notifId)];
  persistLocalPaymentsAndNotifs();
  try {
    if (paymentBroadcastChannel) {
      paymentBroadcastChannel.postMessage({ type: "NEW_PAYMENT", payment: payObj, notif: notifObj });
    }
  } catch {}

  if (!isCloudReady && window._FB_SDK) {
    try { await initFirebaseCloud(); } catch {}
  }

  let cloudSaved = false;
  if (isCloudReady && db && window._FB_SDK) {
    try {
      await window._FB_SDK.setDoc(cloudDocRef("payments", payId), payObj);
      await window._FB_SDK.setDoc(cloudDocRef("notifs", notifId), notifObj);
      await window._FB_SDK.setDoc(cloudDocRef("app_meta", "latest_payment_ping"), {
        payId,
        studentName,
        email: studentEmail,
        amount: plan.amount,
        planTitle: plan.title,
        utr: payObj.utr,
        createdAt: Date.now()
      });
      cloudSaved = true;
    } catch (err) {
      console.error("Cloud payment write failed:", err);
      showToast("⚠️ Cloud sync failed — please also tap WhatsApp Proof!", "⚠️");
    }
  }

  if (submitBtn) {
    submitBtn.disabled = false;
    submitBtn.textContent = "✅ Submit Screenshot for Unlock";
  }

  if (currentUser && currentUser.isAdmin) {
    shownPopupIds.add(payId);
    showPaymentPopupForRecord(payObj);
    renderAdminPayments();
    renderAdminNotifs();
  } else {
    playPaymentAlertSound(false);
  }

  document.getElementById("pay-form-body").classList.add("hidden");
  document.getElementById("pay-success-box").classList.remove("hidden");
  checkAdminLivePayments();
  showToast(cloudSaved ? "✅ Payment & screenshot sent live to Admin Panel!" : "✅ Proof saved! Please also send on WhatsApp for fastest unlock.", "✅");
}

// 13. LIVE SOUND & BROWSER NOTIFICATIONS
function playPaymentAlertSound(showFeedback = false) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!sharedAudioCtx) sharedAudioCtx = new AudioCtx();
    if (sharedAudioCtx.state === "suspended") sharedAudioCtx.resume();
    const now = sharedAudioCtx.currentTime;
    [880, 1174.66, 1567.98].forEach((freq, i) => {
      const osc = sharedAudioCtx.createOscillator();
      const gain = sharedAudioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.14);
      gain.gain.setValueAtTime(0.18, now + i * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.14 + 0.25);
      osc.connect(gain);
      gain.connect(sharedAudioCtx.destination);
      osc.start(now + i * 0.14);
      osc.stop(now + i * 0.14 + 0.26);
    });
    if (showFeedback) showToast("🔔 Live payment alert sound active!", "🔊");
  } catch {}
}

function enableAdminLiveSoundAlerts() {
  playPaymentAlertSound(true);
  try {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  } catch {}
}

function triggerBrowserPaymentNotification(title, body) {
  try {
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification(title, { body });
    }
  } catch {}
}

function showPaymentPopupForRecord(p) {
  if (!p) return;
  livePopupPaymentId = p.id;
  playPaymentAlertSound(false);
  triggerBrowserPaymentNotification(
    `🚨 Payment Received: ₹${p.amount} — ${p.studentName}`,
    `${p.planTitle} | Email: ${p.email} | UTR: ${p.utr}`
  );
  document.getElementById("live-pay-title").textContent = p.planTitle || "New Payment";
  document.getElementById("live-pay-meta").textContent = `Received: ${new Date(p.createdAt || Date.now()).toLocaleString()}`;
  document.getElementById("live-pay-student").textContent = p.studentName;
  document.getElementById("live-pay-email").textContent = p.email;
  document.getElementById("live-pay-amount").textContent = `₹${p.amount}`;
  document.getElementById("live-pay-utr").textContent = p.utr;
  const wrap = document.getElementById("live-pay-img-wrap");
  if (p.screenshot) {
    document.getElementById("live-pay-img").src = p.screenshot;
    wrap.classList.remove("hidden");
  } else {
    wrap.classList.add("hidden");
  }
  const pop = document.getElementById("live-payment-popup");
  pop.classList.remove("hidden");
  pop.classList.add("flex");
}

function showPaymentPopupForRecordById(payId) {
  const rec = allPaymentsList.find(x => x.id === payId);
  if (!rec) { showToast("Payment record not found.", "⚠️"); return; }
  showPaymentPopupForRecord(rec);
}

function openLatestPendingPaymentPopup() {
  const pending = allPaymentsList.filter(p => p.status === "pending");
  if (!pending.length) { showToast("No pending payments right now.", "ℹ️"); return; }
  showPaymentPopupForRecord(pending[0]);
}

function checkAdminLivePayments() {
  const alertBar = document.getElementById("admin-payment-alert-bar");
  const warnBox = document.getElementById("admin-cloud-warning-box");
  if (warnBox) warnBox.classList.toggle("hidden", isCloudReady);
  const pending = allPaymentsList.filter(p => p.status === "pending");
  const badge = document.getElementById("nav-admin-badge");
  if (badge) {
    badge.textContent = pending.length;
    badge.classList.toggle("hidden", pending.length === 0);
  }
  if (!currentUser || !currentUser.isAdmin) {
    if (alertBar) alertBar.classList.add("hidden");
    return;
  }
  if (alertBar) {
    alertBar.classList.toggle("hidden", pending.length === 0);
    const alertText = document.getElementById("admin-alert-text");
    if (alertText && pending.length > 0) {
      const latest = pending[0];
      alertText.textContent = `🚨 ${pending.length} Live Payment(s) — Latest: ${latest.studentName} (₹${latest.amount} • ${latest.planTitle})`;
    }
  }
  const hasBrandNewPending = pending.some(p => !lastKnownPendingIds.has(p.id));
  pending.forEach(p => lastKnownPendingIds.add(p.id));
  if (hasBrandNewPending && pending.length > 0) {
    playPaymentAlertSound(false);
    triggerBrowserPaymentNotification(
      `🚨 Live Payment Alert: ₹${pending[0].amount} — ${pending[0].studentName}`,
      `${pending[0].planTitle} | Email: ${pending[0].email} | UTR: ${pending[0].utr}`
    );
  }
  if (pending.length > 0 && !shownPopupIds.has(pending[0].id)) {
    shownPopupIds.add(pending[0].id);
    showPaymentPopupForRecord(pending[0]);
  }
}

function startAdminLivePolling() {
  if (adminPollTimer) return;
  adminPollTimer = setInterval(async () => {
    if (!currentUser || !currentUser.isAdmin) return;
    loadLocalPaymentsAndNotifs();
    if (isCloudReady && db && window._FB_SDK) {
      try {
        const pSnap = await window._FB_SDK.getDocs(cloudColRef("payments"));
        const fetchedPays = [];
        pSnap.forEach(d => fetchedPays.push({ id: d.id, ...d.data() }));
        if (fetchedPays.length) {
          allPaymentsList = mergePaymentsLists(fetchedPays, allPaymentsList);
          persistLocalPaymentsAndNotifs();
        }
      } catch {}
    }
    adminPollTick++;
    if (adminPollTick % 3 === 0 && isCloudReady && db && window._FB_SDK) {
      await refreshAdminLoginLogs(false);
    }
    checkAdminLivePayments();
    if (activeViewId === "view-admin") {
      renderAdminPayments();
      const devPanel = document.getElementById("admin-panel-devices");
      if (devPanel && !devPanel.classList.contains("hidden")) renderAdminLoginLogs();
    }
  }, 4000);
}

function closeLivePaymentPopup() {
  const pop = document.getElementById("live-payment-popup");
  pop.classList.add("hidden");
  pop.classList.remove("flex");
}

async function approveFromLivePopup() {
  if (livePopupPaymentId) await approvePaymentById(livePopupPaymentId);
  closeLivePaymentPopup();
}

// 14. ADMIN DASHBOARD & CONTENT MANAGERS
function openAdminDashboard(tab = "payments") {
  if (!currentUser || !currentUser.isAdmin) {
    showToast("Admin access only!", "🔒");
    return;
  }
  showView("view-admin");
  switchAdminTab(tab);
  refreshPaymentsFromCloud(false);
}

function switchAdminTab(tab) {
  ["payments", "users", "cloud", "extractor", "devices"].forEach(t => {
    const panel = document.getElementById(`admin-panel-${t}`);
    const btn = document.getElementById(`admin-tab-${t}`);
    if (panel) panel.classList.toggle("hidden", t !== tab);
    if (btn) {
      btn.className = t === tab
        ? "btn-3d bg-indigo-600 text-white font-black text-xs sm:text-sm px-4 py-2.5 rounded-xl"
        : "bg-white border border-sky-200 text-slate-700 font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl";
    }
  });
  if (tab === "payments") { renderAdminNotifs(); renderAdminPayments(); }
  if (tab === "users") { renderAdminUsers(); refreshAdminUsersFromCloud().then(() => renderAdminUsers()); }
  if (tab === "cloud") {
    if (HOSTING_CONFIG.firebaseConfig) document.getElementById("admin-fb-config").value = JSON.stringify(HOSTING_CONFIG.firebaseConfig, null, 2);
    if (HOSTING_CONFIG.geminiApiKey) document.getElementById("admin-gemini-key").value = HOSTING_CONFIG.geminiApiKey;
    document.getElementById("admin-upi-input").value = HOSTING_CONFIG.upiId || "8456072626-6@ibl";
    document.getElementById("admin-wa-input").value = HOSTING_CONFIG.whatsapp || "918456072626";
  }
  if (tab === "extractor") updateExtractorPaperOptions();
  if (tab === "devices") { renderAdminLoginLogs(); refreshAdminLoginLogs(false); }
}

function openAdminForCourseManager(courseType, targetId) {
  openAdminDashboard("extractor");
  const cSel = document.getElementById("admin-univ-course");
  if (cSel) { cSel.value = courseType; populateAdminUnivTargets(); }
  const tSel = document.getElementById("admin-univ-target");
  if (tSel && targetId) { tSel.value = targetId; populateAdminUnivSubUnits(); }
}

function renderAdminNotifs() {
  const box = document.getElementById("admin-notifs-list");
  if (!box) return;
  box.innerHTML = allNotifsList.length ? allNotifsList.map(n => `
    <div class="text-xs p-3 rounded-xl border ${n.read ? 'bg-slate-50 border-slate-200 text-slate-600' : 'bg-amber-50 border-amber-300 text-slate-900 font-bold'}">
      <div>${escapeHtml(n.text)}</div>
      <div class="text-[10px] text-slate-400 mt-0.5">${new Date(n.createdAt || Date.now()).toLocaleString()}</div>
    </div>
  `).join("") : '<div class="text-xs text-slate-500">No alerts yet.</div>';
}

async function markAllNotificationsRead() {
  allNotifsList = allNotifsList.map(n => ({ ...n, read: true }));
  persistLocalPaymentsAndNotifs();
  renderAdminNotifs();
  showToast("All notifications marked read.", "✅");
}

function renderAdminPayments() {
  const pending = allPaymentsList.filter(p => p.status === "pending");
  const warnBox = document.getElementById("admin-cloud-warning-box");
  if (warnBox) warnBox.classList.toggle("hidden", isCloudReady);
  document.getElementById("admin-pay-count").textContent = `${pending.length} Pending`;
  document.getElementById("admin-payments-list").innerHTML = allPaymentsList.length ? allPaymentsList.map(p => `
    <div class="bg-white border ${p.status === 'pending' ? 'border-rose-300 shadow-sm' : 'border-sky-200'} rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div class="flex items-start gap-3 min-w-0">
        ${p.screenshot
          ? `<img src="${p.screenshot}" onclick="showPaymentPopupForRecordById('${p.id}')" alt="Proof" class="w-14 h-14 rounded-xl object-cover border border-slate-200 cursor-pointer shrink-0 hover:scale-105 transition" />`
          : `<div class="w-14 h-14 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-lg shrink-0">🧾</div>`}
        <div class="text-xs space-y-0.5 min-w-0">
          <div class="font-black text-slate-900">${escapeHtml(p.planTitle)} — <span class="text-emerald-700">₹${p.amount}</span></div>
          <div class="text-slate-600 break-all">${escapeHtml(p.studentName)} (${escapeHtml(p.email)}) &bull; UTR: <strong>${escapeHtml(p.utr)}</strong></div>
          <div class="text-[10px] text-slate-400 font-semibold">${new Date(p.createdAt || Date.now()).toLocaleString()}</div>
        </div>
      </div>
      <div class="flex flex-wrap items-center gap-2 shrink-0">
        <button onclick="showPaymentPopupForRecordById('${p.id}')" class="btn-3d bg-sky-100 hover:bg-sky-200 text-sky-900 font-black text-xs px-3 py-2 rounded-xl">🖼️ View Screenshot</button>
        ${p.status === "pending"
          ? `<button onclick="approvePaymentById('${p.id}')" class="btn-3d bg-emerald-600 text-white font-black text-xs px-3.5 py-2 rounded-xl">✅ Approve</button>
             <button onclick="rejectPaymentById('${p.id}')" class="btn-3d bg-rose-100 text-rose-800 font-black text-xs px-3 py-2 rounded-xl">❌ Reject</button>`
          : (p.status === "rejected"
              ? `<span class="bg-rose-100 text-rose-800 text-xs font-black px-3 py-1.5 rounded-xl">❌ Rejected</span>`
              : `<span class="bg-emerald-100 text-emerald-800 text-xs font-black px-3 py-1.5 rounded-xl">✅ Approved</span>`)}
      </div>
    </div>
  `).join("") : '<div class="text-xs text-slate-500">No payment requests yet.</div>';
}

async function approvePaymentById(payId) {
  const p = allPaymentsList.find(x => x.id === payId);
  if (!p) return;
  p.status = "approved";
  const plan = PRICING_PLANS[p.planKey] || PRICING_PLANS.unit;
  const expiry = Date.now() + (plan.days || 30) * 86400000;
  const unlockKey = p.planKey === "unit" ? `unit_${p.paperKey}_${p.unitIndex || 0}` : p.planKey;
  const email = p.email.toLowerCase();
  const userRec = allUsersMap[email] || { email, name: p.studentName, unlocks: {}, setHistory: {} };
  userRec.unlocks = { ...(userRec.unlocks || {}), [unlockKey]: expiry };
  allUsersMap[email] = userRec;
  persistLocalPaymentsAndNotifs();
  if (isCloudReady) {
    try {
      await window._FB_SDK.setDoc(cloudDocRef("payments", payId), p);
      await window._FB_SDK.setDoc(cloudDocRef("users", email), userRec, { merge: true });
    } catch {}
  }
  renderAdminPayments();
  checkAdminLivePayments();
  showToast(`Approved & unlocked ${email}!`, "✅");
}

async function rejectPaymentById(payId) {
  const p = allPaymentsList.find(x => x.id === payId);
  if (!p) return;
  p.status = "rejected";
  persistLocalPaymentsAndNotifs();
  if (isCloudReady) {
    try { await window._FB_SDK.setDoc(cloudDocRef("payments", payId), p); } catch {}
  }
  renderAdminPayments();
  checkAdminLivePayments();
  showToast("Payment marked as rejected.", "ℹ️");
}

function renderAdminUsers() {
  const listEl = document.getElementById("admin-users-list");
  if (!listEl) return;
  const emailStats = computeEmailDeviceStats();
  const list = Object.values(allUsersMap).sort((a, b) => Number(b.lastLoginAt || b.createdAt || 0) - Number(a.lastLoginAt || a.createdAt || 0));
  listEl.innerHTML = list.length ? list.map(u => {
    const em = String(u.email || "").toLowerCase();
    const activePlans = Object.entries(u.unlocks || {}).filter(([, exp]) => Number(exp) > Date.now()).map(([k]) => k);
    const st = emailStats[em] || { devices: {} };
    const devCount = Object.keys(st.devices || {}).length;
    const isMulti = devCount >= 2;
    const lastDev = (u.lastDevice && u.lastDevice.deviceSummary) ? u.lastDevice.deviceSummary : (Object.values(st.devices)[0] ? Object.values(st.devices)[0].deviceSummary : "");
    const lastSeen = u.lastLoginAt || st.lastLoginAt || 0;
    return `
      <div class="bg-white border ${isMulti ? 'border-rose-300' : 'border-sky-200'} rounded-2xl p-4 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div class="space-y-0.5 min-w-0">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="font-black text-slate-900">${escapeHtml(u.name || "Student")}</span>
            ${devCount > 0 ? `<span class="${isMulti ? 'bg-rose-600 text-white' : 'bg-sky-100 text-sky-900'} text-[9px] font-black px-2 py-0.5 rounded-full">${isMulti ? '⚠️ ' : '📱 '}${devCount} Device${devCount > 1 ? 's' : ''}</span>` : ""}
          </div>
          <div class="text-slate-600 break-all">${escapeHtml(u.email)}</div>
          ${lastDev ? `<div class="text-[10px] text-slate-500 font-semibold">Last: ${escapeHtml(lastDev)}${lastSeen ? ' • ' + new Date(lastSeen).toLocaleString() : ''}</div>` : ""}
        </div>
        <div class="flex flex-col items-end gap-1 shrink-0">
          <div class="font-bold text-emerald-700">${activePlans.length ? `🔓 ${escapeHtml(activePlans.join(", "))}` : "Free User"}</div>
          ${devCount > 0 ? `<button type="button" onclick="switchAdminTab('devices'); filterLogsByEmail('${escJsAttr(em)}')" class="text-[10px] font-black text-indigo-700 hover:underline">View Device Logs &rarr;</button>` : ""}
        </div>
      </div>
    `;
  }).join("") : '<div class="text-xs text-slate-500">No registered students yet.</div>';
}

async function adminManualUnlock() {
  const email = (document.getElementById("manual-unlock-email").value || "").trim().toLowerCase();
  const planKey = document.getElementById("manual-unlock-plan").value;
  if (!email) { showToast("Enter student email!", "⚠️"); return; }
  const plan = PRICING_PLANS[planKey] || { days: 30 };
  const expiry = Date.now() + (plan.days || 30) * 86400000;
  const userRec = allUsersMap[email] || { email, name: email.split("@")[0], unlocks: {}, setHistory: {} };
  userRec.unlocks = { ...(userRec.unlocks || {}), [planKey]: expiry };
  allUsersMap[email] = userRec;
  persistLocalPaymentsAndNotifs();
  if (isCloudReady && db && window._FB_SDK) {
    try { await window._FB_SDK.setDoc(cloudDocRef("users", email), userRec, { merge: true }); } catch {}
  }
  renderAdminUsers();
  showToast(`Access granted to ${email}!`, "⚡");
}

async function applyAdminCloudConfig() {
  const fbTxt = (document.getElementById("admin-fb-config").value || "").trim();
  const gKey = (document.getElementById("admin-gemini-key").value || "").trim();
  const upi = (document.getElementById("admin-upi-input").value || "").trim();
  const wa = (document.getElementById("admin-wa-input").value || "").trim();
  if (gKey) HOSTING_CONFIG.geminiApiKey = gKey;
  if (upi) HOSTING_CONFIG.upiId = upi;
  if (wa) HOSTING_CONFIG.whatsapp = wa;
  if (fbTxt) {
    try { HOSTING_CONFIG.firebaseConfig = JSON.parse(fbTxt); } catch { showToast("Invalid Firebase JSON!", "❌"); return; }
    try { localStorage.setItem(LOCAL_CONFIG_KEY, JSON.stringify(HOSTING_CONFIG)); } catch {}
    await initFirebaseCloud(HOSTING_CONFIG.firebaseConfig);
  } else {
    try { localStorage.setItem(LOCAL_CONFIG_KEY, JSON.stringify(HOSTING_CONFIG)); } catch {}
  }
  if (isCloudReady) {
    try { await window._FB_SDK.setDoc(cloudDocRef("app_meta", "hosting_config"), HOSTING_CONFIG); } catch {}
  }
  checkAdminLivePayments();
  showToast(isCloudReady ? "☁️ Firebase Cloud connected & saved!" : "Config saved locally!", "🚀");
}

async function uploadFounderPhotoToCloud(input) {
  if (!input.files || !input.files[0]) return;
  const dataUrl = await compressImageToDataUrl(input.files[0], 500, 0.75);
  if (!dataUrl) return;
  HOSTING_CONFIG.founderPhoto = dataUrl;
  const img = document.getElementById("founder-profile-img");
  if (img) { img.src = dataUrl; img.style.display = "block"; }
  const fb = document.getElementById("founder-profile-fallback");
  if (fb) fb.style.display = "none";
  try { localStorage.setItem(LOCAL_CONFIG_KEY, JSON.stringify(HOSTING_CONFIG)); } catch {}
  if (isCloudReady) { try { await window._FB_SDK.setDoc(cloudDocRef("app_meta", "hosting_config"), HOSTING_CONFIG); } catch {} }
  showToast("Founder photo updated!", "📷");
}

async function uploadPaymentQrToCloud(input) {
  if (!input.files || !input.files[0]) return;
  const dataUrl = await compressImageToDataUrl(input.files[0], 500, 0.75);
  if (!dataUrl) return;
  HOSTING_CONFIG.paymentQr = dataUrl;
  const prev = document.getElementById("admin-qr-preview");
  if (prev) { prev.src = dataUrl; prev.classList.remove("hidden"); }
  try { localStorage.setItem(LOCAL_CONFIG_KEY, JSON.stringify(HOSTING_CONFIG)); } catch {}
  if (isCloudReady) { try { await window._FB_SDK.setDoc(cloudDocRef("app_meta", "hosting_config"), HOSTING_CONFIG); } catch {} }
  showToast("Payment QR updated!", "📱");
}

function downloadFullCloudBackup() {
  const payload = { exportedAt: new Date().toISOString(), users: allUsersMap, payments: allPaymentsList, notifs: allNotifsList, loginLogs: allLoginLogsList, customQBank };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `rks_study_backup_${Date.now()}.json`;
  a.click();
  showToast("Backup JSON downloaded!", "⬇️");
}

// Extractor & Course Content Helpers
function updateExtractorPaperOptions() {
  const pk = document.getElementById("ext-paper-select").value;
  const units = PAPER_UNITS[pk] || [];
  document.getElementById("ext-unit-select").innerHTML = units.map((u, i) => `<option value="${i}">${escapeHtml(u.title)}</option>`).join("");
  updateExternalJsonPathPreview();
  const statsGrid = document.getElementById("ext-unit-stats-grid");
  if (statsGrid) {
    statsGrid.innerHTML = units.map((u, i) => {
      const cnt = getUnitAllQuestions(pk, i).length;
      return `<div class="bg-white border border-sky-200 rounded-xl p-2 text-center text-[11px]"><div class="font-black text-slate-800">U${i + 1}</div><div class="font-bold text-sky-700">${cnt} Qs</div></div>`;
    }).join("");
  }
}

function updateExternalJsonPathPreview() {
  const pk = document.getElementById("ext-paper-select").value;
  const ui = Number(document.getElementById("ext-unit-select").value || 0) + 1;
  const el = document.getElementById("ext-json-path-preview");
  if (el) el.textContent = `questions/${pk}_u${ui}.json + _part2..part15.json`;
}

async function testLoadExternalJsonForSelectedUnit() {
  const pk = document.getElementById("ext-paper-select").value;
  const ui = Number(document.getElementById("ext-unit-select").value || 0);
  const loaded = await loadExternalUnitJson(pk, ui, true);
  document.getElementById("ext-status-log").textContent = `Loaded ${loaded.length} unique questions for ${pk} Unit ${ui + 1}.`;
  updateExtractorPaperOptions();
  showToast(`Loaded ${loaded.length} unique Qs!`, "🔄");
}

function downloadSelectedUnitJsonFile() {
  const pk = document.getElementById("ext-paper-select").value;
  const ui = Number(document.getElementById("ext-unit-select").value || 0);
  const qs = getUnitAllQuestions(pk, ui);
  const sets = {};
  for (let i = 0; i < qs.length; i += 10) sets[String(Math.floor(i / 10) + 1)] = qs.slice(i, i + 10);
  const obj = { app: "RKS study (UGC/NET/JRF)", paperKey: pk, unitNumber: ui + 1, unitTitle: (PAPER_UNITS[pk][ui] || {}).title || "", sets };
  const blob = new Blob([JSON.stringify(obj, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `${pk}_u${ui + 1}.json`;
  a.click();
}

function downloadSelectedCourseAllUnitsJson() {
  const pk = document.getElementById("ext-paper-select").value;
  const out = {};
  (PAPER_UNITS[pk] || []).forEach((_, i) => { out[`unit_${i + 1}`] = getUnitAllQuestions(pk, i); });
  const blob = new Blob([JSON.stringify(out, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `${pk}_all_units.json`;
  a.click();
}

function importQuestionBankJson(input) {
  if (!input.files || !input.files[0]) return;
  const reader = new FileReader();
  reader.onload = async () => {
    try {
      const data = JSON.parse(reader.result);
      const pk = data.paperKey || document.getElementById("ext-paper-select").value;
      const un = data.unitNumber || (Number(document.getElementById("ext-unit-select").value || 0) + 1);
      const list = [];
      if (data.sets) Object.values(data.sets).forEach(arr => { if (Array.isArray(arr)) list.push(...arr); });
      else if (Array.isArray(data)) list.push(...data);
      const key = `${pk}_u${un}`;
      customQBank[key] = [...(customQBank[key] || []), ...list];
      if (isCloudReady) { try { await window._FB_SDK.setDoc(cloudDocRef("custom_qbank", key), { items: customQBank[key] }); } catch {} }
      updateExtractorPaperOptions();
      showToast(`Imported ${list.length} questions into ${key}!`, "✅");
    } catch { showToast("Invalid JSON file!", "❌"); }
  };
  reader.readAsText(input.files[0]);
}

async function adminQuickAddSingleQuestion() {
  const pk = document.getElementById("ext-paper-select").value;
  const ui = Number(document.getElementById("ext-unit-select").value || 0);
  const q = (document.getElementById("admin-quick-q").value || "").trim();
  const opts = [0, 1, 2, 3].map(i => (document.getElementById(`admin-quick-opt${i}`).value || "").trim());
  const ans = Number(document.getElementById("admin-quick-ans").value || 0);
  if (!q || opts.some(o => !o)) { showToast("Fill question and all 4 options!", "⚠️"); return; }
  const key = `${pk}_u${ui + 1}`;
  customQBank[key] = [...(customQBank[key] || []), { q, opts, ans, tag: "Admin Added" }];
  if (isCloudReady) { try { await window._FB_SDK.setDoc(cloudDocRef("custom_qbank", key), { items: customQBank[key] }); } catch {} }
  document.getElementById("admin-quick-q").value = "";
  [0, 1, 2, 3].forEach(i => document.getElementById(`admin-quick-opt${i}`).value = "");
  updateExtractorPaperOptions();
  showToast("Question saved!", "✅");
}

async function parseAndSaveBulkTextQuestions() {
  const raw = (document.getElementById("bulk-paste-questions").value || "").trim();
  if (!raw) { showToast("Paste questions first!", "⚠️"); return; }
  showToast("Bulk parser ready — use JSON import for fastest structured upload.", "ℹ️");
}

async function adminClearUnitCloudQuestions() {
  const pk = document.getElementById("ext-paper-select").value;
  const ui = Number(document.getElementById("ext-unit-select").value || 0);
  const key = `${pk}_u${ui + 1}`;
  customQBank[key] = [];
  if (isCloudReady) { try { await window._FB_SDK.deleteDoc(cloudDocRef("custom_qbank", key)); } catch {} }
  updateExtractorPaperOptions();
  showToast(`Cleared cloud custom questions for ${key}.`, "🧹");
}

async function adminClearAllCloudQuestions() {
  customQBank = {};
  if (isCloudReady) {
    try {
      const snap = await window._FB_SDK.getDocs(cloudColRef("custom_qbank"));
      const dels = [];
      snap.forEach(d => dels.push(window._FB_SDK.deleteDoc(cloudDocRef("custom_qbank", d.id))));
      await Promise.all(dels);
    } catch {}
  }
  updateExtractorPaperOptions();
  showToast("Cleared all cloud custom questions!", "🗑️");
}

function populateAdminPlus2Subjects() {
  const yr = document.getElementById("admin-p2-year").value;
  const list = CHSE_PLUS2_DATA[yr] || [];
  document.getElementById("admin-p2-subject").innerHTML = list.map(s => `<option value="${s.id}">${escapeHtml(s.name)}</option>`).join("");
}

async function adminAddPlus2QA() {
  const sid = document.getElementById("admin-p2-subject").value;
  const q = (document.getElementById("admin-p2-q").value || "").trim();
  const a = (document.getElementById("admin-p2-a").value || "").trim();
  if (!q || !a) { showToast("Enter Question and Answer!", "⚠️"); return; }
  if (!plus2CloudContent[sid]) plus2CloudContent[sid] = { qas: [], pdfs: [] };
  plus2CloudContent[sid].qas.push({ q, a });
  if (isCloudReady) { try { await window._FB_SDK.setDoc(cloudDocRef("plus2_content", sid), plus2CloudContent[sid]); } catch {} }
  document.getElementById("admin-p2-q").value = "";
  document.getElementById("admin-p2-a").value = "";
  showToast("Q&A saved permanently!", "✅");
}

async function adminAddPlus2PDF() {
  const sid = document.getElementById("admin-p2-subject").value;
  const title = (document.getElementById("admin-p2-pdf-title").value || "").trim();
  const url = (document.getElementById("admin-p2-pdf-url").value || "").trim();
  if (!title || !url) { showToast("Enter PDF Title and Link!", "⚠️"); return; }
  if (!plus2CloudContent[sid]) plus2CloudContent[sid] = { qas: [], pdfs: [] };
  plus2CloudContent[sid].pdfs.push({ title, url });
  if (isCloudReady) { try { await window._FB_SDK.setDoc(cloudDocRef("plus2_content", sid), plus2CloudContent[sid]); } catch {} }
  document.getElementById("admin-p2-pdf-title").value = "";
  document.getElementById("admin-p2-pdf-url").value = "";
  showToast("PDF saved permanently!", "✅");
}

function populateAdminUnivTargets() {
  const c = document.getElementById("admin-univ-course").value;
  const tSel = document.getElementById("admin-univ-target");
  const semSel = document.getElementById("admin-univ-sem");
  const addBar = document.getElementById("admin-plus3-add-unit-bar");
  if (c === "plus3") {
    tSel.innerHTML = PLUS3_SUBJECTS.map(s => `<option value="${s.id}">${escapeHtml(s.name)}</option>`).join("");
    semSel.classList.remove("hidden");
    addBar.classList.remove("hidden");
  } else if (c === "pg") {
    tSel.innerHTML = ["pg_odia", "pg_polsci", "pg_education", "pg_history"].map(k => `<option value="${k}">${escapeHtml(PAPER_META[k].title)}</option>`).join("");
    semSel.classList.add("hidden");
    addBar.classList.add("hidden");
  } else {
    tSel.innerHTML = `<option value="bed_odisha">Odisha State B.Ed Entrance</option>`;
    semSel.classList.add("hidden");
    addBar.classList.add("hidden");
  }
  populateAdminUnivSubUnits();
}

function populateAdminUnivSubUnits() {
  const c = document.getElementById("admin-univ-course").value;
  const t = document.getElementById("admin-univ-target").value;
  const sem = document.getElementById("admin-univ-sem").value;
  const uSel = document.getElementById("admin-univ-unit-sel");
  if (c === "plus3") {
    const key = `${t}_s${sem}`;
    const units = ["Unit 1", "Unit 2", "Unit 3", "Unit 4", ...(plus3CustomUnits[key] || [])];
    uSel.innerHTML = units.map((u, i) => `<option value="${key}_u${i}">${escapeHtml(u)}</option>`).join("");
  } else {
    uSel.innerHTML = `<option value="${t}">Course General Notes / PDFs</option>`;
  }
}

async function adminAddPlus3CustomUnit() {
  const t = document.getElementById("admin-univ-target").value;
  const sem = document.getElementById("admin-univ-sem").value;
  const title = (document.getElementById("admin-plus3-new-unit-title").value || "").trim();
  if (!title) { showToast("Enter Unit Title!", "⚠️"); return; }
  const key = `${t}_s${sem}`;
  plus3CustomUnits[key] = [...(plus3CustomUnits[key] || []), title];
  if (isCloudReady) { try { await window._FB_SDK.setDoc(cloudDocRef("app_meta", "plus3_units"), plus3CustomUnits); } catch {} }
  document.getElementById("admin-plus3-new-unit-title").value = "";
  populateAdminUnivSubUnits();
  showToast("Custom +3 Unit added!", "✅");
}

async function adminAddCourseNote() {
  const key = document.getElementById("admin-univ-unit-sel").value;
  const q = (document.getElementById("admin-univ-q").value || "").trim();
  const a = (document.getElementById("admin-univ-a").value || "").trim();
  if (!q || !a) { showToast("Enter Note Heading and Content!", "⚠️"); return; }
  if (!courseCloudContent[key]) courseCloudContent[key] = { notes: [], pdfs: [] };
  courseCloudContent[key].notes.push({ q, a });
  if (isCloudReady) { try { await window._FB_SDK.setDoc(cloudDocRef("course_content", key), courseCloudContent[key]); } catch {} }
  document.getElementById("admin-univ-q").value = "";
  document.getElementById("admin-univ-a").value = "";
  showToast("Note saved permanently!", "✅");
}

async function adminAddCoursePDF() {
  const key = document.getElementById("admin-univ-unit-sel").value;
  const title = (document.getElementById("admin-univ-pdf-title").value || "").trim();
  const url = (document.getElementById("admin-univ-pdf-url").value || "").trim();
  if (!title || !url) { showToast("Enter PDF Title and Link!", "⚠️"); return; }
  if (!courseCloudContent[key]) courseCloudContent[key] = { notes: [], pdfs: [] };
  courseCloudContent[key].pdfs.push({ title, url });
  if (isCloudReady) { try { await window._FB_SDK.setDoc(cloudDocRef("course_content", key), courseCloudContent[key]); } catch {} }
  document.getElementById("admin-univ-pdf-title").value = "";
  document.getElementById("admin-univ-pdf-url").value = "";
  showToast("PDF saved permanently!", "✅");
}

// 15. UNIVERSAL AI TUTOR DRAWER
function toggleAIDrawer(open) {
  if (open && !requireLogin("Please Login first to use RKS Universal AI Tutor!", () => toggleAIDrawer(true))) return;
  const d = document.getElementById("ai-drawer");
  if (!d) return;
  d.classList.toggle("hidden", !open);
  d.classList.toggle("flex", open);
}

function clearAIChat() {
  document.getElementById("ai-messages").innerHTML = `
    <div class="bg-white border border-sky-100 rounded-2xl p-3.5 text-xs sm:text-sm text-slate-800">
      <div class="font-black text-indigo-700">🙏 Namaskar! I am RKS Universal AI Tutor.</div>
      <p class="mt-1">Ask anything about UGC NET, Odia Literature, CHSE +2, +3, PG CPET, B.Ed, Math, or GK in English, Hindi, or Odia!</p>
    </div>`;
}

function askCurrentQuestionAI() {
  if (!requireLogin("Please Login first to use AI Explanations!")) return;
  const qObj = quizState.questions[quizState.currentIdx];
  if (!qObj) return;
  toggleAIDrawer(true);
  document.getElementById("ai-input").value = `Explain this UGC NET question clearly: ${qObj.q}`;
}

async function testAdminGeminiKey() {
  const key = (document.getElementById("admin-gemini-key").value || HOSTING_CONFIG.geminiApiKey || "").trim();
  if (!key) { showToast("Enter a Gemini API Key first!", "⚠️"); return; }
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(key)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: "Say OK in 2 words." }] }] })
    });
    showToast(res.ok ? "✅ Gemini AI Key is valid!" : "❌ Invalid Gemini Key.", res.ok ? "✅" : "❌");
  } catch { showToast("Network error testing Gemini key.", "⚠️"); }
}

let activeAILang = "hinglish";
function setAILanguage(lang) {
  activeAILang = lang;
  ["odia", "hinglish", "en"].forEach(l => {
    const b = document.getElementById("ai-lang-" + l);
    if (b) b.classList.toggle("active", l === lang);
  });
  const inp = document.getElementById("ai-input");
  if (inp) {
    inp.placeholder = lang === "odia"
      ? "ଓଡ଼ିଆରେ କୌଣସି ପ୍ରଶ୍ନ ପଚାରନ୍ତୁ..."
      : (lang === "en" ? "Ask any question in English..." : "Koi bhi sawaal poochein (Odia/Hinglish/EN)...");
  }
}

function detectOdiaIntent(msg) {
  if (/[଀-୿]/.test(msg)) return true;
  const low = msg.toLowerCase();
  return low.includes("odia re") || low.includes("oriya re") || low.includes("bujha") || low.includes("bujhan") || low.includes("odiyare") || low.includes("odiare") || low.includes("mote") || low.includes("mte");
}

async function handleAISubmit(ev) {
  ev.preventDefault();
  if (!requireLogin("Please Login first to ask Universal AI!")) return;
  const inp = document.getElementById("ai-input");
  const msg = (inp.value || "").trim();
  if (!msg) return;
  inp.value = "";
  const box = document.getElementById("ai-messages");
  box.innerHTML += `<div class="bg-slate-900 text-white rounded-2xl p-3 text-xs sm:text-sm ml-8 shadow-sm">${escapeHtml(msg)}</div>`;
  const loadId = "ai_load_" + Date.now();
  box.innerHTML += `<div id="${loadId}" class="bg-white border border-slate-200 rounded-2xl p-3 text-xs text-slate-500 mr-8">🤖 Thinking...</div>`;
  box.scrollTop = box.scrollHeight;

  const wantsOdia = activeAILang === "odia" || detectOdiaIntent(msg);
  const langInstruction = wantsOdia
    ? "Answer strictly in natural, easy-to-understand Odia script (ଓଡ଼ିଆ)."
    : (activeAILang === "en" ? "Answer clearly in simple Indian English." : "Answer clearly in friendly Hinglish.");

  let reply = "";
  const key = (HOSTING_CONFIG.geminiApiKey || "").trim();
  if (key) {
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(key)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: `You are RKS Universal AI Tutor for UGC NET, Odia Literature, CHSE +2, +3, PG CPET & Odisha B.Ed. ${langInstruction} Question: ${msg}` }] }] })
      });
      if (res.ok) {
        const data = await res.json();
        reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
      }
    } catch {}
  }

  // Smart fallback 1: Odia Wikipedia (if Odia requested) or English Wikipedia
  if (!reply) {
    try {
      const cleanQ = msg.replace(/explain|what is|define|tell me about|please|question|clearly|kya hai|batao|odia re|oriya re|bujhao|bujhan|bujha|mote|mte/gi, "").trim() || msg;
      const wikiHost = wantsOdia ? "or.wikipedia.org" : "en.wikipedia.org";
      const sRes = await fetch(`https://${wikiHost}/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(cleanQ)}&format=json&origin=*&srlimit=1`);
      if (sRes.ok) {
        const sData = await sRes.json();
        const title = sData?.query?.search?.[0]?.title;
        if (title) {
          const sumRes = await fetch(`https://${wikiHost}/api/rest_v1/page/summary/${encodeURIComponent(title)}`);
          if (sumRes.ok) {
            const sumData = await sumRes.json();
            if (sumData.extract) reply = `📚 ${title}

${sumData.extract}`;
          }
        }
      }
    } catch {}
  }

  // Smart fallback 2: Helpful instant study response
  if (!reply) {
    const low = msg.toLowerCase();
    if (low.includes("hi") || low.includes("hello") || low.includes("namaste") || low.includes("namaskar")) {
      reply = wantsOdia
        ? "🙏 ନମସ୍କାର! ମୁଁ RKS Universal AI Tutor। ଆପଣ UGC NET Paper 1, ଓଡ଼ିଆ ସାହିତ୍ୟ, History, Education, Pol. Science, +2, +3, PG CPET କିମ୍ବା B.Ed ର ଯେକୌଣସି ପ୍ରଶ୍ନ ପଚାରିପାରିବେ!"
        : "🙏 Namaskar! Main RKS Universal AI Tutor hoon. Aap mujhse UGC NET Paper 1, Odia Sahitya, History, Education, Pol. Science, CHSE +2, +3, PG CPET ya B.Ed ke kisi bhi topic ka sawaal pooch sakte hain!";
    } else if (low.includes("price") || low.includes("plan") || low.includes("fee") || low.includes("unlock")) {
      reply = wantsOdia
        ? "💳 RKS study ପ୍ଲାନ୍‌ଗୁଡ଼ିକ:\n• ଗୋଟିଏ Unit: ₹15 / ମାସ\n• କେବଳ Paper 1 କିମ୍ବା Paper 2: ₹100 / ମାସ\n• P1 + P2 Combo: ₹150 (1M) | ₹200 (2M) | ₹400 (6M) | ₹499 (Lifetime)\n• +3 UG: ₹50/1M | ₹180/6M | ₹250/1Y | ₹400 Lifetime\n• PG CPET: ₹100/1M | ₹200/6M | ₹300/1Y | ₹499 Lifetime\n• Odisha B.Ed: ₹100/1M | ₹250/6M | ₹320/1Y"
        : "💳 RKS study Plans:\n• Single Unit: ₹15 / Month\n• Only Paper 1 or Paper 2: ₹100 / Month\n• P1 + P2 Combo: ₹150 (1M) | ₹200 (2M) | ₹400 (6M) | ₹499 (Lifetime)\n• +3 UG: ₹50/1M | ₹180/6M | ₹250/1Y | ₹400 Lifetime\n• PG CPET: ₹100/1M | ₹200/6M | ₹300/1Y | ₹499 Lifetime\n• Odisha B.Ed: ₹100/1M | ₹250/6M | ₹320/1Y";
    } else if (wantsOdia) {
      reply = `ମୁଁ ଆପଣଙ୍କ ପ୍ରଶ୍ନ ପାଇଛି: "${msg}"।

ପୂର୍ଣ୍ଣ ଓଡ଼ିଆ AI ଉତ୍ତର ପାଇଁ ଦୟାକରି Admin Panel → Tab 3 ରେ Gemini API Key ସେଭ୍ କରନ୍ତୁ (ଏବଂ 'Test AI Key' କ୍ଲିକ୍ କରନ୍ତୁ), କିମ୍ବା କୌଣସି ବିଷୟର ନିର୍ଦ୍ଦିଷ୍ଟ ନାମ (ଯେପରି "ଫକୀରମୋହନ ସେନାପତି", "ସାରଳା ଦାସ", "ଓଡ଼ିଆ ଭାଷା") ଟାଇପ୍ କରନ୍ତୁ!`;
    } else {
      reply = `Maine aapka sawaal note kar liya: "${msg}".

Instant full AI explanation paane ke liye Admin Tab 3 mein Gemini API Key save karein, ya is topic ka exact keyword (jaise "Teaching Aptitude", "Fakir Mohan Senapati", "Indian Constitution") type karein!`;
    }
  }

  const el = document.getElementById(loadId);
  if (el) el.innerHTML = `<div class="text-xs sm:text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">${escapeHtml(reply)}</div>`;
  box.scrollTop = box.scrollHeight;
}

// 16. FIREBASE CLOUD INITIALIZATION & REALTIME LISTENERS
function cloudDocRef(colName, docId) {
  return window._FB_SDK.doc(db, "artifacts", APP_ID, "public", "data", colName, docId);
}

function cloudColRef(colName) {
  return window._FB_SDK.collection(db, "artifacts", APP_ID, "public", "data", colName);
}

async function refreshPaymentsFromCloud(showMsg = false) {
  loadLocalPaymentsAndNotifs();
  if (isCloudReady && db && window._FB_SDK) {
    try {
      const pSnap = await window._FB_SDK.getDocs(cloudColRef("payments"));
      const fetchedPays = [];
      pSnap.forEach(d => fetchedPays.push({ id: d.id, ...d.data() }));
      if (fetchedPays.length) {
        allPaymentsList = mergePaymentsLists(fetchedPays, allPaymentsList);
        persistLocalPaymentsAndNotifs();
      }
    } catch {}
    try {
      const nSnap = await window._FB_SDK.getDocs(cloudColRef("notifs"));
      const fetchedNotifs = [];
      nSnap.forEach(d => fetchedNotifs.push({ id: d.id, ...d.data() }));
      if (fetchedNotifs.length) {
        const map = new Map();
        [...allNotifsList, ...fetchedNotifs].forEach(n => { if (n && n.id) map.set(n.id, n); });
        allNotifsList = Array.from(map.values()).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        persistLocalPaymentsAndNotifs();
      }
    } catch {}
  }
  if (currentUser && currentUser.isAdmin) {
    await refreshAdminUsersFromCloud();
    try {
      if (isCloudReady && db && window._FB_SDK) {
        const lSnap = await window._FB_SDK.getDocs(cloudColRef("login_logs"));
        const fetchedLogs = [];
        lSnap.forEach(d => fetchedLogs.push({ id: d.id, ...d.data() }));
        if (fetchedLogs.length) {
          allLoginLogsList = mergeLoginLogsLists(fetchedLogs, allLoginLogsList);
          persistLoginLogsLocal();
        }
      }
    } catch {}
  }
  await loadCourseContentFromCloud();
  renderCurrentViewPdfs();
  checkAdminLivePayments();
  if (activeViewId === "view-admin") {
    renderAdminPayments();
    renderAdminNotifs();
  }
  if (showMsg) showToast(isCloudReady ? "☁️ Cloud payments synced!" : "Local payments refreshed!", "🔄");
}

let realtimeListenersAttached = false;
function attachRealtimeCloudListeners() {
  if (!isCloudReady || !db || !window._FB_SDK.onSnapshot || realtimeListenersAttached) return;
  realtimeListenersAttached = true;
  try {
    window._FB_SDK.onSnapshot(cloudColRef("payments"), snap => {
      const list = [];
      snap.forEach(d => list.push({ id: d.id, ...d.data() }));
      allPaymentsList = mergePaymentsLists(list, allPaymentsList);
      persistLocalPaymentsAndNotifs();
      checkAdminLivePayments();
      if (activeViewId === "view-admin") renderAdminPayments();
    }, () => {});
  } catch {}
  try {
    window._FB_SDK.onSnapshot(cloudColRef("notifs"), snap => {
      const list = [];
      snap.forEach(d => list.push({ id: d.id, ...d.data() }));
      if (list.length) {
        allNotifsList = list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        persistLocalPaymentsAndNotifs();
        if (activeViewId === "view-admin") renderAdminNotifs();
      }
    }, () => {});
  } catch {}
}

async function initFirebaseCloud(customCfg = null) {
  const pill = document.getElementById("cloud-status-pill");
  const badge = document.getElementById("admin-cloud-badge");
  const cfg = customCfg || HOSTING_CONFIG.firebaseConfig || (typeof __firebase_config !== "undefined" ? JSON.parse(__firebase_config) : null);
  if (!cfg || !window._FB_SDK) {
    isCloudReady = false;
    if (pill) pill.textContent = "💾 Local Mode (Add Firebase in Admin)";
    if (badge) badge.textContent = "Local Mode";
    checkAdminLivePayments();
    return;
  }
  try {
    const app = window._FB_SDK.getApps().length ? window._FB_SDK.getApp() : window._FB_SDK.initializeApp(cfg);
    auth = window._FB_SDK.getAuth(app);
    db = window._FB_SDK.getFirestore(app);
    try {
      if (typeof __initial_auth_token !== "undefined" && __initial_auth_token) {
        await window._FB_SDK.signInWithCustomToken(auth, __initial_auth_token);
      } else {
        await window._FB_SDK.signInAnonymously(auth);
      }
    } catch {}
    isCloudReady = true;
    if (pill) pill.textContent = "☁️ Cloud Live Connected";
    if (badge) badge.textContent = "☁️ Connected";
    attachRealtimeCloudListeners();
    await loadHostingConfigFromCloud();
    await syncCurrentUserFromCloud();
    await refreshPaymentsFromCloud(false);
  } catch (err) {
    console.error("Firebase init failed:", err);
    isCloudReady = false;
    if (pill) pill.textContent = "💾 Local Mode";
    if (badge) badge.textContent = "Connection Error";
  }
  checkAdminLivePayments();
}

// 17. BOOTSTRAP
window.addEventListener("rks-fb-ready", () => initFirebaseCloud());
window.onload = function () {
  try { history.replaceState({ rksView: "view-dashboard", t: Date.now() }, "", window.location.href); } catch {}
  loadLocalPaymentsAndNotifs();
  loadLoginLogsLocal();
  applyBrandMediaUI();
  initLivePaymentChannel();
  restoreSessionFromMemory();
  if (!currentUser && window.location.hash && window.location.hash !== "#home") {
    try { history.replaceState({ rksView: "view-dashboard" }, "", "#home"); } catch {}
  }
  renderPgDashboardCards();
  updateExtractorPaperOptions();
  populateAdminPlus2Subjects();
  populateAdminUnivTargets();
  if (window._FB_SDK) initFirebaseCloud();
};

// 18. UNIVERSAL PDF MANAGER (ALL STREAMS: +2, +3, B.Ed, PG CPET & UGC NET UNITS)
let universalPdfTarget = { key: "", label: "" };

function normalizePdfViewUrl(url) {
  const s = String(url || "").trim();
  if (!s) return "";
  if (s.startsWith("data:application/pdf")) return s;
  // Convert Google Drive share link to embeddable preview link
  const m = s.match(/drive\.google\.com\/file\/d\/([^\/]+)/i);
  if (m && m[1]) return `https://drive.google.com/file/d/${m[1]}/preview`;
  return s;
}

function normalizePdfDownloadUrl(url) {
  const s = String(url || "").trim();
  if (!s) return "";
  if (s.startsWith("data:application/pdf")) return s;
  const m = s.match(/drive\.google\.com\/file\/d\/([^\/]+)/i);
  if (m && m[1]) return `https://drive.google.com/uc?export=download&id=${m[1]}`;
  return s;
}

let activePdfBlobUrl = null;
function openPdfReader(url, title = "Study PDF") {
  if (!requireLogin("Please Login first to read PDFs!", () => openPdfReader(url, title))) return;
  let viewUrl = normalizePdfViewUrl(url);
  let dlUrl = normalizePdfDownloadUrl(url);
  if (!viewUrl) { showToast("Invalid PDF link!", "⚠️"); return; }

  // Convert base64 data URL into Blob URL so Chrome/Android displays it reliably
  if (viewUrl.startsWith("data:application/pdf;base64,")) {
    try {
      if (activePdfBlobUrl) { URL.revokeObjectURL(activePdfBlobUrl); activePdfBlobUrl = null; }
      const b64 = viewUrl.split(",")[1];
      const binStr = atob(b64);
      const len = binStr.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) bytes[i] = binStr.charCodeAt(i);
      const blob = new Blob([bytes], { type: "application/pdf" });
      activePdfBlobUrl = URL.createObjectURL(blob);
      viewUrl = activePdfBlobUrl;
      dlUrl = activePdfBlobUrl;
    } catch (e) {
      console.error("Blob PDF error:", e);
    }
  }

  document.getElementById("pdf-reader-title").textContent = title;
  document.getElementById("pdf-reader-frame").src = viewUrl;
  const dlBtn = document.getElementById("pdf-reader-download-btn");
  if (dlBtn) {
    dlBtn.href = dlUrl;
    dlBtn.setAttribute("download", String(title).replace(/[^a-zA-Z0-9_-]+/g, "_") + ".pdf");
  }
  const m = document.getElementById("pdf-reader-modal");
  m.classList.remove("hidden");
  m.classList.add("flex");
}

function closePdfReader() {
  const m = document.getElementById("pdf-reader-modal");
  const frame = document.getElementById("pdf-reader-frame");
  if (frame) frame.src = "";
  m.classList.add("hidden");
  m.classList.remove("flex");
}

function openUniversalPdfUpload(key, label) {
  if (!currentUser || !currentUser.isAdmin) { showToast("Admin login required!", "🔒"); return; }
  universalPdfTarget = { key, label: label || key };
  document.getElementById("admin-pdf-modal-target").textContent = `Target: ${universalPdfTarget.label}`;
  document.getElementById("updf-title").value = "";
  document.getElementById("updf-url").value = "";
  document.getElementById("updf-file").value = "";
  const m = document.getElementById("admin-pdf-upload-modal");
  m.classList.remove("hidden");
  m.classList.add("flex");
}

function openUniversalPdfUploadForCurrentUnit() {
  const unitKey = `${activePaperKey}_u${activeUnitIndex + 1}`;
  const meta = PAPER_META[activePaperKey] || { title: activePaperKey };
  const uTitle = ((PAPER_UNITS[activePaperKey] || [])[activeUnitIndex] || {}).title || `Unit ${activeUnitIndex + 1}`;
  openUniversalPdfUpload(unitKey, `${meta.title} — ${uTitle}`);
}

function closeUniversalPdfUpload() {
  const m = document.getElementById("admin-pdf-upload-modal");
  m.classList.add("hidden");
  m.classList.remove("flex");
}

async function saveUniversalPdfFromModal() {
  const key = universalPdfTarget.key;
  if (!key) return;
  const title = (document.getElementById("updf-title").value || "").trim();
  const urlVal = (document.getElementById("updf-url").value || "").trim();
  const fileInp = document.getElementById("updf-file");
  const saveBtn = document.getElementById("updf-save-btn");

  if (!title) { showToast("Please enter PDF Title!", "⚠️"); return; }
  let finalUrl = urlVal;
  if (!finalUrl && fileInp.files && fileInp.files[0]) {
    const file = fileInp.files[0];
    if (file.size > 750000) {
      showToast("File > 700 KB! Please upload to Google Drive and paste the link.", "⚠️");
      return;
    }
    if (saveBtn) { saveBtn.disabled = true; saveBtn.textContent = "⏳ Uploading PDF..."; }
    finalUrl = await new Promise((resolve) => {
      const r = new FileReader();
      r.onload = () => resolve(r.result || "");
      r.onerror = () => resolve("");
      r.readAsDataURL(file);
    });
  }
  if (!finalUrl) {
    if (saveBtn) { saveBtn.disabled = false; saveBtn.textContent = "🚀 Save & Publish PDF Live"; }
    showToast("Paste a PDF link or attach a PDF file!", "⚠️");
    return;
  }

  if (!courseCloudContent[key]) courseCloudContent[key] = { notes: [], pdfs: [] };
  if (!Array.isArray(courseCloudContent[key].pdfs)) courseCloudContent[key].pdfs = [];
  courseCloudContent[key].pdfs.unshift({
    id: "pdf_" + Date.now(),
    title,
    url: finalUrl,
    addedAt: Date.now()
  });

  let cloudOk = false;
  if (isCloudReady && db && window._FB_SDK) {
    try {
      await window._FB_SDK.setDoc(cloudDocRef("course_content", key), courseCloudContent[key]);
      cloudOk = true;
    } catch (e) {
      console.error("Cloud PDF save failed:", e);
      showToast("⚠️ Cloud save failed (" + (e.message || "error") + "). Saved locally!", "⚠️");
    }
  }
  try { localStorage.setItem("rks_course_pdfs_cache_v1", JSON.stringify(courseCloudContent)); } catch {}

  if (saveBtn) { saveBtn.disabled = false; saveBtn.textContent = "🚀 Save & Publish PDF Live"; }
  closeUniversalPdfUpload();
  renderCurrentViewPdfs();
  showToast("✅ PDF published live for students!", "📄");
}

async function deleteCoursePdf(key, pdfId) {
  if (!currentUser || !currentUser.isAdmin) return;
  if (!courseCloudContent[key] || !Array.isArray(courseCloudContent[key].pdfs)) return;
  courseCloudContent[key].pdfs = courseCloudContent[key].pdfs.filter(p => p.id !== pdfId);
  if (isCloudReady && db && window._FB_SDK) {
    try { await window._FB_SDK.setDoc(cloudDocRef("course_content", key), courseCloudContent[key]); } catch {}
  }
  try { localStorage.setItem("rks_course_pdfs_cache_v1", JSON.stringify(courseCloudContent)); } catch {}
  renderCurrentViewPdfs();
  showToast("PDF removed.", "🗑️");
}

function buildPdfCardsHtml(key, pdfs) {
  const isAdm = currentUser && currentUser.isAdmin;
  if (!pdfs || !pdfs.length) {
    return '<div class="col-span-full text-xs text-slate-500 py-2">No PDFs uploaded yet for this section.</div>';
  }
  return pdfs.map((p, idx) => {
    const pid = p.id || `legacy_${idx}`;
    const safeTitle = escapeHtml(p.title || "Study PDF");
    const safeUrl = escapeHtml(p.url || "");
    const dlUrl = escapeHtml(normalizePdfDownloadUrl(p.url || ""));
    return `
      <div class="bg-white border border-slate-200 rounded-2xl p-3.5 flex flex-col justify-between gap-2.5 shadow-sm">
        <div class="flex items-start gap-2.5">
          <span class="text-xl shrink-0">📄</span>
          <div class="min-w-0">
            <div class="text-xs sm:text-sm font-black text-slate-900 break-words">${safeTitle}</div>
            ${p.addedAt ? `<div class="text-[10px] text-slate-400 font-semibold">${new Date(p.addedAt).toLocaleDateString()}</div>` : ""}
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-1.5">
          ${currentUser
            ? `<button type="button" onclick="openPdfReader('${escJsAttr(p.url || "")}', '${escJsAttr(p.title || "Study PDF")}')" class="btn-3d flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-[11px] px-3 py-1.5 rounded-xl">📖 Read PDF</button>
               <a href="${dlUrl}" target="_blank" download class="btn-3d bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black text-[11px] px-3 py-1.5 rounded-xl">⬇️ Download</a>`
            : `<button type="button" onclick="requireLogin('Please Login first to read or download PDFs!')" class="btn-3d flex-1 bg-slate-800 text-white font-black text-[11px] px-3 py-1.5 rounded-xl">🔒 Login to View / Download</button>`}
          ${isAdm ? `<button type="button" onclick="deleteCoursePdf('${key}', '${pid}')" class="bg-rose-100 hover:bg-rose-200 text-rose-800 font-black text-[11px] px-2.5 py-1.5 rounded-xl" title="Delete PDF">🗑️</button>` : ""}
        </div>
      </div>
    `;
  }).join("");
}

function renderUnitPdfsSection(paperKey, unitIndex) {
  const key = `${paperKey}_u${unitIndex + 1}`;
  const upBtn = document.getElementById("unit-admin-upload-pdf-btn");
  if (upBtn) upBtn.classList.toggle("hidden", !(currentUser && currentUser.isAdmin));
  const listEl = document.getElementById("unit-pdfs-list");
  if (!listEl) return;
  const pdfs = (courseCloudContent[key] && courseCloudContent[key].pdfs) || [];
  listEl.innerHTML = buildPdfCardsHtml(key, pdfs);
}

function renderBedPdfsSection() {
  const upBtn = document.getElementById("bed-admin-upload-pdf-btn");
  if (upBtn) upBtn.classList.toggle("hidden", !(currentUser && currentUser.isAdmin));
  const listEl = document.getElementById("bed-pdfs-list");
  if (!listEl) return;
  const pdfs = (courseCloudContent["bed_odisha"] && courseCloudContent["bed_odisha"].pdfs) || [];
  listEl.innerHTML = buildPdfCardsHtml("bed_odisha", pdfs);
}

function renderCurrentViewPdfs() {
  if (activeViewId === "view-unit-sets") renderUnitPdfsSection(activePaperKey, activeUnitIndex);
  else if (activeViewId === "view-bed-hub") renderBedPdfsSection();
  else if (activeViewId === "view-pg-hub") openPgHub(activePaperKey);
  else if (activeViewId === "view-plus3-hub") {
    renderPlus3Hub();
    const mod = document.getElementById("chse-syllabus-modal");
    if (mod && !mod.classList.contains("hidden") && activePlus3ModalCtx.unitKey) {
      openPlus3UnitContent(activePlus3ModalCtx.unitKey, activePlus3ModalCtx.title);
    }
  } else if (activeViewId === "view-plus2-hub") {
    const mod = document.getElementById("chse-syllabus-modal");
    if (mod && !mod.classList.contains("hidden") && activeChseModalCtx.subjId) {
      openChseSubjectModal(activeChseModalCtx.yr, activeChseModalCtx.subjId);
    }
  }
}

function applyBrandMediaUI() {
  if (HOSTING_CONFIG.founderPhoto) {
    const img = document.getElementById("founder-profile-img");
    const fb = document.getElementById("founder-profile-fallback");
    if (img) { img.src = HOSTING_CONFIG.founderPhoto; img.style.display = "block"; }
    if (fb) fb.style.display = "none";
  }
  if (HOSTING_CONFIG.paymentQr) {
    const prev = document.getElementById("admin-qr-preview");
    if (prev) { prev.src = HOSTING_CONFIG.paymentQr; prev.classList.remove("hidden"); }
  }
  const upiDisp = document.getElementById("pay-upi-display");
  if (upiDisp && HOSTING_CONFIG.upiId) upiDisp.textContent = HOSTING_CONFIG.upiId;
}

async function loadHostingConfigFromCloud() {
  if (isCloudReady && db && window._FB_SDK) {
    try {
      const snap = await window._FB_SDK.getDoc(cloudDocRef("app_meta", "hosting_config"));
      if (snap.exists()) {
        const cloudCfg = snap.data() || {};
        HOSTING_CONFIG = {
          ...HOSTING_CONFIG,
          ...cloudCfg,
          firebaseConfig: (cloudCfg.firebaseConfig && cloudCfg.firebaseConfig.apiKey) ? cloudCfg.firebaseConfig : HOSTING_CONFIG.firebaseConfig
        };
        try { localStorage.setItem(LOCAL_CONFIG_KEY, JSON.stringify(HOSTING_CONFIG)); } catch {}
      }
    } catch {}
  }
  applyBrandMediaUI();
}

async function loadCourseContentFromCloud() {
  try {
    const localCache = JSON.parse(localStorage.getItem("rks_course_pdfs_cache_v1") || "{}");
    if (localCache && typeof localCache === "object") courseCloudContent = { ...localCache, ...courseCloudContent };
  } catch {}
  if (isCloudReady && db && window._FB_SDK) {
    try {
      const snap = await window._FB_SDK.getDocs(cloudColRef("course_content"));
      snap.forEach(d => { courseCloudContent[d.id] = d.data(); });
      try { localStorage.setItem("rks_course_pdfs_cache_v1", JSON.stringify(courseCloudContent)); } catch {}
    } catch {}
  }
}
