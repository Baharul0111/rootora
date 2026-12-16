/* Rootora demo — sample data + an in-browser "backend" saved in localStorage.
   Everything here is DEMO data. Dates are generated relative to "now" so the demo always looks fresh. */
(function (R) {
  'use strict';
  const KEY = 'rootora.demo.v4';
  const SEED_VERSION = 3;
  const IST = 'Asia/Kolkata';
  const DAY = 86400000;

  // ---------- Static content ----------
  R.LANGUAGES = [
    {
      code: 'hi', name: 'Hindi', native: 'हिन्दी', script: 'Devanagari', fontClass: 'hi', greeting: 'नमस्ते', greetingEn: 'Namaste',
      color: '#E34234', bg: '#E34234', fg: '#FFFFFF', speakers: '600M+', tagline: 'The language of a billion stories',
      description: 'From Panchatantra fables to Bollywood songs — children learn to read Devanagari, speak with grandparents and enjoy stories that travel across India.',
      letters: ['अ', 'आ', 'क', 'ख', 'ग', 'म', 'र', 'स'], words: [['माँ', 'maa', 'mother'], ['घर', 'ghar', 'home'], ['दोस्त', 'dost', 'friend']],
    },
    {
      code: 'as', name: 'Assamese', native: 'অসমীয়া', script: 'Assamese', fontClass: 'as', greeting: 'নমস্কাৰ', greetingEn: 'Nomoskar',
      color: '#9C78DC', bg: '#CBB3E8', fg: '#141116', speakers: '15M+', tagline: 'Songs of the Brahmaputra',
      description: 'The language of Bihu, borgeet and the gamosa. Learn to speak, read and write Assamese — from the very first letter.',
      letters: ['অ', 'আ', 'ক', 'খ', 'ৰ', 'ৱ', 'ম', 'স'], words: [['আই', 'aai', 'mother'], ['ঘৰ', 'ghor', 'home'], ['বন্ধু', 'bondhu', 'friend']],
    },
    {
      code: 'bn', name: 'Bengali', native: 'বাংলা', script: 'Bengali', fontClass: 'bn', greeting: 'নমস্কার', greetingEn: 'Nomoshkar',
      color: '#A8D61A', bg: '#D4FF3F', fg: '#141116', speakers: '270M+', tagline: 'The sweetest tongue',
      description: 'Rabindranath Tagore’s language. Rhymes, Durga Puja stories, Pohela Boishakh songs and everyday conversation for the whole family.',
      letters: ['অ', 'আ', 'ক', 'খ', 'গ', 'ঙ', 'ম', 'স'], words: [['মা', 'maa', 'mother'], ['বাড়ি', 'baari', 'home'], ['বন্ধু', 'bondhu', 'friend']],
    },
  ];
  R.COMING_SOON = ['Urdu', 'Odia', 'Tamil', 'Punjabi', 'Marathi'];
  R.lang = (code) => R.LANGUAGES.find((l) => l.code === code);

  R.FEATURES = [
    { icon: 'message', title: 'Mother Tongue Programme', text: 'Learn to read, write, speak and understand the language of your family.' },
    { icon: 'compass', title: 'Roots of India', text: 'Indian history, geography, regional heritage and traditions — told as stories.' },
    { icon: 'mic', title: 'Meet Your Roots', text: 'Special sessions with historians, authors, scholars and cultural experts.' },
    { icon: 'clipboard', title: 'Monthly Assessment', text: 'Reading, writing, listening and speaking — measured every month.' },
    { icon: 'globe', title: 'Global Student Community', text: 'Children from different countries meet, share and learn together.' },
    { icon: 'award', title: 'Annual Heritage Certificate', text: 'A structured certificate after each academic level is completed.' },
  ];

  // Subjects taught in every language (Hindi, Assamese, Bengali)
  R.SUBJECTS = [
    {
      key: 'history', icon: 'compass', name: 'Indian History', tagline: 'Taught in your mother tongue',
      native: { hi: 'भारतीय इतिहास', as: 'ভাৰতীয় ইতিহাস', bn: 'ভারতীয় ইতিহাস' },
      text: 'From the Indus Valley to independence — India’s story told in the language of your family.',
      levels: ['Picture stories of kings, rivers and festivals', 'Famous Indians and the map of India', 'Empires, the freedom struggle and timelines', 'Projects on regional and modern history'],
      topics: [['Ancient India', 'Indus Valley, the Vedic age and great early thinkers.'], ['Empires & kingdoms', 'Mauryas, Guptas, Cholas, Mughals and the Ahoms.'], ['Regional history', 'Assam, Bengal and North India through the ages.'], ['Freedom struggle', 'Gandhi, Netaji, Tagore and the road to 1947.'], ['Modern India', 'The Republic, its states and its people.']],
    },
    {
      key: 'law', icon: 'clipboard', name: 'Indian Basic Law', tagline: 'Civics made simple',
      native: { hi: 'भारतीय मूल कानून', as: 'ভাৰতীয় মৌলিক আইন', bn: 'ভারতীয় মৌলিক আইন' },
      text: 'The Constitution, rights and duties — explained simply, so children understand how India works.',
      levels: ['Rules, fairness and the national symbols', 'Rights and duties at home and school', 'The Constitution and how India is governed', 'Fundamental Rights, courts and everyday law'],
      topics: [['The Constitution', 'The Preamble and why India celebrates 26 January.'], ['Fundamental Rights', 'Equality, freedom, education and more.'], ['Fundamental Duties', 'What every citizen owes the nation.'], ['How India is governed', 'Parliament, courts, states and panchayats.'], ['Everyday law', 'Children’s rights, consumer rights and staying safe.']],
    },
  ];

  R.AGE_GROUPS = [
    { key: '5-7', name: 'Little Roots', ages: 'Ages 5–7', text: 'Sounds, letters, rhymes and picture stories.', icon: 'sprout' },
    { key: '8-11', name: 'Growing Roots', ages: 'Ages 8–11', text: 'Reading short texts, writing words, daily conversation.', icon: 'leaf' },
    { key: '12-15', name: 'Strong Roots', ages: 'Ages 12–15', text: 'Comprehension, essays, culture and history projects.', icon: 'book' },
    { key: '16+', name: 'Deep Roots', ages: 'Teens 16+ & adults', text: 'Fluency, literature and confident conversation.', icon: 'cap' },
  ];

  R.LEVELS = [
    { n: 1, name: 'Akshar', meaning: 'Letters', text: 'Script, sounds and first words' },
    { n: 2, name: 'Shabd', meaning: 'Words', text: 'Reading words, simple sentences, greetings' },
    { n: 3, name: 'Vakya', meaning: 'Sentences', text: 'Short stories, writing paragraphs, conversation' },
    { n: 4, name: 'Katha', meaning: 'Stories', text: 'Literature, culture projects, fluent speaking' },
  ];
  R.CLASSES_PER_LEVEL = 24;

  R.FESTIVALS = [
    { name: 'Bihu', region: 'Assam', icon: 'drum', text: 'Dhol rhythms, Bihu songs, pitha recipes and the story of the harvest.' },
    { name: 'Durga Puja', region: 'Bengal', icon: 'lotus', text: 'The legend of Ma Durga, alpana art and pandal-hopping vocabulary.' },
    { name: 'Eid', region: 'Across India', icon: 'moon', text: 'Stories of sharing, Eidi traditions and greetings in every language.' },
    { name: 'Diwali', region: 'Across India', icon: 'flame', text: 'Diya crafts, the Ramayana retold and festive words for little learners.' },
  ];

  R.PRICING = {
    group: [
      { name: 'Foundation', classes: 4, fee: 45, per: 'month', features: ['4 live group classes a month', 'Small batches of up to 8', 'Monthly assessment report', 'Festival sessions included'] },
      { name: 'Standard', classes: 8, fee: 79, per: 'month', featured: true, features: ['8 live group classes a month', 'Small batches of up to 8', 'Monthly assessment report', 'Meet Your Roots sessions', 'Heritage certificate track'] },
      { name: 'Premium', classes: 12, fee: 109, per: 'month', features: ['12 live group classes a month', 'Priority batch timings', 'Monthly parent–teacher check-in', 'All community events', 'Heritage certificate track'] },
    ],
    private: [
      { name: 'Personal 4', classes: '4 × 60 min', fee: 100 },
      { name: 'Personal 8', classes: '8 × 60 min', fee: 180 },
      { name: 'Personal 12', classes: '12 × 60 min', fee: 255 },
    ],
    extras: [
      { name: 'Placement assessment', fee: 'Free', text: 'A 30-minute class to find the right level.' },
      { name: 'Special expert workshop', fee: '$15–$25', text: 'Meet Your Roots talks with historians and authors.' },
    ],
  };

  // Founders & institutional leadership (content supplied by the academy)
  R.LEADERS = [
    {
      id: 'jabir-ahmed', name: 'Jabir Ahmed', initials: 'JA', accent: '#B9674B', group: 'founder',
      badge: 'Founder', title: 'Founder & Chief Executive Officer (CEO)',
      focus: ['Organisational Leadership', 'Operations & Admissions', 'Business Development'],
      summary: 'Leads the whole organisation — from daily operations and class coordination to admissions, partnerships and growth.',
      bio: [
        'Jabir Ahmed is the Founder and Chief Executive Officer of ROOTORA ACADEMY. He oversees the entire organisation and manages its overall institutional operations.',
        'His work spans everyday operations and class coordination, international student admissions and parent relations, teacher recruitment and administration, as well as business development, marketing, international partnerships and financial management.',
        'He is responsible for the academy’s overall institutional development — building an organisation that helps children around the world stay connected to their Indian roots.',
      ],
      responsibilities: ['Overall business management', 'Organisational strategy', 'Academic operations coordination', 'Class management and coordination', 'International student admissions', 'Parent relations', 'Teacher recruitment and administration', 'Business development', 'Marketing and branding', 'International partnerships', 'Financial and administrative management', 'Overall institutional development'],
      authority: 'Overall organisational, operational and business leadership',
      stats: [['CEO', 'Founder'], ['12', 'Areas of responsibility'], ['Global', 'Families served']],
    },
    {
      id: 'marufa-mazumdar', name: 'Begum Marufa Mazumdar', initials: 'MM', accent: '#C5A15A', group: 'founder',
      badge: 'Co-Founder', title: 'Co-Founder & Academic Director',
      focus: ['M.A. in History', 'B.Ed.', '4+ Years as Faculty'],
      summary: 'Leads the academic department — curriculum, language programmes, history and heritage education — and supervises the teaching faculty.',
      bio: [
        'Begum Marufa Mazumdar is the Co-Founder and Academic Director of ROOTORA ACADEMY. She holds a Master of Arts (M.A.) in History and a Bachelor of Education (B.Ed.), and has more than four years of experience as a faculty member.',
        'She leads the academic department: curriculum development, language programme planning, Indian history and heritage education, Assamese and Hindi language education and foundational Sanskrit.',
        'She supervises the teaching faculty, guides lesson planning, coordinates student learning evaluation and is responsible for academic quality across the academy. The Academic Assessment & Review Team works under her coordination.',
      ],
      responsibilities: ['Academic leadership', 'Curriculum development', 'Language programme planning', 'Indian history and heritage education', 'Assamese and Hindi language education', 'Foundational Sanskrit education', 'Teacher supervision', 'Lesson planning', 'Academic quality control', 'Student learning evaluation coordination'],
      authority: 'Head of the academic department and teaching faculty',
      stats: [['M.A.', 'History'], ['B.Ed.', 'Education'], ['4+', 'Years as faculty']],
    },
  ];
  // Academic Assessment & Review Team (PhD-qualified experts, coordinated by the Academic Director)
  R.EXPERTS = [
    {
      id: 'niaz-ahmed', name: 'Dr. Niaz Ahmed', initials: 'NA', accent: '#14243D', group: 'expert',
      badge: 'Academic Assessment & Review Team', title: 'Academic Expert – Assessment & Review',
      focus: ['Ph.D. in Political Science', '10+ Years of Research & Educational Experience'],
      summary: 'Placement assessments, academic evaluation and curriculum review — with a specialism in Indian history, political thought and society.',
      bio: [
        'Dr. Niaz Ahmed holds a Ph.D. in Political Science and brings more than ten years of research and educational experience to ROOTORA ACADEMY.',
        'As a member of the Academic Assessment & Review Team, he supports student placement assessments, reviews students’ work and learning outcomes, carries out academic quality checks and curriculum review, and gives subject-specific guidance to teachers — particularly in Indian history, political thought, heritage and society.',
      ],
      responsibilities: ['Student placement assessments', 'Academic assessment and evaluation', 'Reviewing students’ work', 'Reviewing learning outcomes', 'Academic quality checks', 'Curriculum review', 'Specialist teaching sessions', 'Academic feedback', 'Subject guidance for teachers'],
      authority: 'Works under the coordination of the Academic Director',
      stats: [['Ph.D.', 'Political Science'], ['10+', 'Years experience'], ['4', 'Skills reviewed']],
    },
  ];
  R.leader = (id) => R.LEADERS.find((l) => l.id === id) || R.EXPERTS.find((l) => l.id === id);
  R.FACULTY_TEAMS = [
    { name: 'Language Faculty', who: 'Hindi, Bengali & Assamese teachers', text: 'Live classes for every level.', icon: 'message', href: '#/teachers' },
    { name: 'Culture Faculty', who: 'History, literature & heritage', text: 'Storytelling, festivals and Roots of India.', icon: 'book', href: '#/heritage' },
    { name: 'Research & Evaluation', who: 'Led by Dr. Niaz Ahmed', text: 'Reviews, evaluation and improvement.', icon: 'chart', href: '#/research' },
  ];

  R.HERITAGE_TIMELINE = [
    ['c. 2600–1900 BCE', 'Indus Valley Civilisation', 'Planned cities such as Harappa and Mohenjo-daro.'],
    ['c. 322–185 BCE', 'Maurya Empire', 'Emperor Ashoka and his edicts carved in stone.'],
    ['c. 320–550 CE', 'Gupta period', 'A classical age of art, mathematics and astronomy.'],
    ['1228–1826', 'Ahom kingdom', 'Ruled Assam for almost six hundred years.'],
    ['19th century', 'Bengal Renaissance', 'Reformers, writers and Rabindranath Tagore.'],
    ['1947', 'Independence', 'India becomes free on 15 August.'],
    ['1950', 'Republic Day', 'The Constitution comes into force on 26 January.'],
  ];

  // ---------- Seed people ----------
  const TEACHERS = [
    { id: 't1', name: 'Ananya Sharma', accent: 'vermilion', languages: ['hi'], rate: 28, years: 9, city: 'Lucknow',
      headline: 'Hindi through stories, songs and a lot of laughter',
      bio: 'I have taught Hindi to children in India and across the diaspora for nine years. My classes mix Panchatantra tales, simple songs and real conversations so children feel confident talking to their grandparents. Parents receive a short note after every class.',
      quals: ['M.A. Hindi Literature', 'B.Ed. — Primary Education', 'Certified in teaching Hindi as a second language'],
      specialties: ['Storytelling', 'Reading Devanagari', 'Conversation'], ages: ['5-7', '8-11', '12-15'], speaks: ['Hindi', 'English', 'Urdu'],
      avail: [[2, 270, 480], [3, 270, 480], [4, 270, 480], [5, 270, 480], [6, 1140, 1410], [0, 1140, 1350]], lessonsBase: 1240, calendar: true },
    { id: 't2', name: 'Pranjal Baruah', accent: 'emerald', languages: ['as'], rate: 24, years: 7, city: 'Guwahati',
      headline: 'Assamese for curious kids — Bihu songs to borgeet',
      bio: 'Born and raised in Guwahati, I love sharing Assam’s songs, stories and festivals. Children learn the script step by step and practise speaking from the very first class. I also lead our Magh Bihu and Rongali Bihu community sessions.',
      quals: ['M.A. Assamese, Gauhati region', 'Diploma in Elementary Education', '7 years teaching online'],
      specialties: ['Bihu culture', 'Script & handwriting', 'Pronunciation'], ages: ['5-7', '8-11'], speaks: ['Assamese', 'English', 'Hindi'],
      avail: [[2, 300, 480], [4, 300, 480], [6, 1170, 1410], [0, 1170, 1410]], lessonsBase: 860, calendar: true },
    { id: 't3', name: 'Moumita Das', accent: 'teal', languages: ['bn'], rate: 26, years: 11, city: 'Kolkata',
      headline: 'Bengali with Tagore rhymes and everyday conversation',
      bio: 'I have spent eleven years helping children of Bengali families abroad read, write and speak with joy. We read Sukumar Ray rhymes, write letters to grandparents and act out Durga Puja stories. Every month parents get a clear reading, writing, listening and speaking report.',
      quals: ['M.A. Bengali Literature', 'B.Ed. — Language Teaching', 'Trained in heritage-language pedagogy'],
      specialties: ['Rhymes & poems', 'Writing practice', 'Durga Puja stories'], ages: ['5-7', '8-11', '12-15', '16+'], speaks: ['Bengali', 'English', 'Hindi'],
      avail: [[1, 270, 510], [2, 270, 510], [3, 270, 510], [4, 270, 510], [5, 270, 510], [6, 1110, 1410], [0, 1110, 1410]], lessonsBase: 1580, calendar: true },
    { id: 't4', name: 'Rituparna Kalita', accent: 'plum', languages: ['as', 'bn'], rate: 25, years: 6, city: 'Jorhat',
      headline: 'Two scripts, one joyful classroom — Assamese & Bengali',
      bio: 'I teach both Assamese and Bengali and help families who speak one at home and want their children to read the other. My classes are playful for little ones and structured for teens preparing for the Heritage Certificate.',
      quals: ['M.A. Linguistics', 'Certificate in Child Psychology'], specialties: ['Bilingual families', 'Grammar made simple'], ages: ['8-11', '12-15'], speaks: ['Assamese', 'Bengali', 'English'],
      avail: [[1, 300, 450], [3, 300, 450], [5, 300, 450], [6, 1200, 1380]], lessonsBase: 640, calendar: false },
    { id: 't5', name: 'Vikram Joshi', accent: 'marigold', languages: ['hi'], rate: 22, years: 4, city: 'Jaipur',
      headline: 'Little Roots specialist — Hindi for ages 5 to 8',
      bio: 'Puppets, picture cards and movement games: I make the first steps in Hindi feel like play. Perfect for children who understand a little Hindi at home but are shy to speak.',
      quals: ['B.A. Hindi', 'Montessori Early Years Certificate'], specialties: ['Early years', 'Phonics', 'Games'], ages: ['5-7', '8-11'], speaks: ['Hindi', 'English', 'Rajasthani'],
      avail: [[2, 270, 420], [3, 270, 420], [4, 270, 420], [6, 1140, 1320], [0, 1140, 1320]], lessonsBase: 410, calendar: false },
    { id: 't6', name: 'Farhana Begum', accent: 'indigo', languages: ['bn', 'as', 'hi'], rate: 30, years: 13, city: 'Silchar',
      headline: 'Heritage literature and confident speaking for teens',
      bio: 'With thirteen years of teaching, I prepare older children and adults to read literature, write essays and speak with confidence. I host our Eid storytelling sessions and the Meet Your Roots author series.',
      quals: ['M.Phil. Comparative Literature', 'B.Ed.', 'Assessment Board member'], specialties: ['Literature', 'Essay writing', 'Public speaking'], ages: ['12-15', '16+'], speaks: ['Bengali', 'Assamese', 'Hindi', 'Urdu', 'English'],
      avail: [[1, 300, 480], [2, 300, 480], [4, 300, 480], [6, 1080, 1380], [0, 1080, 1380]], lessonsBase: 2100, calendar: true },
    { id: 't7', name: 'Kabir Saikia', accent: 'vermilion', languages: ['as'], rate: 20, years: 3, city: 'Dibrugarh',
      headline: 'Conversation-first Assamese for beginners',
      bio: 'I focus on speaking from day one: greetings, family words, food, festivals. Great for children who have never spoken Assamese and for parents who want to learn alongside them.',
      quals: ['B.A. Assamese', 'TEFL-style conversation training'], specialties: ['Beginners', 'Conversation', 'Parents welcome'], ages: ['8-11', '16+'], speaks: ['Assamese', 'English'],
      avail: [[3, 300, 480], [5, 300, 480], [6, 1200, 1410], [0, 1200, 1410]], lessonsBase: 220, calendar: false },
    { id: 't8', name: 'Sanjukta Roy', accent: 'emerald', languages: ['bn'], rate: 23, years: 5, city: 'Shantiniketan',
      headline: 'Bengali songs, alpana art and reading for young learners',
      bio: 'Trained in music and education in Shantiniketan, I bring Rabindra Sangeet, alpana art and festival crafts into every class. Children learn vocabulary through songs they remember for life.',
      quals: ['M.A. Education', 'Diploma in Rabindra Sangeet'], specialties: ['Songs', 'Art & craft', 'Reading'], ages: ['5-7', '8-11'], speaks: ['Bengali', 'English'],
      avail: [[2, 270, 450], [4, 270, 450], [6, 1140, 1380], [0, 1140, 1380]], lessonsBase: 530, calendar: false },
  ];

  const LEARNERS = [
    { id: 'u1', name: 'Priya Sen', email: 'priya@demo.rootora', tz: 'America/New_York', city: 'New York, NY', learnerType: 'child', childName: 'Aarav', childAge: 8, languages: ['bn', 'hi'], plan: 'Standard', accent: 'marigold' },
    { id: 'u2', name: 'Anjali Bora', email: 'anjali@demo.rootora', tz: 'America/Los_Angeles', city: 'Seattle, WA', learnerType: 'child', childName: 'Riya', childAge: 10, languages: ['as'], plan: 'Foundation', accent: 'plum' },
    { id: 'u3', name: 'Rahul Mehta', email: 'rahul@demo.rootora', tz: 'America/Los_Angeles', city: 'San Jose, CA', learnerType: 'child', childName: 'Ishaan', childAge: 7, languages: ['hi'], plan: 'Premium', accent: 'indigo' },
    { id: 'u4', name: 'Nadia Rahman', email: 'nadia@demo.rootora', tz: 'America/Chicago', city: 'Chicago, IL', learnerType: 'child', childName: 'Tara', childAge: 11, languages: ['bn'], plan: 'Standard', accent: 'teal' },
    { id: 'u5', name: 'Deepa Kalita', email: 'deepa@demo.rootora', tz: 'America/Chicago', city: 'Houston, TX', learnerType: 'child', childName: 'Arjun', childAge: 13, languages: ['as'], plan: 'Standard', accent: 'emerald' },
    { id: 'u6', name: 'Mira Chatterjee', email: 'mira@demo.rootora', tz: 'America/New_York', city: 'Boston, MA', learnerType: 'self', childName: '', childAge: 29, languages: ['bn'], plan: 'Private', accent: 'vermilion' },
  ];

  const REVIEW_TEXT = [
    'Aarav now greets his Dida in Bengali every Sunday call. She cried happy tears!',
    'Patient, warm and so well prepared. The monthly report is genuinely useful.',
    'My daughter used to refuse to speak at home. Now she corrects my pronunciation.',
    'Loved the festival session — the kids made alpana and learned ten new words.',
    'Times always show in our time zone, booking takes ten seconds. Very smooth.',
    'Clear structure, lots of encouragement. Reading has improved a lot in two months.',
    'Fun for a seven-year-old and still serious about writing practice.',
    'Our teen finally reads short stories on her own. Thank you!',
    'Great with shy kids. Small games at the start make all the difference.',
    'The Bihu songs class was the highlight of our month.',
  ];

  // ---------- Helpers for seeding ----------
  function weeklyAt(tz, weekday, minutes, weekOffset) {
    const p = R.localParts(new Date(), tz);
    const base = Date.UTC(p.y, p.m - 1, p.d);
    const wd = new Date(base).getUTCDay();
    const d = new Date(base + ((weekday - wd) + 7 * weekOffset) * DAY);
    return R.zonedToUtc(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate(), minutes, tz).toISOString();
  }
  const addMin = (iso, m) => new Date(Date.parse(iso) + m * 60000).toISOString();
  const meetCode = () => { const a = 'abcdefghijkmnopqrstuvwxyz'; const r = (n) => Array.from({ length: n }, () => a[Math.floor(Math.random() * a.length)]).join(''); return `${r(3)}-${r(4)}-${r(3)}`; };
  let seq = 1;
  const id = (p) => `${p}${(seq++).toString(36)}${Math.random().toString(36).slice(2, 5)}`;

  function seed() {
    seq = 1;
    const now = Date.now();
    const s = {
      version: SEED_VERSION, seededAt: new Date().toISOString(), session: null,
      users: [], bookings: [], reviews: [], assessments: [], emails: [], materials: [], messages: [], rsvps: {}, paid: {},
      batches: [], events: [],
    };
    for (const t of TEACHERS) {
      s.users.push({
        id: t.id, role: 'teacher', name: t.name, email: `${t.name.split(' ')[0].toLowerCase()}@teach.rootora`, password: 'demo1234', tz: IST,
        accent: t.accent, city: t.city, country: 'India', status: 'approved', createdAt: new Date(now - 300 * DAY).toISOString(),
        teacher: {
          headline: t.headline, bio: t.bio, languages: t.languages, rate: t.rate, years: t.years, quals: t.quals, specialties: t.specialties,
          ages: t.ages, speaks: t.speaks, lessonsBase: t.lessonsBase, calendar: t.calendar ? `${t.name.split(' ')[0].toLowerCase()}@gmail.com` : null,
          availability: t.avail.map(([weekday, start, end]) => ({ weekday, start, end })),
        },
      });
    }
    // A teacher applicant waiting for approval (admin demo)
    s.users.push({ id: 't9', role: 'teacher', name: 'Hemanta Gogoi', email: 'hemanta@teach.rootora', password: 'demo1234', tz: IST, accent: 'indigo', city: 'Tezpur', country: 'India', status: 'pending', createdAt: new Date(now - 2 * DAY).toISOString(),
      teacher: { headline: 'Assamese literature and borgeet', bio: 'Applicant — profile under review.', languages: ['as'], rate: 22, years: 5, quals: ['M.A. Assamese'], specialties: ['Literature'], ages: ['12-15', '16+'], speaks: ['Assamese', 'English'], lessonsBase: 0, calendar: null, availability: [{ weekday: 6, start: 1200, end: 1380 }] } });

    for (const l of LEARNERS) {
      s.users.push({ id: l.id, role: 'learner', name: l.name, email: l.email, password: 'demo1234', tz: l.tz, accent: l.accent, city: l.city, country: 'United States', createdAt: new Date(now - 120 * DAY).toISOString(),
        learner: { learnerType: l.learnerType, childName: l.childName, childAge: l.childAge, languages: l.languages, plan: l.plan } });
    }
    s.users.push({ id: 'a1', role: 'admin', name: 'Rootora Admin', email: 'admin@rootora.academy', password: 'demo1234', tz: 'America/New_York', accent: 'emerald', createdAt: new Date(now - 400 * DAY).toISOString() });

    const T = Object.fromEntries(s.users.map((u) => [u.id, u]));
    const book = (learnerId, teacherId, language, start, opts = {}) => {
      const dur = opts.kind === 'placement' ? 30 : 60;
      const b = {
        id: id('b'), learnerId, teacherId, language, kind: opts.kind || 'class', start, end: addMin(start, dur),
        status: 'scheduled', meetCode: meetCode(), price: opts.kind === 'placement' ? 0 : T[teacherId].teacher.rate,
        notes: opts.notes || '', attendance: null, teacherNote: '', createdAt: addMin(start, -60 * 24 * 3),
      };
      if (Date.parse(b.end) < now && opts.close !== false) { b.status = 'completed'; b.attendance = opts.attendance || 'present'; b.teacherNote = opts.teacherNote || ''; }
      s.bookings.push(b);
      return b;
    };

    // ---- Priya / Aarav: Bengali with Moumita every Saturday 10:00 New York time (12 weeks)
    const aaravBn = [];
    for (let w = -12; w <= -1; w++) {
      aaravBn.push(book('u1', 't3', 'bn', weeklyAt('America/New_York', 6, 600, w), { attendance: w === -7 ? 'absent' : 'present',
        teacherNote: w === -1 ? 'Read the whole “আমার সোনার বাংলা” verse slowly. Practise ক–ঙ at home.' : '' }));
    }
    book('u1', 't3', 'bn', weeklyAt('America/New_York', 6, 600, 0) > new Date(now).toISOString() ? weeklyAt('America/New_York', 6, 600, 0) : weeklyAt('America/New_York', 6, 600, 1));
    // Placement class long ago
    book('u1', 't3', 'bn', weeklyAt('America/New_York', 3, 1140, -14), { kind: 'placement' });
    // Hindi with Ananya, Wednesdays 7pm NY (5 weeks)
    for (let w = -5; w <= -1; w++) book('u1', 't1', 'hi', weeklyAt('America/New_York', 3, 1140, w));
    // LIVE-ish class: starts in a few minutes so "Join" is active during a demo
    const soon = Math.ceil((now + 8 * 60000) / (5 * 60000)) * 5 * 60000;
    book('u1', 't3', 'bn', new Date(soon).toISOString(), { notes: 'Aarav wants to practise reading his Durga Puja story.' });
    // Upcoming Hindi
    book('u1', 't1', 'hi', weeklyAt('America/New_York', 3, 1140, weeklyAt('America/New_York', 3, 1140, 0) > new Date(now).toISOString() ? 0 : 1));

    // ---- Moumita's other students
    for (let w = -8; w <= -1; w++) book('u4', 't3', 'bn', weeklyAt('America/Chicago', 0, 600, w));
    for (let w = -6; w <= -1; w++) book('u6', 't3', 'bn', weeklyAt('America/New_York', 2, 1170, w));
    // Two finished classes still waiting for the teacher to mark attendance ("to close")
    book('u4', 't3', 'bn', new Date(now - DAY - 3 * 3600000).toISOString().replace(/:\d\d\.\d{3}Z$/, ':00.000Z'), { close: false });
    book('u6', 't3', 'bn', new Date(now - 2 * DAY - 5 * 3600000).toISOString().replace(/:\d\d\.\d{3}Z$/, ':00.000Z'), { close: false });
    book('u4', 't3', 'bn', weeklyAt('America/Chicago', 0, 600, 1));
    book('u6', 't3', 'bn', weeklyAt('America/New_York', 2, 1170, 1));
    book('u6', 't3', 'bn', weeklyAt('America/New_York', 4, 1170, weeklyAt('America/New_York', 4, 1170, 0) > new Date(now + 3 * 3600000).toISOString() ? 0 : 1), { notes: 'Essay feedback please' });

    // ---- Other teachers
    for (let w = -6; w <= -1; w++) book('u2', 't2', 'as', weeklyAt('America/Los_Angeles', 6, 540, w));
    book('u2', 't2', 'as', weeklyAt('America/Los_Angeles', 6, 540, 1));
    for (let w = -7; w <= -1; w++) book('u3', 't1', 'hi', weeklyAt('America/Los_Angeles', 2, 1050, w));
    book('u3', 't5', 'hi', weeklyAt('America/Los_Angeles', 0, 600, -2));
    for (let w = -4; w <= -1; w++) book('u5', 't4', 'as', weeklyAt('America/Chicago', 5, 1110, w));
    for (let w = -3; w <= -1; w++) book('u5', 't6', 'as', weeklyAt('America/Chicago', 0, 540, w));
    book('u4', 't8', 'bn', weeklyAt('America/Chicago', 6, 540, -3));
    book('u2', 't7', 'as', weeklyAt('America/Los_Angeles', 0, 1020, -2));

    // ---- Reviews (demo)
    const reviewers = ['u1', 'u2', 'u3', 'u4', 'u5', 'u6'];
    const ratingsByTeacher = { t1: [5, 5, 5, 4, 5], t2: [5, 5, 4, 5], t3: [5, 5, 5, 5, 4, 5], t4: [5, 4, 5], t5: [5, 5, 4], t6: [5, 5, 5, 5], t7: [4, 5], t8: [5, 5, 4] };
    let k = 0;
    for (const [tid, ratings] of Object.entries(ratingsByTeacher)) {
      ratings.forEach((r, i) => {
        s.reviews.push({ id: id('r'), bookingId: null, learnerId: reviewers[(i + k) % reviewers.length], teacherId: tid, rating: r, comment: REVIEW_TEXT[(k + i * 3) % REVIEW_TEXT.length], createdAt: new Date(now - (i * 9 + k + 3) * DAY).toISOString() });
      });
      k++;
    }

    // ---- Monthly assessments (out of 10) — Aarav's progress
    const months = [-3, -2, -1, 0];
    const aaravScores = [[4, 3, 6, 5], [5, 4, 6, 6], [6, 5, 7, 6], [7, 6, 8, 7]];
    months.forEach((m, i) => {
      const at = new Date(now + m * 30 * DAY - 2 * DAY).toISOString();
      const [reading, writing, listening, speaking] = aaravScores[i];
      s.assessments.push({ id: id('as'), learnerId: 'u1', teacherId: 't3', language: 'bn', reading, writing, listening, speaking, createdAt: at,
        comment: ['Knows most vowels; needs practice with conjuncts.', 'Reads three-letter words confidently.', 'Wrote his first short letter to Dida!', 'Reads short paragraphs; speaking is more fluent and natural.'][i] });
    });
    [[3, 2, 5, 4], [4, 3, 6, 5]].forEach(([reading, writing, listening, speaking], i) => {
      s.assessments.push({ id: id('as'), learnerId: 'u1', teacherId: 't1', language: 'hi', reading, writing, listening, speaking, createdAt: new Date(now - (1 - i) * 30 * DAY - 4 * DAY).toISOString(),
        comment: ['Recognises 20 Devanagari letters.', 'Can introduce himself and his family in Hindi.'][i] });
    });
    [[6, 5, 7, 6], [7, 6, 8, 7]].forEach(([reading, writing, listening, speaking], i) => {
      s.assessments.push({ id: id('as'), learnerId: 'u4', teacherId: 't3', language: 'bn', reading, writing, listening, speaking, createdAt: new Date(now - (1 - i) * 30 * DAY - 3 * DAY).toISOString(), comment: 'Steady progress.' });
    });
    s.assessments.push({ id: id('as'), learnerId: 'u6', teacherId: 't3', language: 'bn', reading: 8, writing: 6, listening: 8, speaking: 7, createdAt: new Date(now - 12 * DAY).toISOString(), comment: 'Excellent reading; essay structure improving.' });

    // ---- Materials
    const mat = (teacherId, language, title, url, kind) => s.materials.push({ id: id('m'), teacherId, language, title, url, kind, createdAt: new Date(now - Math.random() * 40 * DAY).toISOString() });
    mat('t3', 'bn', 'Bengali alphabet — vowels & consonants chart', 'https://en.wikipedia.org/wiki/Bengali_alphabet', 'worksheet');
    mat('t3', 'bn', 'Durga Puja story — reading practice', 'https://en.wikipedia.org/wiki/Durga_Puja', 'story');
    mat('t3', 'bn', 'Rabindranath Tagore — who was he?', 'https://en.wikipedia.org/wiki/Rabindranath_Tagore', 'story');
    mat('t1', 'hi', 'Devanagari letters — practice sheet', 'https://en.wikipedia.org/wiki/Devanagari', 'worksheet');
    mat('t1', 'hi', 'Panchatantra — the monkey and the crocodile', 'https://en.wikipedia.org/wiki/Panchatantra', 'story');
    mat('t2', 'as', 'Assamese alphabet chart', 'https://en.wikipedia.org/wiki/Assamese_alphabet', 'worksheet');
    mat('t2', 'as', 'What is Bihu? Songs and dance', 'https://en.wikipedia.org/wiki/Bihu', 'video');

    // ---- Group batches (weekly, defined in IST) for the global timetable
    s.batches = [
      { id: 'g1', language: 'hi', title: 'Little Roots · Hindi', ages: '5–7', teacherId: 't5', weekday: 0, start: 1170, seats: 8, enrolled: 6 },
      { id: 'g2', language: 'hi', title: 'Growing Roots · Hindi', ages: '8–11', teacherId: 't1', weekday: 3, start: 300, seats: 8, enrolled: 7 },
      { id: 'g3', language: 'bn', title: 'Little Roots · Bengali', ages: '5–7', teacherId: 't8', weekday: 6, start: 1170, seats: 8, enrolled: 5 },
      { id: 'g4', language: 'bn', title: 'Growing Roots · Bengali', ages: '8–11', teacherId: 't3', weekday: 2, start: 300, seats: 8, enrolled: 8 },
      { id: 'g5', language: 'bn', title: 'Deep Roots · Bengali', ages: '16+', teacherId: 't6', weekday: 4, start: 330, seats: 10, enrolled: 4 },
      { id: 'g6', language: 'as', title: 'Little Roots · Assamese', ages: '5–7', teacherId: 't2', weekday: 6, start: 1230, seats: 8, enrolled: 4 },
      { id: 'g7', language: 'as', title: 'Strong Roots · Assamese', ages: '12–15', teacherId: 't4', weekday: 5, start: 330, seats: 8, enrolled: 3 },
      { id: 'g8', language: 'hi', title: 'Strong Roots · Hindi', ages: '12–15', teacherId: 't1', weekday: 0, start: 1260, seats: 8, enrolled: 5 },
      { id: 'g9', language: 'as', title: 'Growing Roots · Assamese', ages: '8–11', teacherId: 't7', weekday: 0, start: 1230, seats: 8, enrolled: 6 },
    ];

    // ---- Community & festival events
    const nextDate = (m, d) => { const y = new Date().getFullYear(); let t = Date.UTC(y, m - 1, d, 15); if (t < now) t = Date.UTC(y + 1, m - 1, d, 15); return new Date(t).toISOString(); };
    const inDays = (n, hourUtc = 15) => { const d = new Date(now + n * DAY); d.setUTCHours(hourUtc, 0, 0, 0); return d.toISOString(); };
    s.events = [
      { id: 'e1', kind: 'Meet Your Roots', title: 'The Ahom Kingdom: 600 years of Assam', host: 'Guest historian', icon: 'mic', start: inDays(6), minutes: 60, language: 'as', text: 'A story-led talk for ages 10+ with a live Q&A. Bring your questions!' },
      { id: 'e2', kind: 'Community', title: 'Global Show & Tell: My grandparents’ village', host: 'Rootora Community', icon: 'globe', start: inDays(11, 16), minutes: 45, language: null, text: 'Children from the US, UK and Canada share a photo and three sentences in their language.' },
      { id: 'e3', kind: 'Festival', title: 'Magh Bihu: pitha, songs and stories', host: 'Pranjal Baruah', icon: 'drum', start: nextDate(1, 14), minutes: 60, language: 'as', text: 'Learn Bihu words, hear the harvest story and make a paper meji at home.' },
      { id: 'e4', kind: 'Roots of India', title: 'Republic Day: the story of our Constitution', host: 'Farhana Begum', icon: 'compass', start: nextDate(1, 26), minutes: 45, language: 'hi', text: 'Why India celebrates 26 January — told simply, with a quiz at the end.' },
      { id: 'e5', kind: 'Meet Your Roots', title: 'Writing for children in Bengali — an author’s session', host: 'Guest author', icon: 'book', start: inDays(24, 16), minutes: 60, language: 'bn', text: 'A children’s author reads a new story and shows how a picture book is made.' },
      { id: 'e6', kind: 'Festival', title: 'Pohela Boishakh & Rongali Bihu', host: 'Sanjukta Roy & Pranjal Baruah', icon: 'sparkle', start: nextDate(4, 14), minutes: 60, language: null, text: 'New-year songs, alpana art and greetings in Bengali and Assamese.' },
    ];
    s.rsvps = { e1: ['u1', 'u4', 'u5'], e2: ['u2', 'u3'], e3: ['u2', 'u5'], e5: ['u4', 'u6'] };

    // ---- Paid invoices (all months before this one)
    s.paid = {};

    // ---- Emails: welcome + the invite for the next class
    s.emails = [];
    s.messages = [
      { id: id('c'), name: 'Kavita Iyer', email: 'kavita@example.com', topic: 'Group batches', message: 'Do you have a Saturday morning Hindi batch for a 6 year old in Pacific time?', createdAt: new Date(now - DAY).toISOString() },
      { id: id('c'), name: 'Sourav Ghosh', email: 'sourav@example.com', topic: 'Teaching', message: 'I am a Bengali teacher in Kolkata with 8 years of experience. How can I join?', createdAt: new Date(now - 3 * DAY).toISOString() },
    ];
    db.state = s;
    const priya = s.users.find((u) => u.id === 'u1');
    pushEmail({ toUserId: 'u1', kind: 'welcome', subject: 'Welcome to Rootora Academy', createdAt: priya.createdAt, read: true });
    const upcoming = s.bookings.filter((b) => b.learnerId === 'u1' && b.status === 'scheduled').sort((a, b) => a.start.localeCompare(b.start));
    upcoming.forEach((b, i) => { inviteEmails(b, { createdAt: b.createdAt, read: i > 0 }); });
    s.bookings.filter((b) => b.teacherId === 't3' && b.status === 'scheduled' && b.learnerId !== 'u1').forEach((b) => inviteEmails(b, { createdAt: b.createdAt, read: true, only: 't3' }));
    save();
  }

  // ---------- Persistence ----------
  const mem = {};
  function readStore() { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return mem[KEY] ? JSON.parse(mem[KEY]) : null; } }
  function save() { const str = JSON.stringify(db.state); try { localStorage.setItem(KEY, str); } catch { mem[KEY] = str; } }

  const db = { state: null };
  R.db = db;
  db.save = save;
  db.reset = (keepSession = true) => { const sess = db.state?.session; seed(); if (keepSession && sess) { db.state.session = sess; save(); } };
  db.load = () => {
    const s = readStore();
    // Re-seed if missing, old version, or older than 3 days (keeps the live demo fresh)
    if (!s || s.version !== SEED_VERSION || Date.now() - Date.parse(s.seededAt) > 3 * DAY) seed();
    else db.state = s;
  };

  // ---------- Queries ----------
  const S = () => db.state;
  R.user = (uid) => S().users.find((u) => u.id === uid);
  R.me = () => (S().session ? R.user(S().session.userId) : null);
  R.myTz = () => R.me()?.tz || S().visitorTz || R.browserTz;
  R.displayLearner = (u) => (u?.learner?.learnerType === 'child' && u.learner.childName ? `${u.learner.childName} (${u.learner.childAge})` : u?.name);

  R.teacherStats = (tid) => {
    const t = R.user(tid);
    const rs = S().reviews.filter((r) => r.teacherId === tid);
    const done = S().bookings.filter((b) => b.teacherId === tid && b.status === 'completed').length;
    const students = new Set(S().bookings.filter((b) => b.teacherId === tid && b.status !== 'cancelled').map((b) => b.learnerId)).size;
    return {
      rating: rs.length ? Math.round((rs.reduce((a, r) => a + r.rating, 0) / rs.length) * 10) / 10 : null,
      reviews: rs.length, lessons: (t.teacher.lessonsBase || 0) + done, students: students + Math.round((t.teacher.lessonsBase || 0) / 40),
    };
  };
  R.teachers = ({ language, q, maxPrice, sort = 'recommended', age } = {}) => {
    let list = S().users.filter((u) => u.role === 'teacher' && u.status === 'approved');
    if (language) list = list.filter((t) => t.teacher.languages.includes(language));
    if (age) list = list.filter((t) => t.teacher.ages.includes(age));
    if (maxPrice) list = list.filter((t) => t.teacher.rate <= maxPrice);
    if (q) { const s = q.toLowerCase(); list = list.filter((t) => `${t.name} ${t.teacher.headline} ${t.teacher.specialties.join(' ')} ${t.city}`.toLowerCase().includes(s)); }
    const st = Object.fromEntries(list.map((t) => [t.id, R.teacherStats(t.id)]));
    const next = Object.fromEntries(list.map((t) => [t.id, R.slots(t.id, 60, 7)[0] || 'z']));
    const sorters = {
      recommended: (a, b) => (st[b.id].rating || 0) * Math.log2(2 + st[b.id].lessons) - (st[a.id].rating || 0) * Math.log2(2 + st[a.id].lessons),
      price_low: (a, b) => a.teacher.rate - b.teacher.rate,
      price_high: (a, b) => b.teacher.rate - a.teacher.rate,
      experience: (a, b) => b.teacher.years - a.teacher.years,
      soonest: (a, b) => next[a.id].localeCompare(next[b.id]),
    };
    return list.sort(sorters[sort] || sorters.recommended);
  };
  R.slots = (tid, duration = 60, days = 21) => {
    const t = R.user(tid);
    const busy = S().bookings.filter((b) => b.teacherId === tid && b.status === 'scheduled' && Date.parse(b.end) > Date.now());
    return R.generateSlots({ availability: t.teacher.availability, tz: t.tz, busy, duration, days });
  };
  R.bookingsFor = (uid) => S().bookings.filter((b) => b.learnerId === uid || b.teacherId === uid).sort((a, b) => a.start.localeCompare(b.start));
  R.isPast = (b) => Date.parse(b.end) < Date.now();
  R.isLive = (b) => b.status === 'scheduled' && Date.now() >= Date.parse(b.start) - 15 * 60000 && Date.now() <= Date.parse(b.end);
  R.meetUrl = (b) => `https://meet.google.com/${b.meetCode}`;

  // ---------- Emails (simulated Google Calendar invites) ----------
  function pushEmail(e) {
    const u = R.user(e.toUserId);
    S().emails.unshift({ id: id('e'), to: u.email, read: false, createdAt: new Date().toISOString(), ...e });
  }
  function inviteEmails(b, { createdAt, read = false, only } = {}) {
    for (const uid of [b.learnerId, b.teacherId]) {
      if (only && uid !== only) continue;
      const u = R.user(uid);
      const when = `${R.fmt(b.start, u.tz, { weekday: 'short', month: 'short', day: 'numeric' })} ${R.fTime(b.start, u.tz)} – ${R.fTime(b.end, u.tz)} (${R.tzAbbr(u.tz, b.start)})`;
      const lang = R.lang(b.language).name;
      pushEmail({ toUserId: uid, kind: 'invite', bookingId: b.id, subject: `Invitation: Rootora · ${b.kind === 'placement' ? 'Free placement class' : `${lang} class`} @ ${when}`, createdAt: createdAt || new Date().toISOString(), read });
    }
  }

  // ---------- Mutations ----------
  const err = (m) => { const e = new Error(m); e.user = true; throw e; };

  R.api = {
    login(email, password) {
      const u = S().users.find((x) => x.email.toLowerCase() === String(email).toLowerCase().trim());
      if (!u || u.password !== password) err('Email or password is incorrect. (Tip: every demo account uses the password demo1234)');
      S().session = { userId: u.id }; save(); return u;
    },
    loginAs(uid) { S().session = { userId: uid }; save(); return R.user(uid); },
    logout() { S().session = null; save(); },
    register(d) {
      if (S().users.some((u) => u.email.toLowerCase() === d.email.toLowerCase())) err('An account with this email already exists — please sign in.');
      const role = d.role === 'teacher' ? 'teacher' : 'learner';
      const accents = ['emerald', 'vermilion', 'marigold', 'teal', 'plum', 'indigo'];
      const u = { id: id('u'), role, name: d.name, email: d.email.toLowerCase(), password: d.password || 'demo1234', tz: d.tz || R.browserTz, accent: accents[Math.floor(Math.random() * accents.length)], city: '', country: role === 'teacher' ? 'India' : 'United States', createdAt: new Date().toISOString(), google: Boolean(d.google) };
      if (role === 'learner') u.learner = { learnerType: d.learnerType || 'child', childName: d.childName || '', childAge: Number(d.childAge) || null, languages: d.languages || [], plan: null };
      else {
        u.status = 'approved';
        u.teacher = { headline: '', bio: '', languages: d.languages?.length ? d.languages : ['hi'], rate: 25, years: 1, quals: [], specialties: [], ages: [], speaks: ['English'], lessonsBase: 0, calendar: d.google ? u.email : null, availability: [] };
      }
      S().users.push(u);
      S().session = { userId: u.id };
      pushEmail({ toUserId: u.id, kind: 'welcome', subject: 'Welcome to Rootora Academy' });
      save();
      return u;
    },
    updateMe(patch) { const u = R.me(); Object.assign(u, patch.base || {}); if (patch.learner) Object.assign(u.learner, patch.learner); if (patch.teacher) Object.assign(u.teacher, patch.teacher); save(); return u; },

    book({ teacherId, start, kind = 'class', language, notes }) {
      const me = R.me();
      if (!me || me.role !== 'learner') err('Please sign in as a learner to book.');
      const t = R.user(teacherId);
      const dur = kind === 'placement' ? 30 : 60;
      if (kind === 'placement' && S().bookings.some((b) => b.learnerId === me.id && b.kind === 'placement' && b.status !== 'cancelled')) err('You have already used your free placement class.');
      if (!R.slots(teacherId, dur).includes(start)) err('Sorry — that time was just taken. Please pick another slot.');
      const end = addMin(start, dur);
      if (S().bookings.some((b) => b.learnerId === me.id && b.status === 'scheduled' && b.start < end && b.end > start)) err('You already have a class at this time.');
      const b = { id: id('b'), learnerId: me.id, teacherId, language: t.teacher.languages.includes(language) ? language : t.teacher.languages[0], kind, start, end,
        status: 'scheduled', meetCode: meetCode(), price: kind === 'placement' ? 0 : t.teacher.rate, notes: notes || '', attendance: null, teacherNote: '', createdAt: new Date().toISOString() };
      S().bookings.push(b);
      inviteEmails(b);
      save();
      return b;
    },
    cancel(bid, reason) {
      const b = S().bookings.find((x) => x.id === bid); const me = R.me();
      b.status = 'cancelled'; b.cancelReason = reason || ''; b.cancelledBy = me.id;
      for (const uid of [b.learnerId, b.teacherId]) {
        const u = R.user(uid);
        pushEmail({ toUserId: uid, kind: 'cancel', bookingId: b.id, subject: `Cancelled event: Rootora · ${R.lang(b.language).name} class @ ${R.fDay(b.start, u.tz)} ${R.fTime(b.start, u.tz)} (${R.tzAbbr(u.tz, b.start)})` });
      }
      save();
    },
    complete(bid, { attendance, note, scores }) {
      const b = S().bookings.find((x) => x.id === bid);
      b.status = 'completed'; b.attendance = attendance; b.teacherNote = note || '';
      S().assessments = S().assessments.filter((a) => a.bookingId !== bid);
      if (scores && attendance !== 'absent') S().assessments.push({ id: id('as'), bookingId: bid, learnerId: b.learnerId, teacherId: b.teacherId, language: b.language, ...scores, comment: note || '', createdAt: new Date().toISOString() });
      save();
    },
    review(bid, rating, comment) {
      const b = S().bookings.find((x) => x.id === bid);
      S().reviews = S().reviews.filter((r) => r.bookingId !== bid);
      S().reviews.push({ id: id('r'), bookingId: bid, learnerId: b.learnerId, teacherId: b.teacherId, rating, comment, createdAt: new Date().toISOString() });
      save();
    },
    setAvailability(blocks) { R.me().teacher.availability = blocks; save(); },
    addMaterial(m) { S().materials.unshift({ id: id('m'), teacherId: R.me().id, createdAt: new Date().toISOString(), ...m }); save(); },
    removeMaterial(mid) { S().materials = S().materials.filter((m) => m.id !== mid); save(); },
    toggleRsvp(eid) { const me = R.me(); const list = S().rsvps[eid] || (S().rsvps[eid] = []); const i = list.indexOf(me.id); if (i >= 0) list.splice(i, 1); else list.push(me.id); save(); return i < 0; },
    contact(m) { S().messages.unshift({ id: id('c'), createdAt: new Date().toISOString(), ...m }); const admin = R.user('a1'); pushEmail({ toUserId: admin.id, kind: 'contact', subject: `Contact form: ${m.topic} — ${m.name}`, body: m.message }); save(); },
    markRead(eid) { const e = S().emails.find((x) => x.id === eid); if (e && !e.read) { e.read = true; save(); } },
    pay(month) { S().paid[`${R.me().id}:${month}`] = new Date().toISOString(); save(); },
    setTeacherStatus(tid, status) { R.user(tid).status = status; save(); },
    connectCalendar(on) { const me = R.me(); me.teacher.calendar = on ? (me.email.includes('@teach.rootora') ? `${me.name.split(' ')[0].toLowerCase()}@gmail.com` : me.email) : null; save(); },
    setVisitorTz(tz) { S().visitorTz = tz; if (R.me()) R.me().tz = tz; save(); },
  };
})(window.R);
