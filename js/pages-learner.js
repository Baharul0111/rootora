/* Rootora demo — dashboard shell + learner / parent dashboard */
(function (R) {
  'use strict';
  const e = R.esc, I = R.icon;

  const MENUS = {
    learner: [['', 'Overview', 'grid'], ['classes', 'My classes', 'calendar'], ['progress', 'Progress & reports', 'chart'], ['community', 'Community', 'globe'], ['materials', 'Materials', 'book'], ['fees', 'Fees', 'wallet'], ['certificates', 'Certificates', 'award'], ['inbox', 'Inbox', 'inbox'], ['profile', 'Settings', 'settings']],
    teacher: [['', 'Overview', 'grid'], ['schedule', 'Schedule', 'calendar'], ['availability', 'Availability', 'clock'], ['students', 'Students', 'users'], ['materials', 'Materials', 'book'], ['earnings', 'Earnings', 'wallet'], ['profile', 'Public profile', 'user'], ['integrations', 'Google Meet', 'video'], ['inbox', 'Inbox', 'inbox']],
    admin: [['', 'Overview', 'grid'], ['teachers', 'Teachers', 'cap'], ['learners', 'Families', 'users'], ['bookings', 'Classes', 'calendar'], ['emails', 'Email log', 'mail'], ['messages', 'Messages', 'message'], ['settings', 'Settings', 'settings']],
  };
  const BASE = { learner: '#/learn', teacher: '#/teach', admin: '#/admin' };

  R.dashShell = (role, active, { title, subtitle = '', actions = '', body }) => {
    const me = R.me();
    const unread = R.db.state.emails.filter((m) => m.toUserId === me.id && !m.read).length;
    const toClose = role === 'teacher' ? R.db.state.bookings.filter((b) => b.teacherId === me.id && R.isPast(b) && b.status !== 'cancelled' && !b.attendance).length : 0;
    const pending = role === 'admin' ? R.db.state.users.filter((u) => u.role === 'teacher' && u.status === 'pending').length : 0;
    const count = (k) => (k === 'inbox' && unread ? unread : k === 'schedule' && toClose ? toClose : k === 'teachers' && pending ? pending : 0);
    const items = MENUS[role].map(([k, l, ic]) => `<a class="si ${active === k ? 'active' : ''}" href="${BASE[role]}${k ? `/${k}` : ''}">${I(ic, 19)} ${l}${count(k) ? `<span class="count">${count(k)}</span>` : ''}</a>`).join('');
    const tabs = MENUS[role].slice(0, 6).map(([k, l, ic]) => `<a class="${active === k ? 'active' : ''}" href="${BASE[role]}${k ? `/${k}` : ''}">${I(ic, 20)}${l.replace(/^(My|Public) /, '').split(' ')[0]}</a>`).join('');
    const sub = role === 'learner' && me.learner.learnerType === 'child' && me.learner.childName ? `Parent of ${e(me.learner.childName)}` : role === 'teacher' ? `${me.teacher.languages.map((c) => R.lang(c).name).join(' · ')} teacher` : role === 'admin' ? 'Academy admin' : 'Adult learner';
    return `<div class="dash">
      <aside class="side" aria-label="Dashboard">
        <div class="who">${R.avatar(me)}<div style="min-width:0"><div class="h4" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${e(me.name)}</div><div class="tiny muted">${sub}</div></div></div>
        ${items}
        <div style="margin-top:auto" class="card ivory small"><div class="row" style="gap:8px">${I('globe', 16)}<b>${e(R.tzLabel(me.tz))}</b></div><div class="tiny muted mt-1">All times shown in your time zone (${R.tzAbbr(me.tz)}).</div></div>
      </aside>
      <main class="dash-main page">
        <div class="dash-head"><div><h1 class="h2">${title}</h1>${subtitle ? `<p class="muted mt-1 mb-0" style="margin:6px 0 0">${subtitle}</p>` : ''}</div><div class="row wrap">${actions}</div></div>
        ${body}
      </main>
      <nav class="tabbar" aria-label="Dashboard tabs">${tabs}</nav>
    </div>`;
  };

  const greet = () => { const h = +R.fmt(new Date().toISOString(), R.me().tz, { hour: 'numeric', hourCycle: 'h23' }); return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'; };
  const learnerName = (me) => (me.learner.learnerType === 'child' && me.learner.childName ? me.learner.childName : 'you');

  function learnerData(me) {
    const all = R.bookingsFor(me.id).filter((b) => b.learnerId === me.id);
    const upcoming = all.filter((b) => b.status === 'scheduled' && !R.isPast(b));
    const past = all.filter((b) => b.status === 'cancelled' || R.isPast(b)).reverse();
    const done = all.filter((b) => b.status === 'completed' && b.attendance !== 'absent');
    const marked = all.filter((b) => b.attendance);
    const attendance = marked.length ? Math.round((100 * marked.filter((b) => b.attendance !== 'absent').length) / marked.length) : null;
    const langs = [...new Set([...me.learner.languages, ...all.map((b) => b.language)])];
    const progress = langs.map((code) => {
      const n = done.filter((b) => b.language === code).length;
      const history = R.db.state.assessments.filter((a) => a.learnerId === me.id && a.language === code).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
      return { code, l: R.lang(code), done: n, level: Math.floor(n / R.CLASSES_PER_LEVEL) + 1, pct: Math.round(((n % R.CLASSES_PER_LEVEL) / R.CLASSES_PER_LEVEL) * 100), certs: Math.floor(n / R.CLASSES_PER_LEVEL), history, latest: history.at(-1) };
    });
    return { all, upcoming, past, done, attendance, progress, minutes: done.reduce((s, b) => s + (Date.parse(b.end) - Date.parse(b.start)) / 60000, 0) };
  }

  const nextClassCard = (b, me) => {
    if (!b) return `<div class="card next-class" style="position:relative"><div style="position:absolute;inset:0;opacity:.5;pointer-events:none">${R.orbitSvg()}</div><div style="position:relative"><span class="eyebrow" style="color:var(--marigold)">No upcoming class</span><h2 class="h3 mt-1" style="color:var(--ivory)">Book the next class for ${e(learnerName(me))}</h2><a class="btn hot mt-3" href="#/teachers">Find a time ${I('arrow', 18, 'i-arrow')}</a></div></div>`;
    const t = R.user(b.teacherId); const l = R.lang(b.language); const tz = me.tz;
    return `<div class="card next-class" style="position:relative">
      <div style="position:absolute;inset:0;opacity:.45;pointer-events:none">${R.orbitSvg()}</div>
      <div style="position:relative" class="row between wrap">
        <div style="min-width:240px">
          <span class="badge" style="background:rgba(255,255,255,.14);color:var(--ivory)">${R.isLive(b) ? '<span class="live-dot" style="width:7px;height:7px"></span> Starting soon' : 'Next class'}</span>
          <h2 class="h3 mt-2" style="color:var(--ivory)">${b.kind === 'placement' ? 'Free placement class' : `${l.name} class`} with ${e(t.name)}</h2>
          <div class="muted small mt-1">${R.fDayLong(b.start, tz)} · ${R.fTime(b.start, tz)} – ${R.fTime(b.end, tz)} ${R.tzAbbr(tz, b.start)}</div>
          <div class="row wrap mt-3"><button class="btn ${R.isLive(b) ? 'hot' : ''}" style="${R.isLive(b) ? '' : '--bg:rgba(255,255,255,.12);box-shadow:inset 0 0 0 1.5px rgba(249,235,215,.3)'}" data-action="join" data-id="${b.id}">${I('video', 18)} ${R.isLive(b) ? 'Join Google Meet' : 'Meet link'}</button><button class="btn" style="--bg:transparent;box-shadow:none;color:var(--ivory)" data-action="copy" data-text="${R.meetUrl(b)}">${I('link', 16)} meet.google.com/${b.meetCode}</button></div>
        </div>
        <div class="countdown" data-countdown="${b.start}"></div>
      </div></div>`;
  };

  const tickCountdowns = (root) => {
    const tick = () => R.$$('[data-countdown]', root).forEach((el) => {
      let ms = Math.max(0, Date.parse(el.dataset.countdown) - Date.now());
      const d = Math.floor(ms / 86400000); ms -= d * 86400000; const h = Math.floor(ms / 3600000); ms -= h * 3600000; const m = Math.floor(ms / 60000); const s = Math.floor((ms - m * 60000) / 1000);
      const cells = d > 0 ? [[d, 'days'], [h, 'hrs'], [m, 'min']] : [[h, 'hrs'], [m, 'min'], [s, 'sec']];
      el.innerHTML = cells.map(([v, l]) => `<div><b>${String(v).padStart(2, '0')}</b><span>${l}</span></div>`).join('');
    });
    tick(); R.addTimer(setInterval(tick, 1000));
  };

  // ======================================================================
  R.pages.learn = ({ sub, query }) => {
    const me = R.me();
    const view = sub || '';
    const D = learnerData(me);
    const tz = me.tz;
    const who = learnerName(me);
    let title = '', subtitle = '', actions = `<a class="btn hot" href="#/teachers">${I('plus', 18)} Book a class</a>`, body = '', mount = null;

    if (view === '') {
      title = `${greet()}, ${e(me.name.split(' ')[0])}`;
      subtitle = me.learner.learnerType === 'child' && me.learner.childName ? `Here’s how ${e(me.learner.childName)} is doing.` : 'Here’s your learning at a glance.';
      const main = D.progress[0];
      const events = R.db.state.events.filter((ev) => Date.parse(ev.start) > Date.now()).sort((a, b) => a.start.localeCompare(b.start)).slice(0, 3);
      body = `${query.get('welcome') ? `<div class="card ivory row between wrap" style="margin-bottom:20px"><div class="row"><span class="icon-tile hot">${I('sparkle', 22)}</span><div><b>Welcome to Rootora!</b><div class="small muted">Start with a free 30-minute placement class — a teacher will find the right level.</div></div></div><a class="btn sm hot" href="#/teachers">Book free class</a></div>` : ''}
        <div class="grid" style="grid-template-columns:minmax(0,2fr) minmax(0,1fr)">
          ${nextClassCard(D.upcoming[0], me)}
          <div class="card row" style="gap:18px;align-items:center">
            ${main ? `<div class="ring" style="--p:${main.pct};--c:${main.l.color}"><div><b>${main.pct}%</b><span class="tiny muted">Level ${main.level}</span></div></div><div><div class="eyebrow plain" style="color:var(--muted)">Heritage certificate</div><div class="h4 mt-1">${main.l.name} · Level ${main.level}</div><div class="small muted">${R.CLASSES_PER_LEVEL - (main.done % R.CLASSES_PER_LEVEL)} classes to the next certificate</div><a class="link-arrow small mt-1" href="#/learn/certificates">View ${I('arrowUR', 14)}</a></div>` : R.emptyState('award', 'No classes yet', 'Your certificate progress shows here.')}
          </div>
        </div>
        <div class="grid g-4 mt-2">
          ${[['check', D.done.length, 'Classes completed', ''], ['clock', Math.round(D.minutes / 60), 'Hours learned', ''], ['calCheck', D.attendance ?? 0, 'Attendance', '%'], ['users', new Set(D.all.map((b) => b.teacherId)).size, 'Teachers', '']].map(([ic, v, l, suf], i) =>
            `<div class="card kpi" data-reveal style="--d:${i}"><span class="icon-tile ${i === 2 ? 'warm' : ''}" style="width:40px;height:40px;border-radius:12px">${I(ic, 18)}</span><span class="kv mt-1" data-count="${v}" data-suf="${suf}">0</span><span class="kl">${l}</span></div>`).join('')}
        </div>
        <div class="grid mt-2" style="grid-template-columns:minmax(0,1.4fr) minmax(0,1fr)">
          <div class="card"><div class="card-title"><h2 class="h4">Upcoming classes</h2><a class="link-arrow small" href="#/learn/classes">All ${I('arrowUR', 14)}</a></div>
            <div class="list">${D.upcoming.slice(0, 4).map((b) => R.classRow(b, 'learner')).join('') || R.emptyState('calendar', 'Nothing booked', 'Pick a teacher and time that suits you.', '<a class="btn sm" href="#/teachers">Find a teacher</a>')}</div></div>
          <div class="card"><div class="card-title"><h2 class="h4">Latest assessment</h2><a class="link-arrow small" href="#/learn/progress">Reports ${I('arrowUR', 14)}</a></div>
            ${main?.latest ? `<div class="small muted" style="margin-bottom:12px">${main.l.name} · ${R.fmt(main.latest.createdAt, tz, { month: 'long', year: 'numeric' })}</div><div class="stack">${R.SKILLS.map(([k, l, c]) => `<div class="skill-row"><span>${l}</span><div class="progress"><i data-w="${main.latest[k] * 10}%" style="--c:${c}"></i></div><b>${main.latest[k]}</b></div>`).join('')}</div><p class="small mt-2 mb-0" style="color:var(--ink-2)">“${e(main.latest.comment)}”</p>` : R.emptyState('chart', 'No report yet', 'Teachers add a 4-skill report every month.')}
          </div>
        </div>
        <div class="card mt-2"><div class="card-title"><h2 class="h4">Coming up in the community</h2><a class="link-arrow small" href="#/learn/community">All events ${I('arrowUR', 14)}</a></div>
          <div class="grid g-3">${events.map((ev) => eventCard(ev, me)).join('')}</div></div>`;
      mount = (root) => { tickCountdowns(root); R.$$('.progress > i[data-w]', root).forEach((b) => requestAnimationFrame(() => { b.style.width = b.dataset.w; })); bindRsvp(root); };
    }

    if (view === 'classes') {
      title = 'My classes'; subtitle = `Attendance, join links and class notes for ${e(who)}.`;
      const tabs = { upcoming: D.upcoming, past: D.past.filter((b) => b.status !== 'cancelled'), cancelled: D.past.filter((b) => b.status === 'cancelled') };
      const tab = query.get('tab') || 'upcoming';
      body = `<div class="seg" role="tablist">${Object.entries(tabs).map(([k, v]) => `<button data-tab="${k}" aria-pressed="${tab === k}">${k[0].toUpperCase() + k.slice(1)} <span class="badge gray" style="padding:1px 6px">${v.length}</span></button>`).join('')}</div>
        <div class="card mt-2"><div class="list" id="clist"></div></div>`;
      mount = (root) => {
        const render = (k) => { R.$('#clist', root).innerHTML = tabs[k].map((b) => R.classRow(b, 'learner')).join('') || R.emptyState('calendar', 'Nothing here', k === 'upcoming' ? 'Book a class with any teacher.' : 'No classes yet.', k === 'upcoming' ? '<a class="btn sm" href="#/teachers">Find a teacher</a>' : ''); };
        R.$$('[data-tab]', root).forEach((b) => b.addEventListener('click', () => { R.$$('[data-tab]', root).forEach((x) => x.setAttribute('aria-pressed', x === b)); render(b.dataset.tab); }));
        render(tab);
      };
    }

    if (view === 'progress') {
      title = 'Progress & reports'; subtitle = 'Monthly assessment of reading, writing, listening and speaking — scored out of 10 by the teacher.';
      actions = `<button class="btn ghost" onclick="window.print()">${I('print', 18)} Print report</button>`;
      body = D.progress.map((p) => `<div class="card" style="margin-bottom:20px">
          <div class="card-title"><div class="row"><span class="${p.l.fontClass}" style="font-size:2rem;color:${p.l.color}">${p.l.native}</span><div><h2 class="h3">${p.l.name}</h2><div class="small muted">Level ${p.level} · ${R.LEVELS[Math.min(p.level, 4) - 1].name} · ${R.plural(p.done, 'class', 'classes')} completed</div></div></div><span class="chip dot" style="--c:${p.l.color}">${p.pct}% of level</span></div>
          <div class="grid" style="grid-template-columns:minmax(0,1.6fr) minmax(0,1fr)">
            <div>${R.skillChart(p.history, tz)}</div>
            <div class="stack">${p.latest ? R.SKILLS.map(([k, l, c]) => `<div class="skill-row"><span>${l}</span><div class="progress"><i data-w="${p.latest[k] * 10}%" style="--c:${c}"></i></div><b>${p.latest[k]}</b></div>`).join('') + `<div class="card ivory small mt-2"><b>Teacher’s note</b><p class="mb-0" style="margin:6px 0 0">${e(p.latest.comment)}</p></div>` : '<p class="small muted">First report after the first month of classes.</p>'}</div>
          </div></div>`).join('') + `
        <div class="card"><div class="card-title"><h2 class="h4">Attendance record</h2><span class="chip solid">${D.attendance ?? '—'}% attended</span></div>
        <div class="table-wrap"><table class="table"><thead><tr><th>Date</th><th>Class</th><th>Teacher</th><th>Attendance</th><th>Teacher note</th></tr></thead><tbody>
        ${D.past.filter((b) => b.status !== 'cancelled').slice(0, 20).map((b) => `<tr><td>${R.fDay(b.start, tz)}</td><td>${R.lang(b.language).name}</td><td>${e(R.user(b.teacherId).name)}</td><td>${b.attendance === 'absent' ? '<span class="badge warm">Absent</span>' : b.attendance ? '<span class="badge">Present</span>' : '<span class="badge gray">Pending</span>'}</td><td class="small muted">${e(b.teacherNote || '—')}</td></tr>`).join('')}</tbody></table></div></div>`;
      mount = (root) => { R.mountCharts(root); R.$$('.progress > i[data-w]', root).forEach((b) => requestAnimationFrame(() => { b.style.width = b.dataset.w; })); };
    }

    if (view === 'community') {
      title = 'Global student community'; subtitle = 'Festival sessions, Meet Your Roots talks and show-and-tell with children from other countries.';
      actions = '';
      const evs = R.db.state.events.slice().sort((a, b) => a.start.localeCompare(b.start));
      body = `<div class="grid g-3">${evs.map((ev) => eventCard(ev, me, true)).join('')}</div>`;
      mount = bindRsvp;
    }

    if (view === 'materials') {
      title = 'Learning materials'; subtitle = 'Worksheets, stories and videos shared by your teachers.';
      const tids = new Set(D.all.map((b) => b.teacherId));
      const mats = R.db.state.materials.filter((m) => tids.has(m.teacherId));
      body = `<div class="grid g-3">${mats.map((m, i) => `<a class="card hover" href="${e(m.url)}" target="_blank" rel="noopener" data-reveal style="--d:${i % 3}"><div class="row between"><span class="icon-tile ${m.kind === 'video' ? 'hot' : m.kind === 'story' ? 'warm' : ''}">${I(m.kind === 'video' ? 'play' : m.kind === 'story' ? 'book' : 'file', 22)}</span>${R.langChip(m.language)}</div><h3 class="h4 mt-2">${e(m.title)}</h3><div class="small muted mt-1">From ${e(R.user(m.teacherId).name)} · ${R.relative(m.createdAt)}</div><span class="link-arrow small mt-2">Open ${I('external', 14)}</span></a>`).join('') || R.emptyState('book', 'No materials yet', 'Teachers share worksheets after your first classes.')}</div>`;
    }

    if (view === 'fees') {
      title = 'Fees & invoices'; subtitle = 'Your plan and monthly invoices. Payments are simulated in this demo.';
      actions = '';
      const plan = R.PRICING.group.find((p) => p.name === me.learner.plan);
      const months = {};
      D.all.filter((b) => b.status !== 'cancelled' && b.price > 0).forEach((b) => { const k = R.dayKey(b.start, tz).slice(0, 7); (months[k] = months[k] || []).push(b); });
      const thisMonth = R.dayKey(new Date().toISOString(), tz).slice(0, 7);
      if (plan && !months[thisMonth]) months[thisMonth] = [];
      const rows = Object.keys(months).sort().reverse().map((k) => {
        const [yy, mm] = k.split('-');
        const label = new Date(Date.UTC(+yy, +mm - 1, 15)).toLocaleString('en-US', { month: 'long', year: 'numeric' });
        const priv = months[k].reduce((s, b) => s + b.price, 0); const total = priv + (plan ? plan.fee : 0);
        const paid = k !== thisMonth || R.db.state.paid[`${me.id}:${k}`];
        return `<tr><td><b>${label}</b></td><td class="small">${plan ? `${plan.name} plan ${R.money(plan.fee)}` : '—'}${months[k].length ? `<br><span class="muted">${R.plural(months[k].length, 'private class', 'private classes')} · ${R.money(priv)}</span>` : ''}</td><td><b>${R.money(total)}</b></td><td>${paid ? '<span class="badge">Paid</span>' : '<span class="badge hot">Due</span>'}</td><td>${paid ? `<button class="btn xs ghost" data-invoice="${k}">${I('download', 14)} Receipt</button>` : `<button class="btn xs hot" data-pay="${k}" data-amt="${total}">Pay ${R.money(total)}</button>`}</td></tr>`;
      }).join('');
      body = `<div class="grid g-3">
          <div class="card price-card ${plan ? 'featured' : ''}" style="grid-column:span 1"><span class="eyebrow plain" style="color:${plan ? 'var(--marigold)' : 'var(--vermilion)'}">Current plan</span><div class="h3">${plan ? `${plan.name} · group` : 'Pay per class'}</div><div class="amt">${plan ? `$${plan.fee}<small> / month</small>` : '—'}</div><div class="small muted">${plan ? `${plan.classes} group classes a month + private classes at teacher rates` : 'Private classes are billed at each teacher’s hourly rate.'}</div><a class="btn ${plan ? 'hot' : ''} sm mt-2" href="#/pricing">Change plan</a></div>
          <div class="card kpi"><span class="icon-tile">${I('wallet', 20)}</span><span class="kv mt-2">${R.money(D.all.filter((b) => b.status !== 'cancelled').reduce((s, b) => s + b.price, 0) + (plan ? plan.fee * 4 : 0))}</span><span class="kl">Paid & billed this term</span></div>
          <div class="card kpi"><span class="icon-tile warm">${I('shield', 20)}</span><span class="h4 mt-2">Secure payments</span><span class="small muted">Card and Apple Pay via Stripe in the live version.</span></div>
        </div>
        <div class="card mt-2"><div class="card-title"><h2 class="h4">Invoices</h2></div><div class="table-wrap"><table class="table"><thead><tr><th>Month</th><th>Items</th><th>Total</th><th>Status</th><th></th></tr></thead><tbody>${rows}</tbody></table></div></div>`;
      mount = (root) => {
        R.$$('[data-pay]', root).forEach((b) => b.addEventListener('click', () => R.modal(`<span class="eyebrow">Demo checkout</span><h2 class="h3 mt-1">Pay ${R.money(b.dataset.amt)}</h2>
          <div class="stack mt-3"><div class="field"><label>Card number</label><input class="input" value="4242 4242 4242 4242" readonly></div><div class="form-grid"><div class="field"><label>Expiry</label><input class="input" value="12 / 30" readonly></div><div class="field"><label>CVC</label><input class="input" value="123" readonly></div></div>
          <button class="btn hot block lg" id="payNow">${I('lock', 18)} Pay securely</button><p class="tiny muted center">Demo only — no real payment is taken.</p></div>`, {
          onMount: (m) => R.$('#payNow', m).addEventListener('click', () => { R.api.pay(b.dataset.pay); R.closeModal(); R.confetti(30); R.toast('Payment received — thank you!', 'check'); R.route(); }),
        })));
        R.$$('[data-invoice]', root).forEach((b) => b.addEventListener('click', () => R.toast('Receipt PDF downloads here in the live app.', 'download')));
      };
    }

    if (view === 'certificates') {
      title = 'Annual Heritage Certificate'; subtitle = `A structured certificate after each academic level (${R.CLASSES_PER_LEVEL} classes plus the level assessment).`;
      actions = '';
      body = `<div class="grid g-2">${D.progress.map((p) => `<div class="card">
          <div class="row" style="gap:20px"><div class="ring" style="--p:${p.pct};--c:${p.l.color}"><div><b>${p.pct}%</b><span class="tiny muted">Level ${p.level}</span></div></div>
          <div><h2 class="h3">${p.l.name} — Level ${p.level} <span class="muted small" style="font-family:var(--font-ui)">${R.LEVELS[Math.min(p.level, 4) - 1].name}</span></h2><p class="small muted">${p.done % R.CLASSES_PER_LEVEL} of ${R.CLASSES_PER_LEVEL} classes done · ${R.CLASSES_PER_LEVEL - (p.done % R.CLASSES_PER_LEVEL)} to go</p>
          <button class="btn sm ghost" data-cert="${p.code}">${I('eye', 16)} Preview certificate</button></div></div></div>`).join('') || R.emptyState('award', 'No certificates yet', 'Book classes to start your first level.')}</div>
        <div class="card ivory mt-2 row">${I('info', 20)}<span class="small">Certificates are issued after the Assessment Board moderates the end-of-level reading, writing, listening and speaking test.</span></div>`;
      mount = (root) => R.$$('[data-cert]', root).forEach((b) => b.addEventListener('click', () => {
        const l = R.lang(b.dataset.cert); const p = D.progress.find((x) => x.code === l.code);
        const name = me.learner.learnerType === 'child' && me.learner.childName ? `${me.learner.childName} ${me.name.split(' ').slice(-1)[0]}` : me.name;
        R.modal(`<div class="cert"><div class="row" style="justify-content:center">${R.brandMark(46)}</div>
          <div class="eyebrow plain mt-2" style="justify-content:center;color:var(--vermilion)">Rootora Academy · Annual Heritage Certificate</div>
          <p class="small muted mt-2">This certifies that</p><div class="display" style="font-size:2.6rem;color:var(--emerald)">${e(name)}</div>
          <p class="small muted mt-1">has successfully completed</p><div class="h3"><span class="${l.fontClass}">${l.native}</span> · ${l.name} Level ${p.level} — ${R.LEVELS[Math.min(p.level, 4) - 1].name}</div>
          <p class="small muted mt-1">in reading, writing, listening and speaking.</p>
          <svg class="seal" viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#E34222"/><circle cx="50" cy="50" r="36" fill="none" stroke="#F9EBD7" stroke-dasharray="3 3"/><path d="M50 26l6 13 14 2-10 10 2 14-12-7-12 7 2-14-10-10 14-2z" fill="#F9EBD7"/></svg>
          <div class="row between mt-3 small" style="padding:0 20px"><div><b>Marufa Ahmed</b><div class="tiny muted">Co-Founder</div></div><div class="tiny muted">${p.pct < 100 ? 'PREVIEW' : R.fmt(new Date().toISOString(), tz, { month: 'long', year: 'numeric' })}</div><div><b>BM Mazumdar</b><div class="tiny muted">Academic Director</div></div></div></div>
          <div class="row mt-2" style="justify-content:center"><button class="btn ghost sm" onclick="window.print()">${I('print', 16)} Print</button></div>`, { wide: true });
      }));
    }

    if (view === 'inbox') { ({ title, subtitle, body, mount } = R.inboxView(me)); actions = ''; }

    if (view === 'profile') {
      title = 'Settings'; subtitle = 'Your family details and preferences.'; actions = '';
      body = `<form class="card" id="pf" style="max-width:760px"><div class="form-grid">
          <div class="field"><label>Your name</label><input class="input" name="name" value="${e(me.name)}" required></div>
          <div class="field"><label>Email</label><input class="input" value="${e(me.email)}" disabled></div>
          <div class="field full"><span class="label">Who is learning?</span><div class="seg"><button type="button" data-who="child" aria-pressed="${me.learner.learnerType === 'child'}">My child</button><button type="button" data-who="self" aria-pressed="${me.learner.learnerType === 'self'}">Myself</button></div></div>
          <div class="field"><label>Child’s name</label><input class="input" name="childName" value="${e(me.learner.childName || '')}"></div>
          <div class="field"><label>Age</label><input class="input" type="number" name="childAge" value="${me.learner.childAge || ''}"></div>
          <div class="field full"><label>Time zone</label>${R.tzSelect(me.tz, 'name="tz"')}<span class="hint">Every class time across the app follows this setting.</span></div>
          <div class="field full"><span class="label">Languages</span><div class="row wrap">${R.LANGUAGES.map((l) => `<label class="check-card" style="padding:10px 14px"><input type="checkbox" name="languages" value="${l.code}" ${me.learner.languages.includes(l.code) ? 'checked' : ''}><span class="${l.fontClass}">${l.native}</span> <span class="small">${l.name}</span><span class="tick">${I('check', 14)}</span></label>`).join('')}</div></div>
        </div><div class="row mt-3"><button class="btn" type="submit">${I('check', 18)} Save changes</button><span class="small muted">${me.google ? `${I('google', 16)} Signed in with Google` : `${I('lock', 16)} Email & password`}</span></div></form>`;
      mount = (root) => {
        let who = me.learner.learnerType;
        R.$$('[data-who]', root).forEach((b) => b.addEventListener('click', () => { who = b.dataset.who; R.$$('[data-who]', root).forEach((x) => x.setAttribute('aria-pressed', x === b)); }));
        R.$('#pf', root).addEventListener('submit', (ev) => {
          ev.preventDefault(); const d = R.formData(ev.target);
          R.api.updateMe({ base: { name: d.name, tz: d.tz }, learner: { learnerType: who, childName: d.childName, childAge: Number(d.childAge) || null, languages: d.languages } });
          R.toast('Settings saved', 'check'); R.route();
        });
      };
    }

    return { html: R.dashShell('learner', view, { title, subtitle, actions, body }), mount, dash: true };
  };

  // ---------- shared bits ----------
  function eventCard(ev, me, full = false) {
    const going = (R.db.state.rsvps[ev.id] || []).includes(me.id);
    const n = (R.db.state.rsvps[ev.id] || []).length + 14;
    const l = ev.language ? R.lang(ev.language) : null;
    return `<div class="card hover" style="display:flex;flex-direction:column;gap:10px">
      <div class="row between"><span class="badge ${ev.kind === 'Festival' ? 'hot' : ev.kind === 'Meet Your Roots' ? 'warm' : ''}">${ev.kind}</span>${l ? R.langChip(l.code) : '<span class="chip">All languages</span>'}</div>
      <div class="row" style="align-items:flex-start">${R.dateTile(ev.start, me.tz)}<div><h3 class="h4">${e(ev.title)}</h3><div class="small muted">${R.fmt(ev.start, me.tz, { weekday: 'short' })} ${R.fTime(ev.start, me.tz)} ${R.tzAbbr(me.tz, ev.start)} · ${ev.minutes} min</div></div></div>
      ${full ? `<p class="small muted mb-0" style="margin:0">${e(ev.text)}</p><div class="small">${I('mic', 14)} Hosted by ${e(ev.host)}</div>` : ''}
      <div class="row between" style="margin-top:auto"><span class="tiny muted">${n} families going</span><button class="btn xs ${going ? '' : 'ghost'}" data-rsvp="${ev.id}">${going ? `${I('check', 14)} Going` : 'RSVP'}</button></div></div>`;
  }
  function bindRsvp(root) {
    R.$$('[data-rsvp]', root).forEach((b) => b.addEventListener('click', () => {
      const on = R.api.toggleRsvp(b.dataset.rsvp);
      R.toast(on ? 'You’re going! A reminder will be emailed the day before.' : 'RSVP removed', on ? 'check' : 'info');
      R.route();
    }));
  }

  R.inboxView = (me) => {
    const mails = R.db.state.emails.filter((m) => m.toUserId === me.id);
    return {
      title: 'Inbox', subtitle: 'Class invites and updates sent to your email. (Demo: emails are shown here instead of being sent.)',
      body: `<div class="card inbox"><div class="mlist">${mails.map((m, i) => `<button class="mi ${m.read ? '' : 'unread'} ${i === 0 ? 'active' : ''}" data-mail="${m.id}"><div class="row between tiny muted"><span>${m.kind === 'invite' || m.kind === 'cancel' ? 'Google Calendar' : 'Rootora Academy'}</span><span>${R.relative(m.createdAt)}</span></div><div class="small ms" style="margin-top:4px">${e(m.subject)}</div></button>`).join('') || '<div class="empty small">No emails yet.</div>'}</div><div class="mview" id="mview"></div></div>`,
      mount: (root) => {
        const show = (mid) => { const m = mails.find((x) => x.id === mid); if (!m) return; R.api.markRead(mid); R.$('#mview', root).innerHTML = R.emailView(m); R.$$('.mi', root).forEach((b) => { b.classList.toggle('active', b.dataset.mail === mid); if (b.dataset.mail === mid) b.classList.remove('unread'); }); R.refreshChrome?.(); };
        R.$$('[data-mail]', root).forEach((b) => b.addEventListener('click', () => show(b.dataset.mail)));
        if (mails[0]) show(mails[0].id);
      },
    };
  };
})(window.R);
