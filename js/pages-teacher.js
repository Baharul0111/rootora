/* Rootora v2 — teacher dashboard + admin dashboard */
(function (R) {
  'use strict';
  const e = R.esc, I = R.icon;
  const monthKey = (iso, tz) => R.dayKey(iso, tz).slice(0, 7);

  R.completeModal = (b) => {
    const s = R.user(b.learnerId); const l = R.lang(b.language); const me = R.me();
    const prev = R.db.state.assessments.filter((a) => a.learnerId === s.id && a.language === b.language).sort((a, x) => x.createdAt.localeCompare(a.createdAt))[0];
    R.modal(`<div class="label">Class report</div><h2 class="h2 mt-2">${e(R.displayLearner(s))}</h2><p class="muted">${l.name} · ${R.fDay(b.start, me.tz)}</p>
      <form id="cf" class="stack mt-3">
        <div class="tabs block" role="group"><button type="button" data-att="present" aria-pressed="true">Present</button><button type="button" data-att="late" aria-pressed="false">Late</button><button type="button" data-att="absent" aria-pressed="false">Absent</button></div>
        <div id="scores">${R.SKILLS.map(([k, label]) => { const v = prev ? Math.min(10, prev[k] + 1) : 5; return `<div class="row between" style="padding:12px 0;border-bottom:1px solid var(--line-soft)"><span class="label" style="width:90px">${label}</span><input type="range" min="1" max="10" value="${v}" name="${k}" style="flex:1;accent-color:#141116"><b class="serif" style="font-size:1.8rem;width:40px;text-align:right" id="v_${k}">${v}</b></div>`; }).join('')}</div>
        <div class="field"><label>Note for the parent</label><input class="input" name="note" placeholder="What to practise at home"></div>
        <button class="btn solid block" type="submit">Save report</button></form>`, {
      onMount: (m) => {
        let att = 'present';
        R.$$('[data-att]', m).forEach((x) => x.addEventListener('click', () => { att = x.dataset.att; R.$$('[data-att]', m).forEach((y) => y.setAttribute('aria-pressed', y === x)); R.$('#scores', m).style.display = att === 'absent' ? 'none' : ''; }));
        R.$$('input[type=range]', m).forEach((r) => r.addEventListener('input', () => { R.$(`#v_${r.name}`, m).textContent = r.value; }));
        R.$('#cf', m).addEventListener('submit', (ev) => {
          ev.preventDefault(); const d = R.formData(ev.target);
          R.api.complete(b.id, { attendance: att, note: d.note, scores: { reading: +d.reading, writing: +d.writing, listening: +d.listening, speaking: +d.speaking } });
          R.closeModal(); R.toast('Report saved — the parent sees it now', 'check'); R.route();
        });
      },
    });
  };

  // ======================================================================
  R.pages.teach = ({ sub, query }) => {
    const me = R.me(); const tz = me.tz;
    let view = sub || '';
    if (view === 'integrations') view = 'profile';
    if (view === 'earnings') view = '';
    const all = R.bookingsFor(me.id).filter((b) => b.teacherId === me.id);
    const upcoming = all.filter((b) => b.status === 'scheduled' && !R.isPast(b));
    const toClose = all.filter((b) => R.isPast(b) && b.status !== 'cancelled' && !b.attendance).reverse();
    const st = R.teacherStats(me.id);
    const mk = monthKey(new Date().toISOString(), tz);
    const earned = all.filter((b) => b.status !== 'cancelled' && monthKey(b.start, tz) === mk && R.isPast(b)).reduce((s, b) => s + b.price, 0);
    let title = '', subt = '', actions = '', body = '', mount = null;

    if (view === '') {
      title = `Namaskar, <em>${e(me.name.split(' ')[0])}.</em>`;
      const steps = [['Write your profile', Boolean(me.teacher.headline && me.teacher.bio.length > 40), '#/teach/profile'], ['Open weekly hours', me.teacher.availability.length > 0, '#/teach/availability'], ['Connect Google Calendar', Boolean(me.teacher.calendar), '#/teach/profile']];
      const left = steps.filter((x) => !x[1]).length;
      const weeks = Array.from({ length: 8 }, (_, i) => { const end = Date.now() - (7 - i) * 7 * 864e5 + 7 * 864e5; const n = all.filter((b) => b.status !== 'cancelled' && Date.parse(b.start) < end && Date.parse(b.start) >= end - 7 * 864e5).length; return n; });
      
      body = `${left ? `<div class="panel lav checklist" style="margin-bottom:32px"><div class="label">${left} step${left > 1 ? 's' : ''} left</div>${steps.map(([l, d, h]) => `<a class="${d ? 'done' : ''}" href="${h}"><span class="cb">${I('check', 14)}</span><span class="t">${l}</span></a>`).join('')}</div>` : ''}
        ${me.status === 'pending' ? '<div class="panel" style="margin-bottom:32px"><div class="h3">Profile under <em>review.</em></div><p class="muted mb-0">The academy will approve it shortly.</p></div>' : ''}
        ${R.nextCard(upcoming[0], me, 'teacher')}
        <div class="kpis mt-4"><div><b>${upcoming.length}</b><span class="label muted">Upcoming</span></div><div><b>$${earned}</b><span class="label muted">Earned this month</span></div><div><b>${st.rating ? st.rating.toFixed(1) : '—'}</b><span class="label muted">Rating</span></div></div>
        <div class="grid g2 mt-6" style="gap:56px">
          <div><div class="row between"><div class="label">Needs your report</div>${toClose.length ? `<span class="tag lime">${toClose.length}</span>` : ''}</div>
            <div class="list mt-2">${toClose.slice(0, 4).map((b) => R.classRow(b, 'teacher')).join('') || '<p class="muted mt-2">All caught up.</p>'}</div></div>
          <div class="panel" data-reveal><div class="row between"><div><div class="label muted">Last 8 weeks</div><div class="h3 mt-1">Classes per week</div></div><span class="tag lav">${weeks.reduce((x, y) => x + y, 0)} total</span></div><div class="mt-2">${R.areaChart(weeks, weeks.map((_, i) => (i === 7 ? 'Now' : `W${i + 1}`)))}</div></div>
        </div>`;
      mount = R.tickCountdowns;
    }

    if (view === 'schedule') {
      title = 'Schedule';
      body = `${toClose.length ? `<div class="label">Finished — add report</div><div class="list mt-1" style="margin-bottom:56px">${toClose.map((b) => R.classRow(b, 'teacher')).join('')}</div>` : ''}
        <div class="label">Upcoming</div><div class="list mt-1">${upcoming.map((b) => R.classRow(b, 'teacher')).join('') || R.emptyState('No classes yet', 'Families book from your open hours.', '<a class="btn solid" href="#/teach/availability">Open hours</a>')}</div>`;
    }

    if (view === 'availability') {
      title = 'Weekly hours'; subt = `Tap or drag to open times. Shown in ${R.tzAbbr(tz)}; families see their own time.`;
      actions = `<button class="btn" id="clearAv">Clear</button><button class="btn solid" id="saveAv">Save</button>`;
      const START = 240, END = 1440, STEP = 30;
      const on = new Set();
      me.teacher.availability.forEach((b) => { for (let t = b.start; t < b.end; t += STEP) on.add(`${b.weekday}:${t}`); });
      const diff = R.tzOffset(tz, new Date()) - R.tzOffset('America/New_York', new Date());
      const prime = (wd, t) => { let m = t - diff, d = wd; if (m < 0) { m += 1440; d = (d + 6) % 7; } if (m >= 1440) { m -= 1440; d = (d + 1) % 7; } return (d >= 1 && d <= 5 && m >= 1020 && m < 1260) || ((d === 0 || d === 6) && m >= 540 && m < 780); };
      const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      let grid = '<div></div>' + days.map((d) => `<div class="hd">${d}</div>`).join('');
      for (let t = START; t < END; t += STEP) {
        grid += `<div class="tm">${t % 60 === 0 ? R.minToLabel(t) : ''}</div>`;
        for (let wd = 0; wd < 7; wd++) grid += `<div class="cell ${on.has(`${wd}:${t}`) ? 'on' : ''} ${prime(wd, t) ? 'us' : ''}" data-c="${wd}:${t}"></div>`;
      }
      body = `<div class="row wrap" style="gap:24px;margin-bottom:24px"><span class="row small"><span style="width:16px;height:16px;border-radius:4px;background:var(--ink)"></span> Open</span><span class="row small"><span style="width:16px;height:16px;border-radius:4px;background:var(--lav-soft);box-shadow:inset 0 -3px 0 var(--lime)"></span> Popular with US families</span><span class="label" id="avSum" style="margin-left:auto"></span></div>
        <div class="avail" id="avail">${grid}</div>`;
      mount = (root) => {
        const sum = () => { R.$('#avSum', root).textContent = `${(on.size * STEP / 60).toFixed(1)} hrs / week`; };
        let mode = null;
        const paint = (c) => { const k = c.dataset.c; if (mode === 'add') on.add(k); else on.delete(k); c.classList.toggle('on', mode === 'add'); };
        const av = R.$('#avail', root);
        av.addEventListener('pointerdown', (ev) => { const c = ev.target.closest('.cell'); if (!c) return; mode = on.has(c.dataset.c) ? 'remove' : 'add'; paint(c); sum(); ev.preventDefault(); });
        av.addEventListener('pointerover', (ev) => { const c = ev.target.closest('.cell'); if (c && mode) { paint(c); sum(); } });
        av.addEventListener('pointermove', (ev) => { if (!mode || ev.pointerType === 'mouse') return; const c = document.elementFromPoint(ev.clientX, ev.clientY)?.closest?.('.cell'); if (c) { paint(c); sum(); } });
        const stop = () => { mode = null; }; addEventListener('pointerup', stop); R.addCleanup(() => removeEventListener('pointerup', stop));
        R.$('#clearAv').addEventListener('click', () => { on.clear(); R.$$('.cell.on', root).forEach((c) => c.classList.remove('on')); sum(); });
        R.$('#saveAv').addEventListener('click', () => {
          const blocks = [];
          for (let wd = 0; wd < 7; wd++) { let s = null; for (let t = START; t <= END; t += STEP) { const has = on.has(`${wd}:${t}`); if (has && s === null) s = t; if (!has && s !== null) { blocks.push({ weekday: wd, start: s, end: t }); s = null; } } }
          R.api.setAvailability(blocks);
          R.toast(`Saved — ${R.slots(me.id, 60, 14).length} open slots in the next 2 weeks`, 'check');
        });
        sum();
      };
    }

    if (view === 'students') {
      title = 'Students';
      const ids = [...new Set(all.filter((b) => b.status !== 'cancelled').map((b) => b.learnerId))];
      body = `<div class="table-wrap"><table class="table"><thead><tr><th>Learner</th><th>Classes</th><th>Latest R · W · L · S</th><th>Time zone</th></tr></thead><tbody>
        ${ids.map((id) => { const s = R.user(id); const n = all.filter((b) => b.learnerId === id && b.status === 'completed').length; const a = R.db.state.assessments.filter((x) => x.learnerId === id && x.teacherId === me.id).sort((x, y) => y.createdAt.localeCompare(x.createdAt))[0];
          return `<tr><td><div class="row">${R.avatar(s, 'sm')}<div><b>${e(R.displayLearner(s))}</b><div class="tiny muted">${e(s.name)}</div></div></div></td><td class="serif" style="font-size:1.5rem">${n}</td><td>${a ? `<span class="serif" style="font-size:1.3rem">${a.reading} · ${a.writing} · ${a.listening} · ${a.speaking}</span>` : '<span class="muted">—</span>'}</td><td class="label muted">${R.tzAbbr(s.tz)}</td></tr>`; }).join('')}</tbody></table></div>`;
    }

    if (view === 'materials') {
      title = 'Materials';
      const mats = R.db.state.materials.filter((m) => m.teacherId === me.id);
      body = `<div class="grid g2" style="gap:64px;align-items:start">
        <div class="list">${mats.map((m) => `<div class="li"><div class="grow"><div class="title">${e(m.title)}</div><div class="small muted">${R.lang(m.language).name} · ${m.kind}</div></div><a class="icon-btn" href="${e(m.url)}" target="_blank" rel="noopener" aria-label="Open">${I('arrowUR', 18)}</a><button class="icon-btn" data-del="${m.id}" aria-label="Delete">${I('trash', 18)}</button></div>`).join('') || '<p class="muted">Nothing shared yet.</p>'}</div>
        <form class="panel lav stack" id="mf"><div class="h3">Share <em>something.</em></div>
          <div class="field"><label>Title</label><input class="input" name="title" required></div>
          <div class="field"><label>Link</label><input class="input" name="url" type="url" required placeholder="https://"></div>
          <div class="form-grid"><div class="field"><label>Type</label><select class="select" name="kind">${['worksheet', 'story', 'video', 'link'].map((k) => `<option>${k}</option>`).join('')}</select></div><div class="field"><label>Language</label><select class="select" name="language">${me.teacher.languages.map((c) => `<option value="${c}">${R.lang(c).name}</option>`).join('')}</select></div></div>
          <button class="btn solid" type="submit">Share with students</button></form></div>`;
      mount = (root) => {
        R.$('#mf', root).addEventListener('submit', (ev) => { ev.preventDefault(); R.api.addMaterial(R.formData(ev.target)); R.toast('Shared', 'check'); R.route(); });
        R.$$('[data-del]', root).forEach((b) => b.addEventListener('click', () => { R.api.removeMaterial(b.dataset.del); R.route(); }));
      };
    }

    if (view === 'profile') {
      title = 'Profile'; actions = `<a class="btn" href="#/teachers/${me.id}">View public page ${I('arrowUR', 14)}</a>`;
      const T = me.teacher; const c = T.calendar;
      body = `<div class="panel ${c ? '' : 'lav'} row between wrap" style="margin-bottom:48px;gap:20px">
          <div class="row" style="gap:16px">${I('meet', 40)}<div><div class="h3">Google ${c ? '<em>connected</em>' : 'Meet'}</div><div class="small muted">${c ? `Meet links are created on ${e(c)}` : 'Connect so every class gets a Meet link and invite email.'}</div></div></div>
          <button class="btn ${c ? '' : 'solid'}" id="gcal">${c ? 'Disconnect' : 'Connect Google Calendar'}</button></div>
        <div class="grid g2" style="gap:64px;align-items:start">
        <form id="tpf" class="stack"><div class="form-grid">
          <div class="field full"><label>Name</label><input class="input" name="name" value="${e(me.name)}" required></div>
          <div class="field full"><label>Headline</label><input class="input" name="headline" maxlength="90" value="${e(T.headline)}"></div>
          <div class="field full"><label>About you</label><textarea class="textarea" name="bio">${e(T.bio)}</textarea></div>
          <div class="field"><label>Hourly rate ($)</label><input class="input" type="number" min="10" max="100" name="rate" value="${T.rate}"></div>
          <div class="field"><label>Years teaching</label><input class="input" type="number" min="0" max="50" name="years" value="${T.years}"></div>
          <div class="field full"><span class="label">I teach</span><div class="row wrap">${R.LANGUAGES.map((l) => `<label class="pick"><input type="checkbox" name="languages" value="${l.code}" ${T.languages.includes(l.code) ? 'checked' : ''}>${l.name}</label>`).join('')}</div></div>
          <div class="field full"><label>Qualifications (one per line)</label><textarea class="textarea" name="quals">${e(T.quals.join('\n'))}</textarea></div>
        </div><button class="btn solid mt-2" type="submit">Save</button></form>
        <div class="sticky"><div class="label muted" style="margin-bottom:12px">Live preview</div><div id="pv"></div></div></div>`;
      mount = (root) => {
        const form = R.$('#tpf', root);
        const read = () => { const d = R.formData(form); return { base: { name: d.name }, teacher: { headline: d.headline, bio: d.bio, rate: Number(d.rate) || 25, years: Number(d.years) || 0, languages: d.languages.length ? d.languages : T.languages, quals: d.quals.split('\n').map((s) => s.trim()).filter(Boolean) } }; };
        const preview = () => { const p = read(); R.$('#pv', root).innerHTML = R.teacherCard({ ...me, ...p.base, teacher: { ...T, ...p.teacher } }).replace('data-reveal', ''); };
        form.addEventListener('input', preview);
        form.addEventListener('submit', (ev) => { ev.preventDefault(); R.api.updateMe(read()); R.toast('Profile saved', 'check'); R.refreshChrome?.(); });
        preview();
        R.$('#gcal', root).addEventListener('click', () => {
          if (c) { R.api.connectCalendar(false); R.route(); return; }
          R.modal(`<div style="font-family:Roboto,Arial,sans-serif;text-align:center"><div style="display:grid;place-items:center">${I('google', 30)}</div><h2 style="font-weight:400;font-size:1.3rem;margin:14px 0 8px">Rootora wants to access your Google Calendar</h2><p class="small muted">Create events and Google Meet links for your classes.</p>
            <div class="row mt-3" style="justify-content:center"><button class="btn sm" data-close>Cancel</button><button class="btn sm solid" id="allow">Allow</button></div></div>`, { onMount: (m) => R.$('#allow', m).addEventListener('click', () => { R.api.connectCalendar(true); R.closeModal(); R.confetti(30); R.toast('Google Calendar connected', 'check'); R.route(); }) });
        });
      };
    }

    if (view === 'inbox') ({ title, sub: subt, body, mount } = R.inboxView(me));

    return { html: R.dashShell('teacher', view, { title, sub: subt, actions, body }), mount, dash: true, theme: 'teacher' };
  };

  // ======================================================================
  R.pages.admin = ({ sub }) => {
    const me = R.me(); const tz = me.tz; const S = R.db.state;
    let view = sub || '';
    if (view === 'learners') view = 'families';
    let title = '', subt = '', body = '', mount = null;
    const teachers = S.users.filter((u) => u.role === 'teacher');
    const learners = S.users.filter((u) => u.role === 'learner');
    const mk = monthKey(new Date().toISOString(), tz);
    const month = S.bookings.filter((b) => b.status !== 'cancelled' && monthKey(b.start, tz) === mk);

    if (view === '') {
      title = 'Academy';
      const pending = teachers.filter((t) => t.status === 'pending');
      body = `<div class="kpis"><div><b>${learners.length}</b><span class="label muted">Families</span></div><div><b>${teachers.filter((t) => t.status === 'approved').length}</b><span class="label muted">Teachers</span></div><div><b>${month.length}</b><span class="label muted">Classes this month</span></div></div>
        <div class="grid g3 mt-6">${R.LANGUAGES.map((l) => `<div class="panel"><span class="tag dot" style="--c:${R.langAccent(l.code)}">${l.name}</span><div class="serif mt-2" style="font-size:3.6rem;color:${R.langAccent(l.code)}">${S.bookings.filter((b) => b.language === l.code && b.status !== 'cancelled').length}</div><span class="label muted">classes booked</span></div>`).join('')}</div>
        <div class="grid mt-3" style="grid-template-columns:minmax(0,1.6fr) minmax(0,1fr)" data-reveal>
          <div class="panel"><div class="label muted">Academy</div><div class="h3 mt-1">Classes per month</div><div class="mt-2">${(() => { const by = {}; S.bookings.filter((b) => b.status !== 'cancelled').forEach((b) => { const k = R.dayKey(b.start, tz).slice(0, 7); by[k] = (by[k] || 0) + 1; }); const ks = Object.keys(by).sort().slice(-6); return R.areaChart(ks.map((k) => by[k]), ks.map((k) => new Date(Date.UTC(+k.slice(0, 4), +k.slice(5, 7) - 1, 15)).toLocaleString('en-US', { month: 'short' }))); })()}</div></div>
          <div class="panel row" style="gap:16px">${R.donut(Math.round((100 * teachers.filter((t) => t.teacher.calendar).length) / teachers.length))}<div><div class="h4">Google connected</div><div class="small muted">Teachers with automatic Meet links</div></div></div>
        </div>
        ${pending.length ? `<a class="panel lav row between mt-4" href="#/admin/teachers"><div class="h3">${pending.length} teacher <em>waiting for approval</em></div><span class="circle-btn">${I('arrowUR', 20)}</span></a>` : ''}
        <div class="mt-6"><div class="label">Recently booked</div><div class="list mt-1">${S.bookings.slice().sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5).map((b) => R.classRow(b, 'admin')).join('')}</div></div>`;
    }

    if (view === 'teachers') {
      title = 'Teachers';
      body = `<div class="table-wrap"><table class="table"><thead><tr><th>Teacher</th><th>Languages</th><th>Rate</th><th>Google</th><th>Status</th><th></th></tr></thead><tbody>
        ${teachers.sort((a, b) => (a.status === 'pending' ? -1 : 0) - (b.status === 'pending' ? -1 : 0)).map((t) => `<tr><td><div class="row">${R.avatar(t, 'sm')}<b>${e(t.name)}</b></div></td><td class="small">${t.teacher.languages.map((c) => R.lang(c).name).join(', ')}</td><td>$${t.teacher.rate}</td><td>${t.teacher.calendar ? '<span class="tag lime">Yes</span>' : '<span class="tag ghost">No</span>'}</td><td><span class="tag ${t.status === 'pending' ? 'tomato' : t.status === 'approved' ? '' : 'ghost'}">${t.status}</span></td>
          <td>${t.status !== 'approved' ? `<button class="btn xs solid" data-st="approved" data-t="${t.id}">Approve</button>` : `<button class="btn xs" data-st="suspended" data-t="${t.id}">Suspend</button>`}</td></tr>`).join('')}</tbody></table></div>`;
      mount = (root) => R.$$('[data-st]', root).forEach((b) => b.addEventListener('click', () => { R.api.setTeacherStatus(b.dataset.t, b.dataset.st); R.toast(b.dataset.st === 'approved' ? 'Approved — now visible to families' : 'Suspended', 'check'); R.route(); }));
    }

    if (view === 'families') {
      title = 'Families';
      body = `<div class="table-wrap"><table class="table"><thead><tr><th>Parent</th><th>Child</th><th>Plan</th><th>Classes</th><th>Time zone</th></tr></thead><tbody>
        ${learners.map((u) => `<tr><td><div class="row">${R.avatar(u, 'sm')}<div><b>${e(u.name)}</b><div class="tiny muted">${e(u.email)}</div></div></div></td><td>${u.learner.childName ? `${e(u.learner.childName)}, ${u.learner.childAge || ''}` : '<span class="muted">Self</span>'}</td><td>${u.learner.plan || '—'}</td><td class="serif" style="font-size:1.4rem">${S.bookings.filter((b) => b.learnerId === u.id && b.status !== 'cancelled').length}</td><td class="label muted">${R.tzAbbr(u.tz)}</td></tr>`).join('')}</tbody></table></div>`;
    }

    if (view === 'bookings') {
      title = 'Classes';
      body = `<div class="list">${S.bookings.slice().sort((a, b) => b.start.localeCompare(a.start)).slice(0, 50).map((b) => R.classRow(b, 'admin')).join('')}</div>`;
    }

    if (view === 'emails') {
      title = 'Emails'; subt = 'Every email the system sent (simulated).';
      body = `<div class="inbox"><div class="mlist">${S.emails.slice(0, 80).map((m, i) => `<button class="mi ${i === 0 ? 'active' : ''}" data-mail="${m.id}"><div class="label muted">To ${e(m.to)}</div><div class="small mt-1" style="font-weight:600">${e(m.subject)}</div></button>`).join('')}</div><div class="mview" id="mview"></div></div>`;
      mount = (root) => { const show = (id) => { R.$('#mview', root).innerHTML = R.emailView(S.emails.find((x) => x.id === id)); R.$$('.mi', root).forEach((b) => b.classList.toggle('active', b.dataset.mail === id)); }; R.$$('[data-mail]', root).forEach((b) => b.addEventListener('click', () => show(b.dataset.mail))); if (S.emails[0]) show(S.emails[0].id); };
    }

    if (view === 'messages') {
      title = 'Messages';
      body = `<div class="list">${S.messages.map((m) => `<div class="li" style="align-items:flex-start;padding:28px 0"><div class="grow"><div class="label muted">${e(m.topic)} · ${R.relative(m.createdAt)}</div><div class="h3 mt-1">${e(m.name)}</div><p class="mt-1" style="max-width:40rem">${e(m.message)}</p></div><a class="btn xs" href="mailto:${e(m.email)}">Reply</a></div>`).join('') || R.emptyState('No messages', '')}</div>`;
    }

    return { html: R.dashShell('admin', view, { title, sub: subt, body }), mount, dash: true, theme: 'admin' };
  };
})(window.R);
