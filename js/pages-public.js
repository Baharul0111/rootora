/* Rootora v2 — public pages. One idea per section, big type, few words. */
(function (R) {
  'use strict';
  const e = R.esc, I = R.icon;
  R.pages = R.pages || {};

  const head = (label, title, right = '') => `<div class="head" data-reveal><div><div class="eyebrow">${label}</div><h2 class="h2">${title}</h2></div>${right}</div>`;
  const pageTitle = (label, title, sub = '') => `<section class="section sm ph" style="padding-top:56px">${R.ghost(label.split(' ')[0], 'right:-1%;top:28px;font-size:clamp(5rem,12vw,11rem)')}${R.twinkle('right:30%;top:40%', 20)}<div class="container" data-reveal>
    <div class="eyebrow">${label}</div><h1 class="h1 mt-2">${title}</h1>${sub ? `<p class="lead mt-2">${sub}</p>` : ''}</div></section>`;

  // ======================================================================
  R.pages.home = () => {
    const S = R.db.state;
    const teachers = R.teachers();
    const tz = R.myTz();
    const hist = S.assessments.filter((x) => x.learnerId === 'u1' && x.language === 'bn').sort((x, y) => x.createdAt.localeCompare(y.createdAt));
    const avg = hist.map((h) => Math.round(((h.reading + h.writing + h.listening + h.speaking) / 4) * 10) / 10);
    const months = hist.map((h) => R.fmt(h.createdAt, tz, { month: 'short' }));
    const latest = hist.at(-1) || { reading: 7, writing: 6, listening: 8, speaking: 7 };
    const reviews = S.reviews;
    const dist = [5, 4, 3, 2, 1].map((n) => [`${n} ★`, reviews.filter((r) => r.rating === n).length, reviews.length]);
    const avgRating = (reviews.reduce((x, r) => x + r.rating, 0) / reviews.length).toFixed(1);
    const q = reviews[0]; const qu = R.user(q.learnerId);
    const html = `
    <section class="hero">${R.curveBg('a')}${R.dots('left:46%;top:70px')}${R.twinkle('left:41%;top:18%', 18, true)}
      <div class="container hero-grid">
        <div class="hero-copy">
          <div class="eyebrow fade">Live language classes · Since 2026</div>
          <h1 class="mega mt-3"><span class="w"><span>Speak</span></span><span class="w"><span>Your</span></span><span class="w"><span><em>Roots.</em></span></span></h1>
          <p class="lead mt-3 fade">Hindi, Assamese and Bengali classes for children growing up far from home — taught live by teachers from India, in your time zone.</p>
          <div class="row wrap mt-4 fade" style="gap:22px"><a class="btn accent" href="#/teachers">Book a Free Class ${I('arrow', 16)}</a><a class="play" href="#/programs"><span class="c">${I('play', 18)}</span>How it works</a></div>
          <div class="row mt-4 fade" style="gap:14px"><div class="stack-av">${['u1', 'u2', 'u3', 'u4'].map((id) => R.avatar(R.user(id), 'sm')).join('')}</div><div class="small"><b>${avgRating} ★</b> from 1,200+ families<br><span class="muted">in the US, UK, Canada & UAE</span></div></div>
        </div>
        <div class="hero-art" style="position:relative">${R.heroArt('अ', 'hi')}
          <div class="float-card" style="left:2%;top:16%"><span class="mini"><span class="live"></span></span><div><b>Live now</b><span class="muted">Bengali · 12 children</span></div></div>
          <div class="float-card" style="right:0;bottom:16%;animation-delay:-3s"><span class="mini" style="background:var(--accent)">${I('calCheck', 18)}</span><div><b>Class booked</b><span class="muted">Sat 10:00 AM · Google Meet</span></div></div>
          <div style="position:absolute;left:-4%;bottom:2%">${R.spinBadge('Free placement class • 30 min • ')}</div>
        </div>
        <div class="slide-ind"><span>01</span><small>03</small><span class="ln"></span></div>
      </div>
    </section>
    ${R.band(['Hindi', 'Assamese', 'Bengali', 'Culture', 'Heritage', 'Identity', 'Stories', 'Festivals'])}

    <section class="section">${R.ghost('01', 'right:2%;top:30px')}${R.twinkle('right:6%;top:46%', 26)}
      <div class="container about">
        <div class="media" data-reveal>${R.familyArt()}<span class="pill-dark">About Rootora</span>
          <div class="float-card" style="right:16px;bottom:16px;animation-delay:-2s;position:absolute"><span class="mini">${I('heart', 18)}</span><div><b>96% attendance</b><span class="muted">Children love coming back</span></div></div></div>
        <div data-reveal style="--d:1">
          <div class="eyebrow">About Rootora Academy</div>
          <h2 class="h2 mt-2">We Keep the <em>Language of Home</em> Alive.</h2>
          <p class="muted mt-2" style="max-width:31rem">Warm teachers from India, live classes on Google Meet, and a clear path from first letters to confident conversation with grandparents.</p>
          <div class="stat3"><div><b data-count="1200" data-suf="+">0</b><span>Families worldwide</span>${R.miniSpark([3, 4, 4, 6, 7, 9, 12])}</div><div><b data-count="${teachers.length}">0</b><span>Verified teachers</span>${R.miniSpark([2, 3, 3, 5, 6, 7, 8])}</div><div><b data-count="18400" data-suf="+">0</b><span>Live classes</span>${R.miniSpark([2, 4, 5, 7, 8, 10, 13])}</div></div>
        </div>
        <div class="deco"><span style="color:var(--accent)">${I('sparkle', 40)}</span><span class="ln"></span><span class="vtext">Your roots · Their future</span></div>
      </div></section>

    <section class="section" style="padding-top:30px">${R.curveBg('b')}${R.ghost('02', 'left:1%;top:0')}
      <div class="container split">
        <div data-reveal><div class="eyebrow">Our languages</div><h2 class="h2 mt-2">Three Languages,<br><em>One Home.</em></h2>
          <p class="muted mt-2" style="max-width:24rem">Separate programmes, each with its own script, stories, songs and festival calendar.</p>
          <a class="btn sm mt-3" href="#/languages">View All Languages ${I('arrow', 16)}</a></div>
        <div class="grid g3 stagger">${R.LANGUAGES.map((l, i) => R.langPanel(l, { d: i })).join('')}</div>
      </div></section>

    <section class="section" style="padding-top:0">
      <div class="container split">
        <div data-reveal><div class="eyebrow">In every language</div><h2 class="h2 mt-2">History &<br><em>Basic Law.</em></h2>
          <p class="muted mt-2" style="max-width:24rem">India’s story and its Constitution — taught in Hindi, Assamese and Bengali.</p>
          <a class="btn sm mt-3" href="#/heritage">Explore Roots of India ${I('arrow', 16)}</a></div>
        <div class="grid g2 stagger">${R.SUBJECTS.map((sub, i) => R.subjectPanel(sub, { d: i })).join('')}</div>
      </div></section>

    <section class="section">${R.ghost('03', 'right:2%;top:10px')}${R.dots('left:3%;bottom:60px')}
      <div class="container split" style="grid-template-columns:minmax(0,.85fr) minmax(0,1.6fr)">
        <div data-reveal><div class="eyebrow">Parent dashboard</div><h2 class="h2 mt-2">Progress You Can <em>See.</em></h2>
          <div class="stack mt-3">${[['chart', 'Monthly scores', 'Reading, writing, listening and speaking — out of 10.'], ['calCheck', 'Attendance', 'Every class, every month, in one place.'], ['award', 'Heritage certificate', 'A clear goal at the end of every level.']].map(([ic, t, d]) =>
            `<div class="row" style="align-items:flex-start;gap:14px"><span class="circle-btn" style="background:var(--accent-soft);color:var(--accent);flex:none">${I(ic, 18)}</span><div><div class="h4">${t}</div><div class="small muted">${d}</div></div></div>`).join('')}</div>
          <a class="btn accent mt-4" href="#/learn" data-action="demo-as" data-uid="u1">Open Demo Dashboard ${I('arrow', 16)}</a></div>
        <div class="showcase" data-reveal style="--d:1">
          <div class="panel"><div class="row between"><div><div class="label muted">Aarav · Bengali</div><div class="h3 mt-1">Average score</div></div><span class="tag lav">+${(avg.at(-1) - avg[0]).toFixed(1)} in ${avg.length - 1} months</span></div>
            <div class="mt-2">${R.areaChart(avg, months, { max: 10 })}</div></div>
          <div style="display:grid;gap:16px">
            <div class="panel row" style="gap:16px">${R.donut(94)}<div><div class="h4">Attendance</div><div class="small muted">15 of 16 classes this term</div></div></div>
            <div class="panel"><div class="h4" style="margin-bottom:6px">This month</div>${R.hbars(R.SKILLS.map(([k, l]) => [l, latest[k], 10]))}</div>
          </div>
        </div>
      </div></section>

    <section class="section" style="padding-top:30px">${R.ghost('04', 'left:1%;top:0')}
      <div class="container split" style="align-items:start">
        <div data-reveal><div class="eyebrow">Our teachers</div><h2 class="h2 mt-2">Teachers Who Feel <em>Like Family.</em></h2>
          <p class="muted mt-2" style="max-width:22rem">Interviewed, trained for children abroad and reviewed by parents every month.</p>
          <div class="row mt-3"><button class="circle-btn ghost" data-scroll="-1" aria-label="Previous">${I('arrowL', 18)}</button><button class="circle-btn ghost" data-scroll="1" aria-label="Next">${I('arrow', 18)}</button><a class="link" href="#/teachers" style="margin-left:10px">All teachers ${I('arrowUR', 14)}</a></div></div>
        <div class="carousel" id="tcar">${teachers.map((t) => R.teacherCard(t)).join('')}</div>
      </div></section>

    <section class="section" style="padding-top:20px">${R.curveBg('c')}${R.twinkle('right:8%;top:12%', 22)}
      <div class="container">
        ${head('Founders & leadership', 'Led by Educators Who <em>Care.</em>', `<a class="btn sm" href="#/leadership">Meet the leadership ${I('arrow', 16)}</a>`)}
        <div class="grid g3">${R.LEADERS.map((p, i) => R.leaderCard(p, { d: i })).join('')}</div>
      </div></section>

    <section class="section" style="padding-top:20px"><div class="container">
      <div class="tz" data-reveal>${R.glowStar()}
        <div class="row between wrap" style="gap:24px;position:relative"><div><div class="eyebrow" style="color:#fff">Global timetable</div><h2 class="h2 mt-2" style="color:#fff">Morning in India.<br><em>Evening for You.</em></h2></div>
          <a class="btn accent" href="#/timetable">See group timetable ${I('arrow', 16)}</a></div>
        <div class="mt-4" style="position:relative">${R.tzRibbon(tz)}</div>
      </div></div></section>

    <section class="section">${R.ghost('05', 'right:2%;top:0')}${R.twinkle('left:5%;top:20%', 20)}
      <div class="container process">
        <div class="art" data-reveal>${R.knot({ cls: '' })}</div>
        <div data-reveal style="--d:1"><div class="eyebrow">How it works</div><h2 class="h2 mt-2">A Simple Process.<br>A Lifelong <em>Bond.</em></h2></div>
        <div class="plist" data-reveal style="--d:2">${[['Choose', 'Pick a teacher and language you love.'], ['Book', 'Tap a time — shown in your time zone.'], ['Join', 'Meet on Google Meet. The invite lands in your inbox.']].map(([t, d], i) =>
          `<div class="pi"><span class="n">0${i + 1}</span><div><div class="h4">${t}</div><div class="small muted">${d}</div></div></div>`).join('')}</div>
      </div></section>

    <section class="section" style="padding-top:20px">${R.curveBg('c')}
      <div class="container grid" style="grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:48px;align-items:center">
        <div data-reveal><div class="qmark">“</div><p class="quote-big">${R.esc(q.comment).replace('Bengali', '<em>Bengali</em>')}</p>
          <div class="row mt-3">${R.avatar(qu)}<div><b>${R.esc(qu.name)}</b><div class="small muted">${R.esc(qu.city)} · Parent</div></div></div></div>
        <div class="panel" data-reveal style="--d:1"><div class="row between"><div><div class="label muted">Parent reviews</div><div class="serif mt-1" style="font-size:3.4rem">${avgRating}<span class="accent-text" style="font-size:1.6rem"> ★</span></div></div><span class="tag">${reviews.length} reviews</span></div>
          <div class="mt-2">${R.hbars(dist)}</div><p class="tiny muted mt-1">Sample reviews for the demo.</p></div>
      </div></section>`;
    const mount = (root) => R.$$('[data-scroll]', root).forEach((b) => b.addEventListener('click', () => {
      const c = R.$('#tcar', root); c.scrollBy({ left: Number(b.dataset.scroll) * (c.clientWidth / 3 + 8), behavior: 'smooth' });
    }));
    return { html, mount };
  };

  // ======================================================================
  R.pages.languages = () => {
    const CULTURE = [
      { code: 'as', region: 'Assam', items: [['Festival', 'Bihu — Rongali, Kongali & Bhogali'], ['Music', 'Borgeet and Bihu songs'], ['Dance', 'Sattriya and Bihu dance'], ['Craft', 'The gamosa and silk weaving']] },
      { code: 'bn', region: 'Bengal', items: [['Festival', 'Durga Puja and Pohela Boishakh'], ['Music', 'Rabindra Sangeet'], ['Art', 'Alpana floor art'], ['Stories', 'Sukumar Ray rhymes and Tagore']] },
      { code: 'hi', region: 'North India', items: [['Festival', 'Diwali, Holi and Eid'], ['Stories', 'Panchatantra and the Ramayana'], ['Dance', 'Kathak'], ['Music', 'Bhajans and folk songs']] },
    ];
    return { html: `${pageTitle('Regional languages & culture', 'Three Languages,<br><em>One Home.</em>', 'Each language comes with its own script, songs, stories and festivals — we teach all of it together.')}
      <section class="section" style="padding-top:0"><div class="container"><div class="grid g3 stagger">${R.LANGUAGES.map((l, i) => R.langPanel(l, { d: i })).join('')}</div>
      <p class="label muted mt-4" data-reveal>Coming soon — ${R.COMING_SOON.join(' · ')}</p></div></section>
      <section class="section" style="padding-top:20px">${R.curveBg('b')}${R.ghost('Culture', 'right:-1%;top:0;font-size:clamp(5rem,11vw,10rem)')}
        <div class="container">${head('Culture in every class', 'Language Lives in <em>Culture.</em>')}
        <div class="grid g3">${CULTURE.map((c, i) => { const l = R.lang(c.code); return `<div class="culture" data-reveal style="--d:${i}"><span class="script ${l.fontClass}">${l.native}</span>
          <div class="row"><span class="tag dot" style="--c:${R.langAccent(c.code)}">${l.name}</span><span class="label muted">${c.region}</span></div>
          <div class="h3">${c.region} <em>heritage</em></div>
          <ul>${c.items.map(([k, v]) => `<li><b>${k}</b><span class="muted">${v}</span></li>`).join('')}</ul>
          <a class="link mt-1" href="#/languages/${c.code}">Explore ${l.name} ${I('arrowUR', 14)}</a></div>`; }).join('')}</div></div></section>` };
  };

  R.pages.language = ({ code }) => {
    const l = R.lang(code);
    if (!l) return R.pages.notFound();
    const teachers = R.teachers({ language: code });
    return {
      theme: code,
      html: `<section class="hero"><div class="container hero-grid" style="min-height:auto;padding:40px 0 60px">
        <div class="hero-copy">
          <a href="#/languages" class="eyebrow">Languages</a>
          <div class="${l.fontClass} mt-3" style="font-size:clamp(4rem,9vw,7.5rem);line-height:1.05;color:var(--accent)" data-reveal>${l.native}</div>
          <h1 class="h1 mt-2" data-reveal>${l.name} — <em>${e(l.tagline)}.</em></h1>
          <p class="lead mt-3" data-reveal>${e(l.description)}</p>
          <div class="row wrap mt-4" data-reveal><a class="btn accent" href="#/teachers?language=${code}">Book a ${l.name} Class ${I('arrow', 16)}</a><a class="play" href="#/timetable?language=${code}"><span class="c">${I('calendar', 18)}</span>Group timetable</a></div>
        </div>
        <div class="hero-art" style="width:100%;margin:0">${R.heroArt(l.letters[0], l.fontClass)}</div><div></div>
      </div></section>
      <section class="section" style="padding-top:0"><div class="container split">
        <div data-reveal><div class="eyebrow">First words</div><h2 class="h2 mt-2">Where every child <em>starts.</em></h2></div>
        <div class="grid g3">${l.words.map(([w, tr, en], i) => `<div class="panel" data-reveal style="--d:${i}"><div class="${l.fontClass}" style="font-size:3.2rem;line-height:1.15;color:var(--accent)">${w}</div><div class="h4 mt-2">${tr}</div><div class="small muted">${en}</div></div>`).join('')}</div>
      </div></section>
      <section class="section" style="padding-top:0"><div class="container">${head(`Taught in ${l.name}`, `History & Law <em>in ${l.name}.</em>`)}
        <div class="grid g2">${R.SUBJECTS.map((sub, i) => `<div class="panel" data-reveal style="--d:${i}"><div class="row between"><span class="tag dot" style="--c:${R.langAccent(code)}">${sub.name}</span>${I(sub.icon, 22)}</div>
          <div class="${l.fontClass} mt-2" style="font-size:2.4rem;line-height:1.2;color:var(--accent)">${sub.native[code]}</div>
          <p class="small muted mt-1">${sub.text}</p>
          <ul class="mt-2">${sub.topics.map(([t, d]) => `<li class="small" style="padding:8px 0;border-top:1px solid var(--line)"><b>${t}</b> <span class="muted">— ${d}</span></li>`).join('')}</ul></div>`).join('')}</div></div></section>
      <section class="section" style="padding-top:0"><div class="container">${head(`${l.name} teachers`, `${teachers.length} Teachers <em>Ready to Teach.</em>`)}
        <div class="grid g3">${teachers.map((t, i) => R.teacherCard(t, { d: i % 3 })).join('')}</div></div></section>`,
    };
  };

  // ======================================================================
  R.pages.teachers = ({ query }) => {
    const f = { language: query.get('language') || '', sort: query.get('sort') || 'recommended', age: query.get('age') || '' };
    const html = `${pageTitle('Teachers', 'Find your<br><em>teacher.</em>', `Times are shown in ${e(R.tzLabel(R.myTz()))}.`)}
      <section class="section" style="padding-top:0"><div class="container">
        <div class="row between wrap" style="gap:16px" data-reveal>
          <div class="tabs" role="group" aria-label="Language"><button data-lang="" aria-pressed="${!f.language}">All</button>${R.LANGUAGES.map((l) => `<button data-lang="${l.code}" aria-pressed="${f.language === l.code}">${l.name}</button>`).join('')}</div>
          <select class="select boxed" id="fsort" style="width:auto">${[['recommended', 'Recommended'], ['soonest', 'Available soonest'], ['price_low', 'Lowest price'], ['experience', 'Most experienced']].map(([v, t]) => `<option value="${v}" ${f.sort === v ? 'selected' : ''}>${t}</option>`).join('')}</select>
        </div>
        <div id="tlist" class="mt-4"></div>
      </div></section>`;
    const mount = (root) => {
      const render = () => {
        const list = R.teachers(f);
        document.body.dataset.theme = f.language === 'hi' ? '' : f.language;
        R.$('#tlist', root).innerHTML = list.length ? `<div class="grid g3">${list.map((t, i) => R.teacherCard(t, { d: i % 3 })).join('')}</div>` : R.emptyState('No teachers yet', 'Try another language.');
        R.reveal(root);
        const p = new URLSearchParams(); if (f.language) p.set('language', f.language); if (f.sort !== 'recommended') p.set('sort', f.sort); if (f.age) p.set('age', f.age);
        history.replaceState(null, '', `${location.hash.split('?')[0] || '#/teachers'}${p.toString() ? `?${p}` : ''}`);
      };
      R.$$('[data-lang]', root).forEach((b) => b.addEventListener('click', () => { f.language = b.dataset.lang; R.$$('[data-lang]', root).forEach((x) => x.setAttribute('aria-pressed', x === b)); render(); }));
      R.$('#fsort', root).addEventListener('change', (ev) => { f.sort = ev.target.value; render(); });
      render();
    };
    return { html, mount };
  };

  // ======================================================================
  R.pages.teacher = ({ id }) => {
    const t = R.user(id);
    if (!t || t.role !== 'teacher') return R.pages.notFound();
    const st = R.teacherStats(id); const tz = R.myTz(); const me = R.me();
    const reviews = R.db.state.reviews.filter((r) => r.teacherId === id).sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 3);
    const placementUsed = me?.role === 'learner' && R.db.state.bookings.some((b) => b.learnerId === me.id && b.kind === 'placement' && b.status !== 'cancelled');
    const html = `<section class="section" style="padding-top:56px"><div class="container">
      <a href="#/teachers" class="label">← Teachers</a>
      <div class="profile mt-4">
        <div>
          <div data-reveal>${R.avatar(t, 'xl')}</div>
          <div class="eyebrow mt-4" data-reveal>${t.teacher.languages.map((c) => R.lang(c).name).join(' · ')} teacher</div><h1 class="mega mt-2" data-reveal>${e(t.name.split(' ')[0])}<br><em>${e(t.name.split(' ').slice(1).join(' '))}.</em></h1>
          <p class="lead mt-3" data-reveal>${e(t.teacher.headline || '')}</p>
          <div class="row wrap mt-3" data-reveal>${t.teacher.languages.map(R.langChip).join('')}<span class="tag ghost">${e(t.city || 'India')}</span></div>
          <div class="stats mt-4" data-reveal>
            <div><b>${st.rating ? st.rating.toFixed(1) : '—'}</b><span class="label muted">${st.reviews} reviews</span></div>
            <div><b>${st.lessons.toLocaleString()}</b><span class="label muted">Lessons</span></div>
            <div><b>${t.teacher.years}</b><span class="label muted">Years</span></div>
          </div>
          <div class="mt-6" data-reveal><div class="label">About</div><p class="mt-2" style="font-size:1.1rem;max-width:38rem">${e(t.teacher.bio)}</p></div>
          ${t.teacher.quals.length ? `<div class="mt-4" data-reveal><div class="label">Qualifications</div><ul class="qlist mt-1">${t.teacher.quals.map((q) => `<li>${I('check', 18)} ${e(q)}</li>`).join('')}</ul></div>` : ''}
          ${reviews.length ? `<div class="mt-6" data-reveal><div class="label">Parents say</div>${reviews.map((r) => `<div style="padding:28px 0;border-bottom:1px solid var(--line-soft)"><p class="quote">“${e(r.comment)}”</p><div class="label muted mt-2">${e(R.user(r.learnerId).name.split(' ')[0])} · ${'★'.repeat(r.rating)}</div></div>`).join('')}</div>` : ''}
        </div>
        <aside class="sticky" data-reveal>
          <div class="book">
            <div class="row between"><div class="price">$${t.teacher.rate}<small> / hour</small></div><span class="label">${R.tzAbbr(tz)}</span></div>
            <div class="tabs block mt-3" role="group"><button data-kind="class" aria-pressed="true">60 min</button><button data-kind="placement" aria-pressed="false" ${placementUsed ? 'disabled' : ''}>Free 30 min</button></div>
            <div class="days mt-3" id="days"></div>
            <div class="label mt-3" id="slotsLabel"></div>
            <div class="slots mt-2" id="slots"></div>
            <button class="btn solid block mt-3" id="bookBtn" disabled>Choose a time</button>
          </div>
          <p class="tiny muted mt-2 center">${I('meet', 16)} A Google Meet link is emailed to you and ${e(t.name.split(' ')[0])}.</p>
        </aside>
      </div></div></section>`;
    const mount = (root) => {
      const s = { kind: 'class', day: null, slot: null };
      const render = () => {
        const dur = s.kind === 'placement' ? 30 : 60;
        const slots = R.slots(id, dur, 21);
        const byDay = slots.reduce((m, x) => { const k = R.dayKey(x, tz); (m[k] = m[k] || []).push(x); return m; }, {});
        const days = Array.from({ length: 21 }, (_, i) => { const iso = new Date(Date.now() + i * 86400000).toISOString(); return { key: R.dayKey(iso, tz), iso }; });
        if (!s.day || !byDay[s.day]) s.day = days.find((d) => byDay[d.key])?.key;
        R.$('#days', root).innerHTML = days.map((d) => `<button class="day" data-day="${d.key}" aria-pressed="${s.day === d.key}" ${byDay[d.key] ? '' : 'disabled'}><div class="dw">${R.fmt(d.iso, tz, { weekday: 'short' })}</div><div class="dn">${R.fmt(d.iso, tz, { day: 'numeric' })}</div></button>`).join('');
        const list = byDay[s.day] || [];
        R.$('#slotsLabel', root).textContent = list.length ? R.fDayLong(list[0], tz) : 'No open times';
        R.$('#slots', root).innerHTML = list.map((x, i) => `<button class="slot" style="animation-delay:${i * 25}ms" data-slot="${x}" aria-pressed="${s.slot === x}">${R.fTime(x, tz)}</button>`).join('');
        const btn = R.$('#bookBtn', root);
        btn.disabled = !s.slot;
        btn.innerHTML = s.slot ? `Book ${R.fmt(s.slot, tz, { weekday: 'short' })} ${R.fTime(s.slot, tz)} ${I('chevR', 14)}` : 'Choose a time';
        R.$$('[data-day]', root).forEach((b) => b.addEventListener('click', () => { s.day = b.dataset.day; s.slot = null; render(); }));
        R.$$('[data-slot]', root).forEach((b) => b.addEventListener('click', () => { s.slot = b.dataset.slot; render(); }));
      };
      R.$$('[data-kind]', root).forEach((b) => b.addEventListener('click', () => { s.kind = b.dataset.kind; s.slot = null; R.$$('[data-kind]', root).forEach((x) => x.setAttribute('aria-pressed', x === b)); render(); }));
      R.$('#bookBtn', root).addEventListener('click', () => R.startBooking(t, s.slot, s.kind, render));
      render();
    };
    return { html, mount, theme: t.teacher.languages[0] === 'hi' ? '' : t.teacher.languages[0] };
  };

  // Booking: sign-in gate → confirm → simulated Meet + emails → done
  R.startBooking = (t, slot, kind, rerender) => {
    const me = R.me();
    if (!me) {
      R.modal(`<div class="label">One step</div><h2 class="h2 mt-2">Sign in<br><em>to book.</em></h2>
        <div class="stack mt-4"><button class="btn solid block" data-action="demo-as" data-uid="u1" data-stay="1">Continue as demo parent</button>
        <a class="btn block" href="#/register?next=${encodeURIComponent(location.hash)}" data-close>Create account</a><a class="btn block" style="border-color:transparent" href="#/signin?next=${encodeURIComponent(location.hash)}" data-close>Sign in</a></div>`);
      return;
    }
    if (me.role !== 'learner') { R.toast('Switch to the demo parent to book.', 'info'); return; }
    const tz = me.tz; const dur = kind === 'placement' ? 30 : 60; const langs = t.teacher.languages;
    R.modal(`<div class="label">Confirm</div>
      <div class="serif mt-2" style="font-size:3.4rem;line-height:.95">${R.fTime(slot, tz)}</div>
      <div class="h3 mt-1"><em>${R.fDayLong(slot, tz)}</em></div>
      <p class="muted mt-2">${dur} min with ${e(t.name)} · ${kind === 'placement' ? 'Free' : `$${t.teacher.rate}`}</p>
      <form id="bookForm" class="stack mt-3">
        ${langs.length > 1 ? `<div class="field"><label>Language</label><select class="select" name="language">${langs.map((c) => `<option value="${c}">${R.lang(c).name}</option>`).join('')}</select></div>` : `<input type="hidden" name="language" value="${langs[0]}">`}
        <div class="field"><label>Note for the teacher (optional)</label><input class="input" name="notes" placeholder="e.g. Shy at first"></div>
        <button class="btn solid block mt-2" type="submit">Confirm booking ${I('chevR', 14)}</button>
      </form>`, {
      onMount: (m) => R.$('#bookForm', m).addEventListener('submit', async (ev) => {
        ev.preventDefault(); const d = R.formData(ev.target);
        let b;
        try { b = R.api.book({ teacherId: t.id, start: slot, kind, language: d.language, notes: d.notes }); } catch (err) { R.toast(err.message, 'alert'); return; }
        const steps = ['Reserving your time', 'Creating Google Meet link', 'Emailing both of you'];
        m.innerHTML = `<div style="padding:12px 0">${steps.map((x, i) => `<div class="row" id="st${i}" style="padding:14px 0;border-bottom:1px solid var(--line-soft);opacity:.3;transition:opacity .3s"><span class="avatar sm" style="--a:var(--lav-soft)">${i + 1}</span><b>${x}</b></div>`).join('')}</div>`;
        for (let i = 0; i < steps.length; i++) {
          const row = R.$(`#st${i}`, m); row.style.opacity = 1;
          await new Promise((r) => setTimeout(r, 480));
          R.$('.avatar', row).style.setProperty('--a', 'var(--lime)'); R.$('.avatar', row).innerHTML = I('check', 16);
        }
        await new Promise((r) => setTimeout(r, 220));
        R.confetti();
        m.innerHTML = `<button class="icon-btn close" data-close aria-label="Close">${I('x', 20)}</button><div class="center">
          <svg class="done-check" viewBox="0 0 96 96"><circle cx="48" cy="48" r="48"/><path d="M30 49l12 12 24-26"/></svg>
          <h2 class="h1">Booked.</h2><p class="muted mt-2">${R.fDayLong(b.start, tz)} · ${R.fTime(b.start, tz)}</p>
          <p class="label mt-3">meet.google.com/${b.meetCode}</p>
          <div class="row mt-4" style="justify-content:center;flex-wrap:wrap"><a class="btn solid" href="#/learn/inbox" data-close>See invite email</a><a class="btn" href="#/learn" data-close>Dashboard</a></div></div>`;
        rerender?.(); R.refreshChrome?.();
      }),
    });
  };

  // ======================================================================
  R.pages.programs = () => ({
    html: `${pageTitle('Programmes', 'Language, culture<br><em>and identity.</em>')}
    <section class="section" style="padding-top:0"><div class="container">
      <div class="eyebrow" data-reveal>Six signature features</div>
      <div class="rows mt-3">${R.FEATURES.map((f, i) => `<div data-reveal><span class="n">0${i + 1}</span><span class="t">${f.title}</span><span class="d">${f.text}</span></div>`).join('')}</div>
    </div></section>
    <section class="section bg-lav"><div class="container">
      ${head('Four levels', 'One certificate<br><em>every level.</em>')}
      <div class="grid g4">${R.LEVELS.map((lv, i) => `<div data-reveal style="--d:${i}"><div class="serif" style="font-size:6rem;line-height:1">${lv.n}</div><div class="h3 mt-2">${lv.name}</div><p class="small mt-1">${lv.text}</p></div>`).join('')}</div>
    </div></section>
    <section class="section"><div class="container">
      ${head('In all three languages', 'Indian History<br><em>& Basic Law.</em>')}
      <div class="grid g2">${R.SUBJECTS.map((sub, i) => `<div data-reveal style="--d:${i}"><div class="h3">${sub.name}</div><p class="small muted mt-1">${sub.text}</p>
        ${R.LANGUAGES.map((l) => `<div class="row between" style="padding:16px 0;border-bottom:1px solid var(--line)"><span class="${l.fontClass}" style="font-size:1.5rem">${sub.native[l.code]}</span><a class="label muted" href="#/languages/${l.code}">${l.name}</a></div>`).join('')}</div>`).join('')}</div>
    </div></section>
    <section class="section"><div class="container grid g2" style="gap:64px;align-items:start">
      <div data-reveal><div class="eyebrow">Age groups</div>${R.AGE_GROUPS.map((a) => `<div class="row between" style="padding:22px 0;border-bottom:1px solid var(--line)"><span class="h3">${a.name}</span><span class="label muted">${a.ages}</span></div>`).join('')}</div>
      <div data-reveal style="--d:1"><div class="eyebrow">Festival sessions</div>${R.FESTIVALS.map((f) => `<div class="row between" style="padding:22px 0;border-bottom:1px solid var(--line)"><span class="h3"><em>${f.name}</em></span><span class="label muted">${f.region}</span></div>`).join('')}</div>
    </div></section>`,
  });

  // ======================================================================
  function nextOccurrence(b) {
    const p = R.localParts(new Date(), 'Asia/Kolkata');
    const base = Date.UTC(p.y, p.m - 1, p.d); const wd = new Date(base).getUTCDay();
    let d = new Date(base + ((b.weekday - wd + 7) % 7) * 86400000);
    let s = R.zonedToUtc(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate(), b.start, 'Asia/Kolkata');
    if (s.getTime() < Date.now()) { d = new Date(d.getTime() + 7 * 86400000); s = R.zonedToUtc(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate(), b.start, 'Asia/Kolkata'); }
    return s.toISOString();
  }
  R.pages.timetable = ({ query }) => {
    let lang = query.get('language') || '';
    const html = `${pageTitle('Group timetable', 'Classes in<br><em>your time zone.</em>')}
      <section class="section" style="padding-top:0"><div class="container">
        <div class="row between wrap" style="gap:16px" data-reveal><div style="min-width:240px">${R.tzSelect(R.myTz(), 'id="ttz"')}</div>
          <div class="tabs" role="group"><button data-lang="" aria-pressed="${!lang}">All</button>${R.LANGUAGES.map((l) => `<button data-lang="${l.code}" aria-pressed="${lang === l.code}">${l.name}</button>`).join('')}</div></div>
        <div id="tt" class="tt mt-4"></div>
      </div></section>`;
    const mount = (root) => {
      const render = () => {
        const tz = R.myTz();
        const list = R.db.state.batches.filter((b) => !lang || b.language === lang).map((b) => ({ b, s: nextOccurrence(b) }));
        R.$('#tt', root).innerHTML = Array.from({ length: 7 }, (_, i) => new Date(Date.now() + i * 86400000).toISOString()).map((d) => {
          const items = list.filter((x) => R.dayKey(x.s, tz) === R.dayKey(d, tz)).sort((a, b) => a.s.localeCompare(b.s));
          return `<div class="tday"><div class="label">${R.fmt(d, tz, { weekday: 'short' })}</div><div class="serif" style="font-size:2rem">${R.fmt(d, tz, { day: 'numeric' })}</div>${items.map(({ b, s }) => { const l = R.lang(b.language); return `<div class="batch" style="--c:${R.langAccent(l.code)}"><b>${R.fTime(s, tz)}</b>${e(b.title.split(' · ')[0])}<div class="tiny muted">${l.name} · ${b.ages}</div></div>`; }).join('')}</div>`;
        }).join('');
      };
      R.$('#ttz', root).addEventListener('change', (ev) => { R.api.setVisitorTz(ev.target.value); render(); });
      R.$$('[data-lang]', root).forEach((b) => b.addEventListener('click', () => { lang = b.dataset.lang; R.$$('[data-lang]', root).forEach((x) => x.setAttribute('aria-pressed', x === b)); render(); }));
      render();
    };
    return { html, mount };
  };

  // ======================================================================
  R.pages.pricing = () => {
    const P = R.PRICING;
    const card = (name, fee, sub, items, hot, cta, href) => `<div class="plan ${hot ? 'hot' : ''}" data-reveal><div class="row between"><span class="label">${name}</span>${hot ? '<span class="tag tomato">Popular</span>' : ''}</div>
      <div class="amt">$${fee}</div><div class="label muted">${sub}</div><ul>${items.map((x) => `<li>${x}</li>`).join('')}</ul><a class="btn ${hot ? 'accent' : ''} block" href="${href}">${cta}</a></div>`;
    const html = `${pageTitle('Pricing', 'Simple<br><em>monthly plans.</em>', 'US dollars. Cancel anytime. The first class is free.')}
      <section class="section" style="padding-top:0"><div class="container">
        <div class="tabs" role="group" data-reveal><button data-plan="group" aria-pressed="true">Group</button><button data-plan="private" aria-pressed="false">Private 1:1</button></div>
        <div id="pg" class="grid g3 mt-4">${P.group.map((p) => card(p.name, p.fee, `${p.classes} classes / month`, p.features.slice(0, 3), p.featured, 'Start free', '#/teachers')).join('')}</div>
        <div id="pp" class="grid g3 mt-4" hidden>${P.private.map((p, i) => card(p.name, p.fee, `${p.classes}`, ['Any teacher', 'Your own times', 'Monthly report'], i === 1, 'Choose teacher', '#/teachers')).join('')}</div>
        <div class="grid g2 mt-6">${P.extras.map((x) => `<div class="row between" style="padding:24px 0;border-top:1px solid var(--line)" data-reveal><span class="h3">${x.name}</span><span class="serif" style="font-size:2rem">${x.fee}</span></div>`).join('')}</div>
      </div></section>`;
    const mount = (root) => R.$$('[data-plan]', root).forEach((b) => b.addEventListener('click', () => {
      R.$$('[data-plan]', root).forEach((x) => x.setAttribute('aria-pressed', x === b));
      R.$('#pg', root).hidden = b.dataset.plan !== 'group'; R.$('#pp', root).hidden = b.dataset.plan !== 'private'; R.reveal(root);
    }));
    return { html, mount };
  };

  // ======================================================================
  R.pages.about = () => {
    const html = `<section class="section" style="padding-top:56px">${R.ghost('About', 'right:-1%;top:10px;font-size:clamp(5rem,12vw,11rem)')}<div class="container about">
        <div data-reveal><div class="eyebrow">About Rootora</div><h1 class="h1 mt-2">Distance Cannot <em>Disconnect Heritage.</em></h1>
          <p class="lead mt-3">Rootora Academy teaches Hindi, Assamese and Bengali — together with Indian history, heritage and culture — to children growing up far from home.</p>
          <div class="stat3"><div><b>3</b><span>Languages</span>${R.miniSpark([1, 1, 2, 2, 3, 3])}</div><div><b>4</b><span>Academic levels</span>${R.miniSpark([1, 2, 2, 3, 4, 4])}</div><div><b>6</b><span>Signature features</span>${R.miniSpark([2, 3, 4, 4, 5, 6])}</div></div></div>
        <div class="media" data-reveal style="--d:1">${R.familyArt()}<span class="pill-dark">Your Roots. Their Future.</span></div><div class="deco"><span style="color:var(--accent)">${I('sparkle', 40)}</span><span class="ln"></span></div>
      </div></section>
      <section class="section" style="padding-top:20px"><div class="container">
        ${head('Explore Rootora', 'Who We Are, <em>in Four Pages.</em>')}
        <div class="grid g4">${[['target', 'Our Vision & Mission', 'Why Rootora exists.', '#/vision'], ['users', 'Founders & Leadership', 'The people behind Rootora.', '#/leadership'], ['chart', 'Research & Academic Development', 'How we measure and improve.', '#/research'], ['cap', 'Our Faculty', 'Language and culture teachers.', '#/faculty']].map(([ic, t, d, h], i) =>
          `<a class="panel" href="${h}" data-reveal style="--d:${i};display:flex;flex-direction:column;gap:12px;min-height:200px"><span class="circle-btn" style="background:var(--accent-soft);color:var(--accent)">${I(ic, 18)}</span><div class="h3">${t}</div><div class="small muted">${d}</div><span class="link" style="margin-top:auto">Open ${I('arrowUR', 14)}</span></a>`).join('')}</div>
      </div></section>
      <section class="section" style="padding-top:20px">${R.curveBg('a')}<div class="container">
        ${head('Founders & leadership', 'The People <em>Behind Rootora.</em>', `<a class="btn sm" href="#/leadership">All profiles ${I('arrow', 16)}</a>`)}
        <div class="grid g3">${R.LEADERS.map((p, i) => R.leaderCard(p, { d: i })).join('')}</div>
      </div></section>
      <section class="section" style="padding-top:20px"><div class="container">
        ${head('Clear organisational authority', 'Who Leads <em>What.</em>')}
        ${R.authorityTable()}
      </div></section>`;
    return { html };
  };

  R.pages.vision = () => ({
    html: `${pageTitle('Our vision & mission', 'Every Child Connected<br><em>to Their Roots.</em>')}
      <section class="section" style="padding-top:0"><div class="container">
        <div class="cta big" style="padding:56px 48px" data-reveal>${R.glowStar()}<div style="position:relative;max-width:52rem"><div class="eyebrow" style="color:#fff">Our vision</div>
          <p class="mission-quote mt-3" style="color:#fff">A world where children of Indian heritage, wherever they grow up, can speak, read and feel at home in the <em>language and history of their family.</em></p></div></div>
      </div></section>
      <section class="section" style="padding-top:20px">${R.ghost('02', 'left:1%;top:0')}<div class="container split" style="align-items:start">
        <div data-reveal><div class="eyebrow">Our mission</div><h2 class="h2 mt-2">Five Promises <em>We Keep.</em></h2><p class="muted mt-2" style="max-width:22rem">What every family can expect from Rootora.</p></div>
        <div class="rows">${[['Teach the mother tongue', 'Reading, writing, speaking and listening — step by step.'], ['Share India’s history & heritage', 'Roots of India: history, geography and traditions as stories.'], ['Connect generations', 'Help children talk with grandparents in their own language.'], ['Measure and improve', 'Monthly assessments and research-based reviews.'], ['Build a global community', 'Children from many countries learning together.']]
          .map(([t, d], i) => `<div data-reveal><span class="n">0${i + 1}</span><span class="t">${t}</span><span class="d">${d}</span></div>`).join('')}</div>
      </div></section>
      <section class="section" style="padding-top:20px"><div class="container">${head('Our values', 'What Guides <em>Every Class.</em>')}
        <div class="grid g4">${[['heart', 'Warmth', 'Children learn when they feel safe and seen.'], ['target', 'Rigour', 'Clear levels, monthly scores, real progress.'], ['book', 'Heritage', 'Language taught with its stories and festivals.'], ['globe', 'Access', 'Live classes in every family’s time zone.']].map(([ic, t, d], i) =>
          `<div class="panel" data-reveal style="--d:${i}"><span class="circle-btn">${I(ic, 18)}</span><div class="h3 mt-2">${t}</div><p class="small muted mb-0" style="margin:6px 0 0">${d}</p></div>`).join('')}</div></div></section>
      ${R.band(['Distance cannot disconnect heritage', 'Your roots · Their future', 'Wherever they grow, let their roots stay'])}`,
  });

  R.pages.leadership = () => ({
    html: `${pageTitle('Founders & institutional leadership', 'Led by Educators<br>Who <em>Care.</em>', 'A short summary of each leader — tap “Know more” for the full profile.')}
      <section class="section" style="padding-top:0">${R.curveBg('b')}<div class="container"><div class="grid g3">${R.LEADERS.map((p, i) => R.leaderCard(p, { d: i })).join('')}</div></div></section>
      <section class="section" style="padding-top:20px"><div class="container">${head('Clear organisational authority', 'Who Leads <em>What.</em>')}${R.authorityTable()}</div></section>
      <section class="section" style="padding-top:20px"><div class="container">${head('Our teams', 'Behind Every <em>Class.</em>')}
        <div class="grid g3">${R.FACULTY_TEAMS.map((t, i) => `<a class="panel" href="${t.href}" data-reveal style="--d:${i};display:flex;flex-direction:column;gap:10px"><span class="circle-btn">${I(t.icon, 18)}</span><div class="h3">${t.name}</div><div class="small" style="font-weight:700">${t.who}</div><div class="small muted">${t.text}</div></a>`).join('')}</div></div></section>`,
  });

  R.pages.leader = ({ id }) => {
    const p = R.leader(id);
    if (!p) return R.pages.notFound();
    const parts = p.name.split(' ');
    const others = R.LEADERS.filter((x) => x.id !== id);
    return {
      html: `<section class="section" style="padding-top:44px">${R.ghost(p.initials, 'right:1%;top:20px')}${R.twinkle('left:46%;top:16%', 20)}
        <div class="container">
          <a href="#/leadership" class="eyebrow">Founders & leadership</a>
          <div class="about mt-3" style="grid-template-columns:minmax(0,1.1fr) minmax(0,1fr) 40px">
            <div data-reveal>
              <span class="tag lav">${e(p.badge)}</span>
              <h1 class="mega mt-3" style="font-size:clamp(2.8rem,5.6vw,5rem)">${e(parts.slice(0, -1).join(' '))}<br><em>${e(parts.at(-1))}.</em></h1>
              <div class="h3 mt-2">${e(p.title)}</div>
              <div class="leader-focus mt-2">${p.focus.map((f) => `<span>${e(f)}</span>`).join('')}</div>
              <p class="lead mt-3">${e(p.summary)}</p>
              <div class="stat3">${p.stats.map(([v, l]) => `<div><b>${e(v)}</b><span>${e(l)}</span></div>`).join('')}</div>
            </div>
            <div class="media" data-reveal style="--d:1;aspect-ratio:4/4.4">${R.personArt(p)}<span class="pill-dark">${e(p.title.split(' (')[0])}</span></div>
            <div class="deco"><span style="color:var(--accent)">${I('sparkle', 36)}</span><span class="ln"></span></div>
          </div>
        </div></section>
      <section class="section" style="padding-top:10px"><div class="container grid" style="grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:48px;align-items:start">
        <div data-reveal><div class="eyebrow">Profile</div><h2 class="h2 mt-2">About <em>${e(parts.slice(-2).join(' '))}.</em></h2><div class="bio mt-3">${p.bio.map((x) => `<p>${e(x)}</p>`).join('')}</div></div>
        <div class="sticky" data-reveal style="--d:1">
          <div class="panel"><div class="label muted">Key responsibilities</div><ul class="qlist mt-1">${p.responsibilities.map((r) => `<li>${I('check', 18)} ${e(r)}</li>`).join('')}</ul></div>
          <div class="cta mt-2" style="padding:26px;display:block">${R.glowStar()}<div style="position:relative"><div class="label" style="color:rgba(255,255,255,.6)">Authority</div><div class="h3 mt-1" style="color:#fff">${e(p.authority)}</div></div></div>
        </div>
      </div></section>
      <section class="section" style="padding-top:10px"><div class="container">${head('More leadership', 'Meet the <em>Team.</em>', `<a class="btn sm" href="#/leadership">All leaders ${I('arrow', 16)}</a>`)}
        <div class="grid g2">${others.map((o, i) => R.leaderCard(o, { d: i })).join('')}</div></div></section>`,
    };
  };

  R.pages.research = () => {
    const niaz = R.leader('niaz-ahmed');
    return {
      html: `${pageTitle('Research & academic development', 'Measured Learning.<br><em>Better Teaching.</em>', 'Every learner is reviewed, every programme is evaluated, and every finding improves how we teach.')}
        <section class="section" style="padding-top:0">${R.ghost('01', 'right:2%;top:0')}<div class="container process">
          <div class="art" data-reveal>${R.knot({ cls: '' })}</div>
          <div data-reveal style="--d:1"><div class="eyebrow">The review cycle</div><h2 class="h2 mt-2">Assess. Review.<br>Evaluate. <em>Improve.</em></h2></div>
          <div class="plist" data-reveal style="--d:2">${[['Assess', 'Teachers score 4 skills every month.'], ['Review', 'Periodic student performance reviews.'], ['Evaluate', 'Research-based evaluation of outcomes.'], ['Improve', 'Recommendations for programmes and teaching.']].map(([t, d], i) =>
            `<div class="pi"><span class="n">0${i + 1}</span><div><div class="h4">${t}</div><div class="small muted">${d}</div></div></div>`).join('')}</div>
        </div></section>
        <section class="section" style="padding-top:20px">${R.ghost('02', 'left:1%;top:0')}<div class="container split" style="grid-template-columns:minmax(0,.85fr) minmax(0,1.6fr)">
          <div data-reveal><div class="eyebrow">What we track</div><h2 class="h2 mt-2">Progress, <em>Proven.</em></h2><p class="muted mt-2" style="max-width:22rem">Average learner score across a term, and which skills grew most.</p><p class="tiny muted mt-2">Sample data for the demo.</p></div>
          <div class="showcase" data-reveal style="--d:1">
            <div class="panel"><div class="label muted">All learners · average score</div><div class="h3 mt-1">Term progress</div><div class="mt-2">${R.areaChart([5.1, 5.4, 5.9, 6.3, 6.8, 7.2], ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], { max: 10 })}</div></div>
            <div style="display:grid;gap:16px"><div class="panel row" style="gap:16px">${R.donut(87)}<div><div class="h4">Learners improved</div><div class="small muted">Score up since last review</div></div></div>
              <div class="panel"><div class="h4" style="margin-bottom:6px">Average gain (points)</div>${R.hbars([['Reading', 1.6, 2], ['Writing', 1.3, 2], ['Listening', 1.1, 2], ['Speaking', 1.8, 2]])}</div></div>
          </div></div></section>
        <section class="section" style="padding-top:20px"><div class="container">${head('Research areas', 'Rooted in <em>Scholarship.</em>')}
          <div class="grid g4">${[['compass', 'Indian history'], ['book', 'Political thought'], ['award', 'Heritage'], ['users', 'Society']].map(([ic, t], i) =>
            `<div class="panel" data-reveal style="--d:${i}"><span class="circle-btn" style="background:var(--accent-soft);color:var(--accent)">${I(ic, 18)}</span><div class="h3 mt-2">${t}</div></div>`).join('')}</div></div></section>
        <section class="section" style="padding-top:20px"><div class="container split">
          <div data-reveal><div class="eyebrow">Led by</div><h2 class="h2 mt-2">Research <em>Leadership.</em></h2></div>
          <div class="grid g2">${R.leaderCard(niaz)}<div class="panel" data-reveal style="--d:1"><div class="label muted">Evaluation in numbers</div>${[['4', 'skills reviewed for every learner'], ['12', 'assessments per learner each year'], ['1', 'research report per term']].map(([v, l]) => `<div style="padding:16px 0;border-bottom:1px solid var(--line-2)"><div class="serif" style="font-size:2.4rem">${v}</div><div class="small muted">${l}</div></div>`).join('')}</div></div>
        </div></section>`,
    };
  };

  R.pages.heritage = () => ({
    html: `${pageTitle('Indian history & heritage', 'Roots of <em>India.</em>', 'History, geography, regional heritage and traditions — told as stories in Hindi, Assamese and Bengali.')}
      <section class="section" style="padding-top:0"><div class="container">
        <div class="eyebrow" data-reveal>A journey through time</div>
        <div class="timeline mt-2" data-reveal>${R.HERITAGE_TIMELINE.map(([y, t, d]) => `<div class="tl"><div class="yr">${y}</div><div class="h4">${t}</div><div class="small muted">${d}</div></div>`).join('')}</div>
      </div></section>
      <section class="section" style="padding-top:20px">${R.curveBg('a')}${R.ghost('02', 'right:2%;top:0')}<div class="container split" style="align-items:start">
        <div data-reveal><div class="eyebrow">What children learn</div><h2 class="h2 mt-2">Six Big <em>Themes.</em></h2><p class="muted mt-2" style="max-width:22rem">Age-appropriate, story-led and linked to the language they study.</p></div>
        <div class="rows">${[['Ancient India', 'Cities, kingdoms and great ideas.'], ['Empires & kingdoms', 'Mauryas, Guptas, Mughals and the Ahoms.'], ['Freedom struggle', 'The road to 1947.'], ['Constitution & democracy', 'Why India celebrates 26 January.'], ['Geography of India', 'Rivers, regions, states and climates.'], ['Festivals & traditions', 'Bihu, Durga Puja, Eid, Diwali and more.']]
          .map(([t, d], i) => `<div data-reveal><span class="n">0${i + 1}</span><span class="t">${t}</span><span class="d">${d}</span></div>`).join('')}</div>
      </div></section>
      <section class="section" style="padding-top:20px"><div class="container split" style="align-items:start">
        ${(() => { const law = R.SUBJECTS.find((x) => x.key === 'law'); return `<div data-reveal><div class="eyebrow">Civics for children</div><h2 class="h2 mt-2">Indian <em>Basic Law.</em></h2><p class="muted mt-2" style="max-width:22rem">${law.text} Taught in Hindi, Assamese and Bengali.</p></div>
        <div class="rows">${law.topics.map(([t, d], i) => `<div data-reveal><span class="n">0${i + 1}</span><span class="t">${t}</span><span class="d">${d}</span></div>`).join('')}</div>`; })()}
      </div></section>
      <section class="section" style="padding-top:20px"><div class="container">${head('Meet Your Roots', 'Talks With Historians <em>& Authors.</em>', `<a class="btn sm" href="#/learn/community">Upcoming sessions ${I('arrow', 16)}</a>`)}
        <div class="grid g3">${R.db.state.events.filter((x) => x.kind !== 'Community').slice(0, 3).map((ev, i) => `<div class="panel" data-reveal style="--d:${i}"><div class="row between"><span class="tag lav">${ev.kind}</span>${R.whenTile(ev.start, R.myTz())}</div><div class="h3 mt-2">${e(ev.title)}</div><div class="small muted mt-1">${e(ev.text)}</div></div>`).join('')}</div></div></section>`,
  });

  R.pages.faculty = (args) => {
    const base = R.pages.teachers(args);
    const teams = `<section class="section sm ph" style="padding-top:56px">${R.ghost('Faculty', 'right:-1%;top:28px;font-size:clamp(5rem,12vw,11rem)')}<div class="container">
        <div data-reveal><div class="eyebrow">Our faculty</div><h1 class="h1 mt-2">Teachers Who Feel<br><em>Like Family.</em></h1><p class="lead mt-2">Interviewed, trained for children abroad and guided by our academic leadership.</p></div>
        <div class="grid g3 mt-4">${R.FACULTY_TEAMS.map((t, i) => `<a class="panel" href="${t.href}" data-reveal style="--d:${i};display:flex;gap:16px;align-items:flex-start"><span class="circle-btn" style="flex:none">${I(t.icon, 18)}</span><div><div class="h4">${t.name}</div><div class="small muted">${t.who}</div></div></a>`).join('')}</div>
      </div></section>`;
    return { ...base, html: teams + base.html.replace(/^[\s\S]*?<\/section>/, '') };
  };

  // ======================================================================
  R.pages.contact = () => {
    const me = R.me();
    const html = `<section class="section" style="padding-top:72px"><div class="container grid g2" style="gap:72px;align-items:start">
      <div data-reveal><div class="eyebrow">Contact & support</div><h1 class="mega mt-3">Say<br><em>Hello.</em></h1>
        <p class="lead mt-3">We reply within one working day, in any time zone.</p>
        <div class="label mt-4">hello@rootora.academy</div></div>
      <form id="contactForm" class="stack" data-reveal style="--d:1">
        <div class="field"><label for="cn">Name</label><input class="input" id="cn" name="name" required value="${e(me?.name || '')}"></div>
        <div class="field"><label for="ce">Email</label><input class="input" id="ce" name="email" type="email" required value="${e(me?.email || '')}"></div>
        <div class="field"><label for="ct">Topic</label><select class="select" id="ct" name="topic">${['Admissions', 'Group batches', 'Private classes', 'Fees', 'Teaching with us'].map((x) => `<option>${x}</option>`).join('')}</select></div>
        <div class="field"><label for="cm">Message</label><textarea class="textarea" id="cm" name="message" required minlength="5"></textarea></div>
        <button class="btn solid mt-2" type="submit">Send ${I('chevR', 14)}</button>
      </form></div></section>`;
    const mount = (root) => R.$('#contactForm', root).addEventListener('submit', (ev) => {
      ev.preventDefault(); R.api.contact(R.formData(ev.target));
      ev.target.innerHTML = `<div style="padding:40px 0"><svg class="done-check" viewBox="0 0 96 96" style="margin:0 0 18px"><circle cx="48" cy="48" r="48"/><path d="M30 49l12 12 24-26"/></svg><h2 class="h2">Thank you.</h2><p class="muted mt-2">We’ll be in touch soon.</p></div>`;
    });
    return { html, mount };
  };

  R.pages.notFound = () => ({ html: `<section class="section"><div class="container">${R.emptyState('Page not found', 'This page doesn’t exist.', '<a class="btn solid" href="#/">Home</a>')}</div></section>` });
})(window.R);
