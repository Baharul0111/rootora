/* ROOTORA ACADEMY — Parent & Student dashboards (DEMO).
   Browser-only sample data via js/demo-v6.js. No real payments, emails or class links. */
(function (R) {
  'use strict';
  const e = R.esc, I = R.icon;
  const S = () => R.db.state;
  const base = R.pages.learn;
  const DAY = 864e5;
  const fd = (iso, tz) => R.fmt(iso, tz, { day: 'numeric', month: 'short', year: 'numeric' });
  const statusTag = (s) => {
    const map = { assigned: ['To do', 'var(--terra)'], submitted: ['Submitted', 'var(--gold)'], reviewed: ['Reviewed', '#3a9d5d'], open: ['Open', 'var(--terra)'], 'in progress': ['In progress', 'var(--gold)'], closed: ['Closed', '#8F97A4'], active: ['Active', '#3a9d5d'], paused: ['Paused', 'var(--gold)'], cancelled: ['Cancelled', '#8F97A4'], 'past due': ['Past due', 'var(--terra)'], paid: ['Paid', '#3a9d5d'], failed: ['Failed', 'var(--terra)'], published: ['Published', '#3a9d5d'], draft: ['Draft', '#8F97A4'] };
    const [l, c] = map[s] || [s, '#8F97A4'];
    return `<span class="tag dot" style="--c:${c}">${e(l)}</span>`;
  };
  const progTag = (code) => `<span class="tag dot" style="--c:${R.lang(code) ? R.langAccent(code) : 'var(--navy)'}">${e(R.programmeName(code))}</span>`;
  const demoNote = (t) => `<div class="notice mt-3 small"><b>Demo</b> — ${t}</div>`;
  const printBtn = '<button class="btn sm solid" data-print>Download PDF / Print</button>';
  const wirePrint = (root) => R.$$('[data-print]', root).forEach((b) => b.addEventListener('click', () => window.print()));
  const scoreBars = (sc) => R.ASSESSMENT.language.map(([k, w]) => {
    const v = sc[k.toLowerCase()] || 0;
    return `<div class="df-bar"><div class="row between small"><b>${k}</b><span class="muted">${v}/10 · ${w}%</span></div><div class="df-track"><i style="width:${v * 10}%"></i></div></div>`;
  }).join('');

  // ---------- Shared: monthly report card ----------
  R.reportCard = (r, tz) => {
    const c = R.child(r.childId); const t = R.user(r.teacherId);
    return `<article class="df-report">
      <header class="row between wrap"><div class="row" style="gap:14px">${R.brandMark(44)}<div><div class="label" style="color:var(--gold-2)">ROOTORA ACADEMY · Monthly progress report</div><div class="h3 mt-1">${e(c?.name || '')} · ${e(R.programmeName(r.programme))}</div><div class="small muted">${e(r.month)} · Teacher: ${e(t?.name || '—')}</div></div></div>
        <div class="df-total"><b>${R.weighted(r.scores)}</b><span>/10 overall</span></div></header>
      <div class="grid g2 mt-3" style="gap:28px">
        <div><div class="label muted">Assessment performance</div><div class="mt-2">${scoreBars(r.scores)}</div>
          <div class="row between mt-2 small"><b>Attendance</b><span>${r.attendance}%</span></div></div>
        <div><div class="label muted">Topics completed</div><ul class="qlist mt-1">${(r.topics || []).map((x) => `<li>${I('check', 16)} ${e(x)}</li>`).join('')}</ul>
          <div class="label muted mt-2">Skills developed</div><ul class="qlist mt-1">${(r.skills || []).map((x) => `<li>${I('sparkle', 16)} ${e(x)}</li>`).join('')}</ul></div>
      </div>
      <div class="grid g2 mt-3" style="gap:16px">
        <div class="df-box"><div class="label muted">Strengths</div><p>${e(r.strengths || '—')}</p></div>
        <div class="df-box"><div class="label muted">Areas for improvement</div><p>${e(r.improve || '—')}</p></div>
      </div>
      <div class="df-box mt-2"><div class="label muted">Teacher feedback</div><p>${e(r.feedback || '—')}</p></div>
      <div class="df-box mt-2"><div class="label muted">Recommended next learning goals</div><ul class="qlist mt-1">${(r.goals || []).map((x) => `<li>${I('target', 16)} ${e(x)}</li>`).join('')}</ul></div>
      <footer class="small muted mt-3">Weighting: ${R.ASSESSMENT.language.map(([k, w]) => `${k} ${w}%`).join(' · ')} · Reviewed under the Academic Director, Begum Marufa Mazumdar.</footer>
    </article>`;
  };

  const receiptHtml = (p, parent) => `<div class="df-print"><div class="row between"><div class="row" style="gap:12px">${R.brandMark(40)}<div><b>ROOTORA ACADEMY</b><div class="tiny muted">Your Roots. Their Future.</div></div></div><span class="tag">${e(p.receipt)}</span></div>
    <div class="h2 mt-3">Payment <em>receipt.</em></div>
    <div class="mt-3">${[['Billed to', parent?.name], ['Email', parent?.email], ['Date', fd(p.date, parent?.tz || 'UTC')], ['Description', p.description], ['Payment method', p.method], ['Status', p.status === 'paid' ? 'Paid' : p.status]].map(([k, v]) => `<div class="row between" style="padding:10px 0;border-bottom:1px solid var(--line)"><span class="muted small">${k}</span><b class="small">${e(v || '—')}</b></div>`).join('')}
      ${p.discount ? `<div class="row between" style="padding:10px 0;border-bottom:1px solid var(--line)"><span class="muted small">Discount</span><b class="small">−${R.money(p.discount)}</b></div>` : ''}
      <div class="row between" style="padding:14px 0"><span class="h4">Total</span><span class="h3">${R.money(p.amount - (p.discount || 0))}</span></div></div>
    <p class="tiny muted">Demo receipt — no real payment was taken. In production, receipts are issued by the payment gateway.</p>
    <div class="row mt-2 no-print">${printBtn}</div></div>`;

  // ======================================================================
  // PARENT
  // ======================================================================
  const notifStrip = (me) => {
    const list = R.myNotifications(me).slice(0, 4);
    if (!list.length) return '';
    return `<div class="panel mt-0" style="margin-bottom:24px"><div class="row between"><div class="label muted">Notifications</div><button class="link small" data-readall>Mark all read</button></div>
      <div class="list mt-1">${list.map((n) => `<a class="li" href="${e(n.link || '#/learn')}" data-notif="${n.id}"><span class="feature-ic" style="width:38px;height:38px">${I('bell', 18)}</span><div class="grow"><div class="title">${n.read.includes(me.id) ? '' : '<span class="df-dot"></span>'}${e(n.title)}</div><div class="small muted">${e(n.text)}</div></div><span class="tiny muted">${R.relative(n.createdAt)}</span></a>`).join('')}</div></div>`;
  };
  const wireNotifs = (root, me) => {
    R.$$('[data-notif]', root).forEach((a) => a.addEventListener('click', () => R.demo.readNotification(a.dataset.notif)));
    R.$('[data-readall]', root)?.addEventListener('click', () => { R.myNotifications(me).forEach((n) => R.demo.readNotification(n.id)); R.route(); });
  };
  const childForm = (c = {}) => `<form id="childForm" class="form-grid">
      <label class="field"><span class="label">Child’s first name *</span><input name="name" value="${e(c.name || '')}" required></label>
      <label class="field"><span class="label">Age *</span><input name="age" type="number" min="3" max="18" value="${e(c.age ?? '')}" required></label>
      <div class="field full"><span class="label">Age group</span><div class="row wrap">${R.AGE_GROUPS.map((a) => `<label class="pick"><input type="radio" name="group" value="${a.key}" ${c.group === a.key ? 'checked' : ''}>${a.name} · ${a.ages}</label>`).join('')}</div></div>
      <div class="field full"><span class="label">Programmes</span><div class="row wrap">${[...R.LANGUAGES.map((l) => l.code), 'history', 'geography', 'culture'].map((k) => `<label class="pick"><input type="checkbox" name="programmes" value="${k}" ${(c.programmes || []).includes(k) ? 'checked' : ''}>${e(R.programmeName(k))}</label>`).join('')}</div></div>
      ${c.id ? '' : '<label class="row small full" style="gap:10px;align-items:flex-start"><input type="checkbox" name="consent" value="yes" style="margin-top:4px"><span>I am this child’s parent or legal guardian and I consent to ROOTORA ACADEMY processing their learning information (Parent Consent Policy).</span></label>'}
      <div class="full row" style="gap:10px"><button class="btn accent" type="submit">${c.id ? 'Save changes' : 'Add child'}</button>${c.id ? '<a class="btn" href="#/learn/children">Cancel</a>' : ''}</div></form>`;

  R.pages.learn = (args) => {
    const sub = args.sub || '';
    const query = args.query || new URLSearchParams();
    const handled = ['', 'children', 'homework', 'materials', 'reports', 'subjects', 'fees', 'support', 'classes'];
    if (!handled.includes(sub)) return base(args);
    const me = R.me(); const tz = me.tz;
    const kids = R.childrenOf(me.id);
    const kidIds = new Set(kids.map((c) => c.id));
    let title = '', subt = '', actions = '', body = '', mount = null;

    if (sub === 'classes') {
      const v = base(args);
      const RR = R.RESCHEDULE_RULES;
      const note = `<div class="panel mt-4"><div class="label muted">Rescheduling & cancellation rules</div><ul class="qlist mt-1">
        <li>${I('clock', 16)} Private classes: reschedule or cancel at least ${RR.privateNoticeHours} hours before the start.</li>
        <li>${I('calendar', 16)} ${RR.freeReschedulesPerMonth} free reschedules per month.</li>
        <li>${I('users', 16)} Missed group classes: ${RR.groupMakeUp ? 'a make-up session or recording-free catch-up materials' : 'materials shared'}.</li>
        <li>${I('check', 16)} Refund requests within ${RR.refundWindowDays} days — see the <a href="#/policy/refund"><b>Refund & Cancellation Policy</b></a>.</li></ul>
        <p class="tiny muted mt-1" style="margin-bottom:0">All times are shown in ${e(R.tzLabel ? R.tzLabel(tz) : tz)} and adjust automatically for daylight saving. Reminders are sent 24 hours and 1 hour before each class (demo: shown in your Inbox).</p></div>`;
      const i = v.html.lastIndexOf('</main>');
      return { ...v, html: i > -1 ? v.html.slice(0, i) + note + v.html.slice(i) : v.html };
    }

    if (sub === '') {
      const all = R.bookingsFor(me.id).filter((b) => b.learnerId === me.id);
      const upcoming = all.filter((b) => b.status === 'scheduled' && !R.isPast(b));
      const marked = all.filter((b) => b.attendance);
      const att = marked.length ? Math.round((100 * marked.filter((b) => b.attendance !== 'absent').length) / marked.length) : 0;
      const hwDue = S().homework.filter((h) => kidIds.has(h.childId) && h.status === 'assigned');
      const latest = S().reports.filter((r) => kidIds.has(r.childId) && r.status === 'published')[0];
      const sub_ = S().subscriptions[me.id];
      title = `Hello, <em>${e(me.name.split(' ')[0])}.</em>`;
      subt = `Your family dashboard · ${kids.length} ${kids.length === 1 ? 'child' : 'children'}`;
      actions = `<a class="btn solid" href="#/teachers">Book a class ${I('chevR', 14)}</a>`;
      body = `${query.get('welcome') ? `<div class="panel lav row between wrap" style="margin-bottom:24px"><div class="h3">Welcome! Start with a <em>free placement assessment.</em></div><a class="btn solid" href="#/admissions">Book assessment</a></div>` : ''}
        ${notifStrip(me)}
        ${R.nextCard(upcoming[0], me)}
        <div class="kpis mt-4">
          <div><b>${att}%</b><span class="label muted">Attendance</span></div>
          <div><b>${hwDue.length}</b><span class="label muted">Homework due</span></div>
          <div><b>${sub_ ? e(sub_.plan) : '—'}</b><span class="label muted">Plan · ${sub_ ? e(sub_.status) : 'none'}</span></div>
        </div>
        <div class="row between mt-6"><div class="label">My children</div><a class="link small" href="#/learn/children">Manage ${I('arrowUR', 14)}</a></div>
        <div class="grid g3 mt-2">${kids.map((c) => `<a class="df-kid" href="#/learn/children"><span class="df-ava">${e(c.name[0])}</span><div><div class="h4">${e(c.name)}, ${e(c.age ?? '')}</div><div class="small muted">${e(R.AGE_GROUPS.find((a) => a.key === c.group)?.name || '')}</div><div class="row wrap mt-1" style="gap:4px">${c.programmes.map(progTag).join('')}</div></div></a>`).join('')}
          <a class="df-kid df-add" href="#/learn/children?add=1"><span class="df-ava">+</span><div class="h4">Add a child</div></a></div>
        <div class="grid g2 mt-4" style="gap:22px">
          <div class="panel"><div class="row between"><div class="label muted">Homework due</div><a class="link small" href="#/learn/homework">All ${I('arrowUR', 14)}</a></div>
            <div class="list mt-1">${hwDue.slice(0, 4).map((h) => `<div class="li"><div class="grow"><div class="title">${e(h.title)}</div><div class="small muted">${e(R.child(h.childId)?.name)} · ${e(R.programmeName(h.programme))} · due ${R.fDay(h.due, tz)}</div></div>${statusTag(h.status)}</div>`).join('') || '<p class="muted small">Nothing due — well done!</p>'}</div></div>
          <div class="panel"><div class="row between"><div class="label muted">Latest monthly report</div><a class="link small" href="#/learn/reports">Reports ${I('arrowUR', 14)}</a></div>
            ${latest ? `<div class="h3 mt-1">${e(R.child(latest.childId)?.name)} · ${e(R.programmeName(latest.programme))}</div><div class="small muted">${e(latest.month)}</div><div class="mt-2">${scoreBars(latest.scores)}</div>` : '<p class="muted small">No reports yet.</p>'}</div>
        </div>
        <div class="mt-6"><div class="label">Upcoming classes</div><div class="list mt-1">${upcoming.slice(1, 5).map((b) => R.classRow(b, 'learner')).join('') || '<p class="muted mt-2">Nothing else booked.</p>'}</div></div>`;
      mount = (root) => { R.tickCountdowns?.(root); wireNotifs(root, me); };
    }

    if (sub === 'children') {
      const editing = kids.find((c) => c.id === query.get('edit'));
      title = 'My <em>Children.</em>'; subt = 'Add and manage each child’s profile, programmes and student login.';
      body = `<div class="grid g2" style="gap:22px">${kids.map((c) => {
          const teachers = (c.teacherIds || []).map((t) => R.user(t)?.name).filter(Boolean);
          return `<div class="panel"><div class="row between"><div class="row" style="gap:14px"><span class="df-ava lg">${e(c.name[0])}</span><div><div class="h3">${e(c.name)}</div><div class="small muted">Age ${e(c.age ?? '—')} · ${e(R.AGE_GROUPS.find((a) => a.key === c.group)?.name || 'Group to be placed')}</div></div></div>${c.consent ? '<span class="tag lav">Consent recorded</span>' : ''}</div>
            <div class="mt-3">${c.programmes.map((p) => `<div class="row between" style="padding:10px 0;border-bottom:1px solid var(--line)">${progTag(p)}<span class="small muted">${e(c.level?.[p] || 'Placement pending')}</span></div>`).join('') || '<p class="small muted">No programmes yet.</p>'}</div>
            <div class="small mt-2"><span class="muted">Teachers (sample):</span> ${e(teachers.join(', ') || 'To be assigned after placement')}</div>
            <div class="row wrap mt-3" style="gap:8px"><a class="btn xs" href="#/learn/children?edit=${c.id}">Edit</a>${c.studentId ? `<button class="btn xs solid" data-student="${c.studentId}">Open student view</button>` : '<span class="tag">Student login: created after enrolment</span>'}<button class="btn xs" data-remove="${c.id}">Remove</button></div></div>`;
        }).join('')}</div>
        <div class="panel mt-4" id="addChild"><div class="h3">${editing ? `Edit ${e(editing.name)}` : 'Add a child'}</div><div class="mt-3">${childForm(editing || {})}</div></div>
        ${demoNote('child profiles are stored in this browser only. In production they are stored securely on the academy’s server, with parental consent.')}`;
      mount = (root) => {
        if (query.get('add')) setTimeout(() => R.$('#addChild', root)?.scrollIntoView({ behavior: 'smooth' }), 100);
        R.$$('[data-student]', root).forEach((b) => b.addEventListener('click', () => { R.api.loginAs(b.dataset.student); R.toast('Now viewing the student dashboard', 'users'); location.hash = '#/student'; }));
        R.$$('[data-remove]', root).forEach((b) => b.addEventListener('click', () => {
          const c = R.child(b.dataset.remove);
          R.modal(`<div class="label">Remove child</div><h2 class="h2 mt-2">Remove <em>${e(c.name)}?</em></h2><p class="muted">Their profile will be removed from your account (demo).</p><div class="row mt-3"><button class="btn accent" data-yes>Remove</button><button class="btn" data-close>Cancel</button></div>`,
            { onMount: (m) => R.$('[data-yes]', m).addEventListener('click', () => { R.demo.removeChild(c.id); R.closeModal(); R.toast('Child removed', 'check'); R.route(); }) });
        }));
        R.$('#childForm', root).addEventListener('submit', (ev) => {
          ev.preventDefault(); const d = R.formData(ev.target);
          if (!d.name || !d.age) return R.toast('Please enter a name and age', 'alert');
          if (editing) { R.demo.updateChild(editing.id, d); R.toast('Saved', 'check'); location.hash = '#/learn/children'; return; }
          if (!String(d.consent).includes('yes')) return R.toast('Please confirm parental consent', 'alert');
          if (!d.group) { const a = Number(d.age); d.group = a <= 7 ? '4-7' : a <= 11 ? '8-11' : '12-16'; }
          R.demo.addChild(d); R.toast(`${d.name} added`, 'check'); R.route();
        });
      };
    }

    if (sub === 'homework') {
      const f = query.get('child') || '';
      const list = S().homework.filter((h) => kidIds.has(h.childId) && (!f || h.childId === f));
      title = 'Homework & <em>Assignments.</em>'; subt = 'Set by your children’s teachers. Children submit from their student dashboard.';
      body = `<div class="row wrap" style="gap:8px"><a class="tag ${!f ? 'lav' : ''}" href="#/learn/homework">All children</a>${kids.map((c) => `<a class="tag ${f === c.id ? 'lav' : ''}" href="#/learn/homework?child=${c.id}">${e(c.name)}</a>`).join('')}</div>
        <div class="grid g2 mt-3" style="gap:18px">${list.map((h) => `<div class="panel"><div class="row between">${progTag(h.programme)}${statusTag(h.status)}</div>
          <div class="h3 mt-2">${e(h.title)}</div><div class="small muted">${e(R.child(h.childId)?.name)} · ${e(R.user(h.teacherId)?.name || '')} · due ${R.fDay(h.due, tz)}${Date.parse(h.due) < Date.now() && h.status === 'assigned' ? ' · <b style="color:var(--terra)">overdue</b>' : ''}</div>
          <p class="small mt-2">${e(h.instructions)}</p>${h.worksheet ? `<button class="btn xs" data-dl="${e(h.worksheet)}">${I('download', 14)} ${e(h.worksheet)}</button>` : ''}
          ${h.submission ? `<div class="df-box mt-2"><div class="label muted">Submission</div><p>${e(h.submission)}</p></div>` : ''}
          ${h.feedback ? `<div class="df-box mt-2" style="background:var(--gold-soft)"><div class="label muted">Teacher feedback${h.score ? ` · ${h.score}/10` : ''}</div><p>${e(h.feedback)}</p></div>` : ''}</div>`).join('') || R.emptyState('No homework', 'Nothing has been set yet.')}</div>`;
      mount = (root) => R.$$('[data-dl]', root).forEach((b) => b.addEventListener('click', () => R.toast(`Demo download: ${b.dataset.dl}`, 'download')));
    }

    if (sub === 'materials') {
      const langs = new Set(kids.flatMap((c) => c.programmes));
      const mats = S().materials.filter((m) => langs.has(m.language));
      const sheets = S().homework.filter((h) => kidIds.has(h.childId) && h.worksheet);
      title = 'Learning <em>Materials.</em>'; subt = 'Worksheets, stories and resources shared by teachers.';
      body = `<div class="grid g3" style="gap:18px">${mats.map((m) => `<div class="panel"><div class="row between">${progTag(m.language)}<span class="tag">${e(m.kind || 'resource')}</span></div><div class="h4 mt-2">${e(m.title)}</div><div class="small muted mt-1">${e(R.user(m.teacherId)?.name || '')} · ${R.relative(m.createdAt)}</div>
          <div class="row mt-2" style="gap:8px"><button class="btn xs solid" data-dl="${e(m.title)}">${I('download', 14)} Download</button><a class="btn xs" href="${e(m.url)}" target="_blank" rel="noopener">Open</a></div></div>`).join('')}
        ${sheets.map((h) => `<div class="panel"><div class="row between">${progTag(h.programme)}<span class="tag">worksheet</span></div><div class="h4 mt-2">${e(h.worksheet)}</div><div class="small muted mt-1">For ${e(R.child(h.childId)?.name)} · ${e(h.title)}</div><div class="row mt-2"><button class="btn xs solid" data-dl="${e(h.worksheet)}">${I('download', 14)} Download</button></div></div>`).join('')}</div>
        ${demoNote('downloads are simulated. In production, files are stored securely and only enrolled families can access them.')}`;
      mount = (root) => R.$$('[data-dl]', root).forEach((b) => b.addEventListener('click', () => R.toast(`Demo download: ${b.dataset.dl}`, 'download')));
    }

    if (sub === 'reports') {
      const reps = S().reports.filter((r) => kidIds.has(r.childId) && r.status === 'published');
      const sel = reps.find((r) => r.id === query.get('id')) || reps[0];
      title = 'Monthly <em>Progress Reports.</em>'; subt = 'A professional report every month for each child and programme.';
      actions = sel ? `<button class="btn solid" data-open="${sel.id}">Download PDF ${I('download', 14)}</button>` : '';
      body = reps.length ? `<div class="grid" style="grid-template-columns:minmax(0,1fr) minmax(0,2.4fr);gap:24px;align-items:start" id="repGrid">
          <div class="list">${reps.map((r) => `<a class="li ${sel.id === r.id ? 'df-sel' : ''}" href="#/learn/reports?id=${r.id}"><div class="grow"><div class="title">${e(R.child(r.childId)?.name)} · ${e(R.programmeName(r.programme))}</div><div class="small muted">${e(r.month)}</div></div><b>${R.weighted(r.scores)}</b></a>`).join('')}</div>
          <div>${R.reportCard(sel, tz)}</div></div>` : R.emptyState('No reports yet', 'Reports are published at the end of each month.');
      mount = (root) => R.$$('[data-open]', root).forEach((b) => b.addEventListener('click', () => {
        const r = S().reports.find((x) => x.id === b.dataset.open);
        R.modal(`<div class="df-print">${R.reportCard(r, tz)}<div class="row mt-3 no-print">${printBtn}</div></div>`, { wide: true, onMount: wirePrint });
      }));
    }

    if (sub === 'subjects') {
      title = 'Programmes & <em>Subjects.</em>'; subt = 'Our four academic departments — and what each of your children is learning.';
      const deptProg = { languages: R.LANGUAGES.map((l) => l.code), history: ['history'], geography: ['geography'], culture: ['culture'] };
      body = `<div class="grid g2" style="gap:22px">${R.DEPARTMENTS.map((d) => {
          const enrolled = kids.filter((c) => c.programmes.some((p) => deptProg[d.key].includes(p)));
          return `<div class="panel"><div class="row between"><span class="feature-ic">${I(d.icon, 22)}</span><span class="serif" style="font-size:2rem;color:var(--gold)">${d.n}</span></div>
            <div class="h3 mt-2">${d.name}</div><p class="small muted">${d.text}</p>
            <div class="label muted mt-2">Your children</div>
            ${enrolled.length ? enrolled.map((c) => `<div class="row between" style="padding:8px 0;border-bottom:1px solid var(--line)"><b class="small">${e(c.name)}</b><span class="row wrap" style="gap:4px">${c.programmes.filter((p) => deptProg[d.key].includes(p)).map((p) => `${progTag(p)}<span class="tiny muted">${e(c.level?.[p] || '')}</span>`).join('')}</span></div>`).join('') : '<p class="small muted">Not enrolled yet.</p>'}
            <div class="row mt-2" style="gap:8px"><a class="btn xs" href="${d.href}">About this programme</a><a class="btn xs solid" href="#/admissions">Enrol a child</a></div></div>`;
        }).join('')}</div>`;
    }

    if (sub === 'fees') {
      const sb = S().subscriptions[me.id];
      const pays = S().payments.filter((p) => p.parentId === me.id).sort((a, b) => b.date.localeCompare(a.date));
      const F = R.fees();
      const plans = [...F.group.map((p) => ({ name: p.name, mode: 'group', amount: p.fee, d: `${p.classes} group classes / month` })), ...F.private.map((p) => ({ name: p.name, mode: 'private', amount: p.fee, d: `${p.classes} private` }))];
      title = 'Payments & <em>Plan.</em>'; subt = 'Manage your subscription, pay securely and download receipts.';
      body = `<div class="grid" style="grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:24px;align-items:start" id="feeGrid">
          <div class="next" style="padding:30px"><div style="position:relative"><div class="label" style="color:var(--gold)">Current plan</div>
            ${sb ? `<div class="h2 mt-2" style="color:#fff">${e(sb.plan)} <span style="white-space:nowrap"><em style="color:var(--gold)">${R.money(sb.amount)}</em><span class="small" style="opacity:.7;font-family:var(--font)"> / month</span></span></div>
              <div class="row wrap mt-2" style="gap:8px">${statusTag(sb.status)}<span class="tag" style="background:transparent;color:#fff;border-color:rgba(255,255,255,.3)">${e(sb.mode)} classes</span><span class="tag" style="background:transparent;color:#fff;border-color:rgba(255,255,255,.3)">${e(sb.card)}</span></div>
              <p class="small mt-2" style="opacity:.8">${sb.status === 'cancelled' ? 'Cancelled — access continues until' : 'Next payment'} ${fd(sb.renews, tz)} · Covers: ${e((sb.children || []).map((id) => R.child(id)?.name).filter(Boolean).join(', '))}</p>
              <div class="row wrap mt-3" style="gap:8px"><button class="btn gold" data-pay>${sb.status === 'past due' ? 'Pay overdue amount' : 'Pay now'} ${I('chevR', 14)}</button>
                ${sb.status === 'active' ? '<button class="btn light" data-status="paused">Pause</button><button class="btn light" data-status="cancelled">Cancel</button>' : '<button class="btn light" data-status="active">Resume plan</button>'}</div>`
              : '<div class="h3 mt-2" style="color:#fff">No active plan</div><p class="small" style="opacity:.8">Choose a plan after your child’s placement assessment.</p>'}</div></div>
          <div class="panel"><div class="label muted">Change plan</div><div class="list mt-1">${plans.map((p) => `<div class="li"><div class="grow"><div class="title">${e(p.name)}</div><div class="small muted">${e(p.d)}</div></div><b class="small">${R.money(p.amount)}</b>${sb?.plan === p.name ? '<span class="tag lav">Current</span>' : `<button class="btn xs" data-plan="${e(p.name)}" data-mode="${p.mode}" data-amt="${p.amount}">Switch</button>`}</div>`).join('')}</div>
            ${F.offers?.length ? `<div class="notice mt-2 small">${F.offers.map((o) => `<b>${e(o.title)}</b> — ${e(o.text)}`).join('<br>')}</div>` : ''}</div>
        </div>
        <div class="mt-6"><div class="label">Payment history</div>
          <div class="table-wrap mt-2"><table class="table"><thead><tr><th>Date</th><th>Receipt</th><th>Description</th><th>Amount</th><th>Status</th><th></th></tr></thead><tbody>
          ${pays.map((p) => `<tr><td class="small">${fd(p.date, tz)}</td><td class="small">${e(p.receipt)}</td><td class="small">${e(p.description)}${p.discount ? ` <span class="tag lav">−${R.money(p.discount)}</span>` : ''}</td><td><b>${R.money(p.amount - (p.discount || 0))}</b></td><td>${statusTag(p.status)}</td><td>${p.status === 'paid' ? `<button class="btn xs" data-receipt="${p.id}">Receipt</button>` : ''}</td></tr>`).join('') || '<tr><td colspan="6" class="muted">No payments yet.</td></tr>'}</tbody></table></div></div>
        ${demoNote('no real money moves. Production uses a secure payment gateway (e.g. Stripe or Razorpay); card details never touch the academy’s servers.')}`;
      mount = (root) => {
        R.$$('[data-receipt]', root).forEach((b) => b.addEventListener('click', () => R.modal(receiptHtml(S().payments.find((p) => p.id === b.dataset.receipt), me), { onMount: wirePrint })));
        R.$$('[data-status]', root).forEach((b) => b.addEventListener('click', () => { R.demo.setSubStatus(me.id, b.dataset.status); R.toast(`Plan ${b.dataset.status === 'active' ? 'resumed' : b.dataset.status}`, 'check'); R.route(); }));
        R.$$('[data-plan]', root).forEach((b) => b.addEventListener('click', () => { R.demo.changePlan(me.id, b.dataset.plan, b.dataset.mode, Number(b.dataset.amt)); R.toast(`Switched to ${b.dataset.plan}`, 'check'); R.route(); }));
        R.$('[data-pay]', root)?.addEventListener('click', () => R.modal(`<div class="label">Secure checkout · DEMO</div><h2 class="h2 mt-2">Pay <em>${R.money(sb.amount)}</em></h2><p class="small muted">${e(sb.plan)} plan — monthly. This is a demonstration: no card is charged.</p>
          <form id="payForm" class="mt-3" style="display:grid;gap:12px"><label class="field"><span class="label">Name on card</span><input name="n" value="${e(me.name)}"></label><label class="field"><span class="label">Card number</span><input name="c" value="4242 4242 4242 4242" inputmode="numeric"></label>
            <div class="form-grid"><label class="field"><span class="label">Expiry</span><input value="12 / 29"></label><label class="field"><span class="label">CVC</span><input value="123"></label></div>
            <button class="btn accent block" type="submit">${I('lock', 16)} Pay ${R.money(sb.amount)} (demo)</button></form>`, {
          onMount: (m) => R.$('#payForm', m).addEventListener('submit', (ev) => { ev.preventDefault(); const p = R.demo.pay(me.id, sb.amount, `${sb.plan} plan — monthly`); R.confetti?.(30); R.modal(`<div class="center"><span class="feature-ic" style="margin:0 auto;width:60px;height:60px">${I('check', 28)}</span><h2 class="h2 mt-2">Payment <em>successful.</em></h2><p class="muted">Receipt ${e(p.receipt)} has been added to your history (demo).</p><button class="btn solid mt-2" data-close>Done</button></div>`); setTimeout(() => R.route(), 50); }),
        }));
      };
    }

    if (sub === 'support') {
      const tickets = S().tickets.filter((t) => t.parentId === me.id);
      const open = tickets.find((t) => t.id === query.get('t'));
      const threads = S().parentMessages.filter((m) => m.parentId === me.id);
      const pairs = [...new Set(threads.map((m) => `${m.childId}|${m.teacherId}`))];
      kids.forEach((c) => (c.teacherIds || []).forEach((t) => { if (!pairs.includes(`${c.id}|${t}`)) pairs.push(`${c.id}|${t}`); }));
      const cur = query.get('thread') || pairs[0];
      const [cChild, cTeacher] = (cur || '|').split('|');
      title = 'Messages & <em>Support.</em>'; subt = 'Contact the academy, raise a concern, or message your child’s teacher.';
      body = `<div class="tabs" role="group"><a class="btn xs ${!query.get('tab') ? 'solid' : ''}" href="#/learn/support">Academy support</a> <a class="btn xs ${query.get('tab') === 'teachers' ? 'solid' : ''}" href="#/learn/support?tab=teachers">Teacher messages</a></div>
        ${query.get('tab') === 'teachers' ? `<div class="grid mt-3" style="grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:22px;align-items:start" id="msgGrid">
            <div class="list">${pairs.map((p) => { const [c, t] = p.split('|'); return `<a class="li ${p === cur ? 'df-sel' : ''}" href="#/learn/support?tab=teachers&thread=${encodeURIComponent(p)}"><div class="grow"><div class="title">${e(R.user(t)?.name || 'Teacher')}</div><div class="small muted">About ${e(R.child(c)?.name || '')}</div></div></a>`; }).join('')}</div>
            <div class="panel"><div class="df-chat">${threads.filter((m) => m.childId === cChild && m.teacherId === cTeacher).map((m) => `<div class="df-msg ${m.from === me.id ? 'me' : ''}"><div class="tiny muted">${e(R.user(m.from)?.name || '')} · ${R.relative(m.at)}</div><div>${e(m.text)}</div></div>`).join('') || '<p class="muted small">No messages yet.</p>'}</div>
              <form id="pmForm" class="row mt-2" style="gap:8px"><input name="text" placeholder="Write a message…" style="flex:1" class="df-input"><button class="btn accent sm" type="submit">Send</button></form>
              <p class="tiny muted mt-1" style="margin-bottom:0">${I('shield', 12)} Messages go through academy channels and are visible to the academy, in line with our Child Safeguarding Policy.</p></div></div>`
        : `<div class="grid mt-3" style="grid-template-columns:minmax(0,1fr) minmax(0,1.6fr);gap:22px;align-items:start" id="tkGrid">
            <div><div class="list">${tickets.map((t) => `<a class="li ${open?.id === t.id ? 'df-sel' : ''}" href="#/learn/support?t=${t.id}"><div class="grow"><div class="title">${e(t.subject)}</div><div class="small muted">${e(t.type)} · ${R.relative(t.createdAt)}</div></div>${statusTag(t.status)}</a>`).join('') || '<p class="muted small">No requests yet.</p>'}</div></div>
            <div class="panel">${open ? `<div class="row between"><div class="h3">${e(open.subject)}</div>${statusTag(open.status)}</div><div class="df-chat mt-2">${open.messages.map((m) => `<div class="df-msg ${m.from === me.id ? 'me' : ''}"><div class="tiny muted">${e(R.user(m.from)?.name || 'Academy')} · ${R.relative(m.at)}</div><div>${e(m.text)}</div></div>`).join('')}</div>
                ${open.status !== 'closed' ? `<form id="replyForm" class="row mt-2" style="gap:8px"><input name="text" placeholder="Reply…" style="flex:1" class="df-input"><button class="btn accent sm" type="submit">Reply</button></form>` : ''}<a class="link small mt-2" href="#/learn/support">${I('plus', 14)} New request</a>`
              : `<div class="h3">New request</div><form id="tkForm" class="form-grid mt-2"><label class="field"><span class="label">Type</span><select name="type"><option>Question</option><option>Complaint</option><option>Feedback</option><option>Technical support</option></select></label><label class="field"><span class="label">Subject *</span><input name="subject" required></label><label class="field full"><span class="label">Message *</span><textarea name="text" rows="4" required></textarea></label><div class="full"><button class="btn accent" type="submit">Send to the academy</button></div></form>`}</div></div>`}`;
      mount = (root) => {
        R.$('#tkForm', root)?.addEventListener('submit', (ev) => { ev.preventDefault(); const d = R.formData(ev.target); if (!d.subject || !d.text) return R.toast('Please add a subject and message', 'alert'); const t = R.demo.openTicket(d); R.toast('Sent — the academy will reply soon', 'check'); location.hash = `#/learn/support?t=${t.id}`; });
        R.$('#replyForm', root)?.addEventListener('submit', (ev) => { ev.preventDefault(); const d = R.formData(ev.target); if (!d.text) return; R.demo.replyTicket(open.id, d.text); R.route(); });
        R.$('#pmForm', root)?.addEventListener('submit', (ev) => { ev.preventDefault(); const d = R.formData(ev.target); if (!d.text || !cChild) return; R.demo.sendParentMessage({ teacherId: cTeacher, parentId: me.id, childId: cChild, text: d.text }); R.route(); });
      };
    }

    return { html: R.dashShell('learner', sub, { title, sub: subt, actions, body }), mount, dash: true };
  };

  // ======================================================================
  // STUDENT — child-friendly
  // ======================================================================
  const STU_TILES = [['classes', '🎒', 'My Classes', 'var(--terra)'], ['subjects', '📚', 'My Subjects', 'var(--navy)'], ['teachers', '🧑‍🏫', 'My Teachers', 'var(--gold-2)'], ['timetable', '🗓️', 'My Timetable', '#3E5C8A'], ['homework', '✏️', 'My Homework', 'var(--terra-2)'], ['materials', '📄', 'My Materials', 'var(--navy-2)'], ['assessments', '🎯', 'My Assessments', 'var(--gold-2)'], ['progress', '🌱', 'My Progress', '#3a9d5d'], ['achievements', '🏅', 'My Achievements', 'var(--terra)'], ['certificates', '📜', 'My Certificates', 'var(--navy)'], ['practice', '🎮', 'Practice Zone', '#3E5C8A']];
  const ALL_BADGES = [['first-letter', 'First Letter', '✏️'], ['vowel-master', 'Vowel Master', '🔤'], ['alphabet-explorer', 'Alphabet Explorer', '🔍'], ['map-explorer', 'Map Explorer', '🗺️'], ['story-reader', 'Story Reader', '📖'], ['perfect-week', 'Perfect Attendance Week', '⭐'], ['homework-hero', 'Homework Hero', '🦸'], ['capital-champion', 'Capital Champion', '🏛️'], ['level-up', 'Level Up!', '🚀']];
  const stageNum = (s) => Number(String(s || '').match(/Stage (\d)/)?.[1] || 1);
  const certHtml = (cert, c) => `<div class="df-print"><div class="df-cert"><div class="row" style="justify-content:center">${R.brandMark(54)}</div>
    <div class="label mt-2" style="color:var(--gold-2);letter-spacing:.25em">ROOTORA ACADEMY</div><div class="serif mt-2" style="font-size:2.4rem">Certificate of <em>Achievement</em></div>
    <p class="muted mt-2">This certificate is proudly presented to</p><div class="serif" style="font-size:2.6rem;color:var(--navy)">${e(c?.name || '')}</div>
    <p class="mt-2">for successfully completing<br><b>${e(R.programmeName(cert.programme))} · ${e(cert.level)}</b></p>
    <div class="row between mt-4" style="text-align:left"><div><div class="tiny muted">Date</div><b class="small">${fd(cert.issued, 'UTC')}</b></div><div style="text-align:right"><div class="serif" style="font-size:1.2rem;font-style:italic">${e(cert.signedBy.split(',')[0])}</div><div class="tiny muted">${e(cert.signedBy.split(',').slice(1).join(',').trim())}</div></div></div>
    <div class="tiny muted mt-2">Demo certificate · ${e(cert.id.toUpperCase())}</div></div><div class="row mt-3 no-print" style="justify-content:center">${printBtn}</div></div>`;

  R.pages.student = ({ sub = '', query } = {}) => {
    const me = R.me(); const tz = me.tz;
    const c = R.studentChild(me) || { id: '', name: me.name.split(' ')[0], programmes: [], level: {}, teacherIds: [] };
    sub = sub || '';
    const langs = c.programmes.filter((p) => R.lang(p));
    const classes = R.bookingsFor(c.parentId || me.id).filter((b) => b.learnerId === c.parentId && (langs.includes(b.language) || !langs.length));
    const upcoming = classes.filter((b) => b.status === 'scheduled' && !R.isPast(b));
    const hw = S().homework.filter((h) => h.childId === c.id);
    const badges = S().badges[c.id] || [];
    const certs = S().certificates.filter((x) => x.childId === c.id);
    const reps = S().reports.filter((r) => r.childId === c.id && r.status === 'published');
    let title = '', subt = '', body = '', mount = null;
    const back = '<a class="df-back" href="#/student">⬅ Back to My Day</a>';
    const joinBtn = (b) => `<button class="btn gold" data-join="${b.id}">🎥 Join class</button>`;
    const wireJoin = (root) => R.$$('[data-join]', root).forEach((x) => x.addEventListener('click', () => {
      const b = S().bookings.find((y) => y.id === x.dataset.join);
      R.modal(`<div class="center"><div style="font-size:3.5rem">🎥</div><h2 class="h2 mt-2">Ready for <em>class?</em></h2><p class="muted">${e(R.lang(b.language)?.name || '')} with ${e(R.user(b.teacherId)?.name || 'your teacher')} · ${R.fTime(b.start, tz)}</p><p class="small">Demo — in the real academy this opens your secure online classroom. Your teacher lets you in from the waiting room.</p><button class="btn solid mt-2" data-close>OK!</button></div>`);
    }));

    if (sub === '') {
      const next = upcoming[0]; const due = hw.filter((h) => h.status === 'assigned'); const lastBadge = badges.at(-1);
      const hr = Number(R.fmt(new Date().toISOString(), tz, { hour: 'numeric', hourCycle: 'h23' }));
      title = `${hr < 12 ? 'Good morning' : hr < 17 ? 'Good afternoon' : 'Good evening'}, <em>${e(c.name)}!</em> 👋`;
      subt = 'Here’s your learning day.';
      body = `<div class="grid g3" style="gap:18px">
          <div class="df-big" style="--c:var(--navy)"><div class="df-emo">🎒</div><div class="label" style="color:var(--gold)">Next class</div>${next ? `<div class="h3" style="color:#fff">${e(R.lang(next.language)?.name || 'Class')}</div><div class="small" style="opacity:.85">${R.fDay(next.start, tz)} · ${R.fTime(next.start, tz)}</div><div class="mt-2">${joinBtn(next)}</div>` : '<div class="h3" style="color:#fff">No class booked</div>'}</div>
          <a class="df-big" href="#/student/homework" style="--c:var(--terra)"><div class="df-emo">✏️</div><div class="label" style="color:#fff;opacity:.8">Homework</div><div class="h3" style="color:#fff">${due.length ? `${due.length} to do` : 'All done! 🎉'}</div><div class="small" style="opacity:.85">${due[0] ? e(due[0].title) : 'Great job!'}</div></a>
          <a class="df-big" href="#/student/achievements" style="--c:var(--gold)"><div class="df-emo">${lastBadge ? lastBadge[2] : '🏅'}</div><div class="label" style="color:var(--navy);opacity:.8">Latest badge</div><div class="h3" style="color:var(--navy)">${lastBadge ? e(lastBadge[1]) : 'Earn your first!'}</div><div class="small" style="color:var(--navy);opacity:.8">${badges.length} badges collected</div></a></div>
        <div class="label mt-6">Where do you want to go?</div>
        <div class="df-tiles mt-2">${STU_TILES.map(([k, emo, l, col]) => `<a class="df-tile" href="#/student/${k}" style="--c:${col}"><span>${emo}</span><b>${l}</b></a>`).join('')}</div>`;
      mount = wireJoin;
    }
    if (sub === 'classes') {
      title = 'My <em>Classes</em> 🎒'; subt = 'Your live classes. Tap “Join class” when it’s time!';
      body = `${back}<div class="grid g2 mt-2" style="gap:16px">${upcoming.slice(0, 8).map((b, i) => `<div class="df-card" style="--c:${R.langAccent(b.language)}"><div class="row between"><span class="df-emo sm">${i === 0 ? '⭐' : '📘'}</span>${i === 0 ? '<span class="tag lav">Next</span>' : ''}</div><div class="h3 mt-1">${e(R.lang(b.language)?.name || 'Class')}</div><div class="small muted">${R.fDay(b.start, tz)} · ${R.fTime(b.start, tz)} · with ${e(R.user(b.teacherId)?.name || '')}</div><div class="mt-2">${joinBtn(b)}</div></div>`).join('') || '<p class="muted">No classes yet.</p>'}</div>`;
      mount = wireJoin;
    }
    if (sub === 'subjects') {
      title = 'My <em>Subjects</em> 📚'; subt = 'Everything you are learning at Rootora.';
      body = `${back}<div class="grid g3 mt-2" style="gap:16px">${c.programmes.map((p) => { const l = R.lang(p); return `<div class="df-card" style="--c:${l ? R.langAccent(p) : 'var(--navy)'}"><div class="df-emo">${l ? `<span class="${l.fontClass}">${l.letters[0]}</span>` : ({ history: '🏰', geography: '🗺️', culture: '🪔' })[p] || '📘'}</div><div class="h3 mt-1">${e(R.programmeName(p))}</div><div class="small muted">${e(c.level?.[p] || 'Just starting')}</div><a class="btn xs mt-2" href="#/student/practice">Practise ➜</a></div>`; }).join('')}</div>`;
    }
    if (sub === 'teachers') {
      title = 'My <em>Teachers</em> 🧑‍🏫'; subt = 'The friendly people who teach you.';
      body = `${back}<div class="grid g3 mt-2" style="gap:16px">${c.teacherIds.map((t) => R.user(t)).filter(Boolean).map((t) => `<div class="df-card center">${R.avatar(t, 'lg')}<div class="h3 mt-2">${e(t.name)}</div><div class="small muted">${e((t.teacher?.languages || []).map((x) => R.lang(x)?.name).join(', '))} teacher</div><div class="small mt-1">${e(t.teacher?.headline || '')}</div></div>`).join('')}</div>
        <p class="tiny muted mt-3">Demo: these are sample teacher profiles used to show the dashboard.</p>`;
    }
    if (sub === 'timetable') {
      title = 'My <em>Timetable</em> 🗓️'; subt = `Times shown in your time zone (${e(R.tzAbbr ? R.tzAbbr(tz) : tz)}).`;
      const days = [...Array(7)].map((_, i) => new Date(Date.now() + i * DAY).toISOString());
      body = `${back}<div class="df-week mt-2">${days.map((d) => { const k = R.fmt(d, tz, { year: 'numeric', month: '2-digit', day: '2-digit' }); const items = upcoming.filter((b) => R.fmt(b.start, tz, { year: 'numeric', month: '2-digit', day: '2-digit' }) === k); return `<div class="df-day ${items.length ? 'has' : ''}"><div class="label">${R.fmt(d, tz, { weekday: 'short' })}</div><div class="serif" style="font-size:1.8rem">${R.fmt(d, tz, { day: 'numeric' })}</div>${items.map((b) => `<div class="df-slot" style="--c:${R.langAccent(b.language)}"><b>${R.fTime(b.start, tz)}</b><span>${e(R.lang(b.language)?.name || '')}</span></div>`).join('') || '<div class="tiny muted mt-1">Free day 🌈</div>'}</div>`; }).join('')}</div>`;
    }
    if (sub === 'homework') {
      title = 'My <em>Homework</em> ✏️'; subt = 'Finish your tasks and send them to your teacher.';
      body = `${back}<div class="grid g2 mt-2" style="gap:16px">${hw.map((h) => `<div class="df-card" style="--c:${R.lang(h.programme) ? R.langAccent(h.programme) : 'var(--navy)'}"><div class="row between"><span class="df-emo sm">${h.status === 'reviewed' ? '🌟' : h.status === 'submitted' ? '📬' : '✏️'}</span>${statusTag(h.status)}</div>
          <div class="h3 mt-1">${e(h.title)}</div><div class="small muted">${e(R.programmeName(h.programme))} · due ${R.fDay(h.due, tz)}</div><p class="small mt-1">${e(h.instructions)}</p>
          ${h.status === 'assigned' ? `<form data-hw="${h.id}" class="mt-1"><textarea name="answer" rows="3" class="df-input" placeholder="Write your answer or tell your teacher what you did…" style="width:100%"></textarea><button class="btn accent sm mt-1" type="submit">Send to teacher 🚀</button></form>` : ''}
          ${h.submission && h.status !== 'assigned' ? `<div class="df-box mt-1"><div class="tiny muted">You sent</div><p>${e(h.submission)}</p></div>` : ''}
          ${h.feedback ? `<div class="df-box mt-1" style="background:var(--gold-soft)"><div class="tiny muted">Teacher says ${h.score ? `· ${'⭐'.repeat(Math.round(h.score / 2))}` : ''}</div><p>${e(h.feedback)}</p></div>` : ''}</div>`).join('') || '<p class="muted">No homework! 🎉</p>'}</div>`;
      mount = (root) => R.$$('[data-hw]', root).forEach((f) => f.addEventListener('submit', (ev) => {
        ev.preventDefault(); const t = R.formData(f).answer; if (!t) return R.toast('Write something first ✏️', 'alert');
        R.demo.submitHomework(f.dataset.hw, t);
        const done = S().homework.filter((h) => h.childId === c.id && h.status !== 'assigned').length;
        if (done >= 3 && R.demo.awardBadge(c.id, 'homework-hero', 'Homework Hero', '🦸')) R.toast('New badge: Homework Hero 🦸', 'award'); else R.toast('Sent to your teacher! 🚀', 'check');
        R.confetti?.(30); R.route();
      }));
    }
    if (sub === 'materials') {
      const mats = S().materials.filter((m) => c.programmes.includes(m.language));
      title = 'My <em>Materials</em> 📄'; subt = 'Stories, charts and worksheets from your teachers.';
      body = `${back}<div class="grid g3 mt-2" style="gap:16px">${mats.map((m) => `<div class="df-card" style="--c:${R.langAccent(m.language)}"><div class="df-emo sm">${m.kind === 'story' ? '📖' : m.kind === 'video' ? '🎬' : '📄'}</div><div class="h4 mt-1">${e(m.title)}</div><div class="row mt-2" style="gap:6px"><a class="btn xs solid" href="${e(m.url)}" target="_blank" rel="noopener">Open</a><button class="btn xs" data-dl="${e(m.title)}">Download</button></div></div>`).join('') || '<p class="muted">Nothing yet.</p>'}</div>`;
      mount = (root) => R.$$('[data-dl]', root).forEach((b) => b.addEventListener('click', () => R.toast('Demo download 📥', 'download')));
    }
    if (sub === 'assessments') {
      title = 'My <em>Assessments</em> 🎯'; subt = 'How you did in listening, speaking, reading and writing.';
      body = `${back}<div class="grid g2 mt-2" style="gap:16px">${reps.map((r) => `<div class="df-card" style="--c:${R.lang(r.programme) ? R.langAccent(r.programme) : 'var(--navy)'}"><div class="row between"><div class="h3">${e(R.programmeName(r.programme))}</div><div class="df-total sm"><b>${R.weighted(r.scores)}</b><span>/10</span></div></div><div class="small muted">${e(r.month)}</div>
          <div class="mt-2">${[['Listening', '👂'], ['Speaking', '🗣️'], ['Reading', '📖'], ['Writing', '✍️']].map(([k, emo]) => { const v = r.scores[k.toLowerCase()] || 0; return `<div class="df-fun"><span>${emo}</span><b>${k}</b><div class="df-track lg"><i style="width:${v * 10}%"></i></div><span class="small">${v}</span></div>`; }).join('')}</div></div>`).join('') || '<p class="muted">No assessments yet.</p>'}</div>`;
    }
    if (sub === 'progress') {
      title = 'My <em>Progress</em> 🌱'; subt = 'Watch your roots grow!';
      body = `${back}<div class="grid g2 mt-2" style="gap:16px">${c.programmes.map((p) => { const n = stageNum(c.level?.[p]); const pct = Math.round((n / 5) * 100); return `<div class="df-card" style="--c:${R.lang(p) ? R.langAccent(p) : 'var(--navy)'}"><div class="h3">${e(R.programmeName(p))}</div><div class="small muted">${e(c.level?.[p] || 'Just starting')}</div>
          <div class="df-steps mt-2">${[1, 2, 3, 4, 5].map((i) => `<span class="${i <= n ? 'on' : ''}">${i < n ? '✓' : i === n ? '🌱' : i}</span>`).join('')}</div><div class="df-track lg mt-2"><i style="width:${pct}%"></i></div><div class="small mt-1"><b>${pct}%</b> of the way to the top level!</div></div>`; }).join('')}</div>`;
    }
    if (sub === 'achievements') {
      const got = new Map(badges.map((b) => [b[0], b]));
      title = 'My <em>Achievements</em> 🏅'; subt = `You have ${badges.length} of ${ALL_BADGES.length} badges. Keep going!`;
      body = `${back}<div class="df-badges mt-2">${ALL_BADGES.map(([k, n, emo]) => { const b = got.get(k); return `<div class="df-badge ${b ? 'got' : ''}"><span>${b ? emo : '🔒'}</span><b>${e(n)}</b><small>${b ? `Earned ${R.relative(b[3])}` : 'Locked'}</small></div>`; }).join('')}${badges.filter(([k]) => !ALL_BADGES.some(([x]) => x === k)).map((b) => `<div class="df-badge got"><span>${b[2]}</span><b>${e(b[1])}</b><small>Earned ${R.relative(b[3])}</small></div>`).join('')}</div>`;
    }
    if (sub === 'certificates') {
      title = 'My <em>Certificates</em> 📜'; subt = 'A certificate for every level you finish.';
      body = `${back}<div class="grid g2 mt-2" style="gap:16px">${certs.map((x) => `<div class="df-card" style="--c:var(--gold)"><div class="df-emo">📜</div><div class="h3 mt-1">${e(R.programmeName(x.programme))}</div><div class="small muted">${e(x.level)} · ${fd(x.issued, tz)}</div><button class="btn sm solid mt-2" data-cert="${x.id}">View certificate</button></div>`).join('') || '<p class="muted">Finish a level to get your first certificate!</p>'}</div>`;
      mount = (root) => R.$$('[data-cert]', root).forEach((b) => b.addEventListener('click', () => R.modal(certHtml(certs.find((x) => x.id === b.dataset.cert), c), { wide: true, onMount: wirePrint })));
    }
    if (sub === 'practice') {
      const tab = query?.get('tab') || langs[0] || 'map';
      const tabs = [...langs.map((l) => [l, `${R.lang(l).name} alphabet`]), ['map', '🗺️ India map']];
      const tool = tab === 'map' ? (R.indiaMap ? R.indiaMap() : null) : (R.alphabetExplorer ? R.alphabetExplorer(tab) : null);
      title = 'Practice <em>Zone</em> 🎮'; subt = 'Tap, listen, trace and play!';
      body = `${back}<div class="row wrap mt-2" style="gap:8px">${tabs.map(([k, l]) => `<a class="btn sm ${k === tab ? 'solid' : ''}" href="#/student/practice?tab=${k}">${e(l)}</a>`).join('')}</div>
        <div class="panel mt-3" data-tool>${tool ? tool.html : '<p class="muted">Loading…</p>'}</div>`;
      mount = (root) => {
        const host = R.$('[data-tool]', root); if (tool?.mount && host) tool.mount(host);
        const [key, name, emo] = tab === 'map' ? ['map-explorer', 'Map Explorer', '🗺️'] : ['alphabet-explorer', 'Alphabet Explorer', '🔍'];
        if (c.id && R.demo.awardBadge(c.id, key, name, emo)) setTimeout(() => { R.toast(`New badge: ${name} ${emo}`, 'award'); R.confetti?.(30); }, 400);
      };
    }
    if (!title) { title = 'Oops!'; body = `${back}<p class="muted mt-2">That page doesn’t exist.</p>`; }
    return { html: R.dashShell('student', sub, { title, sub: subt, body }), mount, dash: true, theme: 'student' };
  };
})(window.R);
