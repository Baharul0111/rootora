/* Rootora Academy — academy content (Phase 1). Edit text here; no other code changes needed. */
(function (R) {
  'use strict';

  R.BRAND = {
    name: 'ROOTORA ACADEMY',
    tagline: 'Your Roots. Their Future.',
    headline: ['The world is their home.', 'India is part of their roots.'],
    support: 'Let your child learn the language, history and heritage that connect generations.',
    offer: 'We offer structured online learning programmes through dedicated educators, interactive lessons, individual attention and age-appropriate teaching methods.',
    description: 'ROOTORA ACADEMY is an international online learning academy designed to help children growing up around the world learn Indian regional languages from the grassroots level, understand Indian history and geography, and remain connected to their cultural heritage.',
    mission: 'To help children growing up around the world learn Indian languages from the very beginning, understand India’s history and geography, and remain connected to their cultural roots.',
    vision: 'A world where every child of Indian heritage — wherever they grow up — can read, write and speak the language of their family, and knows the story of the land their roots come from.',
    countries: ['USA', 'UK', 'Canada', 'Australia', 'UAE', 'Singapore', 'New Zealand', 'Europe'],
  };

  // Official contact details — fill these in when confirmed. Empty values are hidden on the site.
  R.CONTACT = {
    email: '',          // e.g. 'admissions@rootoraacademy.com'
    supportEmail: '',   // e.g. 'support@rootoraacademy.com'
    careersEmail: '',   // e.g. 'careers@rootoraacademy.com'
    whatsapp: '',       // international format, digits only, e.g. '919876543210'
    social: { instagram: '', facebook: '', youtube: '', linkedin: '' },
  };

  // ---------- Four academic departments ----------
  R.DEPARTMENTS = [
    { key: 'languages', n: '01', icon: 'message', name: 'Indian Regional Languages', short: 'Languages', href: '#/languages',
      text: 'Assamese, Bengali and Hindi — from the very first letter to confident reading, writing and speaking.',
      points: ['Starts from absolute beginner', 'Separate script & grammar for each language', 'Listening · Speaking · Reading · Writing'] },
    { key: 'history', n: '02', icon: 'book', name: 'Indian History', short: 'History', href: '#/heritage',
      text: 'From the Indus Valley to modern India — told as stories, balanced and age-appropriate.',
      points: ['Ancient, medieval & modern India', 'Ahom Kingdom & regional history', 'Freedom movement & personalities'] },
    { key: 'geography', n: '03', icon: 'globe', name: 'Indian Geography', short: 'Geography', href: '#/geography',
      text: '28 states, 8 Union Territories, rivers, mountains and climates — learned with maps and games.',
      points: ['States, UTs & capitals', 'Rivers, mountains, plains & plateaus', 'Interactive map of India'] },
    { key: 'culture', n: '04', icon: 'lotus', name: 'Indian Culture & Heritage', short: 'Culture', href: '#/culture',
      text: 'Festivals, food, folk stories, music, dance, crafts and monuments from every corner of India.',
      points: ['Festivals & customs', 'Literature, music & dance', 'Assam, Bengal & regional heritage'] },
  ];

  R.LANG_ROADMAP = ['Sanskrit', 'Tamil', 'Telugu', 'Malayalam', 'Kannada', 'Marathi', 'Gujarati', 'Punjabi', 'Odia', 'Urdu', 'More regional languages'];

  // ---------- Language syllabus (shared structure; script-specific notes per language) ----------
  R.LANG_STAGES = [
    { n: 1, name: 'Sounds & Script', group: 'Little Roots', items: ['Complete alphabet learning', 'Vowels and consonants', 'Alphabet recognition', 'Correct pronunciation with audio', 'Alphabet-to-picture matching'] },
    { n: 2, name: 'Letters & Words', group: 'Little Roots → Young Explorers', items: ['Letter writing and handwriting practice', 'Vowel signs joined to consonants', 'Vocabulary development', 'Word formation'] },
    { n: 3, name: 'Reading & Writing', group: 'Young Explorers', items: ['Sentence formation', 'Reading practice', 'Writing exercises', 'Listening comprehension', 'Speaking practice'] },
    { n: 4, name: 'Grammar & Expression', group: 'Young Explorers → Heritage Scholars', items: ['Grammar foundations', 'Stories and poems', 'Conversation and presentation'] },
    { n: 5, name: 'Literature & Fluency', group: 'Heritage Scholars', items: ['Advanced grammar', 'Advanced reading and comprehension', 'Advanced writing and communication', 'Literature of the language'] },
  ];
  R.LANG_NOTES = {
    hi: { script: 'Devanagari', vowels: 11, consonants: 33, notes: ['Matras (vowel signs) such as ा ि ी', 'The shirorekha — the line on top of every word', 'Conjunct letters such as क्ष, त्र, ज्ञ', 'Gender and verb agreement in Hindi grammar'], literature: 'Panchatantra, Premchand, Kabir’s dohe and children’s poems' },
    bn: { script: 'Bengali (Bangla)', vowels: 11, consonants: 39, notes: ['Kar signs (vowel signs) such as া ি ী', 'Phola forms and conjuncts (juktakkhor)', 'Letters ড়, ঢ়, য়, ৎ, ং, ঃ and ঁ', 'Bengali verb forms and sadhu/cholito styles'], literature: 'Rabindranath Tagore, Sukumar Ray, Kazi Nazrul Islam' },
    as: { script: 'Assamese (Asamiya)', vowels: 11, consonants: 41, notes: ['The distinctive Assamese letters ৰ and ৱ', 'Assamese pronunciation — e.g. চ and ছ sound like “s”', 'Kar signs, conjuncts and ক্ষ', 'Assamese grammar, which is different from Bengali'], literature: 'Sankardev’s borgeet, Lakshminath Bezbaroa, Jyoti Prasad Agarwala' },
  };

  // ---------- History ----------
  R.HISTORY_TOPICS = [
    ['Ancient Indian civilisation', 'How people lived, farmed, traded and thought in early India.'],
    ['Indus Valley Civilisation', 'Harappa, Mohenjo-daro and one of the world’s first planned cities.'],
    ['Ancient kingdoms and empires', 'The Mauryas, Ashoka, the Guptas and the great southern dynasties.'],
    ['Medieval Indian history', 'Kingdoms, trade, temples, mosques and the meeting of cultures.'],
    ['The Mughal period', 'Akbar, architecture such as the Taj Mahal, art and administration.'],
    ['Regional kingdoms', 'Cholas, Vijayanagara, the Marathas, Rajputs, Sikhs and many more.'],
    ['Ahom Kingdom and Assam’s history', 'Six centuries of Ahom rule, Lachit Borphukan and the Battle of Saraighat.'],
    ['India’s freedom movement', '1857, Gandhi, Netaji, Bhagat Singh and the road to 15 August 1947.'],
    ['Important historical personalities', 'Thinkers, rulers, reformers, scientists and freedom fighters.'],
    ['Modern Indian history', 'The Constitution, the Republic and India since independence.'],
    ['Regional contributions', 'How Assam, Bengal and every region shaped India’s story.'],
  ];
  R.HISTORY_TIMELINE = [
    ['c. 2600–1900 BCE', 'Indus Valley Civilisation', 'Planned cities such as Harappa and Mohenjo-daro.'],
    ['c. 1500–500 BCE', 'Vedic period', 'The Vedas, early kingdoms and village life.'],
    ['c. 322–185 BCE', 'Maurya Empire', 'Chandragupta, Ashoka and his edicts carved in stone.'],
    ['c. 320–550 CE', 'Gupta period', 'A classical age of art, mathematics and astronomy.'],
    ['c. 850–1279', 'Chola Empire', 'Great temples and sea voyages from South India.'],
    ['1228–1826', 'Ahom Kingdom', 'Ruled Assam for almost six hundred years.'],
    ['1526–1857', 'Mughal period', 'Akbar, Shah Jahan and new art and architecture.'],
    ['1671', 'Battle of Saraighat', 'Lachit Borphukan defends Assam on the Brahmaputra.'],
    ['19th century', 'Bengal Renaissance', 'Reformers, writers and Rabindranath Tagore.'],
    ['1857', 'First War of Independence', 'A great uprising against East India Company rule.'],
    ['1947', 'Independence', 'India becomes free on 15 August.'],
    ['1950', 'Republic Day', 'The Constitution comes into force on 26 January.'],
  ];

  // ---------- Geography ----------
  R.GEO_TOPICS = [
    ['All 28 states', 'Names, locations and what makes each one special.'],
    ['All 8 Union Territories', 'Including Delhi, Ladakh and the island territories.'],
    ['Capitals and major cities', 'From Dispur and Kolkata to Mumbai and Chennai.'],
    ['Rivers', 'The Ganga, Brahmaputra, Godavari, Krishna, Narmada and more.'],
    ['Mountains', 'The Himalayas, Western and Eastern Ghats, Aravallis and Vindhyas.'],
    ['Lakes', 'Loktak, Chilika, Dal, Vembanad and other important lakes.'],
    ['Plains and plateaus', 'The Indo-Gangetic plains and the Deccan Plateau.'],
    ['Regions of India', 'North, South, East, West, Central and the North-East.'],
    ['Climate and seasons', 'Monsoon, deserts, snow and the tropical coasts.'],
    ['Natural resources', 'Forests, farming, minerals, tea and wildlife.'],
    ['Important locations', 'National parks, coasts, islands and borders.'],
    ['Maps and state identification', 'Reading maps and finding every state.'],
  ];

  // ---------- Culture ----------
  R.CULTURE_TOPICS = [
    ['lotus', 'Indian festivals', 'Bihu, Durga Puja, Diwali, Eid, Holi, Pongal, Christmas and more.'],
    ['sparkle', 'Traditional celebrations', 'Weddings, harvests, new years and family rituals.'],
    ['users', 'Regional customs', 'How greetings, homes and daily life differ across India.'],
    ['heart', 'Food and traditions', 'Pitha, rasgulla, dosa, biryani — and the stories behind them.'],
    ['book', 'Folk stories', 'Panchatantra, Jataka tales, Burhi Aair Xadhu and Thakurmar Jhuli.'],
    ['pen', 'Indian literature', 'Tagore, Bezbaroa, Premchand and great poets in every language.'],
    ['music', 'Music and dance', 'Borgeet, Rabindra Sangeet, Sattriya, Kathak, Bharatanatyam.'],
    ['drum', 'Arts and crafts', 'Muga silk, the gamosa, alpana, Madhubani and pottery.'],
    ['award', 'Regional clothing', 'Mekhela chador, sari, dhoti, kurta and festive wear.'],
    ['compass', 'Historical monuments', 'Rang Ghar, Kamakhya, Taj Mahal, Konark and Hampi.'],
    ['globe', 'Cultural diversity', 'Many languages, faiths and traditions — one India.'],
    ['leaf', 'Assam, Bengal & regional heritage', 'Deep dives into the heritage of our families’ home regions.'],
  ];
  R.FESTIVALS = [
    { name: 'Bihu', region: 'Assam', icon: 'drum', text: 'Dhol rhythms, Bihu songs, pitha recipes and the story of the harvest.' },
    { name: 'Durga Puja', region: 'Bengal', icon: 'lotus', text: 'The legend of Ma Durga, alpana art and pandal-hopping vocabulary.' },
    { name: 'Eid', region: 'Across India', icon: 'moon', text: 'Stories of sharing, Eidi traditions and greetings in every language.' },
    { name: 'Diwali', region: 'Across India', icon: 'flame', text: 'Diya crafts, the Ramayana retold and festive words for little learners.' },
  ];

  // ---------- Age groups (placement is by ability, not age alone) ----------
  R.AGE_GROUPS = [
    { key: '4-7', name: 'Little Roots', ages: 'Ages 4–7', icon: 'sprout', color: '#B9674B', text: 'Letters, sounds, pictures and play.',
      items: ['Basic alphabets', 'Pictures and sounds', 'Simple words', 'Rhymes and stories', 'Interactive games', 'Basic cultural awareness'] },
    { key: '8-11', name: 'Young Explorers', ages: 'Ages 8–11', icon: 'leaf', color: '#C5A15A', text: 'Reading, writing and discovering India.',
      items: ['Alphabet mastery', 'Reading and writing', 'Vocabulary', 'Grammar foundations', 'Indian states and capitals', 'Introduction to Indian history', 'Cultural learning'] },
    { key: '12-16', name: 'Heritage Scholars', ages: 'Ages 12–16', icon: 'cap', color: '#14243D', text: 'Fluency, literature, history and geography.',
      items: ['Advanced grammar', 'Reading comprehension', 'Writing and communication', 'Indian literature', 'Detailed Indian history', 'Geography', 'Regional history and heritage'] },
  ];

  // ---------- How We Care ----------
  R.CARE_MESSAGE = 'At ROOTORA ACADEMY, every child is different. We understand that some children may speak their mother tongue but cannot read or write it. Others may be complete beginners. Our educators work patiently with each student, building their knowledge step by step.';
  R.CARE = [
    ['heart', 'Personal attention', 'Every teacher knows each child by name, pace and interests.'],
    ['users', 'Small learning groups', 'Small batches so every child gets to speak and be heard.'],
    ['sparkle', 'Child-friendly teaching', 'Games, pictures, songs and stories — never dry textbook drills.'],
    ['target', 'Individual learning plans', 'A plan built from each child’s placement assessment.'],
    ['clipboard', 'Regular assessments', 'Listening, speaking, reading and writing checked regularly.'],
    ['chart', 'Monthly progress reports', 'A clear report every month: what was learned and what’s next.'],
    ['message', 'Parent–teacher communication', 'Parents stay informed through academy channels.'],
    ['globe', 'Flexible international timings', 'Classes in your time zone, from the USA to Singapore.'],
    ['sprout', 'Support for beginners', 'Children can join without knowing a single letter.'],
    ['award', 'Encouragement & confidence', 'Badges, praise and certificates that celebrate progress.'],
    ['shield', 'Safe online classrooms', 'Secure class links, waiting rooms and approved channels only.'],
    ['check', 'Responsible digital learning', 'Short screen sessions, parental consent and privacy first.'],
  ];

  // ---------- Faculty (real profiles are added by admin; these are the planned positions) ----------
  R.FACULTY_POSITIONS = [
    { key: 'hindi', title: 'Hindi Language Teacher', subject: 'Hindi', lang: 'hi' },
    { key: 'bengali', title: 'Bengali Language Teacher', subject: 'Bengali', lang: 'bn' },
    { key: 'assamese', title: 'Assamese Language Teacher', subject: 'Assamese', lang: 'as' },
    { key: 'history', title: 'Indian History & Heritage Teacher', subject: 'History & Heritage' },
    { key: 'geography', title: 'Indian Geography & General Studies Teacher', subject: 'Geography & General Studies' },
  ];

  // ---------- How online classes work ----------
  R.HOW_STEPS = [
    ['clipboard', 'Registration', 'Tell us about your child, the programme and your country.'],
    ['target', 'Placement assessment', 'A free, friendly session to find the right level — by ability, not age alone.'],
    ['play', 'Trial class', 'Your child joins a trial class (where available) to meet the teacher.'],
    ['book', 'Course selection', 'We recommend a course; you choose group or private learning.'],
    ['calendar', 'Scheduling', 'Class times shown in your local time zone, with reminders before each class.'],
    ['award', 'Learning & progress', 'Live classes, homework, assessments, monthly reports and certificates.'],
  ];

  // ---------- Assessment ----------
  R.ASSESSMENT = {
    language: [['Listening', 25], ['Speaking', 25], ['Reading', 25], ['Writing', 25]],
    subject: ['Quizzes', 'Map activities', 'Assignments', 'Short answers', 'Projects'],
    report: ['Attendance', 'Topics completed', 'Skills developed', 'Assessment performance', 'Strengths', 'Areas for improvement', 'Teacher feedback', 'Recommended next learning goals'],
  };

  // ---------- Future programme (kept intentionally small) ----------
  R.WHY_CHOOSE = [
    ['book', 'Structured learning', 'A clear syllabus, levels and certificates — not random tuition.'],
    ['sprout', 'Beginner-friendly', 'Children can start without knowing a single letter.'],
    ['cap', 'Qualified educators', 'Verified teachers, an Academic Director and PhD-qualified experts.'],
    ['globe', 'International scheduling', 'Classes in your time zone, wherever you live.'],
    ['heart', 'Cultural connection', 'Language taught together with history, festivals and heritage.'],
    ['chart', 'Visible progress', 'Monthly reports, assessments and a parent dashboard.'],
  ];
  R.FUTURE_PROGRAMMES = [
    { name: 'Legal Awareness for Young Citizens', text: 'Occasional age-appropriate sessions on the Indian Constitution, fundamental rights, civic responsibilities and digital safety — with invited LLM-qualified professionals.' },
  ];

  // ---------- FAQ ----------
  R.FAQ = [
    ['Which age groups do you teach?', 'Little Roots (ages 4–7), Young Explorers (ages 8–11) and Heritage Scholars (ages 12–16). Children are placed by their actual ability, not age alone. Older teens and adults can request private classes.'],
    ['Which languages can my child learn?', 'Assamese, Bengali and Hindi today — each taught separately with its own script, sounds and grammar. Sanskrit, Tamil, Telugu, Malayalam, Kannada, Marathi, Gujarati, Punjabi, Odia, Urdu and more are planned.'],
    ['My child doesn’t know a single letter. Can they join?', 'Yes. Every language programme starts from the absolute beginning — sounds, letters and pictures — and builds step by step.'],
    ['How much are the fees?', 'Group plans start from the Foundation plan and private one-to-one packages are also available. See Fees & Programmes for current prices. The placement assessment is free.'],
    ['What are the class timings?', 'Classes run at times that suit families in the USA, UK, Canada, Europe, the Middle East, Asia and Australia. All times appear in your local time zone automatically, including daylight-saving changes.'],
    ['Who are the teachers?', 'Qualified subject teachers for Hindi, Bengali, Assamese, Indian history and Indian geography, led by our Academic Director and supported by PhD-qualified academic experts. Only verified profiles are published.'],
    ['How are children assessed?', 'Language skills are assessed in listening, speaking, reading and writing (25% each by default). History and geography use quizzes, map activities, assignments, short answers and projects. Parents receive a monthly progress report.'],
    ['How do online classes work?', 'Classes are live and teacher-led, in small groups or one-to-one, through a secure online classroom. Links are shared only with enrolled families and classrooms use waiting rooms.'],
  ];

  // ---------- Policies (drafts — must be reviewed by a qualified lawyer before launch) ----------
  R.POLICIES = {
    privacy: { title: 'Privacy Policy', intro: 'How ROOTORA ACADEMY collects, uses and protects personal information of parents and children.', sections: [
      ['Who we are', 'ROOTORA ACADEMY provides live online classes in Indian languages, history, geography and culture to families worldwide.'],
      ['Information we collect', 'Parent name, email, phone/WhatsApp number, country and time zone; child’s first name, age group, programme and learning level; class attendance, homework and assessment results; payment records (card details are handled by our payment provider and never stored by us).'],
      ['How we use it', 'To provide classes, place children at the right level, send schedules, reminders and progress reports, process payments and respond to enquiries. We do not sell personal information.'],
      ['Children’s information', 'Accounts are created and managed by parents. We collect only the minimum information about children needed to teach them, and only with parental consent.'],
      ['Who can see it', 'Only staff who need it: a teacher sees only their assigned students; administrators see what is required for their role.'],
      ['Your rights', 'Parents may request a copy of their family’s data, correction, or deletion at any time by contacting us.'],
      ['Retention', 'We keep records only for as long as needed for teaching, legal and accounting purposes, then delete or anonymise them.'],
      ['Contact', 'For privacy questions, please use the Contact page.'] ] },
    terms: { title: 'Terms & Conditions', intro: 'The terms for using the ROOTORA ACADEMY website and enrolling in our programmes.', sections: [
      ['Enrolment', 'Enrolment is confirmed when registration, placement and payment are complete.'],
      ['Classes', 'Classes are live and online. Schedules are shown in your local time zone.'],
      ['Conduct', 'Students, parents and staff are expected to behave respectfully. We may suspend access for behaviour that puts children at risk.'],
      ['Fees', 'Fees, packages and offers are shown on the Fees & Programmes page and may change with notice.'],
      ['Content', 'Learning materials are for the enrolled family’s personal use only.'],
      ['Changes', 'We may update these terms; significant changes will be communicated to registered parents.'] ] },
    refund: { title: 'Refund & Cancellation Policy', intro: 'How rescheduling, cancellations and refunds work.', sections: [
      ['Rescheduling', 'Private classes may be rescheduled with advance notice (the exact notice period will be confirmed before launch).'],
      ['Missed classes', 'Group classes missed without notice are not refunded, but materials are shared.'],
      ['Academy cancellations', 'If we cancel a class, we will offer a replacement class or a credit.'],
      ['Refunds', 'Refund eligibility and timelines will be confirmed before launch.'] ] },
    safeguarding: { title: 'Child Safeguarding Policy', intro: 'Every child’s safety and wellbeing comes first.', sections: [
      ['Our commitment', 'We provide a safe, respectful online environment for every child.'],
      ['Staff', 'Teachers and experts are verified before appointment and follow our code of conduct.'],
      ['Communication', 'Staff communicate with families only through approved academy channels. Private one-to-one messaging between staff and children is not permitted.'],
      ['Online classrooms', 'Class links are unique and private to enrolled students; waiting rooms are used; recordings are made only with parental consent.'],
      ['Reporting concerns', 'Any concern about a child’s safety can be raised with the academy leadership and will be handled promptly and confidentially.'] ] },
    consent: { title: 'Parent Consent Policy', intro: 'How we ask for and record parental consent.', sections: [
      ['Parents create accounts', 'Children do not register themselves. A parent or legal guardian creates the account and child profiles.'],
      ['What you consent to', 'Collection of your child’s learning information, participation in live online classes, and (only if you choose) class recordings or use of photos.'],
      ['Withdrawing consent', 'You may withdraw consent at any time; we will stop processing and delete data where possible.'] ] },
    data: { title: 'Data Protection Policy', intro: 'How we keep personal information secure.', sections: [
      ['Security', 'Data is stored on secure servers, encrypted in transit (HTTPS), with access limited by role.'],
      ['Access control', 'Role-based permissions ensure teachers, experts and administrators only see information needed for their responsibilities.'],
      ['Backups', 'Regular automatic backups protect against data loss.'],
      ['Breaches', 'In the unlikely event of a data breach, affected families and authorities will be informed as required by law.'],
      ['International families', 'We design our practices with child-privacy and data-protection laws in the countries we serve in mind.'] ] },
  };
})(window.R);
