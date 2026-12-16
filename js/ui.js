/* Rootora v2 — layout & components */
(function (R) {
  'use strict';
  const e = R.esc, I = R.icon;

  // ---------- Artwork (drawn in SVG, recolours with the page accent) ----------
  let n = 0;
  const uid = () => `a${++n}`;
  const LANG_ACCENT = { hi: '#B9674B', as: '#A9853F', bn: '#3E5C8A' };
  R.langAccent = (code) => LANG_ACCENT[code] || '#B9674B';
  const star4 = (x, y, s, fill) => `<path transform="translate(${x} ${y}) scale(${s})" fill="${fill}" d="M0-12C.6-3.6 3.6-.6 12 0 3.6.6.6 3.6 0 12-.6 3.6-3.6.6-12 0-3.6-.6-.6-3.6 0-12z"/>`;

  /** Hero: glossy black sphere with a native letter, wrapped in flowing accent ribbons. */
  R.heroArt = (letter = 'अ', cls = 'hi') => {
    const k = uid();
    return `<svg viewBox="0 0 640 640" aria-hidden="true">
      <defs>
        <radialGradient id="${k}s" cx=".36" cy=".3" r=".78"><stop offset="0" stop-color="#6a6a6a"/><stop offset=".42" stop-color="#1d1d1d"/><stop offset="1" stop-color="#030303"/></radialGradient>
        <radialGradient id="${k}r" cx=".78" cy=".82" r=".55"><stop offset="0" style="stop-color:var(--accent)" stop-opacity=".95"/><stop offset="1" style="stop-color:var(--accent)" stop-opacity="0"/></radialGradient>
        <linearGradient id="${k}b" x1="0" x2="1"><stop offset="0" style="stop-color:var(--accent)" stop-opacity="0"/><stop offset=".45" style="stop-color:var(--accent)"/><stop offset=".62" stop-color="#FFD9C7"/><stop offset="1" style="stop-color:var(--accent)" stop-opacity="0"/></linearGradient>
        <linearGradient id="${k}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".5" style="stop-color:var(--accent)"/><stop offset="1" style="stop-color:var(--accent-2)"/></linearGradient>
        <filter id="${k}f" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>
        <filter id="${k}f2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.5"/></filter>
      </defs>
      <g class="spin-slow"><circle cx="320" cy="320" r="292" fill="none" stroke="#111" stroke-opacity=".12"/><circle cx="320" cy="28" r="4" fill="#111"/></g>
      <path class="flow" d="M10 440 C 170 300, 390 560, 640 330" fill="none" stroke="url(#${k}b)" stroke-width="46" filter="url(#${k}f)" opacity=".75"/>
      <path class="flow" d="M30 210 C 200 120, 470 380, 630 250" fill="none" stroke="url(#${k}b)" stroke-width="22" filter="url(#${k}f)" opacity=".55" style="animation-duration:8s"/>
      <g class="bob">
        <ellipse cx="330" cy="560" rx="150" ry="18" fill="#000" opacity=".18" filter="url(#${k}f)"/>
        <circle cx="320" cy="320" r="178" fill="url(#${k}s)"/>
        <circle cx="320" cy="320" r="178" fill="url(#${k}r)"/>
        <ellipse cx="262" cy="232" rx="70" ry="38" transform="rotate(-28 262 232)" fill="#fff" opacity=".22" filter="url(#${k}f)"/>
        <text x="320" y="330" text-anchor="middle" dominant-baseline="central" class="${cls}" font-size="210" fill="url(#${k}g)">${letter}</text>
      </g>
      <path class="flow" d="M40 300 C 220 210, 400 470, 620 440" fill="none" stroke="url(#${k}b)" stroke-width="12" stroke-linecap="round" style="animation-duration:5s"/>
      <path d="M60 330 C 240 250, 400 490, 610 470" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2" filter="url(#${k}f2)"/>
      <circle cx="540" cy="520" r="26" style="fill:var(--accent)" class="bob"/>
      ${star4(560, 110, 1.4, '#111')}${star4(88, 560, 1, 'var(--accent)')}${star4(112, 120, .7, '#111')}
    </svg>`;
  };

  /** Glossy black torus with accent glow — used for process, auth and next-class cards. */
  R.knot = ({ cls = 'knot-svg' } = {}) => {
    const k = uid();
    return `<svg class="${cls}" viewBox="0 0 600 420" aria-hidden="true">
      <defs>
        <linearGradient id="${k}t" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a4a4a"/><stop offset=".35" stop-color="#0c0c0c"/><stop offset=".7" stop-color="#262626"/><stop offset="1" stop-color="#050505"/></linearGradient>
        <linearGradient id="${k}b" x1="0" x2="1"><stop offset="0" style="stop-color:var(--accent)" stop-opacity="0"/><stop offset=".5" style="stop-color:var(--accent)"/><stop offset=".65" stop-color="#FFD9C7"/><stop offset="1" style="stop-color:var(--accent)" stop-opacity="0"/></linearGradient>
        <filter id="${k}f" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="8"/></filter>
        <filter id="${k}f2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2"/></filter>
      </defs>
      <ellipse class="flow" cx="300" cy="215" rx="270" ry="92" transform="rotate(-12 300 215)" fill="none" stroke="url(#${k}b)" stroke-width="26" filter="url(#${k}f)" opacity=".8"/>
      <g class="bob">
        <ellipse cx="300" cy="210" rx="170" ry="104" transform="rotate(-18 300 210)" fill="none" stroke="url(#${k}t)" stroke-width="62"/>
        <ellipse cx="300" cy="210" rx="196" ry="128" transform="rotate(-18 300 210)" fill="none" style="stroke:var(--accent)" stroke-width="7" stroke-dasharray="260 700" stroke-dashoffset="-380" filter="url(#${k}f2)" opacity=".95"/>
        <ellipse cx="300" cy="210" rx="146" ry="80" transform="rotate(-18 300 210)" fill="none" style="stroke:var(--accent)" stroke-width="5" stroke-dasharray="160 700" stroke-dashoffset="-40" filter="url(#${k}f2)" opacity=".8"/>
        <ellipse cx="300" cy="210" rx="180" ry="114" transform="rotate(-18 300 210)" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-dasharray="120 900" stroke-dashoffset="-560" opacity=".55" filter="url(#${k}f2)"/>
      </g>
      <path class="flow" d="M20 300 C 160 380, 420 120, 590 170" fill="none" stroke="url(#${k}b)" stroke-width="8" stroke-linecap="round"/>
      ${star4(46, 130, 1.1, 'currentColor')}${star4(560, 330, .8, 'var(--accent)')}
    </svg>`;
  };

  /** About image: architecture planes, accent sun, parent and child walking together. */
  R.familyArt = () => {
    const k = uid();
    const people = `<circle cx="402" cy="236" r="10.5"/><path d="M391 250q11-6 22 0l6 56-4 34h-8l-4-30-3 30h-8l-5-34z"/>
      <path d="M414 276l20 14" stroke="#141414" stroke-width="5" stroke-linecap="round"/>
      <circle cx="444" cy="282" r="8"/><path d="M436 293q8-4 16 0l4 34-4 13h-5l-2-14-2 14h-5l-4-13z"/>`;
    return `<svg viewBox="0 0 640 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="${k}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E4E1DC"/><stop offset="1" stop-color="#C9C5BF"/></linearGradient>
        <linearGradient id="${k}w" x1="0" x2="1"><stop offset="0" stop-color="#8E8A85"/><stop offset="1" stop-color="#55524E"/></linearGradient>
        <linearGradient id="${k}fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EDEAE6"/><stop offset="1" stop-color="#B9B5AF"/></linearGradient>
        <radialGradient id="${k}sun" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#FFB089"/><stop offset=".55" style="stop-color:var(--accent)"/><stop offset="1" style="stop-color:var(--accent-2)"/></radialGradient>
      </defs>
      <rect width="640" height="420" fill="url(#${k}bg)"/>
      <circle cx="430" cy="200" r="138" fill="url(#${k}sun)"/>
      <polygon points="0,0 230,0 175,420 0,420" fill="url(#${k}w)"/>
      <polygon points="0,90 230,0 205,170 0,250" fill="#3E3B38" opacity=".55"/>
      <polygon points="120,420 300,300 640,318 640,420" fill="url(#${k}fl)"/>
      <polygon points="175,420 300,300 330,300 230,420" fill="#fff" opacity=".35"/>
      <g fill="#141414">${people}</g>
      <g fill="#141414" opacity=".18" transform="translate(0 680) scale(1 -1)">${people}</g>
    </svg>`;
  };

  /** Language card art: the native script word, glossy, in that language's colour. */
  R.langArt = (l) => {
    const k = uid(); const c = R.langAccent(l.code);
    return `<svg viewBox="0 0 360 190" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <defs>
        <linearGradient id="${k}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a2a2a"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="#111"/></linearGradient>
        <linearGradient id="${k}r" x1="0" x2="1"><stop offset="0" stop-color="${c}" stop-opacity="0"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient>
        <filter id="${k}f" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter>
      </defs>
      <path d="M-10 150 C 90 90, 230 210, 370 110" fill="none" stroke="url(#${k}r)" stroke-width="26" filter="url(#${k}f)" opacity=".7"/>
      <ellipse cx="180" cy="182" rx="120" ry="10" fill="#000" opacity=".18" filter="url(#${k}f)"/>
      <text x="180" y="132" text-anchor="middle" class="${l.fontClass}" font-size="${l.native.length > 4 ? 92 : 110}" fill="url(#${k}g)">${l.native}</text>
      <path d="M10 168 C 110 120, 240 220, 350 140" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" opacity=".9"/>
    </svg>`;
  };

  /** Teacher "portrait": dark studio card, sun in the teacher's language colour, big initials. */
  R.portraitArt = (t) => {
    const k = uid(); const c = R.langAccent(t.teacher.languages[0]);
    const h = [...t.id].reduce((s, ch) => s + ch.charCodeAt(0), 0);
    const sx = 200 + (h % 5) * 30, sy = 110 + (h % 3) * 20;
    return `<svg viewBox="0 0 400 330" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="${k}bg" cx=".5" cy=".35" r=".9"><stop offset="0" stop-color="#3a3a3a"/><stop offset="1" stop-color="#0b0b0b"/></radialGradient>
        <radialGradient id="${k}s" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".35" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity=".85"/></radialGradient>
        <linearGradient id="${k}i" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity=".25"/></linearGradient>
        <linearGradient id="${k}fade" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></linearGradient>
      </defs>
      <rect width="400" height="330" fill="url(#${k}bg)"/>
      <circle cx="${sx}" cy="${sy}" r="92" fill="url(#${k}s)"/>
      <polygon points="0,330 0,250 400,170 400,330" fill="#1a1a1a" opacity=".85"/>
      <line x1="0" y1="250" x2="400" y2="170" stroke="#fff" stroke-opacity=".12"/>
      <text x="384" y="215" text-anchor="end" font-family="Archivo, sans-serif" font-weight="900" font-stretch="125%" font-size="140" letter-spacing="-6" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.5">${R.esc(R.initials(t.name))}</text>
      <rect width="400" height="330" fill="url(#${k}fade)"/>
    </svg>`;
  };

  R.glowStar = () => {
    const k = uid();
    return `<svg class="glow" viewBox="0 0 260 260" aria-hidden="true"><defs><radialGradient id="${k}" cx=".5" cy=".5" r=".5"><stop offset="0" style="stop-color:var(--accent)" stop-opacity=".7"/><stop offset="1" style="stop-color:var(--accent)" stop-opacity="0"/></radialGradient>
      <linearGradient id="${k}l" x1="0" x2="1"><stop offset="0" style="stop-color:var(--accent)" stop-opacity="0"/><stop offset=".5" stop-color="#FFE0D3"/><stop offset="1" style="stop-color:var(--accent)" stop-opacity="0"/></linearGradient></defs>
      <circle cx="130" cy="130" r="120" fill="url(#${k})"/><rect x="0" y="128.5" width="260" height="3" fill="url(#${k}l)"/>${star4(130, 130, 2.2, '#FFE9DF')}</svg>`;
  };

  R.brandMark = (size = 36) => `<svg width="${size}" height="${size}" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#14243D"/><path d="M20 8c-4 4-4 9 0 12 4-3 4-8 0-12z" fill="#C5A15A"/><path d="M20 20v12M20 26c-3 0-6 2-7 5M20 26c3 0 6 2 7 5M20 23c-2-.3-4 .5-5 2M20 23c2-.3 4 .5 5 2" stroke="#C5A15A" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="31" cy="31" r="2.6" fill="#B9674B"/></svg>`;

  // ---------- Navigation ----------
  const NAV = [
    ['#/', 'Home'],
    ['#/about', 'About', [['#/about', 'About Us', 'Who we are, mission & vision'], ['#/leadership', 'Our Founders', 'Leadership of the academy'], ['#/assessment-team', 'Academic Assessment & Review Team', 'PhD-qualified academic experts'], ['#/care', 'How We Care', 'Every child matters']]],
    ['#/programs', 'Programmes', [['#/languages', 'Language Academy', 'Assamese · Bengali · Hindi'], ['#/heritage', 'Indian History & Heritage', 'From the Indus Valley to today'], ['#/geography', 'Indian Geography', 'States, capitals, rivers & maps'], ['#/culture', 'Culture & Heritage', 'Festivals, arts and traditions'], ['#/levels', 'Learning Levels', 'Little Roots · Young Explorers · Heritage Scholars'], ['#/programs', 'All Programmes', 'Our four academic departments']]],
    ['#/faculty', 'Our Teachers'],
    ['#/how-it-works', 'Join', [['#/how-it-works', 'How It Works', 'How our online classes work'], ['#/pricing', 'Fees & Programmes', 'Group and private plans'], ['#/admissions', 'Admissions', 'Register & book a placement assessment'], ['#/timetable', 'Global Timetable', 'Class times in your time zone']]],
    ['#/contact', 'Contact'],
  ];
  R.NAV = NAV;
  const navFlat = () => NAV.flatMap(([h, l, sub]) => (sub ? sub.map(([sh, sl]) => [sh, sl]) : [[h, l]]));
  R.dashHome = (u) => ({ teacher: '#/teach', admin: '#/admin', student: '#/student', expert: '#/expert' })[u.role] || '#/learn';

  R.navHtml = (path) => {
    const me = R.me();
    const unread = me ? R.db.state.emails.filter((m) => m.toUserId === me.id && !m.read).length : 0;
    const isActive = (h) => (h === '#/' ? path === '/' : path.startsWith(h.slice(1)));
    const right = me
      ? `<a class="btn sm hide-m" href="${R.dashHome(me)}">Dashboard ${I('arrow', 16)}</a>
         <div class="menu" id="userMenu"><button style="position:relative" aria-label="Account menu">${R.avatar(me)}${unread ? '<span class="dot-badge"></span>' : ''}</button>
           <div class="menu-pop"><div style="padding:10px 12px 12px"><b>${e(me.name)}</b><div class="tiny muted">${e(me.email)}</div></div>
             <a href="${R.dashHome(me)}">${I('grid', 18)} Dashboard</a>
             ${me.role !== 'admin' ? `<a href="${R.dashHome(me)}/inbox">${I('inbox', 18)} Inbox${unread ? ` <span class="tag tomato" style="margin-left:auto;height:22px">${unread}</span>` : ''}</a><a href="${R.dashHome(me)}/profile">${I('settings', 18)} Settings</a>` : ''}
             <button data-action="logout">${I('logout', 18)} Sign out</button></div></div>`
      : `<a class="link hide-m" href="#/signin" style="margin-right:10px">Login</a><a class="btn sm accent hide-m" href="#/admissions">Book Assessment ${I('arrow', 16)}</a>`;
    const ann = R.db.state.siteContent?.announcement;
    return `${ann ? `<div class="announce">${e(ann)}</div>` : ''}<header class="nav" id="nav"><div class="container bar">
      <a href="#/" class="wordmark" aria-label="Rootora Academy home">${R.brandMark(38)}<span>ROOTORA ACADEMY<small>Your Roots. Their Future.</small></span></a>
      <nav class="nav-links" aria-label="Main">${NAV.map(([h, l, sub]) => (sub
        ? `<div class="dd"><a href="${h}" class="${sub.some(([sh]) => isActive(sh)) ? 'active' : ''}">${l} ${I('chevD', 14)}</a><div class="dd-pop">${sub.map(([sh, sl, sd]) => `<a href="${sh}" class="dd-i"><b>${sl}</b><span>${sd}</span></a>`).join('')}</div></div>`
        : `<a href="${h}" class="${isActive(h) ? 'active' : ''}">${l}</a>`)).join('')}</nav>
      <div class="nav-cta">${right}</div>
      <button class="icon-btn burger" data-action="drawer" aria-label="Menu">${I('menu', 22)}</button>
    </div></header>
    <div class="drawer" id="drawer"><div class="panel">
      <div class="row between"><span class="wordmark">${R.brandMark(34)} ROOTORA</span><button class="icon-btn" data-action="drawer" aria-label="Close">${I('x', 24)}</button></div>
      <nav class="mt-4" style="overflow-y:auto">${NAV.map(([h, l, sub]) => (sub ? `<div class="dl-group">${l}</div>${sub.map(([sh, sl]) => `<a class="dl sm" href="${sh}">${sl}</a>`).join('')}` : `<a class="dl" href="${h}">${l}</a>`)).join('')}</nav>
      <div class="row wrap" style="margin-top:auto">${me ? `<a class="btn accent" href="${R.dashHome(me)}">Dashboard</a><button class="btn" data-action="logout">Sign out</button>` : `<a class="btn accent" href="#/admissions">Book Assessment</a><a class="btn light" href="#/signin">Login</a>`}</div>
    </div></div>`;
  };

  R.ctaBanner = (title = 'Let’s Plant the <em>Roots</em> Together.', sub = 'Start with a free placement assessment for your child.') => `<div class="cta" data-reveal>${R.glowStar()}
      <div style="position:relative"><div class="h3">${title}</div><p class="small" style="opacity:.7;margin:6px 0 0">${sub}</p></div>
      <a class="btn gold" href="#/admissions" style="position:relative">Book Placement Assessment ${I('arrow', 16)}</a></div>`;

  R.footerHtml = () => {
    const C = R.CONTACT || {}; const soc = C.social || {};
    const col = (t, links) => `<div><div class="label" style="color:var(--gold)">${t}</div><div class="footer-links mt-2" style="flex-direction:column;gap:10px">${links.map(([h, l]) => `<a href="${h}">${l}</a>`).join('')}</div></div>`;
    const socials = [['instagram', 'Instagram', 'heart'], ['facebook', 'Facebook', 'users'], ['youtube', 'YouTube', 'play'], ['linkedin', 'LinkedIn', 'globe']].filter(([k]) => soc[k]);
    return `<footer class="footer"><div class="container">
      ${R.ctaBanner()}
      <div class="grid mt-6" style="grid-template-columns:minmax(0,1.4fr) repeat(4,minmax(0,1fr));gap:32px" id="footGrid">
        <div><a href="#/" class="wordmark">${R.brandMark(40)}<span style="color:#fff">ROOTORA ACADEMY<small>Your Roots. Their Future.</small></span></a>
          <p class="small muted mt-2" style="max-width:20rem">Indian languages, history, geography and heritage — live online for children around the world.</p>
          <div class="small mt-2" style="display:grid;gap:6px">${C.email ? `<a href="mailto:${C.email}">${I('mail', 15)} ${C.email}</a>` : ''}${C.whatsapp ? `<a href="https://wa.me/${C.whatsapp}" target="_blank" rel="noopener">${I('message', 15)} WhatsApp</a>` : ''}</div>
          ${socials.length ? `<div class="social mt-2">${socials.map(([k, l, ic]) => `<a href="${soc[k]}" target="_blank" rel="noopener" aria-label="${l}">${I(ic, 17)}</a>`).join('')}</div>` : ''}</div>
        ${col('Academy', [['#/about', 'About Us'], ['#/leadership', 'Our Founders'], ['#/faculty', 'Our Teachers'], ['#/assessment-team', 'Assessment & Review Team'], ['#/care', 'How We Care']])}
        ${col('Programmes', [['#/languages', 'Language Academy'], ['#/heritage', 'History & Heritage'], ['#/geography', 'Indian Geography'], ['#/culture', 'Culture & Heritage'], ['#/levels', 'Learning Levels']])}
        ${col('Families', [['#/how-it-works', 'How It Works'], ['#/pricing', 'Fees & Programmes'], ['#/admissions', 'Admissions'], ['#/signin', 'Parent Dashboard'], ['#/signin?role=student', 'Student Dashboard'], ['#/signin?role=teacher', 'Teacher Dashboard'], ['#/contact', 'Contact Us']])}
        ${col('Policies', [['#/policy/privacy', 'Privacy Policy'], ['#/policy/terms', 'Terms & Conditions'], ['#/policy/refund', 'Refund & Cancellation'], ['#/policy/safeguarding', 'Child Safeguarding'], ['#/policy/consent', 'Parent Consent'], ['#/policy/data', 'Data Protection']])}
      </div>
      <div class="row between wrap small muted" style="border-top:1px solid rgba(255,255,255,.12);margin-top:40px;padding-top:22px"><span>© ${new Date().getFullYear()} ROOTORA ACADEMY · Preview site — dashboards use sample data</span><span style="color:var(--gold)">Your Roots. Their Future.</span></div>
    </div></footer>
    ${C.whatsapp ? `<a class="wa-float" href="https://wa.me/${C.whatsapp}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${I('message', 24)}</a>` : ''}`;
  };

  R.demoBarHtml = () => {
    const me = R.me();
    const opts = [[null, 'Visitor', 'Public website'], ['u1', 'Parent · Priya', 'Parent dashboard'], ['s1', 'Student · Aarav', 'Child-friendly student dashboard'], ['t3', 'Teacher · Moumita', 'Teacher dashboard'], ['x1', 'Academic Expert · Dr. Niaz', 'Assessment & review dashboard'], ['a1', 'CEO · Jabir', 'Admin — whole organisation']];
    return `<div class="demo" id="demoBar"><div class="demo-pop">
      <div class="label muted" style="padding:10px 14px 6px">View demo as</div>
      ${opts.map(([u, t, s]) => `<button class="${(me?.id || null) === u ? 'on' : ''}" data-action="demo-as" data-uid="${u || ''}"><b class="small">${t}</b><div class="tiny muted">${s}</div></button>`).join('')}
      <div class="hr" style="margin:6px 0"></div>
      <button data-action="demo-reset"><b class="small">Reset demo data</b><div class="tiny muted">Adds a class starting in ~8 min</div></button>
    </div><button class="demo-pill" data-action="demo-toggle"><span class="live"></span>Demo · ${me ? e(me.name.split(' ')[0]) : 'Visitor'}</button></div>`;
  };

  // ---------- Components ----------
  R.stars = (rating, count) => rating ? `<span class="stars">${I('star', 14)} ${rating.toFixed(1)}${count !== undefined ? ` <span class="muted" style="font-weight:500">(${count})</span>` : ''}</span>` : '<span class="tag ghost">New</span>';
  R.langChip = (code) => { const l = R.lang(code); return `<span class="tag dot" style="--c:${R.langAccent(code)}">${l.name}</span>`; };

  R.teacherCard = (t, { d = 0 } = {}) => {
    const st = R.teacherStats(t.id);
    return `<a href="#/teachers/${t.id}" class="tcard" data-reveal style="--d:${d}">
      <div class="portrait">${R.portraitArt(t)}<div class="cap"><div><b>${e(t.name)}</b><span>${t.teacher.languages.map((c) => R.lang(c).name).join(' · ')} · ${t.teacher.years} yrs</span></div><span class="circle-btn lite">${I('arrowUR', 16)}</span></div></div>
      <div class="info"><div class="price">$${t.teacher.rate}<small> / hour</small></div>${R.stars(st.rating, st.reviews)}</div>
    </a>`;
  };

  R.langPanel = (l, { d = 0 } = {}) => `<a href="#/languages/${l.code}" class="lang" style="--d:${d}" data-reveal>
      <div class="body"><span class="ic">${I(l.code === 'hi' ? 'book' : l.code === 'as' ? 'music' : 'pen', 16)}</span>
        <div class="t">${l.name}<br>Programme</div><div class="s">${e(l.tagline)} · Beginner to advanced</div></div>
      <span class="circle-btn go">${I('arrowUR', 16)}</span>
      <div class="art">${R.langArt(l)}</div>
    </a>`;


  // Subject card (Indian History / Indian Basic Law) — same look as the language cards
  R.subjectPanel = (sub, { d = 0, href = '#/heritage' } = {}) => `<a href="${href}" class="lang" style="--d:${d}" data-reveal>
      <div class="body"><span class="ic">${I(sub.icon, 16)}</span>
        <div class="t">${sub.name.replace('Indian ', 'Indian<br>')}</div><div class="s">${e(sub.tagline)} · Hindi, Assamese & Bengali</div></div>
      <span class="circle-btn go">${I('arrowUR', 16)}</span>
      <div class="art" style="display:flex;flex-direction:column;justify-content:flex-end;gap:4px;padding:0 22px 22px">${R.LANGUAGES.map((l) => `<span class="${l.fontClass}" style="font-size:1.35rem;line-height:1.3;color:${R.langAccent(l.code)}">${sub.native[l.code]}</span>`).join('')}</div>
    </a>`;

  // ---------- v4 decoration helpers ----------
  R.sparkle = (size = 24) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 0c.4 6.6 1.6 10.6 12 12-10.4 1.4-11.6 5.4-12 12-.4-6.6-1.6-10.6-12-12C10.4 10.6 11.6 6.6 12 0z"/></svg>`;
  R.twinkle = (style, size = 22, ink = false) => `<span class="twinkle ${ink ? 'ink' : ''}" style="${style}" aria-hidden="true">${R.sparkle(size)}</span>`;
  R.dots = (style) => `<span class="dots" style="${style}" aria-hidden="true"></span>`;
  R.ghost = (text, style) => `<span class="ghost-num" style="${style}" aria-hidden="true">${text}</span>`;
  R.curveBg = (v = 'a') => {
    const paths = {
      a: '<path d="M-20 420 C 300 120, 700 560, 1460 160"/><path class="o" d="M-20 470 C 320 200, 760 600, 1460 230"/>',
      b: '<path d="M-20 120 C 420 420, 900 -40, 1460 360"/><path class="o" d="M-20 170 C 460 470, 940 10, 1460 410"/>',
      c: '<path d="M1460 80 C 1000 380, 500 80, -20 520"/>',
    };
    return `<svg class="curve-bg" viewBox="0 0 1440 600" preserveAspectRatio="none" aria-hidden="true"><g vector-effect="non-scaling-stroke">${paths[v].replace(/<path /g, '<path vector-effect="non-scaling-stroke" ')}</g></svg>`;
  };
  let sb = 0;
  R.spinBadge = (text = 'Book a free class • 30 minutes • ', href = '#/teachers') => {
    const id = `sb${++sb}`;
    return `<a class="spin-badge" href="${href}" aria-label="${R.esc(text)}"><svg class="ring-text" viewBox="0 0 132 132"><defs><path id="${id}" d="M66 66 m-50 0 a50 50 0 1 1 100 0 a50 50 0 1 1 -100 0"/></defs><text><textPath href="#${id}">${R.esc(text.repeat(2).slice(0, 52))}</textPath></text></svg><span class="core">${R.icon('arrowUR', 22)}</span></a>`;
  };
  R.band = (words) => {
    const cls = ['f', '', 'o', ''];
    const one = words.map((w, i) => `<span class="w ${cls[i % 4]}">${R.esc(w)}</span><span class="s">${R.sparkle(26)}</span>`).join('');
    return `<div class="band" aria-hidden="true"><div class="track">${one}${one}</div></div>`;
  };
  R.miniSpark = (vals) => {
    const max = Math.max(...vals), min = Math.min(...vals);
    const d = vals.map((v, i) => `${i ? 'L' : 'M'}${(i * 90) / (vals.length - 1)},${24 - ((v - min) / (max - min || 1)) * 20}`).join(' ');
    return `<svg class="sp" viewBox="0 0 90 26" aria-hidden="true"><path d="${d}"/></svg>`;
  };

  /** Area line chart (single series, accent). values: numbers, labels: x labels. */
  let ch = 0;
  R.areaChart = (values, labels, { max, suffix = '', w = 520, h = 210 } = {}) => {
    if (!values.length) return '';
    const id = `ch${++ch}`;
    const L = 30, Rr = 18, T = 22, B = 28;
    const top = max || Math.ceil(Math.max(...values) * 1.2) || 1;
    const x = (i) => L + (values.length === 1 ? (w - L - Rr) / 2 : (i * (w - L - Rr)) / (values.length - 1));
    const y = (v) => T + (1 - v / top) * (h - T - B);
    const line = values.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
    const area = `${line} L${x(values.length - 1)},${h - B} L${x(0)},${h - B} Z`;
    const ticks = [0, .25, .5, .75, 1].map((f) => (top >= 10 ? Math.round(top * f) : Math.round(top * f * 10) / 10));
    const last = values.length - 1;
    return `<svg class="chart-area" viewBox="0 0 ${w} ${h}" role="img" aria-label="Trend chart">
      <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--accent)" stop-opacity=".28"/><stop offset="1" style="stop-color:var(--accent)" stop-opacity="0"/></linearGradient></defs>
      <g class="grid">${ticks.map((t) => `<line x1="${L}" x2="${w - Rr}" y1="${y(t)}" y2="${y(t)}"/><text x="${L - 8}" y="${y(t) + 4}" text-anchor="end">${t}</text>`).join('')}</g>
      ${labels.map((l, i) => `<text x="${x(i)}" y="${h - 8}" text-anchor="middle">${R.esc(l)}</text>`).join('')}
      <path class="ar" d="${area}" fill="url(#${id})"/><path class="ln" d="${line}"/>
      ${values.map((v, i) => `<circle class="${i === last ? 'last' : ''}" cx="${x(i)}" cy="${y(v)}" r="${i === last ? 6 : 4}"><title>${R.esc(labels[i])}: ${v}${suffix}</title></circle>`).join('')}
      <g transform="translate(${Math.min(x(last), w - 40)} ${y(values[last]) - 16})"><rect x="-24" y="-16" width="48" height="22" rx="11" fill="#111"/><text x="0" y="-1" text-anchor="middle" style="fill:#fff;font-weight:800">${values[last]}${suffix}</text></g>
    </svg>`;
  };

  R.donut = (pct, label = '') => {
    const c = 2 * Math.PI * 54;
    return `<div class="donut"><svg viewBox="0 0 132 132" aria-hidden="true"><circle class="bgc" cx="66" cy="66" r="54"/><circle class="fg" cx="66" cy="66" r="54" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${(c * (1 - pct / 100)).toFixed(1)}" style="--c:${c.toFixed(1)}"/></svg><div class="center"><b>${pct}%</b>${label ? `<div class="tiny muted">${label}</div>` : ''}</div></div>`;
  };

  R.hbars = (rows) => rows.map(([l, v, max]) => `<div class="hbar"><span>${R.esc(l)}</span><span class="tr"><i style="--w:${Math.round((v / max) * 100)}%"></i></span><b>${v}</b></div>`).join('');

  /** 24-hour ribbon: India teacher hours vs the viewer's local time. */
  R.tzRibbon = (tz) => {
    const p = R.localParts(new Date(), 'Asia/Kolkata');
    const nowH = p.hh;
    const prime = (H) => (H >= 5 && H < 8) || (H >= 19 && H < 23);
    const compact = (iso, z) => R.fTime(iso, z).replace(':00', '').replace(' AM', 'a').replace(' PM', 'p');
    const cells = Array.from({ length: 24 }, (_, H) => {
      const iso = R.zonedToUtc(p.y, p.m, p.d, H * 60, 'Asia/Kolkata').toISOString();
      return { H, india: compact(iso, 'Asia/Kolkata'), you: compact(iso, tz) };
    });
    const row = (name, key) => `<div class="rowz"><span class="nm">${name}</span>${cells.map((c) => `<span class="hr24 ${prime(c.H) ? 'on' : ''} ${c.H === nowH ? 'now' : ''}" title="${c.india} India = ${c.you} your time">${c[key]}</span>`).join('')}</div>`;
    return `${row('India', 'india')}${row('Your time', 'you')}
      <div class="legend"><span><i></i>Teacher hours — mornings & evenings in India</span><span><i style="background:transparent;outline:1.5px solid #fff"></i>Now in India</span><span>Shown for ${R.esc(R.tzLabel(tz))}</span></div>`;
  };

  R.personArt = (p) => R.portraitArt({ id: p.id, name: p.initials.split('').join(' '), teacher: { languages: [p.id === 'jabir-ahmed' ? 'hi' : p.id === 'marufa-mazumdar' ? 'as' : 'bn'] } });

  /** Leadership summary card — short summary on top, full biodata behind "Know more". */
  R.leaderCard = (p, { d = 0 } = {}) => `<article class="leader" data-reveal style="--d:${d}">
      <a href="#/leadership/${p.id}" class="leader-art" aria-label="${e(p.name)}">${R.personArt(p)}<span class="pill-dark">${e(p.badge)}</span></a>
      <div class="leader-body">
        <h3 class="h3">${e(p.name)}</h3>
        <div class="leader-title">${e(p.title)}</div>
        <div class="leader-focus">${p.focus.map((f) => `<span>${e(f)}</span>`).join('')}</div>
        <p class="small muted">${e(p.summary)}</p>
        <a class="btn sm" href="#/leadership/${p.id}">Know more ${I('arrow', 16)}</a>
      </div>
    </article>`;

  R.authorityTable = () => `<div class="table-wrap" data-reveal><table class="table"><thead><tr><th>Position</th><th>Authority</th><th></th></tr></thead><tbody>
      ${[...R.LEADERS, ...(R.EXPERTS || [])].map((p) => `<tr><td><div class="row">${R.avatar({ name: p.initials.split('').join(' '), accent: 'indigo' }, 'sm')}<div><b>${e(p.name)}</b><div class="tiny muted">${e(p.title)}</div></div></div></td><td>${e(p.authority)}</td><td style="text-align:right"><a class="link" href="#/leadership/${p.id}">Profile ${I('arrowUR', 14)}</a></td></tr>`).join('')}
    </tbody></table></div>`;

  R.whenTile = (iso, tz) => `<div class="when"><div class="d">${R.fmt(iso, tz, { day: 'numeric' })}</div><div class="m">${R.fmt(iso, tz, { month: 'short' })}</div></div>`;

  R.statusTag = (b) => {
    if (b.status === 'cancelled') return '<span class="tag ghost">Cancelled</span>';
    if (R.isLive(b)) return '<span class="tag tomato">Live soon</span>';
    if (b.status === 'completed') return b.attendance === 'absent' ? '<span class="tag">Missed</span>' : '<span class="tag ghost">Done</span>';
    if (R.isPast(b)) return '<span class="tag lime">Needs report</span>';
    return '';
  };

  R.classRow = (b, perspective) => {
    const me = R.me(); const tz = me.tz;
    const t = R.user(b.teacherId), s = R.user(b.learnerId), l = R.lang(b.language);
    const who = perspective === 'teacher' ? R.displayLearner(s) : perspective === 'admin' ? `${R.displayLearner(s)} → ${t.name}` : t.name;
    const upcoming = b.status === 'scheduled' && !R.isPast(b);
    const acts = [];
    if (upcoming) {
      acts.push(`<button class="btn xs ${R.isLive(b) ? 'tomato' : ''}" data-action="join" data-id="${b.id}">${R.isLive(b) ? 'Join' : 'Link'}</button>`);
      if (perspective !== 'admin') acts.push(`<button class="icon-btn" data-action="cancel" data-id="${b.id}" aria-label="Cancel class" title="Cancel">${I('x', 18)}</button>`);
    }
    if (perspective === 'teacher' && R.isPast(b) && b.status !== 'cancelled' && !b.attendance) acts.push(`<button class="btn xs solid" data-action="complete" data-id="${b.id}">Report</button>`);
    if (perspective === 'learner' && b.status === 'completed' && b.attendance !== 'absent' && !R.db.state.reviews.some((r) => r.bookingId === b.id)) acts.push(`<button class="btn xs" data-action="review" data-id="${b.id}">Rate</button>`);
    return `<div class="li">${R.whenTile(b.start, tz)}
      <div class="grow"><div class="title">${e(who)}</div><div class="small muted">${R.fTime(b.start, tz)} · ${b.kind === 'placement' ? 'Free placement' : l.name}</div></div>
      ${R.statusTag(b)}<div class="row" style="gap:6px">${acts.join('')}</div></div>`;
  };

  R.emptyState = (title, text, cta = '') => `<div class="empty"><div class="h3">${title}</div><p class="muted small" style="max-width:24rem;margin:0 auto 20px">${text}</p>${cta}</div>`;

  R.tzSelect = (current, attrs = '') => `<select class="select boxed" ${attrs} aria-label="Time zone">${R.TIMEZONES.map(([z, l]) => `<option value="${z}" ${z === current ? 'selected' : ''}>${l}</option>`).join('')}</select>`;

  // ---------- Sparkline (one ink line per skill — small multiples, no colour key needed) ----------
  R.SKILLS = [['reading', 'Reading'], ['writing', 'Writing'], ['listening', 'Listening'], ['speaking', 'Speaking']];
  R.spark = (history, key, tz) => {
    if (history.length < 2) return '<span class="tiny muted">Trend after the 2nd report</span>';
    const W = 320, H = 56, P = 8;
    const x = (i) => P + (i * (W - 2 * P)) / (history.length - 1);
    const y = (v) => P + (1 - v / 10) * (H - 2 * P - 12);
    const d = history.map((h, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(h[key]).toFixed(1)}`).join(' ');
    return `<svg class="spark" viewBox="0 0 ${W} ${H}" role="img" aria-label="${key} trend">
      <path d="${d}"/>${history.map((h, i) => `<circle class="${i === history.length - 1 ? 'last' : ''}" cx="${x(i)}" cy="${y(h[key])}" r="${i === history.length - 1 ? 4.5 : 2.5}"><title>${R.fmt(h.createdAt, tz, { month: 'long' })}: ${h[key]}/10</title></circle>`).join('')}
      ${history.map((h, i) => `<text x="${x(i)}" y="${H}" text-anchor="${i === 0 ? 'start' : i === history.length - 1 ? 'end' : 'middle'}">${R.fmt(h.createdAt, tz, { month: 'short' })}</text>`).join('')}
    </svg>`;
  };
  R.mountCharts = () => {};

  // ---------- Simulated Google Calendar invite email ----------
  R.emailView = (m) => {
    const me = R.user(m.toUserId); const tz = me.tz;
    const head = (from, fromName) => `<div class="ghead"><h3 class="gsubj">${e(m.subject)}</h3>
      <div class="gfrom"><div class="avatar sm" style="--a:#1a73e8;color:#fff;font-family:Roboto,Arial">${fromName[0]}</div><div><b style="color:#202124">${fromName}</b> &lt;${from}&gt;<br>to ${e(me.email)} · ${R.fmt(m.createdAt, tz, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</div></div></div>`;
    if (m.kind === 'invite' || m.kind === 'cancel') {
      const b = R.db.state.bookings.find((x) => x.id === m.bookingId);
      if (!b) return '<p>Class not found.</p>';
      const t = R.user(b.teacherId), s = R.user(b.learnerId), l = R.lang(b.language);
      const cancelled = m.kind === 'cancel';
      return `<div class="gmail">${head('calendar-notification@google.com', 'Google Calendar')}
        <div class="gbody"><div class="ginvite"><div class="gbar" style="${cancelled ? 'background:#d93025' : ''}"></div><div class="gin">
          ${cancelled ? '<div style="color:#d93025;font-size:.85rem;margin-bottom:6px">This event has been cancelled.</div>' : ''}
          <h4 class="gtitle">Rootora · ${b.kind === 'placement' ? 'Free placement class' : `${l.name} class`} — ${e(t.name)}</h4>
          <div class="grow">${I('clock', 18)}<div>${R.fDayLong(b.start, tz)}<br>${R.fTime(b.start, tz)} – ${R.fTime(b.end, tz)} (${R.tzAbbr(tz, b.start)})</div></div>
          ${cancelled ? '' : `<div class="grow">${I('meet', 20)}<div><a class="gmeet" href="${R.meetUrl(b)}" data-action="join" data-id="${b.id}">${I('video', 18)} Join with Google Meet</a><br><span class="glink">meet.google.com/${b.meetCode}</span></div></div>`}
          <div class="grow">${I('users', 18)}<div>${e(t.name)} · <span style="color:#70757a">Organizer</span><br>${e(s.name)}${s.learner?.childName ? ` <span style="color:#70757a">(for ${e(s.learner.childName)})</span>` : ''}</div></div>
          ${b.notes ? `<div class="grow">${I('file', 18)}<div>${e(b.notes)}</div></div>` : ''}
          ${cancelled ? '' : `<div class="grsvp">Going? <button class="on">Yes</button><button>No</button><button>Maybe</button></div>`}
        </div></div></div>
        <div class="gfoot">Invitation from Google Calendar. <b>Demo:</b> in the live app Google creates this Meet room and sends this email automatically.</div></div>`;
    }
    if (m.kind === 'welcome') {
      return `<div class="gmail">${head('hello@rootora.academy', 'Rootora Academy')}<div class="gbody" style="background:var(--lav);text-align:center;padding:48px 28px">
        <div style="display:grid;place-items:center">${R.brandMark(44)}</div><h2 class="h2 mt-2">Welcome, ${e(me.name.split(' ')[0])}.</h2>
        <p style="max-width:26rem;margin:14px auto 24px">${me.role === 'teacher' ? 'Set your weekly hours and connect Google Calendar — families can then book you.' : 'Pick a teacher, choose a time in your time zone, and your first class is booked.'}</p>
        <a class="btn solid" href="${me.role === 'teacher' ? '#/teach' : '#/teachers'}">${me.role === 'teacher' ? 'Set up profile' : 'Find a teacher'}</a></div></div>`;
    }
    return `<div class="gmail">${head('website@rootora.academy', 'Rootora Website')}<div class="gbody"><p style="white-space:pre-wrap">${e(m.body || '')}</p></div></div>`;
  };
})(window.R);
