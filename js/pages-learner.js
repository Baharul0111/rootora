/* Rootora v2 — dashboard shell + parent / learner dashboard */
(function (R) {
  'use strict';
  const e = R.esc, I = R.icon;

  // Dashboard menus per role (exposed so feature modules can extend them)
  const MENUS = R.MENUS = {
    learner: [['', 'Home'], ['children', 'My Children'], ['classes', 'Classes & Schedule'], ['homework', 'Homework'], ['materials', 'Materials'], ['progress', 'Assessments'], ['reports', 'Monthly Reports'], ['subjects', 'Programmes'], ['community', 'Community'], ['fees', 'Payments & Plan'], ['support', 'Messages & Support'], ['inbox', 'Inbox'], ['profile', 'Settings']],
    student: [['', 'My Day'], ['classes', 'My Classes'], ['subjects', 'My Subjects'], ['teachers', 'My Teachers'], ['timetable', 'My Timetable'], ['homework', 'My Homework'], ['materials', 'My Materials'], ['assessments', 'My Assessments'], ['progress', 'My Progress'], ['achievements', 'My Achievements'], ['certificates', 'My Certificates'], ['practice', 'Practice Zone']],
    teacher: [['', 'Home'], ['schedule', 'Schedule'], ['availability', 'Availability'], ['students', 'My Students'], ['attendance', 'Attendance'], ['homework', 'Homework'], ['assessments', 'Assessments'], ['materials', 'Worksheets & Materials'], ['parents', 'Parent Messages'], ['profile', 'Profile'], ['inbox', 'Inbox']],
    expert: [['', 'Home'], ['placements', 'Placement Assessments'], ['reviews', 'Work Reviews'], ['outcomes', 'Learning Outcomes'], ['curriculum', 'Curriculum Review'], ['guidance', 'Teacher Guidance']],
    admin: [['', 'Overview'], ['enquiries', 'Admissions & Enquiries'], ['students', 'Students'], ['families', 'Parents'], ['faculty', 'Faculty Profiles'], ['staff', 'Staff & Permissions'], ['programmes', 'Programmes'], ['bookings', 'Class Schedule'], ['assignments', 'Assignments'], ['attendance', 'Attendance'], ['assessments', 'Assessments & Reports'], ['payments', 'Payments'], ['fees', 'Fees & Discounts'], ['content', 'Website Content'], ['notifications', 'Notifications'], ['complaints', 'Complaints & Support'], ['analytics', 'Reports & Analytics'], ['activity', 'Activity Log'], ['teachers', 'Demo Teachers'], ['emails', 'Emails'], ['messages', 'Messages']],
  };
  const BASE = R.DASH_BASE = { learner: '#/learn', teacher: '#/teach', admin: '#/admin', student: '#/student', expert: '#/expert' };

  R.dashShell = (role, active, { title, sub = '', actions = '', body }) => {
    const me = R.me();
    const unread = R.db.state.emails.filter((m) => m.toUserId === me.id && !m.read).length;
    const toClose = role === 'teacher' ? R.db.state.bookings.filter((b) => b.teacherId === me.id && R.isPast(b) && b.status !== 'cancelled' && !b.attendance).length : 0;
    const pending = role === 'admin' ? R.db.state.users.filter((u) => u.role === 'teacher' && u.status === 'pending').length : 0;
    const count = (k) => (k === 'inbox' ? unread : k === 'schedule' ? toClose : k === 'teachers' ? pending : (R.menuCount ? R.menuCount(role, k, me) : 0));
    const link = (k) => `${BASE[role]}${k ? `/${k}` : ''}`;
    return `<div class="dash">
      <aside class="side" aria-label="Dashboard">
        <div style="margin-bottom:28px">${R.avatar(me, 'lg')}<div class="h3 mt-2">${e(me.name.split(' ')[0])}</div><div class="label muted">${role === 'learner' ? (me.learner?.childName ? `Parent of ${e(me.learner.childName)}` : 'Parent') : ({ teacher: 'Teacher', student: 'Student', expert: 'Academic Expert', admin: 'CEO · Admin' })[role] || ''}</div></div>
        ${MENUS[role].map(([k, l]) => `<a class="si ${active === k ? 'active' : ''}" href="${link(k)}">${l}${count(k) && active !== k ? `<span class="count">${count(k)}</span>` : ''}</a>`).join('')}
        <div class="label muted" style="margin-top:auto">${e(R.tzLabel(me.tz))}<br>${R.tzAbbr(me.tz)}</div>
      </aside>
      <main class="dash-main page">
        <div class="dash-head"><div><h1 class="h1">${title}</h1>${sub ? `<p class="muted mt-2" style="margin-bottom:0">${sub}</p>` : ''}</div><div class="row wrap">${actions}</div></div>
        ${body}
      </main>
      <nav class="tabbar">${MENUS[role].slice(0, 5).map(([k, l]) => `<a class="${active === k ? 'active' : ''}" href="${link(k)}">${l}</a>`).join('')}</nav>
    </div>`;
  };

  R.nextCard = (b, me, perspective = 'learner') => {
    const tz = me.tz;
    if (!b) return `<div class="next">${R.knot({ ball: false, orbit: false })}<div style="position:relative;max-width:60%"><div class="label">Next class</div><div class="h2 mt-2">Nothing booked<br><em>yet.</em></div><a class="btn solid mt-4" href="${perspective === 'teacher' ? '#/teach/availability' : '#/teachers'}">${perspective === 'teacher' ? 'Open hours' : 'Find a time'} ${I('chevR', 14)}</a></div></div>`;
    const t = R.user(b.teacherId), s = R.user(b.learnerId), l = R.lang(b.language);
    const live = R.isLive(b);
    return `<div class="next">${R.knot({ ball: false })}
      <div style="position:relative;max-width:62%">
        <div class="row"><span class="label">${live ? '<span class="live"></span>&nbsp; Starting soon' : 'Next class'}</span></div>
        <div class="time mt-2">${R.fTime(b.start, tz)}</div>
        <div class="h3 mt-1"><em>${R.fDayLong(b.start, tz)}</em></div>
        <p class="mt-2" style="margin-bottom:0">${b.kind === 'placement' ? 'Free placement' : l.name} with ${e(perspective === 'teacher' ? R.displayLearner(s) : t.name)}</p>
        <div class="row wrap mt-3"><button class="btn ${live ? 'tomato' : 'solid'}" data-action="join" data-id="${b.id}">${live ? 'Join Google Meet' : 'Meet link'} ${I('chevR', 14)}</button>${live ? '' : ''}</div>
        <div class="countdown mt-3" data-countdown="${b.start}"></div>
      </div></div>`;
  };

  R.tickCountdowns = (root) => {
    const tick = () => R.$$('[data-countdown]', root).forEach((el) => {
      let ms = Math.max(0, Date.parse(el.dataset.countdown) - Date.now());
      const d = Math.floor(ms / 864e5); ms -= d * 864e5; const h = Math.floor(ms / 36e5); ms -= h * 36e5; const m = Math.floor(ms / 6e4); const s = Math.floor((ms - m * 6e4) / 1000);
      el.innerHTML = (d > 0 ? [[d, 'Days'], [h, 'Hrs'], [m, 'Min']] : [[h, 'Hrs'], [m, 'Min'], [s, 'Sec']]).map(([v, l]) => `<div><b>${String(v).padStart(2, '0')}</b><span>${l}</span></div>`).join('');
    });
    tick(); R.addTimer(setInterval(tick, 1000));
  };

  function data(me) {
    const all = R.bookingsFor(me.id).filter((b) => b.learnerId === me.id);
    const upcoming = all.filter((b) => b.status === 'scheduled' && !R.isPast(b));
    const past = all.filter((b) => b.status === 'cancelled' || R.isPast(b)).reverse();
    const done = all.filter((b) => b.status === 'completed' && b.attendance !== 'absent');
    const marked = all.filter((b) => b.attendance);
    const attendance = marked.length ? Math.round((100 * marked.filter((b) => b.attendance !== 'absent').length) / marked.length) : 0;
    const langs = [...new Set([...me.learner.languages, ...all.map((b) => b.language)])];
    const progress = langs.map((code) => {
      const n = done.filter((b) => b.language === code).length;
      const history = R.db.state.assessments.filter((a) => a.learnerId === me.id && a.language === code).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
      return { code, l: R.lang(code), done: n, level: Math.floor(n / R.CLASSES_PER_LEVEL) + 1, pct: Math.round(((n % R.CLASSES_PER_LEVEL) / R.CLASSES_PER_LEVEL) * 100), history, latest: history.at(-1) };
    });
    return { all, upcoming, past, done, attendance, progress };
  }

  // ======================================================================
  R.pages.learn = ({ sub, query }) => {
    const me = R.me(); const tz = me.tz;
    let view = sub || '';
    if (view === 'materials') view = 'classes';
    if (view === 'certificates') view = 'progress';
    const D = data(me);
    const child = me.learner.learnerType === 'child' && me.learner.childName ? me.learner.childName : null;
    let title = '', subt = '', actions = `<a class="btn solid" href="#/teachers">Book a class ${I('chevR', 14)}</a>`, body = '', mount = null;

    if (view === '') {
      title = `Hello, <em>${e(me.name.split(' ')[0])}.</em>`;
      subt = child ? `Here’s ${e(child)}’s week.` : '';
      const main = D.progress.find((p) => p.done) || D.progress[0];
      body = `${query.get('welcome') ? `<div class="panel lav row between wrap" style="margin-bottom:28px"><div class="h3">Welcome! Start with a <em>free class.</em></div><a class="btn solid" href="#/teachers">Book free class</a></div>` : ''}
        ${R.nextCard(D.upcoming[0], me)}
        <div class="kpis mt-4">
          <div><b>${D.done.length}</b><span class="label muted">Classes done</span></div>
          <div><b>${D.attendance}%</b><span class="label muted">Attendance</span></div>
          <div><b>${main ? `${main.pct}%` : '—'}</b><span class="label muted">${main ? `${main.l.name} level ${main.level}` : 'Level progress'}</span></div>
        </div>
        ${main && main.history.length ? `<div class="grid mt-3" style="grid-template-columns:minmax(0,1.5fr) minmax(0,1fr)" data-reveal>
          <div class="panel"><div class="row between"><div><div class="label muted">${main.l.name} · average score</div><div class="h3 mt-1">Monthly progress</div></div><a class="link" href="#/learn/progress">Report ${I('arrowUR', 14)}</a></div>
            <div class="mt-2">${R.areaChart(main.history.map((h) => Math.round(((h.reading + h.writing + h.listening + h.speaking) / 4) * 10) / 10), main.history.map((h) => R.fmt(h.createdAt, tz, { month: 'short' })), { max: 10 })}</div></div>
          <div style="display:grid;gap:16px">
            <div class="panel row" style="gap:16px">${R.donut(D.attendance)}<div><div class="h4">Attendance</div><div class="small muted">${D.done.length} classes attended</div></div></div>
            <div class="panel"><div class="h4" style="margin-bottom:6px">Latest skills</div>${R.hbars(R.SKILLS.map(([k, l]) => [l, main.latest[k], 10]))}</div>
          </div></div>` : ''}
        <div class="mt-6"><div class="row between"><div class="label">Coming up</div><a class="link" href="#/learn/classes">All ${I('arrowUR', 14)}</a></div>
          <div class="list mt-2">${D.upcoming.slice(1, 4).map((b) => R.classRow(b, 'learner')).join('') || '<p class="muted mt-2">Nothing else booked.</p>'}</div></div>`;
      mount = R.tickCountdowns;
    }

    if (view === 'classes') {
      title = 'Classes';
      const tab = query.get('tab') || 'upcoming';
      const tabs = { upcoming: D.upcoming, past: D.past };
      const tids = new Set(D.all.map((b) => b.teacherId));
      const mats = R.db.state.materials.filter((m) => tids.has(m.teacherId));
      body = `<div class="tabs" role="tablist">${Object.keys(tabs).map((k) => `<button data-tab="${k}" aria-pressed="${tab === k}">${k} · ${tabs[k].length}</button>`).join('')}</div>
        <div class="list mt-3" id="clist"></div>
        <div class="mt-6"><div class="label">Materials from teachers</div>
          <div class="list mt-2">${mats.map((m) => `<a class="li" href="${e(m.url)}" target="_blank" rel="noopener"><div class="grow"><div class="title">${e(m.title)}</div><div class="small muted">${R.lang(m.language).name} · ${e(R.user(m.teacherId).name)}</div></div><span class="circle-btn" style="width:40px;height:40px">${I('arrowUR', 16)}</span></a>`).join('') || '<p class="muted">Shared after your first classes.</p>'}</div></div>`;
      mount = (root) => {
        const render = (k) => { R.$('#clist', root).innerHTML = tabs[k].map((b) => R.classRow(b, 'learner')).join('') || R.emptyState('Nothing here', 'Book a class with any teacher.', '<a class="btn solid" href="#/teachers">Find a teacher</a>'); };
        R.$$('[data-tab]', root).forEach((b) => b.addEventListener('click', () => { R.$$('[data-tab]', root).forEach((x) => x.setAttribute('aria-pressed', x === b)); render(b.dataset.tab); }));
        render(tab);
      };
    }

    if (view === 'progress') {
      title = 'Progress'; subt = 'Scored out of 10 by the teacher, every month.';
      actions = '';
      body = D.progress.map((p) => `<section style="margin-bottom:72px">
          <div class="row between wrap" style="gap:24px">
            <div class="row" style="gap:20px"><span class="${p.l.fontClass}" style="font-size:3.6rem;line-height:1">${p.l.native}</span><div><div class="h3">${p.l.name}</div><div class="label muted">Level ${p.level} · ${R.LEVELS[Math.min(p.level, 4) - 1].name}</div></div></div>
            <div class="row" style="gap:18px"><div class="ring" style="--p:${p.pct};--rb:var(--bg)"><b>${p.pct}%</b></div><div><div class="label">Certificate</div><div class="small muted">${R.CLASSES_PER_LEVEL - (p.done % R.CLASSES_PER_LEVEL)} classes to go</div><button class="link mt-1" data-cert="${p.code}">Preview ${I('arrowUR', 14)}</button></div></div>
          </div>
          <div class="panel mt-4" style="padding:8px 28px">${R.SKILLS.map(([k, l]) => `<div class="skill"><span class="label">${l}</span><span class="score">${p.latest ? p.latest[k] : '—'}<small>/10</small></span>${R.spark(p.history, k, tz)}</div>`).join('')}</div>
          ${p.latest ? `<p class="quote mt-3" style="max-width:40rem">“${e(p.latest.comment)}”</p><div class="label muted mt-1">${e(R.user(p.latest.teacherId).name)} · ${R.fmt(p.latest.createdAt, tz, { month: 'long' })}</div>` : ''}
        </section>`).join('') || R.emptyState('No reports yet', 'Your first report arrives after a month of classes.');
      mount = (root) => R.$$('[data-cert]', root).forEach((b) => b.addEventListener('click', () => {
        const p = D.progress.find((x) => x.code === b.dataset.cert);
        const name = child ? `${child} ${me.name.split(' ').slice(-1)[0]}` : me.name;
        R.modal(`<div class="cert"><div style="display:grid;place-items:center">${R.brandMark(48)}</div>
          <div class="label mt-3">Annual Heritage Certificate</div>
          <div class="mega mt-3" style="font-size:3.6rem">${e(name)}</div>
          <p class="muted mt-2">has completed</p>
          <div class="h2"><em>${p.l.name} · Level ${p.level}</em></div>
          <div class="row between mt-6 small" style="padding:0 12px"><div><b>Begum Marufa Mazumdar</b><div class="label muted">Chief Academic Director</div></div><span class="tag ${p.pct < 100 ? '' : 'lime'}">${p.pct < 100 ? 'Preview' : 'Issued'}</span><div><b>Dr. Niaz Ahmed</b><div class="label muted">Director, Research & Evaluation</div></div></div></div>`, { wide: true });
      }));
    }

    if (view === 'subjects') {
      title = 'History & <em>Basic Law.</em>';
      subt = 'Indian History and Indian Basic Law — taught in Hindi, Assamese and Bengali.';
      const mine = R.LANGUAGES.filter((l) => me.learner.languages.includes(l.code));
      const langs = mine.length ? mine : R.LANGUAGES;
      body = R.SUBJECTS.map((sub, si) => `<div class="panel${si ? ' mt-4' : ''}" data-reveal>
          <div class="row between wrap"><div><div class="label muted">${e(sub.tagline)}</div><div class="h3 mt-1">${sub.name}</div></div>${I(sub.icon, 24)}</div>
          <p class="muted mt-2">${sub.text}</p>
          <div class="row wrap mt-2">${langs.map((l) => `<span class="tag dot" style="--c:${R.langAccent(l.code)}"><span class="${l.fontClass}">${sub.native[l.code]}</span> · ${l.name}</span>`).join('')}</div>
          <div class="grid g2 mt-3" style="gap:32px;align-items:start">
            <div><div class="eyebrow">Topics</div>${sub.topics.map(([t, d], i) => `<div style="padding:14px 0;border-bottom:1px solid var(--line)"><div class="h4">0${i + 1} · ${t}</div><div class="small muted mt-1">${d}</div></div>`).join('')}</div>
            <div><div class="eyebrow">By level</div>${R.LEVELS.map((lv, i) => `<div class="row between" style="padding:14px 0;border-bottom:1px solid var(--line);gap:16px;align-items:start"><span class="h4">${lv.n} · ${lv.name}</span><span class="small muted" style="text-align:right">${sub.levels[i]}</span></div>`).join('')}</div>
          </div></div>`).join('');
      actions = `<a class="btn solid" href="#/heritage">Roots of India ${I('chevR', 14)}</a>`;
    }

    if (view === 'community') {
      title = 'Community'; subt = 'Festivals, talks and show-and-tell with children worldwide.'; actions = '';
      const evs = R.db.state.events.slice().sort((a, b) => a.start.localeCompare(b.start));
      body = `<div class="list">${evs.map((ev) => { const going = (R.db.state.rsvps[ev.id] || []).includes(me.id); return `<div class="li" style="padding:28px 0">${R.whenTile(ev.start, tz)}<div class="grow"><div class="label muted">${ev.kind}</div><div class="h3 mt-1">${e(ev.title)}</div><div class="small muted mt-1">${R.fTime(ev.start, tz)} · ${e(ev.host)}</div></div><button class="btn sm ${going ? 'lime' : ''}" data-rsvp="${ev.id}">${going ? `${I('check', 14)} Going` : 'RSVP'}</button></div>`; }).join('')}</div>`;
      mount = (root) => R.$$('[data-rsvp]', root).forEach((b) => b.addEventListener('click', () => { const on = R.api.toggleRsvp(b.dataset.rsvp); R.toast(on ? 'You’re going!' : 'RSVP removed', on ? 'check' : 'info'); R.route(); }));
    }

    if (view === 'fees') {
      title = 'Fees'; actions = '';
      const plan = R.PRICING.group.find((p) => p.name === me.learner.plan);
      const months = {};
      D.all.filter((b) => b.status !== 'cancelled' && b.price > 0).forEach((b) => { const k = R.dayKey(b.start, tz).slice(0, 7); (months[k] = months[k] || []).push(b); });
      const cur = R.dayKey(new Date().toISOString(), tz).slice(0, 7);
      if (plan && !months[cur]) months[cur] = [];
      const due = (() => { const priv = (months[cur] || []).reduce((s, b) => s + b.price, 0); return priv + (plan ? plan.fee : 0); })();
      const curPaid = R.db.state.paid[`${me.id}:${cur}`];
      body = `<div class="grid g2">
          <div class="panel lav"><div class="label">Plan</div><div class="h2 mt-2">${plan ? `${plan.name}<br><em>group</em>` : 'Pay per<br><em>class</em>'}</div><div class="label mt-3">${plan ? `$${plan.fee} / month · ${plan.classes} classes` : 'Teacher hourly rates'}</div></div>
          <div class="panel"><div class="label">This month</div><div class="serif mt-2" style="font-size:4.6rem;line-height:.9">$${due}</div><div class="mt-3">${curPaid ? '<span class="tag lime">Paid</span>' : `<button class="btn tomato" id="payNow">Pay $${due} ${I('chevR', 14)}</button>`}</div></div>
        </div>
        <div class="mt-6"><div class="label">History</div><table class="table mt-2"><thead><tr><th>Month</th><th>Total</th><th>Status</th></tr></thead><tbody>
        ${Object.keys(months).sort().reverse().map((k) => { const total = months[k].reduce((s, b) => s + b.price, 0) + (plan ? plan.fee : 0); const paid = k !== cur || curPaid; return `<tr><td>${new Date(Date.UTC(+k.slice(0, 4), +k.slice(5, 7) - 1, 15)).toLocaleString('en-US', { month: 'long', year: 'numeric' })}</td><td class="serif" style="font-size:1.4rem">$${total}</td><td>${paid ? '<span class="tag ghost">Paid</span>' : '<span class="tag tomato">Due</span>'}</td></tr>`; }).join('')}</tbody></table></div>`;
      mount = (root) => R.$('#payNow', root)?.addEventListener('click', () => R.modal(`<div class="label">Demo checkout</div><div class="mega mt-2" style="font-size:4.4rem">$${due}</div>
        <div class="stack mt-3"><div class="field"><label>Card</label><input class="input" value="4242 4242 4242 4242" readonly></div><button class="btn solid block" id="pay">${I('lock', 16)} Pay securely</button><p class="tiny muted center">No real payment is taken.</p></div>`, {
        onMount: (m) => R.$('#pay', m).addEventListener('click', () => { R.api.pay(cur); R.closeModal(); R.confetti(30); R.toast('Payment received', 'check'); R.route(); }),
      }));
    }

    if (view === 'inbox') { ({ title, sub: subt, body, mount } = R.inboxView(me)); actions = ''; }

    if (view === 'profile') {
      title = 'Settings'; actions = '';
      body = `<form id="pf" class="stack" style="max-width:640px">
        <div class="form-grid">
          <div class="field full"><label>Your name</label><input class="input" name="name" value="${e(me.name)}" required></div>
          <div class="field"><label>Child’s name</label><input class="input" name="childName" value="${e(me.learner.childName || '')}" placeholder="Leave empty if learning yourself"></div>
          <div class="field"><label>Age</label><input class="input" type="number" name="childAge" value="${me.learner.childAge || ''}"></div>
          <div class="field full"><label>Time zone</label>${R.tzSelect(me.tz, 'name="tz"')}</div>
          <div class="field full"><span class="label">Languages</span><div class="row wrap">${R.LANGUAGES.map((l) => `<label class="pick"><input type="checkbox" name="languages" value="${l.code}" ${me.learner.languages.includes(l.code) ? 'checked' : ''}>${l.name}</label>`).join('')}</div></div>
        </div><button class="btn solid mt-3" type="submit">Save</button></form>`;
      mount = (root) => R.$('#pf', root).addEventListener('submit', (ev) => {
        ev.preventDefault(); const d = R.formData(ev.target);
        R.api.updateMe({ base: { name: d.name, tz: d.tz }, learner: { learnerType: d.childName ? 'child' : 'self', childName: d.childName, childAge: Number(d.childAge) || null, languages: d.languages } });
        R.toast('Saved', 'check'); R.route();
      });
    }

    return { html: R.dashShell('learner', view, { title, sub: subt, actions, body }), mount, dash: true };
  };

  R.inboxView = (me) => {
    const mails = R.db.state.emails.filter((m) => m.toUserId === me.id);
    return {
      title: 'Inbox', sub: 'Class invites sent to your email. (Shown here in the demo.)',
      body: `<div class="inbox"><div class="mlist">${mails.map((m, i) => `<button class="mi ${m.read ? '' : 'unread'} ${i === 0 ? 'active' : ''}" data-mail="${m.id}"><div class="label muted">${m.kind === 'invite' || m.kind === 'cancel' ? 'Google Calendar' : 'Rootora'} · ${R.relative(m.createdAt)}</div><div class="small ms mt-1">${e(m.subject)}</div></button>`).join('') || '<p class="muted" style="padding:20px">No emails yet.</p>'}</div><div class="mview" id="mview"></div></div>`,
      mount: (root) => {
        const show = (id) => { const m = mails.find((x) => x.id === id); if (!m) return; R.api.markRead(id); R.$('#mview', root).innerHTML = R.emailView(m); R.$$('.mi', root).forEach((b) => { b.classList.toggle('active', b.dataset.mail === id); if (b.dataset.mail === id) b.classList.remove('unread'); }); R.refreshChrome?.(); };
        R.$$('[data-mail]', root).forEach((b) => b.addEventListener('click', () => show(b.dataset.mail)));
        if (mails[0]) show(mails[0].id);
      },
    };
  };
})(window.R);
