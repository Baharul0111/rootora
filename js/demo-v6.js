/* ROOTORA ACADEMY — v6 DEMO data layer.
   Everything here runs in the browser with sample data so every feature in the brief can be demonstrated.
   It is NOT a production backend: no real payments, emails, video links or secure storage. */
(function (R) {
  'use strict';
  const DAY = 86400000;
  const iso = (t) => new Date(t).toISOString();
  const uid = (p) => `${p}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
  const S = () => R.db.state;

  // ---------- Role-based permissions (what each role may see/do) ----------
  R.ROLES = {
    admin: { name: 'CEO / Administrator', scope: 'Whole organisation' },
    director: { name: 'Academic Director', scope: 'Academic department, teachers, curriculum, assessments' },
    expert: { name: 'Academic Expert', scope: 'Placements, assessments and reviews for referred students' },
    teacher: { name: 'Teacher', scope: 'Only assigned students and subjects' },
    learner: { name: 'Parent', scope: 'Own family and own children only' },
    student: { name: 'Student', scope: 'Own classes, homework and progress only' },
  };
  R.PERMISSIONS = [
    ['View all students & parents', { admin: 1, director: 1 }],
    ['View assigned students', { admin: 1, director: 1, expert: 1, teacher: 1 }],
    ['Manage teacher & staff accounts', { admin: 1 }],
    ['Edit fees, discounts & website content', { admin: 1 }],
    ['View payments & financial reports', { admin: 1 }],
    ['Schedule classes & assign teachers', { admin: 1, director: 1 }],
    ['Mark attendance', { admin: 1, director: 1, teacher: 1 }],
    ['Set homework & upload worksheets', { director: 1, teacher: 1 }],
    ['Enter assessment scores', { director: 1, expert: 1, teacher: 1 }],
    ['Placement assessments & reviews', { director: 1, expert: 1 }],
    ['Message parents (academy channels)', { admin: 1, director: 1, teacher: 1 }],
    ['Manage own children & payments', { learner: 1 }],
    ['See own homework & progress', { learner: 1, student: 1 }],
  ];
  R.can = (role, perm) => Boolean(R.PERMISSIONS.find(([p]) => p === perm)?.[1][role]);

  // ---------- Activity log & notifications ----------
  R.log = (action, detail = '') => {
    const me = R.me?.();
    S().activity = S().activity || [];
    S().activity.unshift({ id: uid('l'), at: iso(Date.now()), who: me ? me.name : 'Visitor', role: me ? me.role : 'visitor', action, detail });
    S().activity.length = Math.min(S().activity.length, 300);
  };
  R.notify = (to, title, text, link = '') => {
    S().notifications = S().notifications || [];
    S().notifications.unshift({ id: uid('n'), to, title, text, link, createdAt: iso(Date.now()), read: [] });
  };
  R.myNotifications = (me = R.me()) => (S().notifications || []).filter((n) => n.to === me.id || n.to === me.role || n.to === 'all');

  // ---------- Seed (runs on first load and after "Reset demo data") ----------
  R.seedV6 = (force = false) => {
    const s = S();
    if (s.v6seeded && !force) return;
    const now = Date.now();
    const addUser = (u) => { if (!s.users.some((x) => x.id === u.id)) s.users.push(u); };
    addUser({ id: 's1', role: 'student', name: 'Aarav Sen', email: 'aarav@student.rootora', password: 'demo1234', tz: 'America/New_York', accent: 'marigold', parentId: 'u1', childId: 'c1', createdAt: iso(now - 100 * DAY) });
    addUser({ id: 'x1', role: 'expert', name: 'Dr. Niaz Ahmed', email: 'niaz@rootora.academy', password: 'demo1234', tz: 'Asia/Kolkata', accent: 'indigo', expert: { phd: 'Ph.D. Political Science', specialism: 'Indian history, political thought & society' }, createdAt: iso(now - 200 * DAY) });
    const admin = s.users.find((u) => u.id === 'a1'); if (admin) { admin.name = 'Jabir Ahmed'; admin.title = 'Founder & CEO'; }

    s.children = [
      { id: 'c1', parentId: 'u1', studentId: 's1', name: 'Aarav', age: 8, group: '8-11', programmes: ['bn', 'hi', 'geography'], level: { bn: 'Stage 3 · Reading & Writing', hi: 'Stage 1 · Sounds & Script', geography: 'Young Explorers' }, teacherIds: ['t3', 't1'], consent: true, createdAt: iso(now - 100 * DAY) },
      { id: 'c2', parentId: 'u1', name: 'Meera', age: 5, group: '4-7', programmes: ['bn'], level: { bn: 'Stage 1 · Sounds & Script' }, teacherIds: ['t3'], consent: true, createdAt: iso(now - 20 * DAY) },
      { id: 'c3', parentId: 'u2', name: 'Riya', age: 10, group: '8-11', programmes: ['as', 'history'], level: { as: 'Stage 2 · Letters & Words', history: 'Young Explorers' }, teacherIds: ['t2'], consent: true, createdAt: iso(now - 90 * DAY) },
      { id: 'c4', parentId: 'u4', name: 'Tara', age: 11, group: '8-11', programmes: ['bn'], level: { bn: 'Stage 3 · Reading & Writing' }, teacherIds: ['t3'], consent: true, createdAt: iso(now - 80 * DAY) },
      { id: 'c5', parentId: 'u5', name: 'Arjun', age: 13, group: '12-16', programmes: ['as', 'history', 'geography'], level: { as: 'Stage 4 · Grammar & Expression' }, teacherIds: ['t2'], consent: true, createdAt: iso(now - 70 * DAY) },
      { id: 'c6', parentId: 'u3', name: 'Ishaan', age: 7, group: '4-7', programmes: ['hi'], level: { hi: 'Stage 2 · Letters & Words' }, teacherIds: ['t5'], consent: true, createdAt: iso(now - 60 * DAY) },
    ];

    s.homework = [
      { id: 'h1', teacherId: 't3', childId: 'c1', programme: 'bn', title: 'Write 5 words with the কার signs', instructions: 'Write five words using া and ি, and read them aloud to a family member.', due: iso(now + 2 * DAY), status: 'assigned', createdAt: iso(now - 1 * DAY) },
      { id: 'h2', teacherId: 't1', childId: 'c1', programme: 'hi', title: 'Trace the vowels अ to औ', instructions: 'Use the Practice Zone tracing tool or the worksheet. Trace each vowel three times.', due: iso(now + 4 * DAY), status: 'assigned', worksheet: 'Devanagari vowels practice sheet', createdAt: iso(now - 2 * DAY) },
      { id: 'h3', teacherId: 't3', childId: 'c1', programme: 'bn', title: 'Read the Durga Puja story', instructions: 'Read page 1 and underline every word you know.', due: iso(now - 3 * DAY), status: 'reviewed', submission: 'I read it with Dida. I knew 14 words!', submittedAt: iso(now - 4 * DAY), feedback: 'Wonderful reading, Aarav — your পূজা pronunciation is perfect.', score: 9, createdAt: iso(now - 7 * DAY) },
      { id: 'h4', teacherId: 't3', childId: 'c1', programme: 'geography', title: 'Map quiz: eastern states', instructions: 'Complete the States & Capitals quiz and get a streak of 5.', due: iso(now - 1 * DAY), status: 'submitted', submission: 'Done — streak of 6!', submittedAt: iso(now - 1 * DAY), createdAt: iso(now - 5 * DAY) },
      { id: 'h5', teacherId: 't3', childId: 'c2', programme: 'bn', title: 'Colour the letter অ', instructions: 'Colour the picture worksheet and say “অজগর”.', due: iso(now + 3 * DAY), status: 'assigned', createdAt: iso(now - 1 * DAY) },
      { id: 'h6', teacherId: 't2', childId: 'c3', programme: 'as', title: 'Write ৰ and ৱ ten times', instructions: 'These two letters are special to Assamese!', due: iso(now + 1 * DAY), status: 'submitted', submission: 'Photo of my page attached.', submittedAt: iso(now - 0.3 * DAY), createdAt: iso(now - 3 * DAY) },
    ];

    const monthLabel = (k) => new Date(now - k * 30 * DAY).toLocaleString('en', { month: 'long', year: 'numeric' });
    s.reports = [
      { id: 'r1', childId: 'c1', programme: 'bn', month: monthLabel(1), teacherId: 't3', attendance: 92, scores: { listening: 8, speaking: 7, reading: 8, writing: 6 }, topics: ['Vowel signs (কার)', 'Reading short words', 'Festival vocabulary — Durga Puja'], skills: ['Reads 3- and 4-letter words', 'Writes his name in Bengali'], strengths: 'Confident speaker; loves stories.', improve: 'Joining letters neatly; conjunct letters.', feedback: 'Aarav is making lovely progress and reads aloud with expression.', goals: ['Read a short paragraph independently', 'Write 10 words from memory'], status: 'published' },
      { id: 'r2', childId: 'c1', programme: 'bn', month: monthLabel(2), teacherId: 't3', attendance: 88, scores: { listening: 7, speaking: 7, reading: 6, writing: 5 }, topics: ['All vowels', 'Consonants ক–ঙ'], skills: ['Recognises all vowels'], strengths: 'Excellent listening.', improve: 'Writing practice at home.', feedback: 'A strong month.', goals: ['Learn consonants চ–ঞ'], status: 'published' },
      { id: 'r3', childId: 'c1', programme: 'hi', month: monthLabel(1), teacherId: 't1', attendance: 100, scores: { listening: 7, speaking: 6, reading: 5, writing: 5 }, topics: ['Vowels अ–औ', 'Greetings'], skills: ['Recognises 11 vowels'], strengths: 'Curious and enthusiastic.', improve: 'Pronunciation of ऋ and ऐ.', feedback: 'A very good start in Hindi.', goals: ['Begin consonants क–ङ'], status: 'published' },
      { id: 'r4', childId: 'c3', programme: 'as', month: monthLabel(1), teacherId: 't2', attendance: 95, scores: { listening: 8, speaking: 8, reading: 6, writing: 6 }, topics: ['ৰ and ৱ', 'Bihu words'], skills: ['Reads simple words'], strengths: 'Speaks Assamese well at home.', improve: 'Writing.', feedback: 'Riya is a joy to teach.', goals: ['Read a Bihu song'], status: 'draft' },
    ];

    s.subscriptions = {
      u1: { plan: 'Standard', mode: 'group', amount: 79, currency: 'USD', status: 'active', renews: iso(now + 12 * DAY), children: ['c1', 'c2'], card: 'Visa •••• 4242', autoRenew: true },
      u2: { plan: 'Foundation', mode: 'group', amount: 45, currency: 'USD', status: 'active', renews: iso(now + 5 * DAY), children: ['c3'], card: 'Mastercard •••• 1881', autoRenew: true },
      u4: { plan: 'Standard', mode: 'group', amount: 79, currency: 'USD', status: 'past due', renews: iso(now - 2 * DAY), children: ['c4'], card: 'Visa •••• 0005', autoRenew: true },
      u5: { plan: 'Premium', mode: 'group', amount: 109, currency: 'USD', status: 'active', renews: iso(now + 20 * DAY), children: ['c5'], card: 'Amex •••• 3005', autoRenew: false },
      u3: { plan: 'Personal 8', mode: 'private', amount: 180, currency: 'USD', status: 'active', renews: iso(now + 8 * DAY), children: ['c6'], card: 'Visa •••• 1111', autoRenew: true },
    };
    s.payments = [];
    let rc = 1001;
    for (const [pid, sub] of Object.entries(s.subscriptions)) {
      for (let k = 5; k >= 1; k--) s.payments.push({ id: uid('p'), receipt: `RA-${rc++}`, parentId: pid, description: `${sub.plan} plan — monthly`, amount: sub.amount, currency: 'USD', discount: pid === 'u1' && k === 3 ? 10 : 0, method: sub.card, status: 'paid', date: iso(Date.parse(sub.renews) - k * 30 * DAY) });
    }
    s.payments.push({ id: uid('p'), receipt: `RA-${rc++}`, parentId: 'u4', description: 'Standard plan — monthly', amount: 79, currency: 'USD', discount: 0, method: 'Visa •••• 0005', status: 'failed', date: iso(now - 2 * DAY) });

    s.tickets = [
      { id: 'k1', parentId: 'u1', type: 'Question', subject: 'Can Meera join Saturday classes?', status: 'open', createdAt: iso(now - 1 * DAY), messages: [{ from: 'u1', text: 'Hi, can Meera move to the Saturday Little Roots batch?', at: iso(now - 1 * DAY) }] },
      { id: 'k2', parentId: 'u4', type: 'Complaint', subject: 'Class link did not open', status: 'in progress', createdAt: iso(now - 3 * DAY), messages: [{ from: 'u4', text: 'The class link did not open on Tuesday.', at: iso(now - 3 * DAY) }, { from: 'a1', text: 'So sorry, Nadia — we have added a free make-up class for Tara.', at: iso(now - 2 * DAY) }] },
      { id: 'k3', parentId: 'u2', type: 'Feedback', subject: 'Riya loves the Bihu lessons', status: 'closed', createdAt: iso(now - 10 * DAY), messages: [{ from: 'u2', text: 'Just wanted to say thank you!', at: iso(now - 10 * DAY) }] },
    ];
    s.parentMessages = [
      { id: 'pm1', teacherId: 't3', parentId: 'u1', childId: 'c1', from: 't3', text: 'Aarav read beautifully today. Please practise the কার signs this week.', at: iso(now - 2 * DAY), approved: true },
      { id: 'pm2', teacherId: 't3', parentId: 'u1', childId: 'c1', from: 'u1', text: 'Thank you! He practised with his grandmother.', at: iso(now - 1.5 * DAY), approved: true },
    ];

    s.badges = {
      c1: [['first-letter', 'First Letter', '✏️', iso(now - 90 * DAY)], ['vowel-master', 'Vowel Master', '🔤', iso(now - 60 * DAY)], ['map-explorer', 'Map Explorer', '🗺️', iso(now - 10 * DAY)], ['story-reader', 'Story Reader', '📖', iso(now - 4 * DAY)], ['perfect-week', 'Perfect Attendance Week', '⭐', iso(now - 2 * DAY)]],
      c2: [['first-letter', 'First Letter', '✏️', iso(now - 10 * DAY)]],
    };
    s.certificates = [
      { id: 'cert1', childId: 'c1', programme: 'bn', level: 'Stage 1 · Sounds & Script', issued: iso(now - 70 * DAY), signedBy: 'Begum Marufa Mazumdar, Academic Director' },
      { id: 'cert2', childId: 'c1', programme: 'bn', level: 'Stage 2 · Letters & Words', issued: iso(now - 20 * DAY), signedBy: 'Begum Marufa Mazumdar, Academic Director' },
    ];

    s.placements = [
      { id: 'pl1', childName: 'Kabir', age: 9, parentName: 'Sunita Das', country: 'UK', programme: 'as', ability: 'speaks', status: 'scheduled', when: iso(now + 1 * DAY), expertId: 'x1' },
      { id: 'pl2', childName: 'Anaya', age: 6, parentName: 'Rohit Paul', country: 'Canada', programme: 'bn', ability: 'none', status: 'scheduled', when: iso(now + 2 * DAY), expertId: 'x1' },
      { id: 'pl3', childName: 'Zara', age: 12, parentName: 'Imran Hussain', country: 'UAE', programme: 'history', ability: 'reads', status: 'assessed', when: iso(now - 2 * DAY), expertId: 'x1', scores: { listening: 7, speaking: 8, reading: 7, writing: 6 }, recommendation: 'Heritage Scholars · History, Stage 4', notes: 'Strong general knowledge; ready for detailed history.' },
    ];
    s.workReviews = [
      { id: 'wr1', childId: 'c1', teacherId: 't3', programme: 'bn', item: 'Writing sample — “My family”', status: 'pending', createdAt: iso(now - 1 * DAY) },
      { id: 'wr2', childId: 'c5', teacherId: 't2', programme: 'history', item: 'Project — The Battle of Saraighat', status: 'pending', createdAt: iso(now - 2 * DAY) },
      { id: 'wr3', childId: 'c4', teacherId: 't3', programme: 'bn', item: 'Reading assessment — Tagore poem', status: 'reviewed', feedback: 'Fluent and expressive; recommend Stage 4.', createdAt: iso(now - 6 * DAY) },
    ];
    s.curriculumNotes = [
      { id: 'cn1', programme: 'history', unit: 'Ahom Kingdom', note: 'Add a map activity showing the Brahmaputra valley and Sivasagar.', status: 'suggested', by: 'x1', at: iso(now - 5 * DAY) },
      { id: 'cn2', programme: 'bn', unit: 'Stage 3 reading list', note: 'Include two Sukumar Ray rhymes for 8–11s.', status: 'approved', by: 'x1', at: iso(now - 12 * DAY) },
    ];
    s.guidance = [
      { id: 'g1', teacherId: 't3', by: 'x1', text: 'For Tara, introduce juktakkhor gradually — she is ready for Stage 4 reading.', at: iso(now - 4 * DAY) },
    ];
    s.programmes = [
      ...R.LANGUAGES.map((l) => ({ id: l.code, name: `${l.name} Language`, department: 'Indian Regional Languages', status: 'active' })),
      { id: 'history', name: 'Indian History', department: 'Indian History', status: 'active' },
      { id: 'geography', name: 'Indian Geography', department: 'Indian Geography', status: 'active' },
      { id: 'culture', name: 'Indian Culture & Heritage', department: 'Indian Culture & Heritage', status: 'active' },
      { id: 'sanskrit', name: 'Foundational Sanskrit', department: 'Indian Regional Languages', status: 'planned' },
      { id: 'legal', name: 'Legal Awareness for Young Citizens', department: 'Future programme', status: 'planned' },
    ];
    s.notifications = [];
    R.notify('u1', 'Class reminder', 'Aarav’s Bengali class starts in 24 hours.', '#/learn/classes');
    R.notify('u1', 'New monthly report', `Aarav’s ${monthLabel(1)} Bengali report is ready.`, '#/learn/reports');
    R.notify('s1', 'New homework!', 'Trace the vowels अ to औ — due in 4 days.', '#/student/homework');
    R.notify('t3', 'Homework submitted', 'Aarav submitted “Map quiz: eastern states”.', '#/teach/homework');
    R.notify('admin', 'Payment failed', 'Nadia Rahman’s monthly payment failed.', '#/admin/payments');
    s.activity = [];
    const seedLog = [['Jabir Ahmed', 'admin', 'Updated fees', 'Standard plan $79'], ['Moumita Das', 'teacher', 'Published report', 'Aarav · Bengali'], ['Dr. Niaz Ahmed', 'expert', 'Completed placement', 'Zara · History'], ['Priya Sen', 'learner', 'Added child', 'Meera'], ['Jabir Ahmed', 'admin', 'Activated faculty profile', '—']];
    seedLog.forEach(([who, role, action, detail], i) => s.activity.push({ id: uid('l'), at: iso(now - (i + 1) * 0.7 * DAY), who, role, action, detail }));
    s.siteContent = s.siteContent || { announcement: '', heroSupport: '' };
    if (!s.faculty) s.faculty = [];
    if (!s.enquiries) s.enquiries = [];
    if (!s.fees) s.fees = JSON.parse(JSON.stringify({ ...R.PRICING, offers: [] }));
    s.v6seeded = true;
    R.db.save();
  };

  // Seed after load / reset
  const origLoad = R.db.load, origReset = R.db.reset;
  R.db.load = (...a) => { const r = origLoad(...a); R.seedV6(); return r; };
  R.db.reset = (...a) => { const r = origReset(...a); R.db.state.v6seeded = false; R.seedV6(true); return r; };

  // ---------- Lookups ----------
  R.child = (id) => (S().children || []).find((c) => c.id === id);
  R.childrenOf = (parentId) => (S().children || []).filter((c) => c.parentId === parentId);
  R.studentChild = (me = R.me()) => R.child(me?.childId);
  R.childrenForTeacher = (tid) => (S().children || []).filter((c) => (c.teacherIds || []).includes(tid));
  R.programmeName = (code) => R.lang(code)?.name || ({ history: 'Indian History', geography: 'Indian Geography', culture: 'Culture & Heritage' })[code] || code;
  R.money = (n, cur = 'USD') => new Intl.NumberFormat('en', { style: 'currency', currency: cur }).format(n);
  R.weighted = (sc, w = R.ASSESSMENT.language) => Math.round((w.reduce((t, [k, pct]) => t + (sc[k.toLowerCase()] || 0) * pct, 0) / 100) * 10) / 10;

  // ---------- Demo API ----------
  const save = () => R.db.save();
  R.demo = {
    addChild(d) { const c = { id: uid('c'), parentId: R.me().id, name: d.name, age: Number(d.age) || null, group: d.group, programmes: [].concat(d.programmes || []), level: {}, teacherIds: [], consent: true, createdAt: iso(Date.now()) }; S().children.push(c); R.log('Added child', c.name); R.notify('admin', 'New child added', `${R.me().name} added ${c.name}.`); save(); return c; },
    updateChild(id, d) { const c = R.child(id); Object.assign(c, { name: d.name, age: Number(d.age) || c.age, group: d.group || c.group, programmes: [].concat(d.programmes || c.programmes) }); R.log('Updated child', c.name); save(); },
    removeChild(id) { const c = R.child(id); S().children = S().children.filter((x) => x.id !== id); R.log('Removed child', c?.name); save(); },
    submitHomework(id, text) { const h = S().homework.find((x) => x.id === id); Object.assign(h, { status: 'submitted', submission: text, submittedAt: iso(Date.now()) }); R.notify(h.teacherId, 'Homework submitted', `${R.child(h.childId)?.name} submitted “${h.title}”.`, '#/teach/homework'); R.log('Submitted homework', h.title); save(); },
    assignHomework(d) { const h = { id: uid('h'), teacherId: R.me().id, childId: d.childId, programme: d.programme, title: d.title, instructions: d.instructions, worksheet: d.worksheet || '', due: d.due ? iso(Date.parse(d.due)) : iso(Date.now() + 3 * DAY), status: 'assigned', createdAt: iso(Date.now()) }; S().homework.unshift(h); const c = R.child(d.childId); if (c?.studentId) R.notify(c.studentId, 'New homework!', h.title, '#/student/homework'); if (c) R.notify(c.parentId, 'New homework', `${c.name}: ${h.title}`, '#/learn/homework'); R.log('Assigned homework', `${c?.name} · ${h.title}`); save(); return h; },
    reviewHomework(id, feedback, score) { const h = S().homework.find((x) => x.id === id); Object.assign(h, { status: 'reviewed', feedback, score: Number(score) || null }); const c = R.child(h.childId); if (c) R.notify(c.parentId, 'Homework reviewed', `${c.name}: ${h.title}`, '#/learn/homework'); R.log('Reviewed homework', h.title); save(); },
    saveReport(d) { const r = d.id ? S().reports.find((x) => x.id === d.id) : null; if (r) Object.assign(r, d); else S().reports.unshift({ id: uid('r'), teacherId: R.me().id, status: 'draft', ...d }); if (d.status === 'published') { const c = R.child(d.childId); if (c) R.notify(c.parentId, 'New monthly report', `${c.name} · ${R.programmeName(d.programme)}`, '#/learn/reports'); } R.log(d.status === 'published' ? 'Published report' : 'Saved report draft', `${R.child(d.childId)?.name} · ${R.programmeName(d.programme)}`); save(); },
    pay(parentId, amount, description) { const sub = S().subscriptions[parentId]; const p = { id: uid('p'), receipt: `RA-${1000 + S().payments.length + 1}`, parentId, description, amount, currency: 'USD', discount: 0, method: sub?.card || 'Demo card •••• 4242', status: 'paid', date: iso(Date.now()) }; S().payments.push(p); if (sub) { sub.status = 'active'; sub.renews = iso(Date.now() + 30 * DAY); } R.log('Payment (demo)', `${R.money(amount)} · ${description}`); R.notify('admin', 'Payment received', `${R.user(parentId)?.name}: ${R.money(amount)}`); save(); return p; },
    changePlan(parentId, plan, mode, amount) { const sub = S().subscriptions[parentId] || (S().subscriptions[parentId] = { children: R.childrenOf(parentId).map((c) => c.id), card: 'Demo card •••• 4242', currency: 'USD' }); Object.assign(sub, { plan, mode, amount, status: 'active', renews: sub.renews || iso(Date.now() + 30 * DAY) }); R.log('Changed plan', `${plan}`); save(); },
    setSubStatus(parentId, status) { const sub = S().subscriptions[parentId]; if (sub) { sub.status = status; if (status === 'cancelled') sub.autoRenew = false; } R.log(`Subscription ${status}`, R.user(parentId)?.name); save(); },
    openTicket(d) { const t = { id: uid('k'), parentId: R.me().id, type: d.type, subject: d.subject, status: 'open', createdAt: iso(Date.now()), messages: [{ from: R.me().id, text: d.text, at: iso(Date.now()) }] }; S().tickets.unshift(t); R.notify('admin', `New ${d.type.toLowerCase()}`, d.subject, '#/admin/complaints'); R.log(`Opened ${d.type.toLowerCase()}`, d.subject); save(); return t; },
    replyTicket(id, text, status) { const t = S().tickets.find((x) => x.id === id); t.messages.push({ from: R.me().id, text, at: iso(Date.now()) }); if (status) t.status = status; if (R.me().role !== 'learner') R.notify(t.parentId, 'Reply from the academy', t.subject, '#/learn/support'); R.log('Replied to ticket', t.subject); save(); },
    sendParentMessage(d) { const m = { id: uid('pm'), teacherId: d.teacherId, parentId: d.parentId, childId: d.childId, from: R.me().id, text: d.text, at: iso(Date.now()), approved: true }; S().parentMessages.push(m); R.notify(R.me().id === d.parentId ? d.teacherId : d.parentId, 'New message', d.text.slice(0, 60), R.me().role === 'teacher' ? '#/learn/support' : '#/teach/parents'); R.log('Message via academy channel', R.child(d.childId)?.name); save(); },
    awardBadge(childId, key, name, emoji) { const list = S().badges[childId] || (S().badges[childId] = []); if (!list.some(([k]) => k === key)) { list.push([key, name, emoji, iso(Date.now())]); save(); return true; } return false; },
    assessPlacement(id, d) { const p = S().placements.find((x) => x.id === id); Object.assign(p, { status: 'assessed', scores: { listening: +d.listening, speaking: +d.speaking, reading: +d.reading, writing: +d.writing }, recommendation: d.recommendation, notes: d.notes }); R.notify('admin', 'Placement completed', `${p.childName}: ${d.recommendation}`, '#/admin/enquiries'); R.log('Completed placement', `${p.childName} · ${R.programmeName(p.programme)}`); save(); },
    reviewWork(id, feedback) { const w = S().workReviews.find((x) => x.id === id); Object.assign(w, { status: 'reviewed', feedback }); R.notify(w.teacherId, 'Expert feedback', w.item, '#/teach'); R.log('Reviewed student work', w.item); save(); },
    addCurriculumNote(d) { S().curriculumNotes.unshift({ id: uid('cn'), by: R.me().id, at: iso(Date.now()), status: 'suggested', ...d }); R.log('Curriculum suggestion', d.unit); save(); },
    addGuidance(d) { S().guidance.unshift({ id: uid('g'), by: R.me().id, at: iso(Date.now()), ...d }); R.notify(d.teacherId, 'Guidance from academic expert', d.text.slice(0, 60), '#/teach'); R.log('Teacher guidance', R.user(d.teacherId)?.name); save(); },
    broadcast(to, title, text) { R.notify(to, title, text); R.log('Sent notification', `${title} → ${to}`); save(); },
    markAttendance(bookingId, status) { const b = S().bookings.find((x) => x.id === bookingId); if (b) { b.attendance = status; if (status && b.status === 'scheduled' && Date.parse(b.start) < Date.now()) b.status = 'completed'; } R.log('Marked attendance', status); save(); },
    readNotification(id) { const n = (S().notifications || []).find((x) => x.id === id); const me = R.me(); if (n && !n.read.includes(me.id)) { n.read.push(me.id); save(); } },
  };
  // Rescheduling & cancellation rules (demo policy shown to parents)
  R.RESCHEDULE_RULES = { privateNoticeHours: 24, groupMakeUp: true, freeReschedulesPerMonth: 2, refundWindowDays: 7 };

  R.menuCount = (role, k, me) => {
    const s = S();
    if (role === 'learner' && k === 'homework') return (s.homework || []).filter((h) => R.childrenOf(me.id).some((c) => c.id === h.childId) && h.status === 'assigned').length;
    if (role === 'student' && k === 'homework') return (s.homework || []).filter((h) => h.childId === me.childId && h.status === 'assigned').length;
    if (role === 'teacher' && k === 'homework') return (s.homework || []).filter((h) => h.teacherId === me.id && h.status === 'submitted').length;
    if (role === 'expert' && k === 'placements') return (s.placements || []).filter((p) => p.status === 'scheduled').length;
    if (role === 'expert' && k === 'reviews') return (s.workReviews || []).filter((w) => w.status === 'pending').length;
    if (role === 'admin' && k === 'complaints') return (s.tickets || []).filter((t) => t.status !== 'closed').length;
    if (role === 'admin' && k === 'enquiries') return (s.enquiries || []).filter((q) => q.status === 'new').length;
    return 0;
  };

  // Login page: one-click demo accounts for every role
  const baseSignin = R.pages.signin;
  R.pages.signin = (args) => {
    const v = baseSignin(args);
    const roles = [['u1', 'Parent', 'Priya Sen — 2 children'], ['s1', 'Student', 'Aarav, age 8'], ['t3', 'Teacher', 'Moumita (sample)'], ['x1', 'Academic Expert', 'Dr. Niaz Ahmed'], ['a1', 'CEO / Admin', 'Jabir Ahmed']];
    const strip = `<div class="panel mt-3" style="background:var(--gold-soft);border:0"><div class="label">Demo accounts — one click</div><div class="small muted mt-1">This is a demonstration. Choose a role to explore its dashboard.</div>
      <div class="grid mt-2" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px">${roles.map(([id, r, d]) => `<button class="btn sm" style="height:auto;padding:10px 14px;flex-direction:column;align-items:flex-start;white-space:normal;background:#fff" data-action="demo-as" data-uid="${id}"><b>${r}</b><span class="tiny muted" style="font-weight:500">${d}</span></button>`).join('')}</div></div>`;
    const i = v.html.lastIndexOf('</form>');
    return { ...v, html: i > -1 ? v.html.slice(0, i + 7) + strip + v.html.slice(i + 7) : v.html + strip };
  };
})(window.R);
