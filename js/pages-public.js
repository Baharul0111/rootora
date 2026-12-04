/* Rootora demo — public website pages */
(function (R) {
  'use strict';
  const e = R.esc, I = R.icon;
  R.pages = R.pages || {};

  const sectionHead = (eyebrow, title, lead = '', right = '') => `<div class="section-head" data-reveal>
    <div><span class="eyebrow">${eyebrow}</span><h2 class="h2 mt-1">${title}</h2>${lead ? `<p class="lead">${lead}</p>` : ''}</div>${right}</div>`;

  const ctaBand = () => `<section class="section" style="padding-top:0"><div class="container">
    <div class="card next-class" style="padding:clamp(32px,6vw,64px);border-radius:var(--r-xl);position:relative" data-reveal>
      <div style="position:absolute;inset:0;opacity:.6;pointer-events:none">${R.orbitSvg()}</div>
      <div class="row between wrap" style="position:relative;gap:28px">
        <div style="max-width:40rem"><span class="eyebrow" style="color:var(--marigold)">Free placement class</span>
          <h2 class="h2 mt-1" style="color:var(--ivory)">Start with a free 30-minute class.<br><em class="accent" style="color:var(--marigold)">No card needed.</em></h2>
          <p class="muted mt-2">A teacher finds your child’s level, then suggests the right batch or private plan.</p></div>
        <div class="row wrap"><a class="btn hot lg" href="#/teachers">Book a free class ${I('arrow', 18, 'i-arrow')}</a><a class="btn lg" style="--bg:rgba(255,255,255,.1);box-shadow:inset 0 0 0 1.5px rgba(249,235,215,.35)" href="#/pricing">See pricing</a></div>
      </div>
    </div></div></section>`;

  // ======================================================================
  // HOME
  // ======================================================================
  R.pages.home = () => {
    const stats = { teachers: R.teachers().length, families: 1200, classes: 18400, rating: 4.9 };
    const featured = R.teachers().slice(0, 3);
    const reviews = R.db.state.reviews.slice(0, 3);
    const greetings = [['नमस्ते', 'Namaste · Hindi', 'hi'], ['নমস্কাৰ', 'Nomoskar · Assamese', 'as'], ['নমস্কার', 'Nomoshkar · Bengali', 'bn'], ['आदाब', 'Adaab · Hindustani', 'hi'], ['কেনে আছা?', 'Kene asa? · Assamese', 'as'], ['কেমন আছো?', 'Kemon acho? · Bengali', 'bn'], ['आप कैसे हैं?', 'Aap kaise hain? · Hindi', 'hi'], ['ধন্যবাদ', 'Dhonnobad · Bengali', 'bn']];
    const mq = greetings.map(([g, t, c]) => `<span class="marquee-item"><span class="star">✦</span><span class="${c}">${g}</span><span class="tr">${t}</span></span>`).join('');

    const html = `
    <section class="hero">
      <div class="container hero-frame">
        <div class="hero-side left">
          <div class="side-list">Hindi<br>Assamese<br>Bengali<br>Heritage<span class="tick-rule"></span></div>
          <div class="side-list" style="color:var(--ink-2)">Live classes<br>for children<br>of Indian<br>families<br>abroad.</div>
          <div class="hero-foot"><a href="#/languages" class="orb-btn" aria-label="Explore languages">${I('arrow', 24)}</a></div>
          <div class="side-list tiny" style="font-size:.66rem">Explore<br>now</div>
        </div>
        <div class="hero-center">
          <div class="hero-art">
            ${R.orbitSvg()}
            <div class="sphere" style="--s:clamp(84px,11vw,150px);left:2%;top:12%;animation-delay:-2s"><span class="hi">अ</span></div>
            <div class="sphere em" style="--s:clamp(70px,9vw,124px);right:-3%;top:6%;animation-delay:-4s"><span class="bn">অ</span></div>
            <div class="sphere gold" style="--s:clamp(48px,6vw,84px);left:-2%;bottom:14%;animation-delay:-1s"><span class="as">ৰ</span></div>
            <span class="spark" style="right:12%;bottom:22%">${R.spark(30)}</span>
            <span class="spark" style="left:30%;bottom:16%;animation-delay:-1.5s">${R.spark(18)}</span>
            <span class="spark" style="right:30%;bottom:4%;animation-delay:-.8s">${R.spark(22)}</span>
          </div>
          <div style="position:relative;z-index:2">
            <h1 class="display hero-title"><span class="line"><span>Your</span></span><span class="line"><span><em class="accent">Roots.</em></span></span><span class="line"><span>Their Future.</span></span></h1>
            <p class="hero-sub">Live, small-group and one-to-one classes in Hindi, Assamese and Bengali — taught by teachers from India, scheduled in <b>your</b> time zone.</p>
            <div class="hero-ctas"><a class="btn hot lg" href="#/teachers">Book a free class ${I('arrow', 18, 'i-arrow')}</a><a class="btn ghost lg" href="#/programs">${I('play', 18)} How it works</a></div>
          </div>
        </div>
        <div class="hero-side hero-right">
          <div class="hero-statement">Every child <br>deserves to <br>talk with <br>their grand&shy;parents</div>
          <div class="hero-meta">Read · Write<br>Speak · Listen<span class="tick-rule"></span></div>
          <div class="hero-meta"><strong>Ages 5 — 16+</strong>Live on Google Meet<br>US · UK · Canada · UAE</div>
        </div>
      </div>
    </section>
    <div class="marquee" aria-label="Greetings in our languages"><div class="marquee-track">${mq}${mq}</div></div>

    <section class="section tight bg-cream">
      <div class="container grid g-4">
        ${[[stats.teachers, '', 'Verified teachers', 'cap'], [stats.families, '+', 'Families worldwide', 'users'], [stats.classes, '+', 'Live classes taught', 'video'], [stats.rating, '★', 'Average parent rating', 'star']].map(([v, suf, l, ic], i) =>
          `<div class="row" data-reveal style="--d:${i}"><span class="icon-tile ${i === 3 ? 'warm' : ''}">${I(ic, 22)}</span><div class="kpi"><span class="kv" data-count="${v}" data-suf="${suf}">0</span><span class="kl">${l}</span></div></div>`).join('')}
      </div>
    </section>

    <section class="section">
      <div class="container">
        ${sectionHead('Our languages', 'Three languages. <em class="accent">One home.</em>', 'Separate programmes for Hindi, Assamese and Bengali — each with its own script, stories and festivals.', '<a class="link-arrow" href="#/languages">All languages ' + I('arrowUR', 18) + '</a>')}
        <div class="grid g-3">${R.LANGUAGES.map((l, i) => R.langCard(l, { d: i })).join('')}</div>
        <div class="row wrap mt-3" data-reveal><span class="small muted">Coming soon:</span>${R.COMING_SOON.map((c) => `<span class="chip">${c}</span>`).join('')}</div>
      </div>
    </section>

    <section class="section bg-ivory">
      <div class="container">
        ${sectionHead('Six signature features', 'More than a language class', 'Language, culture and identity — built into one simple monthly plan.')}
        <div class="grid g-3">${R.FEATURES.map((f, i) => `<div class="card hover feature" data-reveal style="--d:${i}"><div class="row between"><span class="icon-tile ${i % 3 === 1 ? 'hot' : i % 3 === 2 ? 'warm' : ''} lg">${I(f.icon, 26)}</span><span class="num">0${i + 1}</span></div><h3 class="h3">${f.title}</h3><p>${f.text}</p></div>`).join('')}</div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        ${sectionHead('How it works', 'From sign-up to first class <em class="accent">in minutes</em>')}
        <div class="steps">
          ${[['Choose a teacher', 'Filter by language, age group and price. Read profiles, experience and parent reviews.', 'search'],
             ['Pick a time — in your time zone', 'Teachers’ availability is converted to your local time automatically. Tap a slot to book.', 'calendar'],
             ['Join on Google Meet', 'A Google Meet link is created for you and the teacher, and an invite lands in both inboxes.', 'video']]
            .map(([t, p, ic], i) => `<div class="step" data-reveal style="--d:${i}"><div class="row between"><span class="n">${i + 1}</span><span class="icon-tile">${I(ic, 22)}</span></div><h3 class="h3">${t}</h3><p>${p}</p></div>`).join('')}
        </div>
      </div>
    </section>

    <section class="section bg-cream">
      <div class="container">
        ${sectionHead('Age groups & levels', 'A path that grows with your child')}
        <div class="grid g-4">${R.AGE_GROUPS.map((a, i) => `<div class="card hover" data-reveal style="--d:${i}"><span class="icon-tile ${['', 'warm', 'hot', 'ink'][i]}">${I(a.icon, 22)}</span><h3 class="h3 mt-2">${a.name}</h3><div class="eyebrow plain mt-1" style="color:var(--muted)">${a.ages}</div><p class="small muted">${a.text}</p></div>`).join('')}</div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        ${sectionHead('Meet the teachers', 'Warm, qualified, <em class="accent">from home</em>', 'Every teacher is interviewed, trained in teaching children abroad and reviewed by parents.', '<a class="link-arrow" href="#/teachers">All teachers ' + I('arrowUR', 18) + '</a>')}
        <div class="grid g-3">${featured.map((t, i) => R.teacherCard(t, { d: i })).join('')}</div>
      </div>
    </section>

    <section class="section bg-ivory">
      <div class="container">
        ${sectionHead('Festival sessions', 'Learn through the festivals they love', 'Special sessions around Bihu, Durga Puja, Eid, Diwali, regional festivals, traditional stories and Indian history.', '<a class="link-arrow" href="#/programs">Programmes ' + I('arrowUR', 18) + '</a>')}
        <div class="grid g-4">${R.FESTIVALS.map((f, i) => `<div class="fest" data-reveal style="--d:${i}"><div class="art" style="color:${['var(--vermilion)', 'var(--emerald)', 'var(--lang-bn)', '#D98E1C'][i]}">${I(f.icon, 32)}</div><div><div class="h4">${f.name}</div><div class="tiny muted" style="font-weight:700;letter-spacing:.08em;text-transform:uppercase">${f.region}</div><p class="small muted mb-0" style="margin:6px 0 0">${f.text}</p></div></div>`).join('')}</div>
      </div>
    </section>

    <section class="section">
      <div class="container grid g-2" style="align-items:center;gap:48px">
        <div data-reveal>
          <span class="eyebrow">Parent dashboard</span>
          <h2 class="h2 mt-1">See progress, <em class="accent">not guesswork.</em></h2>
          <p class="lead mt-2">Attendance, monthly reading–writing–listening–speaking reports, fees and certificates — all in one calm place.</p>
          <div class="stack mt-3">
            ${[['calCheck', 'Attendance & class history'], ['chart', 'Monthly 4-skill assessment'], ['wallet', 'Fees & invoices'], ['award', 'Annual Heritage Certificate']].map(([ic, t]) => `<div class="row"><span class="icon-tile" style="width:38px;height:38px;border-radius:12px">${I(ic, 18)}</span><b>${t}</b></div>`).join('')}
          </div>
          <a class="btn mt-4" href="#/learn" data-action="demo-as" data-uid="u1">Open the demo dashboard ${I('arrow', 18, 'i-arrow')}</a>
        </div>
        <div class="card" data-reveal style="--d:2;padding:22px;background:var(--cream)">
          <div class="card next-class" style="padding:22px">
            <div class="row between"><span class="badge" style="background:rgba(255,255,255,.14);color:var(--ivory)"><span class="live-dot" style="width:7px;height:7px"></span> Next class</span><span class="tiny muted">Bengali · Level 1</span></div>
            <div class="h3 mt-2" style="color:var(--ivory)">Aarav with Moumita Das</div>
            <div class="small muted">Saturday · 10:00 AM EST · Google Meet</div>
          </div>
          <div class="grid g-2 mt-2" style="gap:12px">
            <div class="card flat"><div class="kpi"><span class="kv" data-count="96" data-suf="%">0</span><span class="kl">Attendance</span></div></div>
            <div class="card flat"><div class="kpi"><span class="kv" data-count="15">0</span><span class="kl">Classes this term</span></div></div>
          </div>
          <div class="card flat mt-2 stack">${R.SKILLS.map(([k, l, c], i) => `<div class="skill-row"><span>${l}</span><div class="progress"><i data-w="${[70, 60, 80, 70][i]}%" style="--c:${c}"></i></div><b>${[7, 6, 8, 7][i]}</b></div>`).join('')}</div>
        </div>
      </div>
    </section>

    <section class="section bg-cream">
      <div class="container">
        ${sectionHead('Parents say', 'Small wins, <em class="accent">big smiles</em>')}
        <div class="grid g-3">${reviews.map((r, i) => { const u = R.user(r.learnerId); return `<figure class="card" data-reveal style="--d:${i};margin:0"><div class="row" style="gap:2px;color:var(--marigold)">${I('star', 18).repeat(r.rating)}</div><blockquote class="h3" style="margin:14px 0 18px;font-size:1.2rem;line-height:1.4">“${e(r.comment)}”</blockquote><figcaption class="row">${R.avatar(u, 'sm')}<span class="small"><b>${e(u.name.split(' ')[0])} ${u.name.split(' ')[1][0]}.</b><span class="muted"> · ${e(u.city)}</span></span></figcaption></figure>`; }).join('')}</div>
        <p class="tiny muted center mt-2">Sample reviews for the demo.</p>
      </div>
    </section>
    ${ctaBand()}`;
    return { html, mount: () => {} };
  };

  // ======================================================================
  // LANGUAGES
  // ======================================================================
  R.pages.languages = () => ({
    html: `<section class="section tight bg-ivory"><div class="container" data-reveal>
        <span class="eyebrow">Languages</span><h1 class="h1 mt-1">Pick the language <em class="accent">of your family</em></h1>
        <p class="lead mt-2">Separate Hindi, Assamese and Bengali programmes with their own teachers, scripts and festival calendars.</p></div></section>
      <section class="section" style="padding-top:48px"><div class="container"><div class="grid g-3">${R.LANGUAGES.map((l, i) => R.langCard(l, { d: i })).join('')}</div>
      <div class="card ivory mt-4 row between wrap" data-reveal><div class="row"><span class="icon-tile">${I('sparkle', 22)}</span><div><b>More languages are on the way</b><div class="small muted">${R.COMING_SOON.join(' · ')}</div></div></div><a class="btn ghost sm" href="#/contact">Request a language</a></div></div></section>`,
  });

  R.pages.language = ({ code }) => {
    const l = R.lang(code);
    if (!l) return R.pages.notFound();
    const teachers = R.teachers({ language: code });
    const batches = R.db.state.batches.filter((b) => b.language === code);
    const html = `<section class="profile-hero" style="background:${l.color};color:#fff">
      <div style="position:absolute;inset:0;opacity:.5;pointer-events:none">${R.orbitSvg()}</div>
      <div class="container" style="position:relative;padding-bottom:56px">
        <a href="#/languages" class="small row" style="gap:6px;opacity:.85">${I('arrowL', 16)} All languages</a>
        <div class="grid g-2 mt-3" style="align-items:end">
          <div data-reveal><div class="${l.fontClass}" style="font-size:clamp(3.5rem,9vw,7rem);line-height:1">${l.native}</div>
            <h1 class="h1 mt-2" style="color:#fff">${l.name} <em style="font-style:italic;opacity:.85">— ${e(l.tagline)}</em></h1>
            <p class="lead mt-2" style="color:rgba(255,255,255,.88)">${e(l.description)}</p>
            <div class="row wrap mt-3"><a class="btn light" href="#/teachers?language=${code}">${I('users', 18)} ${R.plural(teachers.length, 'teacher')}</a><a class="btn" style="--bg:rgba(0,0,0,.18)" href="#/timetable?language=${code}">${I('calendar', 18)} Group timetable</a></div>
          </div>
          <div class="card" data-reveal style="--d:2;background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.2);color:#fff;backdrop-filter:blur(8px)">
            <div class="eyebrow plain" style="color:#fff;opacity:.8">First letters</div>
            <div class="row wrap mt-2" style="gap:8px">${l.letters.map((c) => `<span class="${l.fontClass}" style="width:52px;height:52px;display:grid;place-items:center;border-radius:14px;background:rgba(255,255,255,.16);font-size:1.7rem">${c}</span>`).join('')}</div>
            <div class="eyebrow plain mt-3" style="color:#fff;opacity:.8">First words</div>
            <div class="grid g-3 mt-2" style="gap:8px">${l.words.map(([w, tr, en]) => `<div style="background:rgba(255,255,255,.12);border-radius:14px;padding:12px"><div class="${l.fontClass}" style="font-size:1.5rem">${w}</div><div class="tiny" style="opacity:.85">${tr} · ${en}</div></div>`).join('')}</div>
          </div>
        </div>
      </div>
    </section>
    <section class="section"><div class="container">
      ${sectionHead(`${l.name} programme`, 'What children learn')}
      <div class="grid g-4">${R.LEVELS.map((lv, i) => `<div class="card hover" data-reveal style="--d:${i}"><span class="badge ${['', 'warm', 'hot', 'ink'][i]}">Level ${lv.n}</span><h3 class="h3 mt-2">${lv.name}</h3><div class="small muted">${lv.meaning}</div><p class="small mt-1 mb-0">${lv.text}</p></div>`).join('')}</div>
    </div></section>
    <section class="section bg-cream"><div class="container">
      ${sectionHead('Teachers', `${l.name} teachers`, '', `<a class="link-arrow" href="#/teachers?language=${code}">Filter & book ${I('arrowUR', 18)}</a>`)}
      <div class="grid g-3">${teachers.map((t, i) => R.teacherCard(t, { d: i })).join('')}</div>
      ${batches.length ? `<div class="mt-4" data-reveal><h3 class="h3">Group batches</h3><div class="grid g-3 mt-2">${batches.map((b) => batchCard(b)).join('')}</div></div>` : ''}
    </div></section>${ctaBand()}`;
    return { html };
  };

  // ======================================================================
  // TEACHERS LIST
  // ======================================================================
  R.pages.teachers = ({ query }) => {
    const f = { language: query.get('language') || '', q: query.get('q') || '', sort: query.get('sort') || 'recommended', maxPrice: Number(query.get('max')) || 0, age: query.get('age') || '' };
    const html = `<section class="section tight bg-ivory"><div class="container" data-reveal>
        <span class="eyebrow">Find a teacher</span><h1 class="h1 mt-1">Teachers who feel <em class="accent">like family</em></h1>
        <p class="lead mt-2">All times are shown in <b>${e(R.tzLabel(R.myTz()))}</b>. Tap a teacher to see their profile and open slots.</p></div></section>
      <section class="section" style="padding-top:32px"><div class="container">
        <div class="filters" data-reveal>
          <div class="search">${I('search', 18)}<input class="input sm" id="fq" placeholder="Search name, specialty, city…" value="${e(f.q)}"></div>
          <div class="seg" role="group" aria-label="Language">
            <button data-lang="" aria-pressed="${!f.language}">All</button>
            ${R.LANGUAGES.map((l) => `<button data-lang="${l.code}" aria-pressed="${f.language === l.code}"><span class="${l.fontClass}">${l.native}</span></button>`).join('')}
          </div>
          <select class="select sm" id="fage" style="width:auto"><option value="">All ages</option>${R.AGE_GROUPS.map((a) => `<option value="${a.key}" ${f.age === a.key ? 'selected' : ''}>${a.ages}</option>`).join('')}</select>
          <select class="select sm" id="fmax" style="width:auto"><option value="">Any price</option>${[22, 25, 28].map((p) => `<option value="${p}" ${f.maxPrice === p ? 'selected' : ''}>Up to $${p}/hr</option>`).join('')}</select>
          <select class="select sm" id="fsort" style="width:auto">${[['recommended', 'Recommended'], ['soonest', 'Soonest available'], ['price_low', 'Price: low to high'], ['price_high', 'Price: high to low'], ['experience', 'Most experienced']].map(([v, l]) => `<option value="${v}" ${f.sort === v ? 'selected' : ''}>${l}</option>`).join('')}</select>
        </div>
        <div id="tlist" class="mt-3"></div>
      </div></section>`;
    const mount = (root) => {
      const render = () => {
        const list = R.teachers({ ...f, maxPrice: f.maxPrice || null });
        R.$('#tlist', root).innerHTML = `<div class="small muted" style="margin-bottom:14px">${R.plural(list.length, 'teacher')} found</div>` +
          (list.length ? `<div class="grid g-3">${list.map((t, i) => R.teacherCard(t, { d: i % 3 })).join('')}</div>` : R.emptyState('search', 'No teachers match', 'Try another language or remove a filter.'));
        R.reveal(root);
        const p = new URLSearchParams(); Object.entries(f).forEach(([k, v]) => { if (v && !(k === 'sort' && v === 'recommended')) p.set(k === 'maxPrice' ? 'max' : k, v); });
        history.replaceState(null, '', `#/teachers${p.toString() ? `?${p}` : ''}`);
      };
      R.$$('[data-lang]', root).forEach((b) => b.addEventListener('click', () => { f.language = b.dataset.lang; R.$$('[data-lang]', root).forEach((x) => x.setAttribute('aria-pressed', x === b)); render(); }));
      R.$('#fq', root).addEventListener('input', (ev) => { f.q = ev.target.value; clearTimeout(f._t); f._t = setTimeout(render, 160); });
      R.$('#fsort', root).addEventListener('change', (ev) => { f.sort = ev.target.value; render(); });
      R.$('#fmax', root).addEventListener('change', (ev) => { f.maxPrice = Number(ev.target.value) || 0; render(); });
      R.$('#fage', root).addEventListener('change', (ev) => { f.age = ev.target.value; render(); });
      render();
    };
    return { html, mount };
  };

  // ======================================================================
  // TEACHER PROFILE + BOOKING
  // ======================================================================
  R.pages.teacher = ({ id }) => {
    const t = R.user(id);
    if (!t || t.role !== 'teacher') return R.pages.notFound();
    const st = R.teacherStats(id);
    const tz = R.myTz();
    const reviews = R.db.state.reviews.filter((r) => r.teacherId === id).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    const me = R.me();
    const placementUsed = me?.role === 'learner' && R.db.state.bookings.some((b) => b.learnerId === me.id && b.kind === 'placement' && b.status !== 'cancelled');
    const ageNames = Object.fromEntries(R.AGE_GROUPS.map((a) => [a.key, a.ages]));

    // weekly availability in the viewer's tz (for the overview grid)
    const weekBlocks = Array.from({ length: 7 }, () => []);
    for (const b of t.teacher.availability) {
      const p = R.localParts(new Date(), t.tz);
      const base = Date.UTC(p.y, p.m - 1, p.d); const wd = new Date(base).getUTCDay();
      const d = new Date(base + ((b.weekday - wd + 7) % 7) * 86400000);
      const s = R.zonedToUtc(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate(), b.start, t.tz).toISOString();
      const en = R.zonedToUtc(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate(), b.end, t.tz).toISOString();
      const vwd = new Date(Date.parse(R.dayKey(s, tz))).getUTCDay();
      weekBlocks[vwd].push(`${R.fTime(s, tz).replace(':00', '')}–${R.fTime(en, tz).replace(':00', '')}`);
    }

    const html = `<section class="profile-hero">
      <div class="container">
        <a href="#/teachers" class="small row muted" style="gap:6px">${I('arrowL', 16)} All teachers</a>
        <div class="profile-grid mt-2">
          <div>
            <div class="profile-head" data-reveal>
              ${R.avatar(t, 'xl')}
              <div><div class="row wrap" style="gap:8px">${t.teacher.languages.map(R.langChip).join('')}${t.teacher.calendar ? `<span class="chip solid">${I('shield', 14)} Verified</span>` : ''}${t.status !== 'approved' ? '<span class="chip hot">Pending approval</span>' : ''}</div>
                <h1 class="h1 mt-1">${e(t.name)}</h1>
                <p class="lead" style="margin:6px 0 0">${e(t.teacher.headline || 'Profile coming soon')}</p>
                <div class="row wrap small muted mt-1" style="gap:14px"><span class="row" style="gap:4px">${I('pin', 15)} ${e(t.city || 'India')}</span><span class="row" style="gap:4px">${I('globe', 15)} Speaks ${t.teacher.speaks.join(', ')}</span></div>
              </div>
            </div>
            <div class="stat-row" data-reveal>
              <div><b>${st.rating ? st.rating.toFixed(1) : '—'}</b><span>${R.plural(st.reviews, 'review')}</span></div>
              <div><b>${st.lessons.toLocaleString()}</b><span>Lessons</span></div>
              <div><b>${t.teacher.years}</b><span>Years teaching</span></div>
              <div><b>${R.money(t.teacher.rate)}</b><span>Per hour</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="section" style="padding-top:40px"><div class="container profile-grid">
      <div class="stack" style="--gap:24px">
        <div class="card" data-reveal><h2 class="h3">About me</h2><p class="mt-2" style="color:var(--ink-2)">${e(t.teacher.bio || 'This teacher is still writing their profile.')}</p>
          ${t.teacher.specialties.length ? `<div class="row wrap mt-2">${t.teacher.specialties.map((s) => `<span class="chip">${I('sparkle', 12)} ${e(s)}</span>`).join('')}</div>` : ''}</div>
        <div class="grid g-2" style="margin-top:20px">
          <div class="card" data-reveal><h3 class="h4 row" style="gap:8px">${I('cap', 20)} Qualifications</h3>${t.teacher.quals.map((q) => `<div class="qual"><span class="verified">${I('check', 18)}</span><span class="small">${e(q)}</span></div>`).join('') || '<p class="small muted">Not added yet.</p>'}</div>
          <div class="card" data-reveal style="--d:1"><h3 class="h4 row" style="gap:8px">${I('users', 20)} Teaches</h3><div class="stack mt-2">${t.teacher.ages.map((a) => `<div class="row small"><span class="badge">${R.AGE_GROUPS.find((g) => g.key === a)?.name || a}</span> ${ageNames[a] || a}</div>`).join('') || '<p class="small muted">Not set.</p>'}</div></div>
        </div>
        <div class="card" data-reveal style="margin-top:20px">
          <div class="card-title"><h3 class="h4 row" style="gap:8px">${I('calendar', 20)} Weekly availability</h3><span class="tz-pill">${I('globe', 14)} ${e(R.tzLabel(tz))}</span></div>
          <div class="week-grid">${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d, i) => `<div class="col"><div class="wd">${d}</div>${weekBlocks[i].map((x) => `<div class="blk">${x}</div>`).join('') || '<div class="blk" style="background:var(--ivory);color:var(--faint)">—</div>'}</div>`).join('')}</div>
          <p class="tiny muted mt-2">Teacher is in India (${R.tzAbbr(t.tz)}). Times above are already converted for you.</p>
        </div>
        <div class="card" data-reveal style="margin-top:20px">
          <div class="card-title"><h3 class="h4 row" style="gap:8px">${I('star', 20)} Parent reviews</h3>${R.stars(st.rating, st.reviews)}</div>
          ${reviews.length ? reviews.slice(0, 6).map((r) => { const u = R.user(r.learnerId); return `<div class="review"><div class="row between"><div class="row">${R.avatar(u, 'sm')}<b class="small">${e(u.name.split(' ')[0])} ${e(u.name.split(' ')[1]?.[0] || '')}.</b></div><span class="row" style="gap:1px;color:var(--marigold)">${I('star', 14).repeat(r.rating)}</span></div><p class="small mb-0" style="margin:10px 0 0;color:var(--ink-2)">${e(r.comment)}</p><div class="tiny muted mt-1">${R.relative(r.createdAt)}</div></div>`; }).join('') : '<p class="small muted">No reviews yet.</p>'}
        </div>
      </div>
      <aside class="sticky" data-reveal>
        <div class="card booking-card" id="booker">
          <div class="bc-head"><div class="row between"><div><div class="tiny" style="opacity:.7;letter-spacing:.14em;text-transform:uppercase;font-weight:700">Book a class</div><div class="h3" style="color:var(--ivory)">${R.money(t.teacher.rate)}<span class="small" style="opacity:.7;font-family:var(--font-ui)"> / 60 min</span></div></div>${R.avatar(t)}</div></div>
          <div class="bc-body">
            <div class="seg block" role="group" aria-label="Class type">
              <button data-kind="class" aria-pressed="true">${I('video', 16)} 60-min class</button>
              <button data-kind="placement" aria-pressed="false" ${placementUsed ? 'disabled title="Already used"' : ''}>${I('sparkle', 16)} Free 30-min</button>
            </div>
            <div class="row between mt-3"><span class="label">Choose a day</span><span class="tz-pill">${I('globe', 14)} ${R.tzAbbr(tz)}</span></div>
            <div class="days mt-1" id="days"></div>
            <div class="label mt-2" id="slotsLabel">Available times</div>
            <div class="slots mt-1" id="slots"></div>
            <button class="btn hot block lg mt-3" id="bookBtn" disabled>Select a time</button>
            <p class="tiny muted center mt-1">Free cancellation up to 12 hours before class.</p>
          </div>
        </div>
        <div class="card ivory mt-2 small row" style="gap:12px">${I('meet', 26)}<span>Classes run on <b>Google Meet</b>. A link is created automatically and emailed to you and the teacher.</span></div>
      </aside>
    </div></section>`;

    const mount = (root) => {
      const state = { kind: 'class', day: null, slot: null };
      const render = () => {
        const dur = state.kind === 'placement' ? 30 : 60;
        const slots = R.slots(id, dur, 21);
        const byDay = slots.reduce((m, s) => { const k = R.dayKey(s, tz); (m[k] = m[k] || []).push(s); return m; }, {});
        const days = [];
        for (let i = 0; i < 21; i++) { const iso = new Date(Date.now() + i * 86400000).toISOString(); days.push({ key: R.dayKey(iso, tz), iso }); }
        if (!state.day || !byDay[state.day]) state.day = days.find((d) => byDay[d.key])?.key || days[0].key;
        R.$('#days', root).innerHTML = days.map((d) => { const n = (byDay[d.key] || []).length; return `<button class="day" data-day="${d.key}" aria-pressed="${state.day === d.key}" ${n ? '' : 'disabled'}><div class="dw">${R.fmt(d.iso, tz, { weekday: 'short' })}</div><div class="dn">${R.fmt(d.iso, tz, { day: 'numeric' })}</div><div class="dc">${n ? `${n} free` : '—'}</div></button>`; }).join('');
        const list = byDay[state.day] || [];
        R.$('#slotsLabel', root).textContent = list.length ? `${R.fDayLong(list[0], tz)}` : 'No times on this day';
        R.$('#slots', root).innerHTML = list.map((s, i) => `<button class="slot" style="animation-delay:${i * 25}ms" data-slot="${s}" aria-pressed="${state.slot === s}">${R.fTime(s, tz)}</button>`).join('') || '<p class="small muted" style="grid-column:1/-1">Try another day.</p>';
        const btn = R.$('#bookBtn', root);
        btn.disabled = !state.slot;
        btn.innerHTML = state.slot ? `Book ${R.fDay(state.slot, tz)} · ${R.fTime(state.slot, tz)} ${I('arrow', 18, 'i-arrow')}` : 'Select a time';
        R.$$('[data-day]', root).forEach((b) => b.addEventListener('click', () => { state.day = b.dataset.day; state.slot = null; render(); }));
        R.$$('[data-slot]', root).forEach((b) => b.addEventListener('click', () => { state.slot = b.dataset.slot; render(); }));
      };
      R.$$('[data-kind]', root).forEach((b) => b.addEventListener('click', () => {
        state.kind = b.dataset.kind; state.slot = null;
        R.$$('[data-kind]', root).forEach((x) => x.setAttribute('aria-pressed', x === b)); render();
      }));
      R.$('#bookBtn', root).addEventListener('click', () => R.startBooking(t, state.slot, state.kind, render));
      render();
    };
    return { html, mount };
  };

  // Booking flow: auth gate → confirm → simulated Google Meet + emails → success
  R.startBooking = (t, slot, kind, rerender) => {
    const me = R.me();
    if (!me) {
      R.modal(`<div class="center"><span class="icon-tile lg" style="margin:0 auto">${I('lock', 26)}</span><h2 class="h3 mt-2">Sign in to book</h2>
        <p class="small muted">Create a free account or sign in — it takes under a minute.</p>
        <div class="stack mt-3"><button class="btn block" data-action="demo-as" data-uid="u1" data-stay="1">${I('users', 18)} Continue as demo parent (Priya)</button>
        <a class="btn ghost block" href="#/register?next=${encodeURIComponent(location.hash)}" data-close>Create an account</a><a class="btn ghost block" href="#/signin?next=${encodeURIComponent(location.hash)}" data-close>Sign in</a></div></div>`);
      return;
    }
    if (me.role !== 'learner') { R.toast('Teacher and admin accounts can’t book. Switch to the demo parent from the Demo menu.', 'info'); return; }
    const tz = me.tz; const dur = kind === 'placement' ? 30 : 60;
    const langs = t.teacher.languages;
    const forWho = me.learner.learnerType === 'child' && me.learner.childName ? me.learner.childName : me.name;
    R.modal(`<span class="eyebrow">Confirm booking</span><h2 class="h3 mt-1">${kind === 'placement' ? 'Free placement class' : `${dur}-minute class`} with ${e(t.name)}</h2>
      <div class="card ivory mt-2 stack small">
        <div class="row">${I('calendar', 18)} <b>${R.fDayLong(slot, tz)}</b></div>
        <div class="row">${I('clock', 18)} ${R.fTime(slot, tz)} – ${R.fTime(new Date(Date.parse(slot) + dur * 60000).toISOString(), tz)} <span class="muted">(${e(R.tzLabel(tz))})</span></div>
        <div class="row">${I('user', 18)} For <b>${e(forWho)}</b></div>
        <div class="row">${I('meet', 18)} Google Meet link created automatically</div>
        <div class="row">${I('wallet', 18)} ${kind === 'placement' ? '<b>Free</b>' : `<b>${R.money(t.teacher.rate)}</b> <span class="muted">· added to this month’s invoice</span>`}</div>
      </div>
      <form id="bookForm" class="stack mt-3">
        ${langs.length > 1 ? `<div class="field"><label>Language</label><select class="select" name="language">${langs.map((c) => `<option value="${c}">${R.lang(c).name}</option>`).join('')}</select></div>` : `<input type="hidden" name="language" value="${langs[0]}">`}
        <div class="field"><label>Anything the teacher should know? <span class="muted" style="font-weight:500">(optional)</span></label><textarea class="textarea" name="notes" style="min-height:80px" placeholder="E.g. Aarav understands Bengali but is shy to speak."></textarea></div>
        <button class="btn hot block lg" type="submit">Confirm & send invites ${I('arrow', 18, 'i-arrow')}</button>
      </form>`, {
      onMount: (m) => R.$('#bookForm', m).addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const d = R.formData(ev.target);
        let b;
        try { b = R.api.book({ teacherId: t.id, start: slot, kind, language: d.language, notes: d.notes }); }
        catch (err) { R.toast(err.message, 'alert'); return; }
        // Simulated provisioning steps
        const steps = ['Reserving the time slot', 'Creating the Google Meet link', `Emailing the invite to you and ${t.name.split(' ')[0]}`];
        m.innerHTML = `<div class="stack" style="padding:8px 4px">${steps.map((s, i) => `<div class="row" id="st${i}" style="opacity:.35;transition:opacity .3s"><span class="icon-tile" style="width:36px;height:36px;border-radius:50%">${I('clock', 18)}</span><b class="small">${s}…</b></div>`).join('')}</div>`;
        for (let i = 0; i < steps.length; i++) {
          const row = R.$(`#st${i}`, m); row.style.opacity = 1;
          await new Promise((r) => setTimeout(r, 520));
          R.$('.icon-tile', row).innerHTML = I('check', 18); R.$('.icon-tile', row).style.background = 'var(--emerald)'; R.$('.icon-tile', row).style.color = '#fff';
        }
        await new Promise((r) => setTimeout(r, 250));
        R.confetti();
        m.innerHTML = `<button class="icon-btn close" data-close aria-label="Close">${I('x', 20)}</button><div class="center">
          <svg class="success-check" viewBox="0 0 88 88"><circle cx="44" cy="44" r="40"/><path d="M28 45l11 11 22-24"/></svg>
          <h2 class="h2">You’re booked!</h2>
          <p class="muted">${R.fDayLong(b.start, tz)} · ${R.fTime(b.start, tz)} (${R.tzAbbr(tz, b.start)})</p>
          <div class="card ivory mt-3 row between" style="text-align:left"><div class="row">${I('meet', 28)}<div><b class="small">Google Meet</b><div class="tiny muted">meet.google.com/${b.meetCode}</div></div></div><button class="btn xs ghost" data-action="copy" data-text="${R.meetUrl(b)}">${I('link', 14)} Copy</button></div>
          <p class="small muted mt-2">Invites were sent to <b>${e(me.email)}</b> and <b>${e(t.email)}</b>.</p>
          <div class="row mt-3" style="justify-content:center;flex-wrap:wrap"><a class="btn" href="#/learn/inbox" data-close>${I('mail', 18)} View invite email</a><a class="btn ghost" href="#/learn/classes" data-close>My classes</a></div></div>`;
        rerender?.();
        R.refreshChrome?.();
      }),
    });
  };

  // ======================================================================
  // PROGRAMMES
  // ======================================================================
  R.pages.programs = () => ({
    html: `<section class="section tight bg-ivory"><div class="container" data-reveal>
      <span class="eyebrow">Programmes</span><h1 class="h1 mt-1">Language, culture <em class="accent">and identity</em></h1>
      <p class="lead mt-2">Separate Hindi, Bengali and Assamese programmes. Four levels. Monthly assessments. An annual Heritage Certificate.</p></div></section>
    <section class="section"><div class="container">
      ${sectionHead('The path', 'Four levels to confident speaking')}
      <div class="grid g-4">${R.LEVELS.map((lv, i) => `<div class="card hover" data-reveal style="--d:${i}"><div class="row between"><span class="h1" style="color:${['var(--emerald)', '#D98E1C', 'var(--vermilion)', 'var(--ink)'][i]}">0${lv.n}</span>${i === 3 ? `<span class="icon-tile warm">${I('award', 22)}</span>` : ''}</div><h3 class="h3 mt-2">${lv.name} <span class="small muted" style="font-family:var(--font-ui)">· ${lv.meaning}</span></h3><p class="small muted">${lv.text}</p><div class="progress mt-2"><i data-w="${(i + 1) * 25}%"></i></div><div class="tiny muted mt-1">${R.CLASSES_PER_LEVEL} classes · certificate on completion</div></div>`).join('')}</div>
    </div></section>
    <section class="section bg-cream"><div class="container">
      ${sectionHead('Signature features', 'What makes Rootora different')}
      <div class="grid g-3">${R.FEATURES.map((f, i) => `<div class="card hover feature" data-reveal style="--d:${i}"><span class="icon-tile ${i % 2 ? 'hot' : ''}">${I(f.icon, 22)}</span><h3 class="h3">${f.title}</h3><p>${f.text}</p></div>`).join('')}</div>
    </div></section>
    <section class="section"><div class="container grid g-2" style="gap:40px;align-items:center">
      <div data-reveal><span class="eyebrow">Monthly assessment</span><h2 class="h2 mt-1">Four skills, measured <em class="accent">every month</em></h2>
        <p class="lead mt-2">Teachers score reading, writing, listening and speaking out of 10 and add a short note. Parents see the trend in their dashboard.</p>
        <div class="row wrap mt-3">${R.SKILLS.map(([, l, c]) => `<span class="chip dot" style="--c:${c}">${l}</span>`).join('')}</div></div>
      <div class="card" data-reveal style="--d:1">${R.skillChart(R.db.state.assessments.filter((a) => a.learnerId === 'u1' && a.language === 'bn').sort((a, b) => a.createdAt.localeCompare(b.createdAt)), R.myTz())}<p class="tiny muted mt-1">Sample report for a Level 1 Bengali learner.</p></div>
    </div></section>
    <section class="section bg-ivory"><div class="container">
      ${sectionHead('Age groups', 'Classes designed for each stage')}
      <div class="grid g-4">${R.AGE_GROUPS.map((a, i) => `<div class="card" data-reveal style="--d:${i}"><span class="icon-tile">${I(a.icon, 22)}</span><h3 class="h3 mt-2">${a.name}</h3><div class="small muted">${a.ages}</div><p class="small">${a.text}</p><a class="link-arrow small" href="#/teachers?age=${encodeURIComponent(a.key)}">Teachers ${I('arrowUR', 16)}</a></div>`).join('')}</div>
    </div></section>
    <section class="section"><div class="container">
      ${sectionHead('Festival & culture sessions', 'Bihu, Durga Puja, Eid, Diwali — and more')}
      <div class="grid g-4">${R.FESTIVALS.map((f, i) => `<div class="fest" data-reveal style="--d:${i}"><div class="art" style="color:var(--vermilion)">${I(f.icon, 30)}</div><div><b>${f.name}</b><p class="small muted mb-0" style="margin:4px 0 0">${f.text}</p></div></div>`).join('')}</div>
    </div></section>${ctaBand()}`,
    mount: (root) => R.mountCharts(root),
  });

  // ======================================================================
  // GLOBAL TIMETABLE (group batches in the viewer's time zone)
  // ======================================================================
  function nextOccurrence(b) {
    const p = R.localParts(new Date(), 'Asia/Kolkata');
    const base = Date.UTC(p.y, p.m - 1, p.d); const wd = new Date(base).getUTCDay();
    let d = new Date(base + ((b.weekday - wd + 7) % 7) * 86400000);
    let s = R.zonedToUtc(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate(), b.start, 'Asia/Kolkata');
    if (s.getTime() < Date.now()) { d = new Date(d.getTime() + 7 * 86400000); s = R.zonedToUtc(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate(), b.start, 'Asia/Kolkata'); }
    return s.toISOString();
  }
  function batchCard(b) {
    const tz = R.myTz(); const s = nextOccurrence(b); const l = R.lang(b.language); const t = R.user(b.teacherId);
    return `<div class="card hover" style="border-left:4px solid ${l.color}"><div class="row between"><span class="chip dot" style="--c:${l.color}">${l.name}</span><span class="badge ${b.enrolled >= b.seats ? 'gray' : ''}">${b.enrolled >= b.seats ? 'Full' : `${b.seats - b.enrolled} seats left`}</span></div>
      <h4 class="h4 mt-2">${e(b.title)}</h4><div class="small muted">Ages ${b.ages} · with ${e(t.name)}</div>
      <div class="row mt-2 small">${I('clock', 16)} Every ${R.fmt(s, tz, { weekday: 'long' })}, ${R.fTime(s, tz)} ${R.tzAbbr(tz, s)}</div></div>`;
  }
  R.pages.timetable = ({ query }) => {
    let lang = query.get('language') || '';
    const html = `<section class="section tight bg-ivory"><div class="container" data-reveal>
      <span class="eyebrow">Global timetable</span><h1 class="h1 mt-1">Group classes <em class="accent">in your time zone</em></h1>
      <p class="lead mt-2">Teachers are in India; families are everywhere. Every batch below is converted to the time zone you choose.</p></div></section>
      <section class="section" style="padding-top:32px"><div class="container">
        <div class="filters" data-reveal>
          <span class="row small" style="gap:6px;font-weight:700">${I('globe', 18)} Show times in</span>
          <div style="min-width:240px">${R.tzSelect(R.myTz(), 'id="ttz"')}</div>
          <div class="seg" role="group" aria-label="Language" style="margin-left:auto"><button data-lang="" aria-pressed="${!lang}">All</button>${R.LANGUAGES.map((l) => `<button data-lang="${l.code}" aria-pressed="${lang === l.code}">${l.name}</button>`).join('')}</div>
        </div>
        <div id="tt" class="tt mt-3"></div>
        <div class="card ivory mt-3 row between wrap" data-reveal><div class="row">${I('info', 20)}<span class="small">Group batches have up to 8 children. Need a different time? Private 1:1 classes are bookable with any teacher.</span></div><a class="btn sm" href="#/pricing">Group pricing</a></div>
      </div></section>`;
    const mount = (root) => {
      const render = () => {
        const tz = R.myTz();
        const days = Array.from({ length: 7 }, (_, i) => new Date(Date.now() + i * 86400000).toISOString());
        const list = R.db.state.batches.filter((b) => !lang || b.language === lang).map((b) => ({ b, s: nextOccurrence(b) }));
        R.$('#tt', root).innerHTML = days.map((d) => {
          const k = R.dayKey(d, tz);
          const items = list.filter((x) => R.dayKey(x.s, tz) === k).sort((a, b) => a.s.localeCompare(b.s));
          return `<div class="tday"><h5>${R.fmt(d, tz, { weekday: 'short', month: 'short', day: 'numeric' })}</h5>${items.map(({ b, s }) => { const l = R.lang(b.language); return `<div class="batch" style="--c:${l.color}"><b>${R.fTime(s, tz)}</b>${e(b.title)}<div class="tiny muted">Ages ${b.ages} · ${b.seats - b.enrolled > 0 ? `${b.seats - b.enrolled} seats` : 'Full'}</div></div>`; }).join('') || '<div class="tiny muted">No batches</div>'}</div>`;
        }).join('');
      };
      R.$('#ttz', root).addEventListener('change', (ev) => { R.api.setVisitorTz(ev.target.value); render(); R.toast(`Times now shown in ${R.tzLabel(ev.target.value)}`, 'globe'); });
      R.$$('[data-lang]', root).forEach((b) => b.addEventListener('click', () => { lang = b.dataset.lang; R.$$('[data-lang]', root).forEach((x) => x.setAttribute('aria-pressed', x === b)); render(); }));
      render();
    };
    return { html, mount };
  };

  // ======================================================================
  // PRICING
  // ======================================================================
  R.pages.pricing = () => {
    const P = R.PRICING;
    const html = `<section class="section tight bg-ivory"><div class="container center" data-reveal>
      <span class="eyebrow">Pricing</span><h1 class="h1 mt-1">Simple monthly plans</h1><p class="lead mt-2" style="margin-inline:auto">Prices in US dollars. Cancel or switch plans anytime. Placement class is always free.</p>
      <div class="seg mt-3" role="group"><button data-plan="group" aria-pressed="true">${I('users', 16)} Group learning</button><button data-plan="private" aria-pressed="false">${I('user', 16)} Private learning</button></div></div></section>
    <section class="section" style="padding-top:48px"><div class="container">
      <div id="pg" class="grid g-3">${P.group.map((p, i) => `<div class="card price-card ${p.featured ? 'featured' : ''}" data-reveal style="--d:${i}">${p.featured ? '<span class="badge warm ribbon">Most popular</span>' : ''}
        <div class="h3">${p.name}</div><div class="amt">$${p.fee}<small> / month</small></div><div class="small ${p.featured ? 'muted' : 'muted'}">${p.classes} monthly classes · small groups</div>
        <ul>${p.features.map((f) => `<li>${I('check', 18)} ${f}</li>`).join('')}</ul>
        <a class="btn ${p.featured ? 'hot' : 'ghost'} block mt-2" style="${p.featured ? '' : ''}" href="#/register">Start with a free class</a></div>`).join('')}</div>
      <div id="pp" class="grid g-3" hidden>${P.private.map((p, i) => `<div class="card price-card ${i === 1 ? 'featured' : ''}">${i === 1 ? '<span class="badge warm ribbon">Best value</span>' : ''}
        <div class="h3">${p.name}</div><div class="amt">$${p.fee}<small> / month</small></div><div class="small muted">${p.classes} · one-to-one</div>
        <ul><li>${I('check', 18)} Choose any teacher</li><li>${I('check', 18)} Book times that suit you</li><li>${I('check', 18)} Monthly assessment report</li><li>${I('check', 18)} ≈ $${Math.round(p.fee / parseInt(p.classes))} per class</li></ul>
        <a class="btn ${i === 1 ? 'hot' : 'ghost'} block mt-2" href="#/teachers">Choose a teacher</a></div>`).join('')}</div>
      <div class="grid g-2 mt-4">${P.extras.map((x, i) => `<div class="card ivory row between" data-reveal style="--d:${i}"><div class="row"><span class="icon-tile">${I(i ? 'mic' : 'target', 22)}</span><div><b>${x.name}</b><div class="small muted">${x.text}</div></div></div><span class="h3">${x.fee}</span></div>`).join('')}</div>
      <div class="mt-6" data-reveal><h2 class="h3">Questions parents ask</h2>
        ${[['How long is a class?', 'Group and private classes are 60 minutes. The free placement class is 30 minutes.'],
           ['What time zone are classes in?', 'Yours. Every time on the site is converted to your local time zone automatically.'],
           ['What do we need?', 'A laptop or tablet with a camera. Classes run on Google Meet — no app download needed on a computer.'],
           ['Can we switch teacher?', 'Yes, anytime. Book your next class with any teacher from the Teachers page.']]
          .map(([q, a]) => `<details class="card flat mt-2"><summary class="h4" style="cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center">${q}${I('plus', 18)}</summary><p class="muted mb-0">${a}</p></details>`).join('')}
      </div>
    </div></section>${ctaBand()}`;
    const mount = (root) => R.$$('[data-plan]', root).forEach((b) => b.addEventListener('click', () => {
      R.$$('[data-plan]', root).forEach((x) => x.setAttribute('aria-pressed', x === b));
      R.$('#pg', root).hidden = b.dataset.plan !== 'group'; R.$('#pp', root).hidden = b.dataset.plan !== 'private';
    }));
    return { html, mount };
  };

  // ======================================================================
  // ABOUT
  // ======================================================================
  R.pages.about = () => {
    const L = R.LEADERSHIP;
    const html = `<section class="section bg-ivory" style="overflow:hidden"><div class="container grid g-2" style="align-items:center;gap:48px">
      <div data-reveal><span class="eyebrow">About Rootora</span><h1 class="h1 mt-1">Distance cannot <em class="accent">disconnect heritage.</em></h1>
        <p class="lead mt-2">Rootora was started for families who moved across the world but never want their children to lose the language of home. We bring teachers from Assam, Bengal and the Hindi heartland straight to your living room.</p></div>
      <div style="position:relative;height:340px" data-reveal>${R.orbitSvg()}
        <div class="sphere" style="--s:150px;left:12%;top:16%"><span class="hi">घर</span></div>
        <div class="sphere em" style="--s:120px;right:10%;top:40%;animation-delay:-3s"><span class="bn">বাড়ি</span></div>
        <div class="sphere gold" style="--s:90px;left:38%;bottom:4%;animation-delay:-1s"><span class="as">ঘৰ</span></div></div>
    </div></section>
    <section class="section"><div class="container">
      ${sectionHead('Leadership', 'The people behind Rootora')}
      <div class="org" data-reveal>
        <div class="org-node"><span class="badge">${L.founder.role}</span><div class="h3 mt-1">${L.founder.name}</div><p class="small muted mb-0">${L.founder.text}</p></div>
        <div class="org-line"></div>
        <div class="org-node"><span class="badge warm">${L.cofounder.role}</span><div class="h3 mt-1">${L.cofounder.name}</div><p class="small muted mb-0">${L.cofounder.text}</p></div>
        <div class="org-line"></div>
        <div class="org-row">${L.teams.map((t) => `<div class="card center"><span class="icon-tile" style="margin:0 auto">${I(t.icon, 22)}</span><div class="h4 mt-2">${t.name}</div><div class="small" style="font-weight:600">${t.who}</div><p class="tiny muted mb-0">${t.text}</p></div>`).join('')}</div>
      </div>
    </div></section>
    <section class="section bg-cream"><div class="container">
      ${sectionHead('What we believe', 'Our promise to families')}
      <div class="grid g-3">${[['heart', 'Warmth first', 'Children learn when they feel safe and seen. Every class starts with a smile and a story.'], ['shield', 'Safe & verified', 'Teachers are interviewed, background-checked and trained to teach children online.'], ['target', 'Real progress', 'Monthly 4-skill assessments and clear reports — so parents always know where things stand.']]
        .map(([ic, t, p], i) => `<div class="card" data-reveal style="--d:${i}"><span class="icon-tile ${i === 1 ? 'hot' : ''}">${I(ic, 22)}</span><h3 class="h3 mt-2">${t}</h3><p class="muted small">${p}</p></div>`).join('')}</div>
    </div></section>${ctaBand()}`;
    return { html };
  };

  // ======================================================================
  // CONTACT
  // ======================================================================
  R.pages.contact = () => {
    const me = R.me();
    const html = `<section class="section bg-ivory"><div class="container grid g-2" style="gap:48px">
      <div data-reveal><span class="eyebrow">Contact & support</span><h1 class="h1 mt-1">We’re here, <em class="accent">in every time zone.</em></h1>
        <p class="lead mt-2">Questions about levels, batches, teachers or fees? Write to us — we reply within one working day.</p>
        <div class="stack mt-4">
          ${[['mail', 'Email', 'hello@rootora.academy'], ['message', 'WhatsApp', '+1 (555) 010-2024 · demo number'], ['clock', 'Support hours', 'Mon–Sat · 8am–8pm US Eastern']].map(([ic, t, v]) => `<div class="row"><span class="icon-tile">${I(ic, 20)}</span><div><div class="tiny muted" style="font-weight:700;letter-spacing:.1em;text-transform:uppercase">${t}</div><b>${v}</b></div></div>`).join('')}
        </div></div>
      <form class="card" id="contactForm" data-reveal style="--d:1">
        <div class="form-grid">
          <div class="field"><label for="cn">Your name</label><input class="input" id="cn" name="name" required value="${e(me?.name || '')}"></div>
          <div class="field"><label for="ce">Email</label><input class="input" id="ce" name="email" type="email" required value="${e(me?.email || '')}"></div>
          <div class="field full"><label for="ct">Topic</label><select class="select" id="ct" name="topic">${['Admissions', 'Group batches', 'Private classes', 'Fees & billing', 'Teaching', 'Technical help'].map((x) => `<option>${x}</option>`).join('')}</select></div>
          <div class="field full"><label for="cm">Message</label><textarea class="textarea" id="cm" name="message" required minlength="5" placeholder="Tell us about your child and what you’re looking for."></textarea></div>
        </div>
        <button class="btn hot lg block mt-3" type="submit">Send message ${I('arrow', 18, 'i-arrow')}</button>
      </form>
    </div></section>`;
    const mount = (root) => R.$('#contactForm', root).addEventListener('submit', (ev) => {
      ev.preventDefault();
      R.api.contact(R.formData(ev.target));
      ev.target.innerHTML = `<div class="center" style="padding:30px 0"><svg class="success-check" viewBox="0 0 88 88"><circle cx="44" cy="44" r="40"/><path d="M28 45l11 11 22-24"/></svg><h2 class="h3">Message sent</h2><p class="muted">Thank you! The academy team will reply by email. (Demo: you can see it in the Admin → Messages view.)</p></div>`;
    });
    return { html, mount };
  };

  R.pages.notFound = () => ({ html: `<section class="section"><div class="container center">${R.emptyState('compass', 'Page not found', 'This page doesn’t exist in the demo.', '<a class="btn" href="#/">Back home</a>')}</div></section>` });
})(window.R);
