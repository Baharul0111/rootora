/* ROOTORA ACADEMY — v6 public website (Phase 1). Loads after pages-public.js and replaces/extends its pages. */
(function (R) {
  'use strict';
  const e = R.esc, I = R.icon;

  // ---------- Small layout helpers ----------
  const head = (label, title, right = '', sub = '') => `<div class="head" data-reveal><div><div class="eyebrow">${label}</div><h2 class="h2">${title}</h2>${sub ? `<p class="muted mt-2" style="max-width:40rem">${sub}</p>` : ''}</div>${right}</div>`;
  const pageTitle = (label, title, sub = '', extra = '') => `<section class="section sm" style="padding:clamp(48px,7vw,90px) 0 clamp(32px,4vw,56px)"><div class="container" data-reveal>
    <div class="eyebrow">${label}</div><h1 class="h1 mt-2" style="max-width:52rem">${title}</h1>${sub ? `<p class="lead mt-3" style="max-width:44rem">${sub}</p>` : ''}${extra}</div></section>`;
  const sec = (inner, { cls = '', style = '' } = {}) => `<section class="section ${cls}" style="${style}"><div class="container">${inner}</div></section>`;
  const btn = (href, label, cls = '') => `<a class="btn ${cls}" href="${href}">${label} ${I('arrow', 16)}</a>`;
  const deptColor = { languages: 'var(--terra)', history: 'var(--navy)', geography: 'var(--gold)', culture: 'var(--terra-2)' };

  // ---------- v6 data store (demo: browser; production: real database — see proposal) ----------
  R.v6 = () => {
    const S = R.db.state;
    if (!S.faculty) S.faculty = [];
    if (!S.enquiries) S.enquiries = [];
    if (!S.fees) S.fees = JSON.parse(JSON.stringify({ ...R.PRICING, offers: [] }));
    return S;
  };
  R.fees = () => R.v6().fees;
  R.activeFaculty = () => R.v6().faculty.filter((f) => f.active);
  R.submitEnquiry = (kind, data) => {
    const S = R.v6();
    const item = { id: `q${Date.now().toString(36)}`, kind, status: 'new', createdAt: new Date().toISOString(), ...data };
    S.enquiries.unshift(item);
    try { R.api.contact({ name: data.name || data.parentName || 'Website', email: data.email || '', topic: kind, message: Object.entries(data).map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(', ') : v}`).join('\n') }); } catch { R.db.save(); }
    R.db.save();
    return item;
  };

  // ---------- Shared components ----------
  const emblem = () => {
    const [hi, as, bn] = ['hi', 'as', 'bn'].map(R.lang);
    return `<div class="r-emblem" aria-hidden="true">
      <svg viewBox="0 0 400 400"><defs><radialGradient id="emg" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#C5A15A" stop-opacity=".35"/><stop offset="1" stop-color="#C5A15A" stop-opacity="0"/></radialGradient></defs>
        <circle cx="200" cy="200" r="190" fill="url(#emg)"/>
        <circle cx="200" cy="200" r="150" fill="none" stroke="#C5A15A" stroke-opacity=".5" stroke-width="1"/>
        <circle cx="200" cy="200" r="110" fill="none" stroke="#C5A15A" stroke-opacity=".3" stroke-width="1" stroke-dasharray="3 6"/>
        <g stroke="#C5A15A" stroke-width="3" fill="none" stroke-linecap="round">
          <path d="M200 120c-22 22-22 50 0 66 22-16 22-44 0-66z" fill="#C5A15A"/>
          <path d="M200 186v96M200 230c-22 0-44 14-52 36M200 230c22 0 44 14 52 36M200 210c-14-2-30 4-38 16M200 210c14-2 30 4 38 16M200 256c-10 6-16 18-16 30M200 256c10 6 16 18 16 30"/>
        </g>
        <circle cx="200" cy="296" r="5" fill="#B9674B"/>
      </svg>
      <span class="script ${hi.fontClass}" style="left:4%;top:14%">${hi.letters[0]}</span>
      <span class="script ${as.fontClass}" style="right:6%;top:22%;animation-delay:-2s">${as.letters[6] || 'ৰ'}</span>
      <span class="script ${bn.fontClass}" style="left:12%;bottom:10%;animation-delay:-4s">${bn.letters[3]}</span>
    </div>`;
  };
  const deptCard = (d, i) => `<a class="dept" href="${d.href}" style="--c:${deptColor[d.key]};--d:${i}" data-reveal>
      <div class="row between"><span class="n">${d.n}</span><span class="feature-ic">${I(d.icon, 22)}</span></div>
      <div class="h3">${d.name}</div><p class="small muted" style="margin:0">${d.text}</p>
      <ul>${d.points.map((p) => `<li>${p}</li>`).join('')}</ul>
      <span class="link">Explore ${I('arrowUR', 14)}</span></a>`;
  const personCard = (p, { href, vacant = false, d = 0 } = {}) => `<${href ? `a href="${href}"` : 'div'} class="person ${vacant ? 'vacant' : ''}" data-reveal style="--d:${d}">
      <div class="ph-box">${p.photo ? `<img src="${e(p.photo)}" alt="${e(p.name)}" loading="lazy">` : `<span class="ini">${e(p.initials || '?')}</span>`}</div>
      <div class="body"><span class="label muted">${e(p.badge || '')}</span><div class="h3">${e(p.name)}</div><div class="role">${e(p.title)}</div>
        ${p.focus ? `<div class="leader-focus">${p.focus.map((f) => `<span>${e(f)}</span>`).join('')}</div>` : ''}
        ${p.summary ? `<p class="small muted" style="margin:4px 0 0">${e(p.summary)}</p>` : ''}
        ${href ? `<span class="link mt-1" style="color:var(--terra)">View profile ${I('arrowUR', 14)}</span>` : ''}</div></${href ? 'a' : 'div'}>`;
  const facultyCard = (f, d = 0) => personCard({ name: f.name, initials: f.name.split(' ').map((x) => x[0]).slice(0, 2).join(''), photo: f.photo, badge: f.subject, title: f.designation, focus: [f.qualifications?.split(';')[0], f.experience].filter(Boolean), summary: f.bio }, { href: `#/faculty/${f.id}`, d });
  const vacancyCard = (pos, d = 0) => personCard({ name: pos.title, initials: pos.lang ? R.lang(pos.lang).letters[0] : '✦', badge: 'Profile coming soon', title: `Subject: ${pos.subject}`, summary: 'We are appointing a qualified teacher for this subject. Their verified profile will appear here.' }, { vacant: true, d });

  const facultyGrid = () => {
    const live = R.activeFaculty();
    const open = R.FACULTY_POSITIONS.filter((p) => !live.some((f) => f.position === p.key));
    return `<div class="grid g3">${live.map((f, i) => facultyCard(f, i % 3)).join('')}${open.map((p, i) => vacancyCard(p, (live.length + i) % 3)).join('')}</div>`;
  };
  const faqHtml = (items = R.FAQ) => `<div class="faq" data-reveal>${items.map(([q, a]) => `<details><summary>${e(q)}</summary><p>${e(a)}</p></details>`).join('')}</div>`;
  const contactStrip = () => {
    const C = R.CONTACT;
    return `<div class="grid g3">
      <div class="care-card" data-reveal><span class="feature-ic">${I('mail', 22)}</span><div><div class="h4">Email</div><div class="small muted">${C.email ? `<a href="mailto:${C.email}">${C.email}</a>` : 'Use the enquiry form — we reply within one working day.'}</div></div></div>
      <div class="care-card" data-reveal style="--d:1"><span class="feature-ic">${I('message', 22)}</span><div><div class="h4">WhatsApp</div><div class="small muted">${C.whatsapp ? `<a href="https://wa.me/${C.whatsapp}" target="_blank" rel="noopener">Chat with admissions</a>` : 'WhatsApp enquiries — number coming soon.'}</div></div></div>
      <div class="care-card" data-reveal style="--d:2"><span class="feature-ic">${I('globe', 22)}</span><div><div class="h4">Serving families in</div><div class="small muted">${R.BRAND.countries.join(' · ')}</div></div></div>
    </div>`;
  };

  // ======================================================================
  // HOME — the 17 sections from the brief
  // ======================================================================
  R.pages.home = () => {
    const B = R.BRAND;
    const reviews = (R.db.state.reviews || []).filter((r) => r.verified);
    const C = R.CONTACT; const soc = C.social || {};
    const langOrder = ['as', 'bn', 'hi'].map(R.lang);
    const histCards = [['Ancient India', 'Indus Valley, Vedic age, Mauryas & Guptas', 'c. 2600 BCE –'], ['Medieval India', 'Kingdoms, trade, temples and the Mughal period', 'c. 600 – 1700'], ['Regional kingdoms', 'Cholas, Vijayanagara, Marathas, Rajputs & more', 'Across India'], ['Assam’s history', 'Six centuries of the Ahom Kingdom & Lachit Borphukan', '1228 – 1826'], ['Freedom movement', '1857, Gandhi, Netaji and the road to 1947', '1857 – 1947'], ['Modern India', 'The Constitution, the Republic and India today', '1950 –']];
    const cultureCards = [['lotus', 'Festivals', 'Bihu, Durga Puja, Diwali, Eid and more'], ['users', 'Traditions', 'Customs, food and celebrations'], ['pen', 'Literature', 'Tagore, Bezbaroa, Premchand'], ['book', 'Folk stories', 'Panchatantra, Burhi Aair Xadhu'], ['drum', 'Art & crafts', 'Muga silk, alpana, Madhubani'], ['music', 'Music & dance', 'Borgeet, Rabindra Sangeet, Kathak'], ['compass', 'Monuments', 'Rang Ghar, Konark, Taj Mahal'], ['leaf', 'Regional heritage', 'Assam, Bengal and every region']];
    const careCards = [['heart', 'Personal attention', 'Every teacher knows each child’s pace and interests.'], ['users', 'Small batches', 'Small groups so every child speaks and is heard.'], ['sparkle', 'Supportive teachers', 'Patient, encouraging and child-friendly.'], ['clipboard', 'Regular assessments', 'Listening, speaking, reading and writing — checked often.'], ['message', 'Parent communication', 'Monthly reports and approved academy channels.']];
    const html = `
    <section class="r-hero"><div class="pattern"></div><div class="container">
      <div data-reveal>
        <div class="tagline">ROOTORA ACADEMY · ${B.tagline}</div>
        <h1 class="mega mt-3">${B.headline[0]}<br><em>${B.headline[1]}</em></h1>
        <p class="lead mt-3">${B.support}</p>
        <div class="row wrap mt-4">${btn('#/admissions', 'Apply for Admission', 'gold')}${btn('#/admissions?trial=1', 'Book a Trial Class', 'light')}</div>
        <div class="row wrap mt-2" style="gap:18px"><a class="link" style="color:#fff" href="#/programs">Explore Programmes ${I('arrowUR', 14)}</a><a class="link" style="color:#fff" href="#/faculty">Meet Our Teachers ${I('arrowUR', 14)}</a></div>
        <div class="flags">${B.countries.map((c) => `<span>${c}</span>`).join('')}</div>
      </div>
      <div data-reveal style="--d:1">${emblem()}</div>
    </div></section>

    ${sec(`<div class="split" style="align-items:start">
        <div data-reveal><div class="eyebrow">Welcome</div><h2 class="h2 mt-2">Welcome to <em>ROOTORA ACADEMY.</em></h2>${btn('#/about', 'About us', 'sm mt-3')}</div>
        <div data-reveal style="--d:1"><p class="lead" style="max-width:none">${B.description}</p><p class="muted mt-2">${B.offer}</p>
          <div class="grid g2 mt-3" style="gap:16px"><div class="care-card" style="flex-direction:column"><span class="label" style="color:var(--terra)">Our purpose</span><div class="small">${B.mission}</div></div><div class="care-card" style="flex-direction:column"><span class="label" style="color:var(--terra)">Our vision</span><div class="small">${B.vision}</div></div></div></div>
      </div>`)}

    ${sec(`${head('Our Academic Programmes', 'Four Departments, <em>One Heritage.</em>', btn('#/programs', 'Explore Programmes', 'sm'))}
      <div class="grid g4">${R.DEPARTMENTS.map(deptCard).join('')}</div>`, { cls: 'bg-lav' })}

    ${sec(`${head('Learn Indian Languages', 'From the First Letter <em>to Fluency.</em>', btn('#/languages', 'Language Academy', 'sm'), 'Children can join without knowing a single letter. Each language is taught separately with its own script, sounds and grammar.')}
      <div class="grid g4">${langOrder.map((l, i) => R.langPanel(l, { d: i })).join('')}
        <a href="#/languages" class="lang" style="--d:3;background:var(--navy);color:#fff" data-reveal><div class="body"><span class="ic" style="background:var(--gold);color:var(--navy)">${I('sparkle', 16)}</span><div class="t" style="color:#fff">Other Indian<br>Languages</div><div class="s" style="color:rgba(255,255,255,.7)">Coming soon</div></div><span class="circle-btn go" style="background:var(--gold);color:var(--navy)">${I('arrowUR', 16)}</span>
          <div class="art" style="padding:0 22px 22px;display:flex;flex-wrap:wrap;gap:6px;align-content:flex-end">${R.LANG_ROADMAP.slice(0, 10).map((x) => `<span class="tag" style="background:transparent;color:#fff;border-color:rgba(197,161,90,.5);height:24px">${x}</span>`).join('')}</div></a>
      </div>`)}

    ${sec(`${head('Discover Indian History', 'India’s Story, <em>Told as Stories.</em>', btn('#/heritage', 'History & Heritage', 'sm'), 'Age-appropriate and academically balanced — from ancient civilisation to modern India.')}
      <div class="grid g3">${histCards.map(([t, d, y], i) => `<div class="dept" data-reveal style="--d:${i % 3};--c:${['var(--terra)', 'var(--navy)', 'var(--gold)'][i % 3]}"><span class="label muted">${y}</span><div class="h3">${t}</div><p class="small muted" style="margin:0">${d}</p></div>`).join('')}</div>`, { cls: 'bg-lav' })}

    <section class="section on-navy"><div class="container split">
      <div data-reveal><div class="eyebrow">Explore Indian Geography</div><h2 class="h2 mt-2">28 States. 8 Union Territories.<br><em>One Map to Explore.</em></h2>
        <p class="muted mt-2" style="max-width:26rem">States, capitals, rivers, mountains and regions — with an interactive map where children tap any state to learn about it.</p>
        ${btn('#/geography', 'Open the interactive map', 'gold mt-3')}</div>
      <div class="grid g3" data-reveal style="--d:1;gap:14px">${[['States & UTs', '28 + 8'], ['Capitals', '36'], ['Major rivers', 'Ganga · Brahmaputra'], ['Mountains', 'Himalayas · Ghats'], ['Regions', '6 regions'], ['Map learning', 'Tap · Learn · Quiz']].map(([t, v]) => `<div style="border:1px solid rgba(197,161,90,.4);border-radius:var(--r);padding:18px"><div class="small" style="color:rgba(255,255,255,.7)">${t}</div><div class="serif mt-1" style="font-size:1.3rem;color:var(--gold)">${v}</div></div>`).join('')}</div>
    </div></section>

    ${sec(`${head('Indian Culture & Heritage', 'Festivals, Stories, <em>Art & Music.</em>', btn('#/culture', 'Culture & Heritage', 'sm'))}
      <div class="grid g4">${cultureCards.map(([ic, t, d], i) => `<div class="care-card" data-reveal style="--d:${i % 4};flex-direction:column"><span class="feature-ic">${I(ic, 22)}</span><div><div class="h4">${t}</div><div class="small muted">${d}</div></div></div>`).join('')}</div>`)}

    ${sec(`${head('Our Learning Levels', 'Placed by Ability, <em>Not Age Alone.</em>', btn('#/levels', 'Learning levels', 'sm'))}
      <div class="grid g3">${R.AGE_GROUPS.map((a, i) => `<div class="level-card" data-reveal style="--c:${a.color};--d:${i}"><span class="label" style="opacity:.8">${a.ages}</span><div class="h3">${a.name}</div><div class="small" style="opacity:.9">${a.text}</div><ul>${a.items.slice(0, 4).map((x) => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>`, { style: 'padding-top:0' })}

    ${sec(`<div class="quote-panel" data-reveal><div class="eyebrow" style="color:var(--gold)">How We Care — Every Child Matters</div><p class="mt-3">${R.CARE_MESSAGE}</p>
        <div class="grid mt-4" style="grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:14px">${careCards.map(([ic, t, d]) => `<div style="border-top:1px solid rgba(197,161,90,.4);padding-top:14px"><span style="color:var(--gold)">${I(ic, 20)}</span><div class="h4 mt-1" style="color:#fff">${t}</div><div class="small" style="color:rgba(255,255,255,.7)">${d}</div></div>`).join('')}</div>
        ${btn('#/care', 'How we care', 'gold mt-4')}</div>`)}

    ${sec(`${head('Meet Our Founders', 'The People <em>Behind Rootora.</em>', btn('#/leadership', 'Founder profiles', 'sm'))}
      <div class="grid g2">${R.LEADERS.map((p, i) => personCard(p, { href: `#/leadership/${p.id}`, d: i })).join('')}</div>`, { style: 'padding-top:0' })}

    ${sec(`${head('Meet Our Teachers & Academic Experts', 'Qualified Educators, <em>Verified Profiles.</em>', btn('#/faculty', 'Meet Our Teachers', 'sm'), 'Five subject teachers and two PhD-qualified academic experts. Only verified profiles are published — new profiles appear as appointments are confirmed.')}
      ${facultyGrid()}
      <div class="grid g2 mt-3">${R.EXPERTS.map((p, i) => personCard(p, { href: `#/leadership/${p.id}`, d: i })).join('')}${R.EXPERTS.length < 2 ? personCard({ name: 'Academic Expert (Ph.D.)', initials: 'Ph.D.', badge: 'Profile coming soon', title: 'Academic Assessment & Review Team', summary: 'A second PhD-qualified expert will join the team. Their verified profile will appear here.' }, { vacant: true, d: 1 }) : ''}</div>`, { cls: 'bg-lav' })}

    ${sec(`${head('How Our Online Classes Work', 'Six Simple <em>Steps.</em>', btn('#/how-it-works', 'How it works', 'sm'))}
      <div class="steps">${R.HOW_STEPS.map(([ic, t, d], i) => `<div class="step" data-reveal style="--d:${i % 3}"><span class="feature-ic">${I(ic, 22)}</span><div class="h4 mt-2">${t}</div><div class="small muted mt-1">${d}</div></div>`).join('')}</div>`)}

    ${sec(`<div class="split" style="align-items:start">
        <div data-reveal><div class="eyebrow">Student Learning & Progress</div><h2 class="h2 mt-2">A Clear Report,<br><em>Every Month.</em></h2>
          <p class="muted mt-2" style="max-width:24rem">Language skills are assessed across four areas. History and geography use quizzes, map activities, assignments and projects. Parents follow everything in their dashboard.</p></div>
        <div class="panel" data-reveal style="--d:1"><div class="row between"><div><div class="label muted">Sample monthly report</div><div class="h3 mt-1">Language skills</div></div><span class="tag lav">Sample</span></div>
          ${R.ASSESSMENT.language.map(([k, w], i) => `<div class="mt-2"><div class="row between small"><b>${k}</b><span class="muted">${w}% weighting</span></div><div style="height:8px;border-radius:6px;background:var(--bg-2);margin-top:6px"><div style="height:100%;width:${[78, 70, 84, 66][i]}%;border-radius:6px;background:${['var(--terra)', 'var(--gold)', 'var(--navy)', 'var(--terra-2)'][i]}"></div></div></div>`).join('')}
          <div class="row wrap mt-3" style="gap:6px">${R.ASSESSMENT.report.map((x) => `<span class="tag">${x}</span>`).join('')}</div></div>
      </div>`, { style: 'padding-top:0' })}

    ${sec(`${head('Why Parents Choose ROOTORA', 'Built for Families <em>Abroad.</em>')}
      <div class="grid g3">${R.WHY_CHOOSE.map(([ic, t, d], i) => `<div class="care-card" data-reveal style="--d:${i % 3}"><span class="feature-ic">${I(ic, 22)}</span><div><div class="h4">${t}</div><div class="small muted">${d}</div></div></div>`).join('')}</div>`, { cls: 'bg-lav' })}

    ${sec(`${head('Parent Testimonials', 'In Their <em>Own Words.</em>')}
      ${reviews.length ? `<div class="grid g3">${reviews.slice(0, 3).map((r, i) => `<div class="panel" data-reveal style="--d:${i}"><p style="margin:0">“${e(r.comment)}”</p></div>`).join('')}</div>`
        : `<div class="notice" data-reveal>We publish only genuine feedback from enrolled families. Testimonials will appear here once our first families share their experience.</div>`}`)}

    <section class="section on-navy"><div class="container split">
      <div data-reveal><div class="eyebrow">Admissions</div><h2 class="h2 mt-2">Admissions Are<br><em>Now Open.</em></h2>
        <p class="muted mt-2" style="max-width:26rem">Register in a few minutes. Your child takes a free placement assessment, and we recommend the right course and class.</p>
        <div class="row wrap mt-3">${btn('#/admissions', 'Apply for Admission', 'gold')}${btn('#/admissions?trial=1', 'Book a Trial Class', 'light')}</div></div>
      <div class="grid g2" data-reveal style="--d:1">${['Select a programme', 'Choose age group', 'Book placement assessment', 'Get a recommended course', 'Book a trial class', 'Confirm & start learning'].map((t, i) => `<div style="border-top:1px solid rgba(197,161,90,.4);padding-top:12px"><span style="color:var(--gold);font-family:var(--serif);font-size:1.4rem">0${i + 1}</span><div class="h4" style="color:#fff">${t}</div></div>`).join('')}</div>
    </div></section>

    ${sec(`<div class="split" style="align-items:start"><div data-reveal><div class="eyebrow">Frequently Asked Questions</div><h2 class="h2 mt-2">Questions <em>Parents Ask.</em></h2>${btn('#/contact', 'Ask us anything', 'sm mt-3')}</div>${faqHtml(R.FAQ)}</div>`)}

    ${sec(`${head('Contact Us', 'We’d Love to <em>Hear From You.</em>')}
      <div class="grid" style="grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:32px;align-items:start" id="homeContact">
        <div style="display:grid;gap:14px">${contactStrip().replace('<div class="grid g3">', '<div style="display:grid;gap:14px">')}
          <div class="care-card"><span class="feature-ic">${I('heart', 22)}</span><div><div class="h4">Follow us</div><div class="small muted">${Object.entries(soc).filter(([, v]) => v).map(([k, v]) => `<a href="${v}" target="_blank" rel="noopener">${k[0].toUpperCase() + k.slice(1)}</a>`).join(' · ') || 'Instagram · Facebook · YouTube · LinkedIn — links coming soon'}</div></div></div></div>
        <form class="panel" id="homeForm" novalidate><div class="h3">Send us a message</div>
          <div class="form-grid mt-2"><label class="field"><span class="label">Your name *</span><input name="name" required></label><label class="field"><span class="label">Email *</span><input name="email" type="email" required></label>
            <label class="field"><span class="label">Country</span><input name="country"></label><label class="field"><span class="label">Interested in</span><select name="programme"><option>Language</option><option>History</option><option>Geography</option><option>Culture & Heritage</option></select></label>
            <label class="field full"><span class="label">Message *</span><textarea name="message" rows="3" required></textarea></label></div>
          <label class="row mt-2 small" style="gap:10px;align-items:flex-start"><input type="checkbox" name="consent" value="yes" style="margin-top:4px"><span>I agree to ROOTORA ACADEMY using these details to reply (<a href="#/policy/privacy"><b>Privacy Policy</b></a>).</span></label>
          <button class="btn accent mt-3" type="submit">Send message ${I('arrow', 16)}</button></form>
      </div>`, { style: 'padding-top:0' })}`;
    const mount = (root) => {
      const f = R.$('#homeForm', root); if (!f) return;
      f.addEventListener('submit', (ev) => {
        ev.preventDefault(); const d = R.formData(f);
        if (!d.name || !d.message) return R.toast('Please add your name and message', 'alert');
        if (!/^\S+@\S+\.\S+$/.test(d.email)) return R.toast('Please enter a valid email', 'alert');
        if (!String(d.consent).includes('yes')) return R.toast('Please tick the consent box', 'alert');
        R.submitEnquiry('General enquiry', d);
        f.innerHTML = `<div class="center" style="padding:24px"><span class="feature-ic" style="margin:0 auto">${I('check', 24)}</span><div class="h3 mt-2">Thank you — message received.</div><p class="muted">We’ll reply to ${e(d.email)} within one working day.</p></div>`;
      });
    };
    return { html, mount, title: 'Online Indian Language, History & Heritage Classes for Kids Abroad' };
  };

  // ======================================================================
  R.pages.about = () => ({
    title: 'About Us',
    html: `${pageTitle('About Us', 'An International Academy for <em>Indian Roots.</em>', R.BRAND.description)}
    ${sec(`<div class="grid g2" style="gap:24px">
      <div class="quote-panel" data-reveal><div class="eyebrow" style="color:var(--gold)">Our Mission</div><p class="mt-3">${R.BRAND.mission}</p></div>
      <div class="quote-panel" data-reveal style="--d:1;background:var(--terra)"><div class="eyebrow" style="color:#fff">Our Vision</div><p class="mt-3">${R.BRAND.vision}</p></div></div>`, { style: 'padding-top:0' })}
    ${sec(`${head('Who we serve', 'Indian-Origin Families, <em>Worldwide.</em>', '', 'Children growing up in the USA, UK, Canada, Australia, UAE, Singapore, New Zealand, Europe and beyond — many of whom speak some of their parents’ language at home but have never learned to read or write it.')}
      <div class="grid g4">${R.DEPARTMENTS.map(deptCard).join('')}</div>`, { cls: 'bg-lav' })}
    ${sec(`${head('Our values', 'What Guides <em>Every Class.</em>')}
      <div class="grid g4">${[['heart', 'Care', 'Every child is seen, encouraged and supported.'], ['target', 'Academic rigour', 'Clear syllabus, levels and regular assessment.'], ['book', 'Heritage', 'Languages taught with their history, stories and festivals.'], ['shield', 'Safety', 'Safe classrooms, privacy and parental consent first.']].map(([ic, t, d], i) => `<div class="care-card" data-reveal style="--d:${i};flex-direction:column"><span class="feature-ic">${I(ic, 22)}</span><div class="h4">${t}</div><div class="small muted">${d}</div></div>`).join('')}</div>`)}
    ${sec(`${head('Leadership', 'Our <em>Founders.</em>', btn('#/leadership', 'All profiles', 'sm'))}<div class="grid g2">${R.LEADERS.map((p, i) => personCard(p, { href: `#/leadership/${p.id}`, d: i })).join('')}</div>`, { style: 'padding-top:0' })}
    ${sec(`${head('Organisation', 'Who Leads <em>What.</em>')}${R.authorityTable ? R.authorityTable() : ''}`, { style: 'padding-top:0' })}`,
  });
  R.pages.vision = R.pages.about;

  R.pages.leadership = () => ({
    title: 'Our Founders',
    html: `${pageTitle('Our Founders', 'Leadership That <em>Cares.</em>', 'ROOTORA ACADEMY is led by its Founder & CEO and its Co-Founder & Academic Director, supported by an Academic Assessment & Review Team.')}
      ${sec(`<div class="grid g2">${R.LEADERS.map((p, i) => personCard(p, { href: `#/leadership/${p.id}`, d: i })).join('')}</div>`, { style: 'padding-top:0' })}
      ${sec(`${head('Organisation', 'Who Leads <em>What.</em>')}${R.authorityTable ? R.authorityTable() : ''}`, { style: 'padding-top:0' })}
      ${sec(`${head('Academic Assessment & Review Team', 'Supporting the <em>Academic Department.</em>', btn('#/assessment-team', 'Meet the team', 'sm'))}<div class="grid g2">${R.EXPERTS.map((p, i) => personCard(p, { href: `#/leadership/${p.id}`, d: i })).join('')}</div>`, { cls: 'bg-lav' })}`,
  });

  R.pages.assessmentTeam = () => ({
    title: 'Academic Assessment & Review Team',
    html: `${pageTitle('Academic Assessment & Review Team', 'PhD-Qualified Experts <em>Behind Every Assessment.</em>', 'Our academic experts support placement, assessment and quality — working under the coordination of the Academic Director.')}
      ${sec(`<div class="grid g2">${R.EXPERTS.map((p, i) => personCard(p, { href: `#/leadership/${p.id}`, d: i })).join('')}${R.EXPERTS.length < 2 ? personCard({ name: 'Academic Expert (Ph.D.)', initials: 'Ph.D.', badge: 'Profile coming soon', title: 'Assessment & Review Team', summary: 'A second PhD-qualified expert will join the team. Their verified profile — qualification, specialisation and experience — will appear here.' }, { vacant: true, d: 1 }) : ''}</div>`, { style: 'padding-top:0' })}
      ${sec(`${head('Responsibilities', 'What the Team <em>Does.</em>')}
        <div class="grid g3">${[['target', 'Student placement assessments'], ['clipboard', 'Academic assessment and evaluation'], ['pen', 'Reviewing students’ work'], ['chart', 'Reviewing learning outcomes'], ['check', 'Academic quality checks'], ['book', 'Curriculum review'], ['mic', 'Specialist teaching sessions'], ['message', 'Academic feedback'], ['users', 'Subject guidance for teachers']].map(([ic, t], i) => `<div class="care-card" data-reveal style="--d:${i % 3}"><span class="feature-ic">${I(ic, 22)}</span><div class="h4" style="align-self:center">${t}</div></div>`).join('')}</div>`, { cls: 'bg-lav' })}
      ${sec(`<div class="notice" data-reveal>The team supports the academic department under the coordination of <a href="#/leadership/marufa-mazumdar"><b>Begum Marufa Mazumdar</b></a>, Co-Founder & Academic Director.</div>`)}`,
  });

  // ======================================================================
  R.pages.care = () => ({
    title: 'How We Care – Every Child Matters',
    html: `${pageTitle('How We Care', 'Every Child <em>Matters.</em>')}
      ${sec(`<div class="quote-panel" data-reveal><p>${R.CARE_MESSAGE}</p></div>`, { style: 'padding-top:0' })}
      ${sec(`<div class="grid g3">${R.CARE.map(([ic, t, d], i) => `<div class="care-card" data-reveal style="--d:${i % 3}"><span class="feature-ic">${I(ic, 22)}</span><div><div class="h4">${t}</div><div class="small muted">${d}</div></div></div>`).join('')}</div>`, { style: 'padding-top:0' })}
      ${sec(`<div class="split" style="align-items:start"><div data-reveal><div class="eyebrow">Three kinds of learners</div><h2 class="h2 mt-2">We Meet Each Child <em>Where They Are.</em></h2></div>
        <div class="rows">${[['Complete beginners', 'Never seen the script before? We start with sounds, letters and pictures.'], ['Speaks, but can’t read or write', 'We build on what they already hear at home and add reading and writing.'], ['Confident learners', 'Grammar, literature, history projects and fluent expression.']].map(([t, d], i) => `<div data-reveal><span class="n">0${i + 1}</span><span class="t">${t}</span><span class="d">${d}</span></div>`).join('')}</div></div>`, { cls: 'bg-lav' })}
      ${sec(R.ctaBanner('Every Child Deserves a <em>Patient Teacher.</em>', 'Book a free placement assessment and meet our academic team.'))}`,
  });

  // ======================================================================
  R.pages.programs = () => ({
    title: 'Our Academic Programmes',
    html: `${pageTitle('Our Academic Programmes', 'Four Departments.<br><em>One Heritage.</em>', 'ROOTORA ACADEMY is an Indian language, history, geography and heritage academy.')}
      ${sec(`<div class="grid g4">${R.DEPARTMENTS.map(deptCard).join('')}</div>`, { style: 'padding-top:0' })}
      ${sec(`${head('Learning levels', 'Three Structured <em>Levels.</em>', btn('#/levels', 'Learning levels', 'sm'))}
        <div class="grid g3">${R.AGE_GROUPS.map((a, i) => `<div class="level-card" data-reveal style="--c:${a.color};--d:${i}"><span class="label" style="opacity:.8">${a.ages}</span><div class="h3">${a.name}</div><ul>${a.items.map((x) => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>`, { cls: 'bg-lav' })}
      ${sec(`${head('Certificates', 'A Certificate for <em>Every Level.</em>')}<div class="grid g4">${R.LEVELS.map((lv, i) => `<div data-reveal style="--d:${i}"><div class="serif" style="font-size:4rem;line-height:1;color:var(--gold)">${lv.n}</div><div class="h3 mt-1">${lv.name} <span class="muted small">· ${lv.meaning}</span></div><p class="small muted mt-1">${lv.text}</p></div>`).join('')}</div>`)}
      ${sec(`${head('Future programme', 'Coming <em>Later.</em>')}<div class="grid g2">${R.FUTURE_PROGRAMMES.map((f) => `<div class="panel" data-reveal><span class="tag">Optional · Future</span><div class="h4 mt-2">${f.name}</div><p class="small muted mt-1" style="margin-bottom:0">${f.text}</p></div>`).join('')}</div>`, { style: 'padding-top:0' })}`,
  });

  R.pages.levels = () => ({
    title: 'Learning Levels',
    html: `${pageTitle('Learning Levels', 'Placed by Ability, <em>Not Age Alone.</em>', 'Every child takes a free placement assessment. A 10-year-old beginner and a 10-year-old fluent speaker need very different classes — so we place each child by their real learning ability.')}
      ${sec(`<div class="grid g3">${R.AGE_GROUPS.map((a, i) => `<div class="level-card" data-reveal style="--c:${a.color};--d:${i}"><span class="feature-ic" style="background:rgba(255,255,255,.15);color:#fff">${I(a.icon, 22)}</span><span class="label" style="opacity:.8">${a.ages}</span><div class="h2" style="color:#fff">${a.name}</div><div class="small" style="opacity:.9">${a.text}</div><ul>${a.items.map((x) => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>`, { style: 'padding-top:0' })}
      ${sec(`${head('Language syllabus', 'Five Stages, <em>Step by Step.</em>')}<div class="syllabus">${R.LANG_STAGES.map((s) => `<div class="stage" data-reveal><div class="sn">${s.n}</div><div><div class="h4">${s.name}</div><div class="small muted">${s.group}</div><ul>${s.items.map((x) => `<li>${x}</li>`).join('')}</ul></div></div>`).join('')}</div>`, { cls: 'bg-lav' })}
      ${sec(`<div class="notice" data-reveal>Older teens and adult learners: please <a href="#/contact"><b>contact us</b></a> — private classes can be arranged on request.</div>`)}`,
  });

  // ======================================================================
  const oldLanguage = R.pages.language;
  R.pages.languages = () => ({
    title: 'Language Academy — Learn Assamese, Bengali & Hindi Online',
    html: `${pageTitle('Language Academy', 'Learn Indian Languages <em>From the Very Beginning.</em>', 'Every programme starts at absolute beginner level. Assamese, Bengali and Hindi are taught separately — each with its own script, sounds and grammar.')}
      ${sec(`<div class="grid g3 stagger">${R.LANGUAGES.map((l, i) => R.langPanel(l, { d: i })).join('')}</div>`, { style: 'padding-top:0' })}
      ${sec(`${head('What every child learns', 'A Complete <em>Language Syllabus.</em>')}<div class="syllabus">${R.LANG_STAGES.map((s) => `<div class="stage" data-reveal><div class="sn">${s.n}</div><div><div class="h4">${s.name}</div><div class="small muted">${s.group}</div><ul>${s.items.map((x) => `<li>${x}</li>`).join('')}</ul></div></div>`).join('')}</div>`, { cls: 'bg-lav' })}
      ${sec(`${head('Coming soon', 'More Languages <em>on the Way.</em>')}<div class="row wrap" style="gap:10px" data-reveal>${R.LANG_ROADMAP.map((x) => `<span class="tag">${x}</span>`).join('')}</div>`)}`,
  });

  R.pages.language = (args) => {
    const l = R.lang(args.code);
    if (!l) return R.pages.notFound();
    const N = R.LANG_NOTES[l.code];
    const tool = R.alphabetExplorer ? R.alphabetExplorer(l.code) : null;
    return {
      theme: l.code,
      title: `Learn ${l.name} Online for Kids`,
      html: `<section class="r-hero"><div class="pattern"></div><div class="container">
          <div data-reveal><a href="#/languages" class="tagline">Language Academy</a>
            <div class="${l.fontClass} mt-3" style="font-size:clamp(3.4rem,8vw,6.5rem);line-height:1.1;color:var(--gold)">${l.native}</div>
            <h1 class="h1 mt-2" style="color:#fff">${l.name} — <em style="color:var(--gold)">${e(l.tagline)}.</em></h1>
            <p class="lead mt-3">${e(l.description)}</p>
            <div class="row wrap mt-4">${btn(`#/admissions?programme=${l.code}`, `Enrol in ${l.name}`, 'gold')}<button type="button" class="btn light" data-scroll="alphabet">Try the alphabet ${I('arrow', 16)}</button></div></div>
          <div data-reveal style="--d:1"><div class="grid g2" style="gap:14px">${[[N.script, 'Script'], [N.vowels, 'Vowels'], [N.consonants, 'Consonants'], ['5', 'Syllabus stages']].map(([v, k]) => `<div style="border:1px solid rgba(197,161,90,.4);border-radius:var(--r);padding:20px"><div class="serif" style="font-size:2rem;color:var(--gold)">${v}</div><div class="small" style="color:rgba(255,255,255,.75)">${k}</div></div>`).join('')}</div></div>
        </div></section>
        <section class="section" id="alphabet"><div class="container">${head('Interactive alphabet', `Tap a Letter. <em>Hear It. Trace It.</em>`, '', `Learn the ${l.name} alphabet — every letter with its sound, a picture word and tracing practice.`)}
          ${tool ? `<div data-alpha>${tool.html}</div>` : '<div class="notice">Interactive alphabet loading…</div>'}</div></section>
        ${sec(`${head(`${l.name} syllabus`, `From Absolute Beginner <em>to Literature.</em>`)}
          <div class="syllabus">${R.LANG_STAGES.map((s) => `<div class="stage" data-reveal><div class="sn">${s.n}</div><div><div class="h4">${s.name}</div><div class="small muted">${s.group}</div><ul>${s.items.map((x) => `<li>${x}</li>`).join('')}</ul></div></div>`).join('')}</div>`, { cls: 'bg-lav' })}
        ${sec(`<div class="grid g2" style="gap:24px">
          <div class="panel" data-reveal><div class="eyebrow">Special to ${l.name}</div><ul class="qlist mt-2">${N.notes.map((n) => `<li>${I('check', 18)} ${n}</li>`).join('')}</ul></div>
          <div class="panel" data-reveal style="--d:1"><div class="eyebrow">Literature & stories</div><p class="lead mt-2">${N.literature}</p>
            <div class="eyebrow mt-3">First words</div><div class="row wrap mt-2" style="gap:16px">${l.words.map(([w, tr, en]) => `<div><div class="${l.fontClass}" style="font-size:2rem;color:var(--terra)">${w}</div><div class="small muted">${tr} · ${en}</div></div>`).join('')}</div></div></div>`)}
        ${sec(`${head(`Also taught in ${l.name}`, 'History, Geography <em>& Culture.</em>')}<div class="grid g3">${R.DEPARTMENTS.slice(1).map(deptCard).join('')}</div>`, { style: 'padding-top:0' })}`,
      mount: (root) => { const host = R.$('[data-alpha]', root); if (tool && host && tool.mount) tool.mount(host); R.$('[data-scroll]', root)?.addEventListener('click', () => R.$('#alphabet', root)?.scrollIntoView({ behavior: 'smooth' })); },
    };
  };
  R.pages.languageOld = oldLanguage;

  // ======================================================================
  R.pages.heritage = () => ({
    title: 'Indian History Classes Online for Children',
    html: `${pageTitle('Indian History & Heritage', 'India’s Story, <em>Told as Stories.</em>', 'A complete, age-appropriate and academically balanced Indian history programme — taught in English, Assamese, Bengali or Hindi.')}
      ${sec(`<div class="eyebrow" data-reveal>A journey through time</div><div class="timeline mt-2" data-reveal>${R.HISTORY_TIMELINE.map(([y, t, d]) => `<div class="tl"><div class="yr">${y}</div><div class="h4">${t}</div><div class="small muted">${d}</div></div>`).join('')}</div>`, { style: 'padding-top:0' })}
      ${sec(`<div class="split" style="align-items:start"><div data-reveal><div class="eyebrow">Programme</div><h2 class="h2 mt-2">Eleven <em>Themes.</em></h2><p class="muted mt-2" style="max-width:22rem">Little Roots hear stories; Young Explorers meet key events and people; Heritage Scholars study history in depth.</p></div>
        <div class="rows">${R.HISTORY_TOPICS.map(([t, d], i) => `<div data-reveal><span class="n">${String(i + 1).padStart(2, '0')}</span><span class="t">${t}</span><span class="d">${d}</span></div>`).join('')}</div></div>`, { cls: 'bg-lav' })}
      ${sec(`<div class="quote-panel" data-reveal><div class="eyebrow" style="color:var(--gold)">Regional focus</div><p class="mt-3">The Ahom Kingdom ruled Assam for nearly six hundred years. Children learn how Lachit Borphukan defended Assam at the Battle of Saraighat in 1671 — and how every region, from Bengal to the South, shaped India’s story.</p></div>`)}
      ${sec(`${head('Assessment', 'How History <em>Is Assessed.</em>')}<div class="row wrap" style="gap:10px" data-reveal>${R.ASSESSMENT.subject.map((x) => `<span class="tag">${x}</span>`).join('')}</div>`, { style: 'padding-top:0' })}`,
  });

  R.pages.geography = () => {
    const map = R.indiaMap ? R.indiaMap() : null;
    return {
      title: 'Indian Geography for Children — Interactive Map of India',
      html: `${pageTitle('Indian Geography', '28 States, 8 Union Territories — <em>Explore Them All.</em>', 'Tap any state or Union Territory to learn its capital, region, language and a special fact. Then test yourself with the States & Capitals quiz.')}
        ${sec(map ? `<div data-map>${map.html}</div>` : '<div class="notice">Interactive map loading…</div>', { style: 'padding-top:0' })}
        ${sec(`${head('What children learn', 'The Geography <em>of India.</em>')}<div class="grid g3">${R.GEO_TOPICS.map(([t, d], i) => `<div class="care-card" data-reveal style="--d:${i % 3}"><span class="feature-ic">${I('globe', 20)}</span><div><div class="h4">${t}</div><div class="small muted">${d}</div></div></div>`).join('')}</div>`, { cls: 'bg-lav' })}`,
      mount: (root) => { const host = R.$('[data-map]', root); if (map && host && map.mount) map.mount(host); },
    };
  };

  R.pages.culture = () => ({
    title: 'Indian Culture & Heritage for Kids',
    html: `${pageTitle('Indian Culture & Heritage', 'Many Traditions. <em>One India.</em>', 'Children discover India’s diversity and learn to appreciate the heritage of different communities — with special focus on Assam and Bengal.')}
      ${sec(`<div class="grid g3">${R.CULTURE_TOPICS.map(([ic, t, d], i) => `<div class="care-card" data-reveal style="--d:${i % 3}"><span class="feature-ic">${I(ic, 22)}</span><div><div class="h4">${t}</div><div class="small muted">${d}</div></div></div>`).join('')}</div>`, { style: 'padding-top:0' })}
      ${sec(`${head('Festival sessions', 'Celebrate <em>Together.</em>')}<div class="grid g4">${R.FESTIVALS.map((f, i) => `<div class="panel" data-reveal style="--d:${i}"><span class="feature-ic">${I(f.icon, 22)}</span><div class="h3 mt-2">${f.name}</div><div class="label muted">${f.region}</div><p class="small muted mt-1" style="margin-bottom:0">${f.text}</p></div>`).join('')}</div>`, { cls: 'bg-lav' })}`,
  });

  // ======================================================================
  R.pages.faculty = () => ({
    title: 'Our Teachers',
    html: `${pageTitle('Our Teachers', 'Qualified Teachers, <em>Verified Profiles.</em>', 'We are appointing five subject teachers. Each profile is published only after the teacher’s qualifications and experience have been verified.')}
      ${sec(facultyGrid(), { style: 'padding-top:0' })}
      ${sec(`${head('Academic Assessment & Review Team', 'PhD-Qualified <em>Experts.</em>', btn('#/assessment-team', 'Meet the team', 'sm'))}<div class="grid g2">${R.EXPERTS.map((p, i) => personCard(p, { href: `#/leadership/${p.id}`, d: i })).join('')}</div>`, { cls: 'bg-lav' })}
      ${sec(`<div class="cta" data-reveal><div><div class="h3" style="color:#fff">Teach with <em style="color:var(--gold)">ROOTORA.</em></div><p class="small" style="opacity:.75;margin:6px 0 0">Qualified in Hindi, Bengali, Assamese, Indian history or geography? We’d like to hear from you.</p></div><a class="btn gold" href="#/contact?form=careers">Faculty recruitment enquiry ${I('arrow', 16)}</a></div>`)}`,
  });

  R.pages.facultyMember = ({ id }) => {
    const f = R.v6().faculty.find((x) => x.id === id && x.active);
    if (!f) return R.pages.notFound();
    const rows = [['Designation', f.designation], ['Subject specialisation', f.subject], ['Academic qualifications', f.qualifications], ['Teaching experience', f.experience], ['Languages known', f.languages], ['Age groups taught', f.ages]].filter(([, v]) => v);
    return {
      title: f.name,
      html: `${pageTitle('Our Teachers', `${e(f.name)}`, e(f.designation))}
      ${sec(`<div class="grid" style="grid-template-columns:minmax(0,1fr) minmax(0,1.6fr);gap:40px;align-items:start">
        <div class="person"><div class="ph-box">${f.photo ? `<img src="${e(f.photo)}" alt="${e(f.name)}">` : `<span class="ini">${e(f.name.split(' ').map((x) => x[0]).slice(0, 2).join(''))}</span>`}</div></div>
        <div><div class="panel">${rows.map(([k, v]) => `<div class="row between" style="padding:12px 0;border-bottom:1px solid var(--line);align-items:start;gap:20px"><span class="label muted">${k}</span><span style="text-align:right">${e(v)}</span></div>`).join('')}</div>
          ${f.bio ? `<div class="bio mt-3"><p>${e(f.bio)}</p></div>` : ''}</div></div>`, { style: 'padding-top:0' })}`,
    };
  };

  // ======================================================================
  R.pages.howItWorks = () => ({
    title: 'How Our Online Classes Work',
    html: `${pageTitle('How It Works', 'Live Online Classes, <em>Made Simple.</em>', 'From registration to certificate — here is how learning with ROOTORA ACADEMY works, wherever you live.')}
      ${sec(`<div class="steps">${R.HOW_STEPS.map(([ic, t, d], i) => `<div class="step" data-reveal style="--d:${i % 3}"><span class="feature-ic">${I(ic, 22)}</span><div class="h4 mt-2">${t}</div><div class="small muted mt-1">${d}</div></div>`).join('')}</div>`, { style: 'padding-top:0' })}
      ${sec(`<div class="grid g2" style="gap:24px">
        <div class="panel" data-reveal><div class="eyebrow">International scheduling</div><ul class="qlist mt-2">${['Times shown automatically in your local time zone', 'Daylight-saving changes handled for you', 'Classes scheduled by our team in India Standard Time', 'Group and private classes', 'Class reminders before every lesson'].map((x) => `<li>${I('check', 18)} ${x}</li>`).join('')}</ul>${btn('#/timetable', 'See the timetable', 'sm mt-3')}</div>
        <div class="panel" data-reveal style="--d:1"><div class="eyebrow">Safe online classroom</div><ul class="qlist mt-2">${['Unique class links, shared only with enrolled families', 'Waiting rooms — teachers admit students', 'Communication only through academy channels', 'Recordings only with parental consent'].map((x) => `<li>${I('shield', 18)} ${x}</li>`).join('')}</ul>${btn('#/policy/safeguarding', 'Child Safeguarding Policy', 'sm mt-3')}</div></div>`, { cls: 'bg-lav' })}
      ${sec(`${head('Progress', 'What Parents <em>Receive.</em>')}<div class="row wrap" style="gap:10px" data-reveal>${R.ASSESSMENT.report.map((x) => `<span class="tag">${x}</span>`).join('')}</div>`)}`,
  });

  // ======================================================================
  R.pages.pricing = () => {
    const P = R.fees();
    return {
      title: 'Fees & Programmes',
      html: `${pageTitle('Fees & Programmes', 'Simple, <em>Transparent Fees.</em>', 'All fees in US dollars. Placement assessment is free.')}
      ${P.offers?.length ? sec(`<div class="grid g2">${P.offers.map((o) => `<div class="notice" data-reveal><b>${e(o.title)}</b> — ${e(o.text)}</div>`).join('')}</div>`, { style: 'padding-top:0' }) : ''}
      ${sec(`${head('Group classes', 'Small Groups, <em>Big Progress.</em>')}<div class="grid g3">${P.group.map((p, i) => `<div class="plan ${p.featured ? 'hot' : ''}" data-reveal style="--d:${i}">${p.featured ? '<span class="tag" style="align-self:flex-start;background:var(--gold);border-color:var(--gold);color:var(--navy)">Most popular</span>' : ''}<div class="h3">${e(p.name)}</div><div><span class="serif" style="font-size:3rem">$${p.fee}</span><span class="small" style="opacity:.7"> / ${p.per}</span></div><ul class="qlist">${p.features.map((f) => `<li>${I('check', 16)} ${e(f)}</li>`).join('')}</ul><a class="btn ${p.featured ? 'gold' : 'solid'} block" href="#/admissions?plan=${encodeURIComponent(p.name)}">Choose ${e(p.name)}</a></div>`).join('')}</div>`, { style: 'padding-top:0' })}
      ${sec(`${head('Private classes', 'One-to-One <em>Learning.</em>')}<div class="grid g3">${P.private.map((p, i) => `<div class="panel" data-reveal style="--d:${i}"><div class="h3">${e(p.name)}</div><div class="small muted">${e(p.classes)}</div><div class="serif mt-2" style="font-size:2.4rem">$${p.fee}</div><a class="btn sm mt-2" href="#/admissions?plan=${encodeURIComponent(p.name)}">Choose</a></div>`).join('')}</div>`, { cls: 'bg-lav' })}
      ${sec(`<div class="grid g2">${P.extras.map((x) => `<div class="row between" style="padding:22px 0;border-top:1px solid var(--line)" data-reveal><div><span class="h3">${e(x.name)}</span><div class="small muted">${e(x.text)}</div></div><span class="serif" style="font-size:2rem">${e(x.fee)}</span></div>`).join('')}</div>
        <p class="small muted mt-3">See our <a href="#/policy/refund"><b>Refund & Cancellation Policy</b></a>.</p>`)}`,
    };
  };

  // ======================================================================
  // ADMISSIONS — the 9-step journey (registration → assessment → recommendation → plan → payment → confirmation)
  // ======================================================================
  R.recommendLevel = (age, ability) => {
    const g = R.AGE_GROUPS.find((a) => { const [lo, hi] = a.key.split('-').map(Number); return age >= lo && age <= hi; }) || (age < 4 ? R.AGE_GROUPS[0] : R.AGE_GROUPS[2]);
    const stage = { none: 1, speaks: 2, reads: 3, fluent: 4 }[ability] || 1;
    return { group: g, stage: R.LANG_STAGES[Math.min(stage, 5) - 1] };
  };
  R.pages.admissions = ({ query }) => {
    const pre = query.get('programme') || '';
    const plan = query.get('plan') || '';
    const programmes = [...R.LANGUAGES.map((l) => [l.code, `${l.name} language`]), ['history', 'Indian History'], ['geography', 'Indian Geography'], ['culture', 'Indian Culture & Heritage']];
    const tzs = ['America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles', 'America/Toronto', 'America/Vancouver', 'Europe/London', 'Europe/Dublin', 'Europe/Berlin', 'Europe/Paris', 'Europe/Amsterdam', 'Asia/Dubai', 'Asia/Singapore', 'Australia/Sydney', 'Australia/Melbourne', 'Australia/Perth', 'Pacific/Auckland', 'Asia/Kolkata'];
    const myTz = R.myTz ? R.myTz() : Intl.DateTimeFormat().resolvedOptions().timeZone;
    const tzOpts = [...new Set([myTz, ...tzs])].map((z) => `<option ${z === myTz ? 'selected' : ''}>${z}</option>`).join('');
    const html = `${pageTitle('Admissions', 'Register Your Child — <em>Start With a Free Assessment.</em>', 'Four short steps. We’ll recommend the right level and class, then confirm everything by email.')}
      ${sec(`<div class="grid" style="grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:40px;align-items:start" id="admGrid">
        <form class="panel wizard" id="adm" novalidate>
          <div class="stepper">${[1, 2, 3, 4].map((n) => `<span data-s="${n}"></span>`).join('')}</div>
          <fieldset data-step="1" style="border:0;padding:0;margin:0"><div class="eyebrow">Step 1 · Programme</div><h3 class="h3 mt-2">What would your child like to learn?</h3>
            <div class="row wrap mt-3">${programmes.map(([k, l]) => `<label class="pick"><input type="checkbox" name="programmes" value="${k}" ${k === pre ? 'checked' : ''}>${l}</label>`).join('')}</div>
            <div class="h4 mt-3">Age group</div><div class="row wrap mt-2">${R.AGE_GROUPS.map((a) => `<label class="pick"><input type="radio" name="ageGroup" value="${a.key}">${a.name} · ${a.ages}</label>`).join('')}</div></fieldset>
          <fieldset data-step="2" hidden style="border:0;padding:0;margin:0"><div class="eyebrow">Step 2 · Registration details</div><h3 class="h3 mt-2">About you and your child</h3>
            <div class="form-grid mt-3">
              <label class="field"><span class="label">Parent / guardian name</span><input name="parentName" required autocomplete="name"></label>
              <label class="field"><span class="label">Email</span><input name="email" type="email" required autocomplete="email"></label>
              <label class="field"><span class="label">Phone / WhatsApp (with country code)</span><input name="phone" autocomplete="tel"></label>
              <label class="field"><span class="label">Country</span><input name="country" required autocomplete="country-name"></label>
              <label class="field"><span class="label">Child’s first name</span><input name="childName" required></label>
              <label class="field"><span class="label">Child’s age</span><input name="childAge" type="number" min="3" max="18" required></label>
              <label class="field full"><span class="label">Current level in the language</span><select name="ability"><option value="none">Complete beginner — doesn’t know the alphabet</option><option value="speaks">Speaks / understands, but can’t read or write</option><option value="reads">Can read and write a little</option><option value="fluent">Reads and writes confidently</option></select></label>
            </div></fieldset>
          <fieldset data-step="3" hidden style="border:0;padding:0;margin:0"><div class="eyebrow">Step 3 · Placement assessment & learning mode</div><h3 class="h3 mt-2">When suits you for a free 30-minute assessment?</h3>
            <div class="form-grid mt-3">
              <label class="field"><span class="label">Your time zone</span><select name="tz">${tzOpts}</select></label>
              <label class="field"><span class="label">Preferred days</span><select name="days"><option>Weekdays</option><option>Weekends</option><option>Any day</option></select></label>
              <label class="field"><span class="label">Preferred time (your local time)</span><select name="time"><option>Morning</option><option>Afternoon</option><option>Evening</option></select></label>
              <label class="field"><span class="label">Learning mode</span><select name="mode"><option value="group">Group classes</option><option value="private">Private (one-to-one)</option><option value="unsure">Not sure yet</option></select></label>
              <label class="field full"><span class="label">Preferred plan (optional)</span><select name="plan"><option value="">Decide after assessment</option>${[...R.fees().group, ...R.fees().private].map((p) => `<option ${p.name === plan ? 'selected' : ''}>${e(p.name)}</option>`).join('')}</select></label>
              <label class="row small full" style="gap:10px"><input type="checkbox" name="trial" value="yes" ${query.get('trial') ? 'checked' : ''}> Also book a free trial class (where available)</label>
              <label class="field full"><span class="label">Anything we should know? (optional)</span><textarea name="notes" rows="3"></textarea></label>
            </div></fieldset>
          <fieldset data-step="4" hidden style="border:0;padding:0;margin:0"><div class="eyebrow">Step 4 · Review & consent</div><h3 class="h3 mt-2">Your recommended course</h3>
            <div id="rec" class="mt-2"></div>
            <label class="row mt-3 small" style="align-items:flex-start;gap:10px"><input type="checkbox" name="consent" value="yes" style="margin-top:4px"> <span>I am the child’s parent or legal guardian and I consent to ROOTORA ACADEMY using these details to arrange the placement assessment, as described in the <a href="#/policy/privacy"><b>Privacy Policy</b></a> and <a href="#/policy/consent"><b>Parent Consent Policy</b></a>.</span></label></fieldset>
          <div class="row between mt-4"><button type="button" class="btn sm" id="back">Back</button><button type="button" class="btn accent" id="next">Continue ${I('arrow', 16)}</button></div>
        </form>
        <aside class="sticky"><div class="panel"><div class="eyebrow">The admissions journey</div>
          <ol class="small mt-2" style="padding-left:18px;display:grid;gap:8px;margin-bottom:0">${['Select a programme', 'Select age group', 'Submit registration details', 'Book a placement assessment', 'Receive a recommended course', 'Book a trial class (where available)', 'Choose group or private learning', 'Make payment', 'Receive confirmation & class information'].map((x) => `<li>${x}</li>`).join('')}</ol></div>
          <div class="notice mt-2">Payments are taken securely after your assessment, once your course is confirmed.</div></aside>
      </div>`, { style: 'padding-top:0' })}`;
    const mount = (root) => {
      const form = R.$('#adm', root); if (!form) return;
      let step = 1;
      const show = () => {
        R.$$('fieldset', form).forEach((f) => { f.hidden = Number(f.dataset.step) !== step; });
        R.$$('.stepper span', form).forEach((s) => s.classList.toggle('on', Number(s.dataset.s) <= step));
        R.$('#back', form).style.visibility = step === 1 ? 'hidden' : 'visible';
        R.$('#next', form).innerHTML = step === 4 ? `Submit registration ${I('check', 16)}` : `Continue ${I('arrow', 16)}`;
        if (step === 4) {
          const d = R.formData(form);
          const rec = R.recommendLevel(Number(d.childAge), d.ability);
          const progs = [].concat(d.programmes || []).map((k) => programmes.find(([x]) => x === k)?.[1]).filter(Boolean);
          R.$('#rec', form).innerHTML = `<div class="level-card" style="--c:${rec.group.color}"><span class="label" style="opacity:.8">Provisional recommendation</span><div class="h3">${rec.group.name} · Stage ${rec.stage.n}: ${rec.stage.name}</div>
            <div class="small" style="opacity:.9">${e(progs.join(', '))} · ${d.mode === 'private' ? 'Private' : d.mode === 'group' ? 'Group' : 'Mode to be decided'} classes</div>
            <div class="small" style="opacity:.8">Final placement is confirmed by our academic team after the free assessment — by ability, not age alone.</div></div>`;
        }
        window.scrollTo({ top: form.getBoundingClientRect().top + window.scrollY - 120, behavior: 'smooth' });
      };
      const valid = () => {
        const d = R.formData(form);
        if (step === 1) { if (![].concat(d.programmes || []).length) return 'Choose at least one programme'; if (!d.ageGroup) return 'Choose an age group'; }
        if (step === 2) { for (const k of ['parentName', 'email', 'country', 'childName', 'childAge']) if (!String(d[k] || '').trim()) return 'Please complete all required fields'; if (!/^\S+@\S+\.\S+$/.test(d.email)) return 'Please enter a valid email'; }
        if (step === 4 && !String(d.consent).includes('yes')) return 'Please confirm parental consent';
        return '';
      };
      R.$('#back', form).addEventListener('click', () => { step = Math.max(1, step - 1); show(); });
      R.$('#next', form).addEventListener('click', () => {
        const err = valid(); if (err) return R.toast(err, 'alert');
        if (step < 4) { step += 1; return show(); }
        const d = R.formData(form);
        const rec = R.recommendLevel(Number(d.childAge), d.ability);
        const trial = String(d.trial).includes('yes');
        const progNames = [].concat(d.programmes || []).map((k) => programmes.find(([x]) => x === k)?.[1]).filter(Boolean);
        R.submitEnquiry('Admission', { ...d, trial: trial ? 'yes' : 'no', programmes: [].concat(d.programmes || []), recommendation: `${rec.group.name} · Stage ${rec.stage.n}` });
        R.log?.('New admission registration', `${d.childName} · ${progNames.join(', ')}`);
        const slot = (days) => { const t = new Date(); t.setDate(t.getDate() + days); t.setHours({ Morning: 10, Afternoon: 15, Evening: 18 }[d.time] || 17, 0, 0, 0); return t.toLocaleString('en', { timeZone: d.tz, weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit' }); };
        const allPlans = [...R.fees().group.map((p) => ({ ...p, mode: 'group' })), ...R.fees().private.map((p) => ({ ...p, mode: 'private' }))];
        const chosen = allPlans.find((p) => p.name === d.plan) || allPlans.find((p) => p.mode === (d.mode === 'private' ? 'private' : 'group') && (p.featured || p.mode === 'private')) || allPlans[0];
        form.innerHTML = `<div style="padding:10px 4px"><div class="center"><span class="feature-ic" style="margin:0 auto;width:64px;height:64px">${I('check', 30)}</span><h3 class="h2 mt-3">Thank you, <em>${e(d.parentName.split(' ')[0])}.</em></h3>
          <p class="lead mt-2" style="margin-inline:auto">${e(d.childName)}’s registration is received. A confirmation email has been sent to <b>${e(d.email)}</b> <span class="tag">demo</span></p></div>
          <div class="panel mt-4" style="background:var(--ivory)"><div class="eyebrow">Your next steps</div>
            <div class="list mt-2">
              <div class="li"><span class="feature-ic">${I('target', 20)}</span><div class="grow"><b>Free placement assessment</b><div class="small muted">${slot(2)} · your time (${e(d.tz)})</div></div><span class="tag lav">Booked</span></div>
              ${trial ? `<div class="li"><span class="feature-ic">${I('play', 20)}</span><div class="grow"><b>Trial class</b><div class="small muted">${slot(5)} · ${e(progNames[0] || 'Language')}</div></div><span class="tag lav">Booked</span></div>` : ''}
              <div class="li"><span class="feature-ic">${I('book', 20)}</span><div class="grow"><b>Recommended course</b><div class="small muted">${rec.group.name} · Stage ${rec.stage.n}: ${rec.stage.name} — confirmed after assessment</div></div></div>
              <div class="li"><span class="feature-ic">${I('calendar', 20)}</span><div class="grow"><b>${e(chosen.name)}</b> <span class="small muted">· ${chosen.mode === 'private' ? 'Private' : 'Group'} · ${R.money ? R.money(chosen.fee) : '$' + chosen.fee}${chosen.per ? ' / ' + chosen.per : ''}</span><div class="small muted">You can change the plan after the assessment.</div></div></div>
            </div>
            <div class="row wrap mt-3"><button type="button" class="btn accent" id="payDemo">Pay & confirm enrolment (demo) ${I('arrow', 16)}</button>${btn('#/how-it-works', 'How it works', 'sm')}</div></div></div>`;
        R.$('#payDemo', form).addEventListener('click', () => {
          R.modal(`<div class="label">Secure payment — demo</div><h2 class="h2 mt-2">Pay <em>${R.money ? R.money(chosen.fee) : '$' + chosen.fee}</em></h2>
            <div class="notice mt-2">Demo only — no real payment is taken. In the live platform this is handled by a secure payment gateway.</div>
            <form id="payF" class="form-grid mt-3"><label class="field full"><span class="label">Card number</span><input value="4242 4242 4242 4242"></label><label class="field"><span class="label">Expiry</span><input value="12 / 29"></label><label class="field"><span class="label">CVC</span><input value="123"></label>
            <button class="btn accent full" type="submit">Pay now ${I('lock', 16)}</button></form>`, { onMount: (m) => R.$('#payF', m).addEventListener('submit', (ev) => {
              ev.preventDefault(); R.closeModal();
              R.log?.('Admission payment (demo)', `${d.childName} · ${chosen.name}`);
              form.innerHTML = `<div class="center" style="padding:30px 10px"><span class="feature-ic" style="margin:0 auto;width:64px;height:64px">${I('award', 30)}</span><h3 class="h2 mt-3">Welcome to <em>ROOTORA ACADEMY!</em></h3>
                <p class="lead mt-2" style="margin-inline:auto">Payment received (demo). Receipt <b>RA-${Math.floor(Math.random() * 9000 + 2000)}</b> and class information have been emailed to ${e(d.email)}.</p>
                <div class="panel mt-3" style="text-align:left;max-width:520px;margin-inline:auto"><div class="label muted">Class information</div><div class="h4 mt-1">${e(progNames.join(', '))} · ${e(chosen.name)}</div><div class="small muted mt-1">First class: ${slot(7)} (${e(d.tz)})<br>Secure class link: shared in your Parent Dashboard 15 minutes before class.</div></div>
                <div class="row wrap mt-4" style="justify-content:center"><button class="btn solid" data-action="demo-as" data-uid="u1">Open Parent Dashboard (demo)</button>${btn('#/', 'Back to home', 'sm')}</div></div>`;
              R.confetti && R.confetti(60);
            }) });
        });
        R.confetti && R.confetti(40);
      });
      show();
    };
    return { title: 'Admissions & Registration', html, mount };
  };

  // ======================================================================
  R.pages.contact = ({ query }) => {
    const which = ['general', 'support', 'careers', 'partnership'].includes(query.get('form')) ? query.get('form') : 'general';
    const forms = {
      general: ['General enquiry', [['name', 'Your name', 'text', 1], ['email', 'Email', 'email', 1], ['phone', 'Phone / WhatsApp', 'tel'], ['country', 'Country', 'text']], 'How can we help?'],
      support: ['Parent support', [['name', 'Parent name', 'text', 1], ['email', 'Email', 'email', 1], ['childName', 'Child’s first name', 'text']], 'Describe your question or concern'],
      careers: ['Faculty recruitment', [['name', 'Full name', 'text', 1], ['email', 'Email', 'email', 1], ['subject', 'Subject you teach', 'text', 1], ['qualifications', 'Highest qualification', 'text', 1], ['experience', 'Years of teaching experience', 'text'], ['cv', 'Link to CV (Google Drive / Dropbox)', 'url']], 'Tell us about your teaching experience'],
      partnership: ['Partnership', [['name', 'Your name', 'text', 1], ['email', 'Email', 'email', 1], ['organisation', 'Organisation', 'text', 1], ['country', 'Country', 'text']], 'Tell us about the partnership you have in mind'],
    };
    const html = `${pageTitle('Contact Us', 'We’d Love to <em>Hear From You.</em>', 'Questions about classes, admissions, teaching with us or partnerships — choose a form below.')}
      ${sec(contactStrip(), { style: 'padding-top:0' })}
      ${sec(`<div class="grid" style="grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:40px;align-items:start" id="ctGrid">
        <div class="panel"><div class="tabs" role="group" style="flex-wrap:wrap">${Object.entries(forms).map(([k, [l]]) => `<button type="button" data-f="${k}" aria-pressed="${k === which}">${l}</button>`).join('')}</div>
          <form id="cf" class="mt-3" novalidate></form></div>
        <div><div class="eyebrow">Frequently asked</div><div class="mt-2">${faqHtml(R.FAQ.slice(0, 5))}</div></div>
      </div>`, { cls: 'bg-lav' })}`;
    const mount = (root) => {
      const form = R.$('#cf', root); let cur = which;
      const render = () => {
        const [title, fields, msg] = forms[cur];
        form.innerHTML = `<div class="form-grid">${fields.map(([n, l, t, req]) => `<label class="field"><span class="label">${l}${req ? ' *' : ''}</span><input name="${n}" type="${t}" ${req ? 'required' : ''}></label>`).join('')}
          <label class="field full"><span class="label">${msg} *</span><textarea name="message" rows="5" required></textarea></label></div>
          <label class="row mt-2 small" style="gap:10px;align-items:flex-start"><input type="checkbox" name="consent" value="yes" style="margin-top:4px"><span>I agree to ROOTORA ACADEMY using these details to respond to my enquiry (<a href="#/policy/privacy"><b>Privacy Policy</b></a>).</span></label>
          <button class="btn accent mt-3" type="submit">Send ${title.toLowerCase()} ${I('arrow', 16)}</button>`;
      };
      R.$$('[data-f]', root).forEach((b) => b.addEventListener('click', () => { cur = b.dataset.f; R.$$('[data-f]', root).forEach((x) => x.setAttribute('aria-pressed', x === b)); render(); }));
      form.addEventListener('submit', (ev) => {
        ev.preventDefault();
        const d = R.formData(form);
        const missing = R.$$('[required]', form).some((i) => !i.value.trim());
        if (missing) return R.toast('Please complete the required fields', 'alert');
        if (!/^\S+@\S+\.\S+$/.test(d.email)) return R.toast('Please enter a valid email', 'alert');
        if (!String(d.consent).includes('yes')) return R.toast('Please tick the consent box', 'alert');
        R.submitEnquiry(forms[cur][0], d);
        form.innerHTML = `<div class="center" style="padding:24px"><span class="feature-ic" style="margin:0 auto">${I('check', 24)}</span><div class="h3 mt-2">Thank you — message received.</div><p class="muted">We’ll reply to ${e(d.email)} within one working day.</p></div>`;
      });
      render();
    };
    return { title: 'Contact Us', html, mount };
  };

  // ======================================================================
  R.pages.policy = ({ id }) => {
    const p = R.POLICIES[id];
    if (!p) return R.pages.notFound();
    return {
      title: p.title,
      html: `${pageTitle('Policies', p.title, p.intro)}
        ${sec(`<div class="notice" data-reveal>Draft for review — this policy will be finalised by a qualified legal adviser before launch.</div>
          <div class="policy mt-3">${p.sections.map(([h, t]) => `<h2>${h}</h2><p>${t}</p>`).join('')}</div>
          <div class="row wrap mt-4" style="gap:8px">${Object.entries(R.POLICIES).filter(([k]) => k !== id).map(([k, v]) => `<a class="tag" href="#/policy/${k}">${v.title}</a>`).join('')}</div>`, { style: 'padding-top:0' })}`,
    };
  };

  // Public demo teacher directory (used by the dashboards’ booking demo) — clearly labelled as sample data
  const oldTeachers = R.pages.teachers;
  R.pages.teachers = (args) => {
    const v = oldTeachers(args);
    return { ...v, title: 'Book a class (demo)', html: `<div class="container" style="padding-top:24px"><div class="notice">Booking demo — the teachers below are <b>sample profiles</b> used to demonstrate the booking system. Real teacher profiles are on <a href="#/faculty"><b>Our Teachers</b></a>.</div></div>${v.html}` };
  };
})(window.R);
