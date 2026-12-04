/* Rootora demo — shared layout & components */
(function (R) {
  'use strict';
  const e = R.esc, I = R.icon;

  // ---------- Navigation ----------
  const NAV = [['#/languages', 'Languages'], ['#/teachers', 'Teachers'], ['#/programs', 'Programmes'], ['#/timetable', 'Timetable'], ['#/pricing', 'Pricing'], ['#/about', 'About']];
  R.dashHome = (u) => (u.role === 'teacher' ? '#/teach' : u.role === 'admin' ? '#/admin' : '#/learn');

  R.navHtml = (path) => {
    const me = R.me();
    const unread = me ? R.db.state.emails.filter((m) => m.toUserId === me.id && !m.read).length : 0;
    const links = NAV.map(([h, l]) => `<a href="${h}" class="${path.startsWith(h.slice(1)) ? 'active' : ''}">${l}</a>`).join('');
    const right = me
      ? `<a class="btn sm ghost hide-m" href="${R.dashHome(me)}">${I('grid', 16)} Dashboard</a>
         <div class="menu" id="userMenu">
           <button class="row" style="gap:8px" aria-haspopup="true" aria-label="Account menu">
             ${R.avatar(me)}${unread ? '<span class="badge hot" style="margin-left:-14px;margin-top:-22px;padding:1px 6px">' + unread + '</span>' : ''}
           </button>
           <div class="menu-pop">
             <div class="head"><div class="h4">${e(me.name)}</div><div class="tiny muted">${e(me.email)} · ${me.role === 'learner' ? 'Parent / Learner' : me.role === 'teacher' ? 'Teacher' : 'Admin'}</div></div>
             <a href="${R.dashHome(me)}">${I('grid', 18)} Dashboard</a>
             ${me.role !== 'admin' ? `<a href="${R.dashHome(me)}/inbox">${I('inbox', 18)} Inbox ${unread ? `<span class="badge hot" style="margin-left:auto">${unread}</span>` : ''}</a>` : ''}
             ${me.role === 'learner' ? `<a href="#/teachers">${I('calendar', 18)} Book a class</a>` : ''}
             <a href="${R.dashHome(me)}/${me.role === 'admin' ? 'settings' : 'profile'}">${I('settings', 18)} Settings</a>
             <button data-action="logout">${I('logout', 18)} Sign out</button>
           </div>
         </div>`
      : `<a class="btn sm ghost hide-m" href="#/signin">Sign in</a><a class="btn sm hot" href="#/register">Book a free class</a>`;
    return `<header class="nav" id="nav"><div class="container">
      <a href="#/" class="brand" aria-label="Rootora Academy home">${R.brandMark(38)}<span>Rootora<small>Academy</small></span></a>
      <nav class="nav-links" aria-label="Main">${links}</nav>
      <div class="nav-cta">${right}</div>
      <button class="icon-btn nav-burger" data-action="drawer" aria-label="Open menu">${I('menu', 22)}</button>
    </div></header>
    <div class="drawer" id="drawer"><div class="scrim" data-action="drawer"></div><div class="panel">
      <div class="row between" style="margin-bottom:12px"><span class="brand">${R.brandMark(34)} Rootora</span><button class="icon-btn" data-action="drawer" aria-label="Close menu">${I('x', 22)}</button></div>
      <a class="dl" href="#/">Home ${I('arrowUR', 20)}</a>
      ${NAV.map(([h, l]) => `<a class="dl" href="${h}">${l} ${I('arrowUR', 20)}</a>`).join('')}
      <a class="dl" href="#/contact">Contact ${I('arrowUR', 20)}</a>
      <div class="mt-3 stack">${me ? `<a class="btn block" href="${R.dashHome(me)}">${I('grid', 18)} My dashboard</a><button class="btn ghost block" data-action="logout">Sign out</button>` : `<a class="btn hot block" href="#/register">Book a free class</a><a class="btn ghost block" href="#/signin">Sign in</a>`}</div>
    </div></div>`;
  };

  R.footerHtml = () => `<footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a href="#/" class="brand">${R.brandMark(40)}<span>Rootora<small style="color:rgba(249,235,215,.6)">Academy</small></span></a>
          <p class="mt-2" style="max-width:26rem">Live Hindi, Assamese and Bengali classes for children growing up far from home. Your roots. Their future.</p>
          <div class="row wrap mt-2">${R.LANGUAGES.map((l) => `<span class="chip" style="background:transparent;border-color:rgba(249,235,215,.2);color:var(--ivory)"><span class="${l.fontClass}">${l.native}</span></span>`).join('')}</div>
        </div>
        <div><h4>Learn</h4><a href="#/languages">Languages</a><a href="#/teachers">Find a teacher</a><a href="#/programs">Programmes & levels</a><a href="#/timetable">Global timetable</a><a href="#/pricing">Pricing</a></div>
        <div><h4>Academy</h4><a href="#/about">About & leadership</a><a href="#/register?role=teacher">Teach with us</a><a href="#/contact">Contact & support</a><a href="#/signin">Parent sign in</a></div>
        <div><h4>Support</h4><a href="mailto:hello@rootora.academy">hello@rootora.academy</a><a href="#/contact">International support</a><p class="small" style="opacity:.7;margin-top:8px">All class times are shown in your local time zone.</p></div>
      </div>
      <div class="footer-big" aria-hidden="true">Your Roots. Their Future.</div>
      <div class="row between wrap small" style="opacity:.65;border-top:1px solid rgba(249,235,215,.12);padding-top:20px">
        <span>© ${new Date().getFullYear()} Rootora Academy · Demo build with sample data</span>
        <span>Made with care for families across the world</span>
      </div>
    </div></footer>`;

  // ---------- Demo switcher ----------
  R.demoBarHtml = () => {
    const me = R.me();
    const opts = [
      [null, 'Visitor', 'Browse the public website', 'globe'],
      ['u1', 'Priya Sen — Parent', 'Learner dashboard (child: Aarav, 8)', 'users'],
      ['t3', 'Moumita Das — Teacher', 'Teacher dashboard (Bengali)', 'cap'],
      ['a1', 'Rootora Admin', 'Academy admin overview', 'shield'],
    ];
    return `<div class="demo-bar" id="demoBar">
      <div class="demo-pop" role="menu">
        <div style="padding:8px 10px 10px"><div class="eyebrow plain" style="color:var(--emerald)">Demo mode</div><div class="tiny muted mt-1">Switch view instantly. All data is sample data stored in this browser.</div></div>
        ${opts.map(([uid, t, s, ic]) => `<button class="opt ${(me?.id || null) === uid ? 'on' : ''}" data-action="demo-as" data-uid="${uid || ''}"><span class="icon-tile" style="width:38px;height:38px;border-radius:12px">${I(ic, 18)}</span><span><b class="small" style="display:block">${t}</b><span class="tiny muted">${s}</span></span></button>`).join('')}
        <hr class="rule" style="margin:8px 0">
        <button class="opt" data-action="demo-reset"><span class="icon-tile warm" style="width:38px;height:38px;border-radius:12px">${I('refresh', 18)}</span><span><b class="small" style="display:block">Reset demo data</b><span class="tiny muted">Fresh classes, live class in ~8 min</span></span></button>
      </div>
      <button class="demo-pill" data-action="demo-toggle"><span class="live-dot"></span><span class="txt">Demo · ${me ? e(me.name.split(' ')[0]) : 'Visitor'}</span>${I('chevD', 16)}</button>
    </div>`;
  };

  // ---------- Components ----------
  R.stars = (rating, count) => rating ? `<span class="stars">${I('star', 16)} ${rating.toFixed(1)}${count !== undefined ? `<span class="muted" style="font-weight:500">(${count})</span>` : ''}</span>` : '<span class="badge">New</span>';
  R.langChip = (code) => { const l = R.lang(code); return `<span class="chip dot" style="--c:${l.color}">${l.name}</span>`; };

  R.teacherCard = (t, { d = 0 } = {}) => {
    const st = R.teacherStats(t.id);
    const next = R.slots(t.id, 60, 7)[0];
    const tz = R.myTz();
    return `<a href="#/teachers/${t.id}" class="card hover t-card" data-reveal style="--d:${d}">
      <div class="top">${R.avatar(t, 'lg')}
        <div style="min-width:0"><div class="row" style="gap:6px"><span class="h4">${e(t.name)}</span>${t.teacher.calendar ? `<span class="verified" title="Verified teacher">${I('shield', 16)}</span>` : ''}</div>
        <div class="small muted">${e(t.city)}, India · ${t.teacher.years} yrs teaching</div>
        <div class="mt-1">${R.stars(st.rating, st.reviews)}</div></div>
      </div>
      <p class="small mb-0" style="color:var(--ink-2);margin:0">${e(t.teacher.headline)}</p>
      <div class="row wrap" style="gap:6px">${t.teacher.languages.map(R.langChip).join('')}${t.teacher.specialties.slice(0, 2).map((s) => `<span class="chip">${e(s)}</span>`).join('')}</div>
      <div class="meta"><span>${I('video', 15)} ${st.lessons.toLocaleString()} lessons</span><span>${I('users', 15)} ${st.students} students</span></div>
      <div class="foot">
        <div class="price">${R.money(t.teacher.rate)}<small> / hour</small></div>
        <div class="tiny" style="text-align:right">${next ? `<span class="muted">Next free</span><br><b>${R.fDay(next, tz)}, ${R.fTime(next, tz)}</b>` : '<span class="muted">Fully booked this week</span>'}</div>
      </div>
    </a>`;
  };

  R.langCard = (l, { d = 0 } = {}) => {
    const n = R.teachers({ language: l.code }).length;
    return `<a href="#/languages/${l.code}" class="lang-card" style="--lc:${l.color};--d:${d}" data-reveal>
      <div class="row between"><span class="chip">${l.speakers} speakers</span><span class="chip">${R.plural(n, 'teacher')}</span></div>
      <div class="native ${l.fontClass}">${l.native}</div>
      <div class="name">${l.name} · <em>${e(l.tagline)}</em></div>
      <p>${e(l.description)}</p>
      <div class="foot"><span class="${l.fontClass}" style="font-size:1.5rem">${l.greeting} <span style="font-family:var(--font-ui);font-size:.8rem;opacity:.8">“${l.greetingEn}”</span></span><span class="orb-btn sm">${I('arrowUR', 20)}</span></div>
      <div class="glyph ${l.fontClass}" aria-hidden="true">${l.letters[0]}</div>
    </a>`;
  };

  R.dateTile = (iso, tz) => `<div class="date-tile"><div class="m">${R.fmt(iso, tz, { month: 'short' })}</div><div class="d">${R.fmt(iso, tz, { day: 'numeric' })}</div></div>`;

  R.statusBadge = (b) => {
    if (b.status === 'cancelled') return '<span class="badge gray">Cancelled</span>';
    if (R.isLive(b)) return '<span class="badge hot"><span class="live-dot" style="width:7px;height:7px"></span> Live soon</span>';
    if (b.status === 'completed') return b.attendance === 'absent' ? '<span class="badge warm">Missed</span>' : '<span class="badge">Completed</span>';
    if (R.isPast(b)) return '<span class="badge warm">Awaiting report</span>';
    return '<span class="badge ink">Upcoming</span>';
  };

  /** One class row for dashboards. perspective: 'learner' | 'teacher' | 'admin' */
  R.classRow = (b, perspective) => {
    const me = R.me(); const tz = me.tz;
    const t = R.user(b.teacherId), s = R.user(b.learnerId), l = R.lang(b.language);
    const other = perspective === 'teacher' ? `${e(R.displayLearner(s))} <span class="muted">· ${e(s.name)}</span>` : perspective === 'admin' ? `${e(R.displayLearner(s))} → ${e(t.name)}` : `with ${e(t.name)}`;
    const upcoming = b.status === 'scheduled' && !R.isPast(b);
    const actions = [];
    if (upcoming) {
      actions.push(`<button class="btn xs ${R.isLive(b) ? 'hot' : 'ghost'}" data-action="join" data-id="${b.id}" ${R.isLive(b) ? '' : 'title="Join opens 15 minutes before class"'}>${I('video', 15)} ${R.isLive(b) ? 'Join now' : 'Meet link'}</button>`);
      if (perspective !== 'admin') actions.push(`<button class="btn xs ghost" data-action="cancel" data-id="${b.id}">Cancel</button>`);
    }
    if (perspective === 'teacher' && R.isPast(b) && b.status !== 'cancelled' && !b.attendance) actions.push(`<button class="btn xs hot" data-action="complete" data-id="${b.id}">${I('clipboard', 15)} Mark & assess</button>`);
    if (perspective === 'learner' && b.status === 'completed' && b.attendance !== 'absent') {
      const reviewed = R.db.state.reviews.some((r) => r.bookingId === b.id);
      actions.push(`<button class="btn xs ghost" data-action="review" data-id="${b.id}">${I(reviewed ? 'check' : 'starO', 15)} ${reviewed ? 'Reviewed' : 'Rate class'}</button>`);
    }
    return `<div class="li">
      ${R.dateTile(b.start, tz)}
      <div class="grow">
        <div class="title">${b.kind === 'placement' ? 'Free placement class' : `${l.name} class`} <span class="muted" style="font-weight:500">${other}</span></div>
        <div class="small muted row wrap" style="gap:10px;margin-top:2px"><span class="row" style="gap:4px">${I('clock', 14)} ${R.fmt(b.start, tz, { weekday: 'short' })} ${R.fTime(b.start, tz)} – ${R.fTime(b.end, tz)}</span><span class="chip dot" style="--c:${l.color};height:22px;font-size:.72rem">${l.name}</span>${R.statusBadge(b)}</div>
        ${b.teacherNote && perspective !== 'admin' ? `<div class="tiny mt-1" style="color:var(--ink-2)">${I('pen', 12)} ${e(b.teacherNote)}</div>` : ''}
      </div>
      <div class="row wrap" style="gap:6px;justify-content:flex-end">${actions.join('')}</div>
    </div>`;
  };

  R.emptyState = (icon, title, text, cta = '') => `<div class="empty"><div class="icon-tile lg">${I(icon, 26)}</div><div class="h4">${title}</div><p class="small" style="max-width:26rem;margin:6px auto 16px">${text}</p>${cta}</div>`;

  R.tzSelect = (current, attrs = '') => `<select class="select sm" ${attrs} aria-label="Time zone">${R.TIMEZONES.map(([z, l]) => `<option value="${z}" ${z === current ? 'selected' : ''}>${l} · ${R.tzAbbr(z)}</option>`).join('')}</select>`;

  // ---------- Line chart (SVG, with hover tooltip) ----------
  R.SKILLS = [['reading', 'Reading', 'var(--sk-reading)'], ['writing', 'Writing', 'var(--sk-writing)'], ['listening', 'Listening', 'var(--sk-listening)'], ['speaking', 'Speaking', 'var(--sk-speaking)']];
  R.skillChart = (history, tz) => {
    if (history.length < 2) return '<p class="small muted">The progress chart appears after the second monthly assessment.</p>';
    const W = 560, H = 220, L = 30, Rr = 70, T = 12, B = 28;
    const x = (i) => L + (i * (W - L - Rr)) / (history.length - 1);
    const y = (v) => T + (1 - v / 10) * (H - T - B);
    const grid = [0, 2, 4, 6, 8, 10].map((v) => `<line x1="${L}" x2="${W - Rr}" y1="${y(v)}" y2="${y(v)}"/><text x="${L - 8}" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join('');
    const xl = history.map((h, i) => `<text x="${x(i)}" y="${H - 6}" text-anchor="middle">${R.fmt(h.createdAt, tz, { month: 'short' })}</text>`).join('');
    // direct labels at line ends, nudged apart to avoid collisions
    const ends = R.SKILLS.map(([k, label, c]) => ({ k, label, c, v: history.at(-1)[k], yy: y(history.at(-1)[k]) })).sort((a, b) => a.yy - b.yy);
    for (let i = 1; i < ends.length; i++) if (ends[i].yy - ends[i - 1].yy < 13) ends[i].yy = ends[i - 1].yy + 13;
    const series = R.SKILLS.map(([k, , c]) => {
      const d = history.map((h, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(h[k]).toFixed(1)}`).join(' ');
      return `<g class="series"><path class="draw" d="${d}" style="stroke:${c}"/>${history.map((h, i) => `<circle cx="${x(i)}" cy="${y(h[k])}" r="4" style="fill:${c}"/>`).join('')}</g>`;
    }).join('');
    const labels = ends.map((d) => `<text x="${W - Rr + 8}" y="${d.yy + 4}" style="fill:var(--ink-2);font-size:11px;font-weight:600">${d.label} ${d.v}</text>`).join('');
    const hits = history.map((h, i) => `<rect x="${x(i) - 22}" y="${T}" width="44" height="${H - T - B}" fill="transparent" data-i="${i}"/>`).join('');
    return `<div style="position:relative" class="chart-wrap" data-history='${e(JSON.stringify(history.map((h) => ({ d: R.fmt(h.createdAt, tz, { month: 'long', year: 'numeric' }), r: h.reading, w: h.writing, l: h.listening, s: h.speaking }))))}'>
      <svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Monthly skill scores out of 10">
        <g class="grid axis">${grid}</g><g class="axis">${xl}</g>${series}${labels}<line class="xhair" x1="0" x2="0" y1="${T}" y2="${H - B}" stroke="var(--ink)" stroke-opacity=".2" style="display:none"/>${hits}
      </svg>
      <div class="chart-tip"></div>
      <div class="legend mt-1">${R.SKILLS.map(([, l, c]) => `<span><i style="--c:${c}"></i>${l}</span>`).join('')}</div>
    </div>`;
  };
  R.mountCharts = (root) => {
    R.$$('.chart-wrap', root).forEach((w) => {
      const data = JSON.parse(w.dataset.history); const tip = R.$('.chart-tip', w); const xh = R.$('.xhair', w); const svg = R.$('svg', w);
      R.$$('rect[data-i]', w).forEach((r) => {
        r.addEventListener('mouseenter', () => {
          const i = +r.dataset.i; const h = data[i]; const cx = +r.getAttribute('x') + 22;
          xh.setAttribute('x1', cx); xh.setAttribute('x2', cx); xh.style.display = '';
          tip.innerHTML = `<b>${h.d}</b><br>Reading ${h.r} · Writing ${h.w}<br>Listening ${h.l} · Speaking ${h.s}`;
          const scale = svg.getBoundingClientRect().width / 560;
          tip.style.left = `${Math.min(cx * scale + 12, svg.getBoundingClientRect().width - 170)}px`; tip.style.top = '10px'; tip.classList.add('show');
        });
        r.addEventListener('mouseleave', () => { tip.classList.remove('show'); xh.style.display = 'none'; });
      });
    });
  };

  // ---------- Simulated Google Calendar invite email ----------
  R.emailView = (m) => {
    const me = R.user(m.toUserId);
    const tz = me.tz;
    const head = (from, fromName) => `<div class="ghead"><h3 class="gsubj">${e(m.subject)}</h3>
      <div class="gfrom"><div class="avatar sm" style="--a:#1a73e8"><span>${fromName[0]}</span></div><div><b style="color:#202124">${fromName}</b> &lt;${from}&gt;<br>to ${e(me.email)} · ${R.fmt(m.createdAt, tz, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</div></div></div>`;
    if (m.kind === 'invite' || m.kind === 'cancel') {
      const b = R.db.state.bookings.find((x) => x.id === m.bookingId);
      if (!b) return '<p>Class not found.</p>';
      const t = R.user(b.teacherId), s = R.user(b.learnerId), l = R.lang(b.language);
      const cancelled = m.kind === 'cancel';
      const organizer = t.teacher.calendar || 'classes@rootora.academy';
      return `<div class="gmail">${head('calendar-notification@google.com', 'Google Calendar')}
        <div class="gbody">
          <div class="ginvite"><div class="gbar" style="${cancelled ? 'background:#d93025' : ''}"></div><div class="gin">
            ${cancelled ? '<div style="color:#d93025;font-size:.85rem;margin-bottom:6px">This event has been cancelled.</div>' : ''}
            <h4 class="gtitle">Rootora · ${b.kind === 'placement' ? 'Free placement class' : `${l.name} class`} — ${e(t.name)}</h4>
            <div class="grow">${I('clock', 18)}<div>${R.fDayLong(b.start, tz)}<br>${R.fTime(b.start, tz)} – ${R.fTime(b.end, tz)} (${R.tzAbbr(tz, b.start)} · ${e(R.tzLabel(tz))})</div></div>
            ${cancelled ? '' : `<div class="grow">${I('meet', 20)}<div><a class="gmeet" href="${R.meetUrl(b)}" data-action="join" data-id="${b.id}">${I('video', 18)} Join with Google Meet</a><br><span class="glink">meet.google.com/${b.meetCode}</span></div></div>`}
            <div class="grow">${I('users', 18)}<div>${e(t.name)} · <span style="color:#70757a">Organizer</span><br>${e(s.name)}${s.learner?.childName ? ` <span style="color:#70757a">(for ${e(s.learner.childName)})</span>` : ''}<br><span style="color:#70757a">${organizer}</span></div></div>
            ${b.notes ? `<div class="grow">${I('file', 18)}<div>${e(b.notes)}</div></div>` : ''}
            <div class="grow">${I('calendar', 18)}<div>${e(me.name)}${me.id === b.teacherId ? ' · Rootora Teachers' : ''}</div></div>
            ${cancelled ? '' : `<div class="grsvp">Going? <button class="on">Yes</button><button>No</button><button>Maybe</button><span style="margin-left:auto">${I('download', 16)} invite.ics</span></div>`}
          </div></div>
        </div>
        <div class="gfoot">Invitation from Google Calendar. You are receiving this email because you are an attendee on the event. <br><b>Demo note:</b> in the live app Google creates this Meet room and sends this email automatically when a class is booked.</div>
      </div>`;
    }
    if (m.kind === 'welcome') {
      return `<div class="gmail">${head('hello@rootora.academy', 'Rootora Academy')}<div class="gbody" style="background:var(--ivory)">
        <div class="card" style="text-align:center;padding:36px"><div style="display:grid;place-items:center">${R.brandMark(52)}</div>
        <h2 class="h3 mt-2">Namaste, ${e(me.name.split(' ')[0])} 👋</h2>
        <p class="muted" style="max-width:28rem;margin:10px auto 20px">${me.role === 'teacher' ? 'Thank you for joining Rootora. Complete your profile, set your weekly availability and connect Google Calendar so every class gets a Google Meet link automatically.' : 'Your account is ready. Pick a language, meet our teachers and book a class at a time that suits your family — every time is shown in your own time zone.'}</p>
        <a class="btn" href="${me.role === 'teacher' ? '#/teach' : '#/teachers'}">${me.role === 'teacher' ? 'Set up my profile' : 'Find a teacher'} ${I('arrow', 18, 'i-arrow')}</a></div></div></div>`;
    }
    return `<div class="gmail">${head('website@rootora.academy', 'Rootora Website')}<div class="gbody"><p style="white-space:pre-wrap">${e(m.body || '')}</p></div></div>`;
  };
})(window.R);
