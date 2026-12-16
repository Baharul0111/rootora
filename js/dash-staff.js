/* ROOTORA ACADEMY — v6 DEMO staff dashboards: teacher additions, academic expert dashboard, CEO/admin additions.
   Demo only: all data lives in this browser (see js/demo-v6.js). */
(function (R) {
  'use strict';
  const e = R.esc, I = R.icon;
  const S = () => R.db.state;
  const DAY = 864e5;

  // ---------- small UI helpers ----------
  const inp = (name, label, val = '', { type = 'text', full = false, req = false, attrs = '' } = {}) => `<label class="field ${full ? 'full' : ''}"><span class="label">${label}${req ? ' *' : ''}</span><input class="input" name="${name}" type="${type}" value="${e(val ?? '')}" ${req ? 'required' : ''} ${attrs}></label>`;
  const sel = (name, label, opts, val = '', { full = false, attrs = '' } = {}) => `<label class="field ${full ? 'full' : ''}"><span class="label">${label}</span><select class="select" name="${name}" ${attrs}>${opts.map(([v, l]) => `<option value="${e(v)}" ${String(v) === String(val) ? 'selected' : ''}>${e(l)}</option>`).join('')}</select></label>`;
  const area = (name, label, val = '', { full = true, rows = 3, req = false } = {}) => `<label class="field ${full ? 'full' : ''}"><span class="label">${label}${req ? ' *' : ''}</span><textarea class="textarea" name="${name}" rows="${rows}" ${req ? 'required' : ''}>${e(val || '')}</textarea></label>`;
  const table = (heads, rows, empty = 'Nothing here yet.') => `<div class="table-wrap"><table class="table"><thead><tr>${heads.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.length ? rows.join('') : `<tr><td colspan="${heads.length}" class="muted">${empty}</td></tr>`}</tbody></table></div>`;
  const kpis = (items) => `<div class="kpis ds-kpis">${items.map(([v, l, href]) => `<${href ? `a href="${href}"` : 'div'}><b>${v}</b><span class="label muted">${l}</span></${href ? 'a' : 'div'}>`).join('')}</div>`;
  const tag = (txt, tone = '') => `<span class="tag ${tone}">${e(txt)}</span>`;
  const statusTone = (s) => ({ paid: 'lav', active: 'lav', published: 'lav', reviewed: 'lav', assessed: 'lav', closed: '', open: 'tomato', failed: 'tomato', 'past due': 'tomato', new: 'tomato', submitted: 'tomato', refunded: '', cancelled: '', paused: '' })[s] ?? '';
  const panel = (inner, cls = '') => `<div class="panel ${cls}" style="margin-top:22px">${inner}</div>`;
  const h3 = (t, sub = '') => `<div class="h3">${t}</div>${sub ? `<p class="small muted" style="margin:6px 0 0">${sub}</p>` : ''}`;
  const fd = (iso) => (iso ? R.fmt(iso, R.me()?.tz || 'Asia/Kolkata', { month: 'short', day: 'numeric', year: 'numeric' }) : '—');
  const skills = () => R.ASSESSMENT.language.map(([k, w]) => [k.toLowerCase(), k, w]);
  const parentName = (c) => R.user(c?.parentId)?.name || '—';
  const progOpts = () => (S().programmes || []).map((p) => [p.id, p.name]);
  const notifList = (me, n = 5) => {
    const list = R.myNotifications(me).slice(0, n);
    return list.length ? `<div class="list">${list.map((x) => `<a class="li" href="${x.link || '#'}" data-notif="${x.id}"><span class="feature-ic" style="width:36px;height:36px">${I('bell', 16)}</span><div class="grow"><div class="title">${e(x.title)}${x.read.includes(me.id) ? '' : ' <span class="tag tomato" style="height:20px">new</span>'}</div><div class="small muted">${e(x.text)}</div></div><span class="tiny muted">${R.relative(x.createdAt)}</span></a>`).join('')}</div>` : '<p class="muted">No notifications.</p>';
  };
  const bindNotif = (root) => R.$$('[data-notif]', root).forEach((a) => a.addEventListener('click', () => R.demo.readNotification(a.dataset.notif)));
  const bars = (rows) => { const max = Math.max(1, ...rows.map((r) => r[1])); return R.hbars(rows.map(([l, v]) => [l, v, max])); };
  const scoreInputs = (vals = {}) => `<div class="grid g4" style="gap:12px">${skills().map(([k, l, w]) => `<label class="field"><span class="label">${l} · ${w}%</span><input class="input" type="number" min="0" max="10" step="0.5" name="${k}" value="${vals[k] ?? 6}" data-score></label>`).join('')}</div>
    <div class="row between mt-2"><span class="small muted">Weighted total (out of 10)</span><b class="serif" style="font-size:1.6rem" data-total>—</b></div>`;
  const bindScores = (form) => {
    const upd = () => { const sc = Object.fromEntries(skills().map(([k]) => [k, Number(form.elements[k]?.value) || 0])); const t = form.querySelector('[data-total]'); if (t) t.textContent = R.weighted(sc); };
    R.$$('[data-score]', form).forEach((x) => x.addEventListener('input', upd)); upd();
  };
  const lines = (s) => String(s || '').split(/\n|;/).map((x) => x.trim()).filter(Boolean);
  const demoNote = '<div class="notice" style="margin-bottom:22px">Demo — data is stored in this browser only.</div>';

  // =====================================================================
  // TEACHER
  // =====================================================================
  const baseTeach = R.pages.teach;
  R.pages.teach = (args) => {
    const sub = args.sub || '';
    const handled = ['students', 'attendance', 'homework', 'assessments', 'parents'];
    if (!handled.includes(sub)) {
      const v = baseTeach(args);
      if (sub === '') {
        const me = R.me();
        const extra = `<div class="mt-6"><div class="row between"><div class="label">Notifications</div><a class="link" href="#/teach/homework">Homework ${I('arrowUR', 14)}</a></div><div class="mt-2">${notifList(me)}</div></div>
          ${(S().guidance || []).filter((g) => g.teacherId === me.id).slice(0, 2).map((g) => `<div class="notice mt-2"><b>Guidance from ${e(R.user(g.by)?.name || 'Academic expert')}:</b> ${e(g.text)}</div>`).join('')}`;
        const m = v.mount;
        return { ...v, html: v.html.replace('</main>', `${extra}</main>`), mount: (root) => { m?.(root); bindNotif(root); } };
      }
      return v;
    }
    const me = R.me(); const tz = me.tz;
    const mine = R.childrenForTeacher(me.id);
    const childOpts = mine.map((c) => [c.id, `${c.name} (${c.age}) · ${parentName(c)}`]);
    let title = '', subt = '', body = '', mount = null, actions = '';

    if (sub === 'students') {
      title = 'My Students'; subt = 'You can only see students assigned to you by the academy.';
      body = table(['Student', 'Age group', 'Programmes & level', 'Parent', 'Homework', ''], mine.map((c) => {
        const hw = S().homework.filter((h) => h.childId === c.id && h.teacherId === me.id);
        return `<tr><td><b>${e(c.name)}</b><div class="tiny muted">Age ${c.age}</div></td><td>${e(R.AGE_GROUPS.find((a) => a.key === c.group)?.name || c.group)}</td>
          <td class="small">${c.programmes.map((p) => `${e(R.programmeName(p))}${c.level?.[p] ? ` <span class="muted">· ${e(c.level[p])}</span>` : ''}`).join('<br>')}</td>
          <td class="small">${e(parentName(c))}</td><td class="small">${hw.filter((h) => h.status !== 'reviewed').length} open</td>
          <td><a class="btn xs" href="#/teach/assessments?child=${c.id}">Report</a> <a class="btn xs" href="#/teach/parents?child=${c.id}">Message</a></td></tr>`;
      }), 'No students assigned yet.');
    }

    if (sub === 'attendance') {
      title = 'Attendance'; subt = 'Mark attendance for your past classes. Parents see it on their dashboard.';
      const past = S().bookings.filter((b) => b.teacherId === me.id && b.status !== 'cancelled' && Date.parse(b.start) < Date.now()).sort((a, b) => b.start.localeCompare(a.start)).slice(0, 30);
      body = table(['Class', 'Student', 'Status', 'Mark'], past.map((b) => `<tr><td><b>${R.fDay(b.start, tz)}</b><div class="tiny muted">${R.fTime(b.start, tz)} · ${e(R.lang(b.language)?.name || b.language)}</div></td>
        <td>${e(R.displayLearner(R.user(b.learnerId)))}</td><td>${b.attendance ? tag(b.attendance, b.attendance === 'absent' ? 'tomato' : 'lav') : tag('Not marked')}</td>
        <td class="row" style="gap:6px">${['present', 'late', 'absent'].map((s) => `<button class="btn xs ${b.attendance === s ? 'solid' : ''}" data-att="${s}" data-b="${b.id}">${s[0].toUpperCase() + s.slice(1)}</button>`).join('')}</td></tr>`), 'No past classes.');
      mount = (root) => R.$$('[data-att]', root).forEach((x) => x.addEventListener('click', () => { R.demo.markAttendance(x.dataset.b, x.dataset.att); R.toast(`Marked ${x.dataset.att}`, 'check'); R.route(); }));
    }

    if (sub === 'homework') {
      title = 'Homework'; subt = 'Set homework for your students and review what they submit.';
      const hw = S().homework.filter((h) => h.teacherId === me.id);
      const toReview = hw.filter((h) => h.status === 'submitted');
      body = `${toReview.length ? `<div class="label">To review (${toReview.length})</div>` : ''}
        ${toReview.map((h) => panel(`<div class="row between wrap"><div>${h3(e(h.title), `${e(R.child(h.childId)?.name)} · ${e(R.programmeName(h.programme))} · submitted ${R.relative(h.submittedAt)}`)}</div>${tag('Submitted', 'tomato')}</div>
          <div class="notice mt-2">“${e(h.submission)}”</div>
          <form class="form-grid mt-2" data-review="${h.id}">${area('feedback', 'Feedback for the student & parent', '', { rows: 2, req: true })}${inp('score', 'Score (0–10)', 8, { type: 'number', attrs: 'min="0" max="10"' })}<div class="field" style="justify-content:flex-end"><button class="btn accent" type="submit">Send review</button></div></form>`)).join('')}
        ${panel(`${h3('Assign new homework')}<form id="hwf" class="form-grid mt-3">
          ${sel('childId', 'Student', childOpts)}${sel('programme', 'Programme', progOpts())}
          ${inp('title', 'Title', '', { req: true, full: true })}${area('instructions', 'Instructions', '', { req: true })}
          <label class="field"><span class="label">Worksheet (upload — demo)</span><input class="input" type="file" name="file" accept=".pdf,.doc,.docx,.png,.jpg" style="padding-top:12px"></label>${inp('due', 'Due date', new Date(Date.now() + 3 * DAY).toISOString().slice(0, 10), { type: 'date' })}
          <div class="full"><button class="btn accent" type="submit">Assign homework ${I('arrow', 16)}</button></div></form>`)}
        <div class="label" style="margin-top:32px">All homework</div>
        ${table(['Homework', 'Student', 'Due', 'Status', 'Score'], hw.map((h) => `<tr><td><b>${e(h.title)}</b>${h.worksheet ? `<div class="tiny muted">${I('file', 12)} ${e(h.worksheet)}</div>` : ''}</td><td>${e(R.child(h.childId)?.name || '—')}</td><td class="small">${fd(h.due)}</td><td>${tag(h.status, statusTone(h.status))}</td><td>${h.score ?? '—'}</td></tr>`))}`;
      mount = (root) => {
        R.$$('[data-review]', root).forEach((f) => f.addEventListener('submit', (ev) => { ev.preventDefault(); const d = R.formData(f); if (!d.feedback) return R.toast('Write some feedback', 'alert'); R.demo.reviewHomework(f.dataset.review, d.feedback, d.score); R.toast('Review sent to student and parent', 'check'); R.route(); }));
        R.$('#hwf', root)?.addEventListener('submit', (ev) => {
          ev.preventDefault(); const f = ev.target; const d = R.formData(f);
          if (!d.childId) return R.toast('No assigned students', 'alert');
          if (!d.title || !d.instructions) return R.toast('Add a title and instructions', 'alert');
          R.demo.assignHomework({ ...d, worksheet: f.elements.file?.files?.[0]?.name || '' }); R.toast('Homework assigned — student and parent notified', 'check'); R.route();
        });
      };
    }

    if (sub === 'assessments') {
      const pre = args.query?.get('child') || mine[0]?.id || '';
      const editId = args.query?.get('edit');
      const editing = editId ? S().reports.find((r) => r.id === editId && r.teacherId === me.id) : null;
      const c0 = R.child(editing?.childId || pre);
      title = 'Assessments & Reports'; subt = 'Enter monthly assessment scores and write the parent’s progress report.';
      const myReports = S().reports.filter((r) => r.teacherId === me.id);
      const guidance = (S().guidance || []).filter((g) => g.teacherId === me.id);
      const month = new Date().toLocaleString('en', { month: 'long', year: 'numeric' });
      body = `${guidance.length ? `<div class="notice" style="margin-bottom:8px"><b>Guidance from the Assessment & Review Team:</b> ${guidance.map((g) => e(g.text)).join(' · ')}</div>` : ''}
        ${panel(`${h3(editing ? 'Edit report' : 'New monthly report', 'Language skills are weighted 25% each (adjustable by the Academic Director).')}
        <form id="rf" class="form-grid mt-3">
          ${sel('childId', 'Student', childOpts, c0?.id)}${sel('programme', 'Programme', (c0?.programmes || []).map((p) => [p, R.programmeName(p)]).concat(progOpts().filter(([p]) => !(c0?.programmes || []).includes(p))), editing?.programme)}
          ${inp('month', 'Month', editing?.month || month)}${inp('attendance', 'Attendance %', editing?.attendance ?? 90, { type: 'number', attrs: 'min="0" max="100"' })}
          <div class="full">${scoreInputs(editing?.scores)}</div>
          ${area('topics', 'Topics completed (one per line)', (editing?.topics || []).join('\n'), { full: false })}${area('skills', 'Skills developed (one per line)', (editing?.skills || []).join('\n'), { full: false })}
          ${area('strengths', 'Strengths', editing?.strengths, { full: false, rows: 2 })}${area('improve', 'Areas for improvement', editing?.improve, { full: false, rows: 2 })}
          ${area('feedback', 'Teacher feedback', editing?.feedback, { rows: 2 })}${area('goals', 'Recommended next learning goals (one per line)', (editing?.goals || []).join('\n'), { rows: 2 })}
          <div class="full row wrap" style="gap:10px"><button class="btn" type="submit" data-status="draft">Save draft</button><button class="btn accent" type="submit" data-status="published">Publish to parent ${I('arrow', 16)}</button></div>
        </form>`)}
        <div class="label" style="margin-top:32px">My reports</div>
        ${table(['Student', 'Programme', 'Month', 'Weighted', 'Status', ''], myReports.map((r) => `<tr><td><b>${e(R.child(r.childId)?.name || '—')}</b></td><td>${e(R.programmeName(r.programme))}</td><td class="small">${e(r.month)}</td><td><b>${R.weighted(r.scores || {})}</b>/10</td><td>${tag(r.status, statusTone(r.status))}</td><td><a class="btn xs" href="#/teach/assessments?edit=${r.id}">Edit</a></td></tr>`))}`;
      mount = (root) => {
        const f = R.$('#rf', root); if (!f) return; bindScores(f);
        f.elements.childId?.addEventListener('change', () => { location.hash = `#/teach/assessments?child=${f.elements.childId.value}`; });
        let status = 'draft';
        R.$$('[data-status]', f).forEach((b) => b.addEventListener('click', () => { status = b.dataset.status; }));
        f.addEventListener('submit', (ev) => {
          ev.preventDefault(); const d = R.formData(f);
          if (!d.childId) return R.toast('No assigned students', 'alert');
          const scores = Object.fromEntries(skills().map(([k]) => [k, Math.max(0, Math.min(10, Number(d[k]) || 0))]));
          R.demo.saveReport({ ...(editing ? { id: editing.id } : {}), childId: d.childId, programme: d.programme, month: d.month, attendance: Number(d.attendance) || 0, scores, topics: lines(d.topics), skills: lines(d.skills), strengths: d.strengths, improve: d.improve, feedback: d.feedback, goals: lines(d.goals), status });
          R.toast(status === 'published' ? 'Report published — parent notified' : 'Draft saved', 'check');
          location.hash = '#/teach/assessments'; R.route();
        });
      };
    }

    if (sub === 'parents') {
      const ids = new Set(mine.map((c) => c.id));
      const pre = args.query?.get('child') || '';
      const threads = mine.map((c) => ({ c, msgs: S().parentMessages.filter((m) => m.childId === c.id && m.teacherId === me.id) })).sort((a, b) => (b.msgs.at(-1)?.at || '').localeCompare(a.msgs.at(-1)?.at || ''));
      title = 'Parent Messages'; subt = 'Communicate with parents through the approved academy channel only.';
      body = `<div class="notice" style="margin-bottom:8px">${I('shield', 14)} Approved academy channel — messages are visible to the academy. Do not share personal contact details.</div>
        ${threads.filter((t) => ids.has(t.c.id)).map(({ c, msgs }) => panel(`<div class="row between wrap">${h3(`${e(c.name)} <span class="small muted">· parent: ${e(parentName(c))}</span>`)}${pre === c.id ? tag('Selected', 'lav') : ''}</div>
          <div class="mt-2" style="display:grid;gap:8px">${msgs.map((m) => `<div style="max-width:80%;${m.from === me.id ? 'margin-left:auto;background:var(--navy);color:#fff' : 'background:var(--ivory)'};padding:10px 14px;border-radius:14px"><div class="small">${e(m.text)}</div><div class="tiny" style="opacity:.6;margin-top:4px">${e(R.user(m.from)?.name || '')} · ${R.relative(m.at)}</div></div>`).join('') || '<p class="small muted">No messages yet.</p>'}</div>
          <form class="row mt-2" style="gap:10px" data-msg="${c.id}"><input class="input" name="text" placeholder="Write to ${e(parentName(c))}…" style="flex:1"><button class="btn accent" type="submit">Send</button></form>`)).join('') || R.emptyState('No students yet', 'Parents of your assigned students appear here.')}`;
      mount = (root) => R.$$('[data-msg]', root).forEach((f) => f.addEventListener('submit', (ev) => { ev.preventDefault(); const t = f.elements.text.value.trim(); if (!t) return; const c = R.child(f.dataset.msg); R.demo.sendParentMessage({ teacherId: me.id, parentId: c.parentId, childId: c.id, text: t }); R.toast('Message sent', 'check'); R.route(); }));
    }

    return { html: R.dashShell('teacher', sub, { title, sub: subt, actions, body }), mount, dash: true, theme: 'teacher' };
  };

  // =====================================================================
  // ACADEMIC EXPERT
  // =====================================================================
  const recOpts = () => R.AGE_GROUPS.flatMap((g) => R.LANG_STAGES.map((s) => `${g.name} · Stage ${s.n}: ${s.name}`)).map((x) => [x, x]);
  R.pages.expert = ({ sub = '', query }) => {
    const me = R.me(); const tz = me.tz;
    const s = S();
    let title = '', subt = '', body = '', mount = null;
    const pls = (s.placements || []).filter((p) => !p.expertId || p.expertId === me.id);
    const sched = pls.filter((p) => p.status === 'scheduled');
    const done = pls.filter((p) => p.status === 'assessed');
    const pending = (s.workReviews || []).filter((w) => w.status === 'pending');
    const note = '<div class="notice" style="margin-bottom:22px">Academic Assessment & Review Team — coordinated by the Academic Director, Begum Marufa Mazumdar.</div>';

    if (sub === '') {
      title = `Welcome, <em>${e(me.name.replace(/^Dr\.\s*/, 'Dr. ').split(' ').slice(0, 2).join(' '))}.</em>`;
      subt = e(me.expert?.phd || 'Academic Expert');
      body = `${note}${kpis([[sched.length, 'Placements scheduled', '#/expert/placements'], [pending.length, 'Work to review', '#/expert/reviews'], [done.length, 'Placements completed'], [(s.curriculumNotes || []).length, 'Curriculum notes', '#/expert/curriculum']])}
        <div class="grid g2 mt-4" style="gap:28px;align-items:start">
          <div><div class="label">Upcoming placements</div><div class="list mt-2">${sched.map((p) => `<a class="li" href="#/expert/placements"><div class="grow"><div class="title">${e(p.childName)}, ${p.age} · ${e(R.programmeName(p.programme))}</div><div class="small muted">${e(p.parentName)} · ${e(p.country)}</div></div><span class="small">${R.fDay(p.when, tz)}</span></a>`).join('') || '<p class="muted">None scheduled.</p>'}</div></div>
          <div><div class="label">Notifications</div><div class="mt-2">${notifList(me)}</div></div></div>`;
      mount = bindNotif;
    }

    if (sub === 'placements') {
      title = 'Placement Assessments'; subt = 'Assess each child’s listening, speaking, reading and writing, then recommend a level — by ability, not age alone.';
      body = `${note}${sched.map((p) => panel(`<div class="row between wrap">${h3(`${e(p.childName)}, age ${p.age} · ${e(R.programmeName(p.programme))}`, `${e(p.parentName)} · ${e(p.country)} · ${R.fDayLong(p.when, tz)} ${R.fTime(p.when, tz)} · parent says: ${e({ none: 'complete beginner', speaks: 'speaks but can’t read/write', reads: 'reads a little', fluent: 'fluent' }[p.ability] || p.ability)}`)}${tag('Scheduled', 'tomato')}</div>
          <form class="form-grid mt-3" data-pl="${p.id}"><div class="full">${scoreInputs({})}</div>${sel('recommendation', 'Recommended course', recOpts(), '', { full: true })}${area('notes', 'Notes for the Academic Director', '', { rows: 2 })}<div class="full"><button class="btn accent" type="submit">Complete placement</button></div></form>`)).join('') || R.emptyState('No placements scheduled', 'New admissions appear here.')}
        <div class="label" style="margin-top:32px">Completed</div>
        ${table(['Child', 'Programme', 'Weighted', 'Recommendation', 'Notes'], done.map((p) => `<tr><td><b>${e(p.childName)}</b>, ${p.age}<div class="tiny muted">${e(p.country)}</div></td><td>${e(R.programmeName(p.programme))}</td><td><b>${R.weighted(p.scores || {})}</b>/10</td><td class="small">${e(p.recommendation)}</td><td class="small muted">${e(p.notes || '')}</td></tr>`))}`;
      mount = (root) => R.$$('[data-pl]', root).forEach((f) => { bindScores(f); f.addEventListener('submit', (ev) => { ev.preventDefault(); R.demo.assessPlacement(f.dataset.pl, R.formData(f)); R.toast('Placement completed — admin notified', 'check'); R.route(); }); });
    }

    if (sub === 'reviews') {
      title = 'Work Reviews'; subt = 'Review students’ work referred by teachers and give academic feedback.';
      const all = s.workReviews || [];
      body = `${note}${pending.map((w) => panel(`<div class="row between wrap">${h3(e(w.item), `${e(R.child(w.childId)?.name || '—')} · ${e(R.programmeName(w.programme))} · teacher: ${e(R.user(w.teacherId)?.name || '—')} · ${R.relative(w.createdAt)}`)}${tag('Pending', 'tomato')}</div>
          <form class="row mt-2" style="gap:10px;align-items:flex-end" data-wr="${w.id}"><label class="field" style="flex:1"><span class="label">Feedback</span><input class="input" name="feedback" required></label><button class="btn accent" type="submit">Send feedback</button></form>`)).join('') || R.emptyState('All reviewed', 'No pending work.')}
        <div class="label" style="margin-top:32px">Reviewed</div>
        ${table(['Work', 'Student', 'Feedback'], all.filter((w) => w.status === 'reviewed').map((w) => `<tr><td><b>${e(w.item)}</b></td><td>${e(R.child(w.childId)?.name || '—')}</td><td class="small">${e(w.feedback)}</td></tr>`))}`;
      mount = (root) => R.$$('[data-wr]', root).forEach((f) => f.addEventListener('submit', (ev) => { ev.preventDefault(); const fb = f.elements.feedback.value.trim(); if (!fb) return R.toast('Write feedback', 'alert'); R.demo.reviewWork(f.dataset.wr, fb); R.toast('Feedback sent to teacher', 'check'); R.route(); }));
    }

    if (sub === 'outcomes') {
      title = 'Learning Outcomes'; subt = 'Weighted assessment results across all published and draft reports.';
      const reps = s.reports || [];
      const byProg = {};
      reps.forEach((r) => { (byProg[r.programme] = byProg[r.programme] || []).push(R.weighted(r.scores || {})); });
      const avg = (a) => Math.round((a.reduce((x, y) => x + y, 0) / a.length) * 10) / 10;
      const bySkill = skills().map(([k, l]) => [l, avg(reps.map((r) => r.scores?.[k] || 0))]);
      body = `${note}<div class="grid g2" style="gap:24px">
          ${panel(`${h3('Average by programme', 'Weighted score out of 10')}<div class="mt-2">${bars(Object.entries(byProg).map(([p, a]) => [R.programmeName(p), avg(a)]))}</div>`)}
          ${panel(`${h3('Average by skill', 'All language reports')}<div class="mt-2">${bars(bySkill)}</div>`)}</div>
        <div class="label" style="margin-top:32px">By student</div>
        ${table(['Student', 'Programme', 'Month', ...skills().map(([, l]) => l), 'Weighted', 'Status'], reps.map((r) => `<tr><td><b>${e(R.child(r.childId)?.name || '—')}</b></td><td>${e(R.programmeName(r.programme))}</td><td class="small">${e(r.month)}</td>${skills().map(([k]) => `<td>${r.scores?.[k] ?? '—'}</td>`).join('')}<td><b>${R.weighted(r.scores || {})}</b></td><td>${tag(r.status, statusTone(r.status))}</td></tr>`))}`;
    }

    if (sub === 'curriculum') {
      title = 'Curriculum Review'; subt = 'Suggest improvements to units and syllabus. The Academic Director approves changes.';
      body = `${note}${panel(`${h3('New suggestion')}<form id="cnf" class="form-grid mt-3">${sel('programme', 'Programme', progOpts())}${inp('unit', 'Unit / topic', '', { req: true })}${area('note', 'Suggestion', '', { req: true })}<div class="full"><button class="btn accent" type="submit">Submit suggestion</button></div></form>`)}
        <div class="label" style="margin-top:32px">Suggestions</div>
        ${table(['Programme', 'Unit', 'Suggestion', 'Status', 'Date'], (s.curriculumNotes || []).map((n) => `<tr><td>${e(R.programmeName(n.programme))}</td><td><b>${e(n.unit)}</b></td><td class="small">${e(n.note)}</td><td>${tag(n.status, n.status === 'approved' ? 'lav' : '')}</td><td class="small">${fd(n.at)}</td></tr>`))}`;
      mount = (root) => R.$('#cnf', root)?.addEventListener('submit', (ev) => { ev.preventDefault(); const d = R.formData(ev.target); if (!d.unit || !d.note) return R.toast('Fill in unit and suggestion', 'alert'); R.demo.addCurriculumNote(d); R.toast('Suggestion sent to the Academic Director', 'check'); R.route(); });
    }

    if (sub === 'guidance') {
      title = 'Teacher Guidance'; subt = 'Give teachers subject-specific guidance. It appears on their dashboard.';
      const teachers = s.users.filter((u) => u.role === 'teacher' && u.status === 'approved');
      body = `${note}${panel(`${h3('Send guidance')}<form id="gf" class="form-grid mt-3">${sel('teacherId', 'Teacher', teachers.map((t) => [t.id, t.name]), '', { full: true })}${area('text', 'Guidance', '', { req: true })}<div class="full"><button class="btn accent" type="submit">Send guidance</button></div></form>`)}
        <div class="label" style="margin-top:32px">History</div>
        ${table(['Teacher', 'Guidance', 'Date'], (s.guidance || []).map((g) => `<tr><td><b>${e(R.user(g.teacherId)?.name || '—')}</b></td><td class="small">${e(g.text)}</td><td class="small">${fd(g.at)}</td></tr>`))}`;
      mount = (root) => R.$('#gf', root)?.addEventListener('submit', (ev) => { ev.preventDefault(); const d = R.formData(ev.target); if (!d.text) return R.toast('Write some guidance', 'alert'); R.demo.addGuidance(d); R.toast('Guidance sent', 'check'); R.route(); });
    }

    return { html: R.dashShell('expert', sub, { title, sub: subt, body }), mount, dash: true, theme: 'admin' };
  };

  // =====================================================================
  // CEO / ADMIN
  // =====================================================================
  const baseAdmin = R.pages.admin;
  const ADMIN_SUBS = ['', 'students', 'families', 'staff', 'programmes', 'assignments', 'attendance', 'assessments', 'payments', 'content', 'notifications', 'complaints', 'analytics', 'activity'];
  R.pages.admin = (args) => {
    const sub = args.sub || '';
    if (!ADMIN_SUBS.includes(sub)) return baseAdmin(args);
    const me = R.me(); const tz = me.tz; const s = S(); const q = args.query;
    let title = '', subt = '', body = '', mount = null;
    const parents = s.users.filter((u) => u.role === 'learner');
    const teachers = s.users.filter((u) => u.role === 'teacher');
    const experts = s.users.filter((u) => u.role === 'expert');
    const children = s.children || [];
    const paid = (s.payments || []).filter((p) => p.status === 'paid');
    const monthKey = (d) => d.slice(0, 7);
    const thisMonth = new Date().toISOString().slice(0, 7);
    const net = (p) => p.amount - (p.discount || 0);
    const marked = s.bookings.filter((b) => b.attendance);
    const attPct = marked.length ? Math.round((100 * marked.filter((b) => b.attendance !== 'absent').length) / marked.length) : 0;
    const avgScore = (() => { const r = s.reports || []; return r.length ? Math.round((r.reduce((t, x) => t + R.weighted(x.scores || {}), 0) / r.length) * 10) / 10 : 0; })();
    const months = Array.from({ length: 6 }, (_, i) => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - (5 - i)); return d.toISOString().slice(0, 7); });
    const rev30 = paid.filter((p) => Date.parse(p.date) > Date.now() - 30 * DAY).reduce((t, p) => t + net(p), 0);
    const revByMonth = months.map((m) => paid.filter((p) => monthKey(p.date) === m).reduce((t, p) => t + net(p), 0));
    const openTickets = (s.tickets || []).filter((t) => t.status !== 'closed');
    const newEnq = (s.enquiries || []).filter((x) => x.status === 'new');
    const failed = (s.payments || []).filter((p) => p.status === 'failed');
    const done = (log, detail = '') => { R.log(log, detail); R.db.save(); };

    if (sub === '') {
      title = `Good day, <em>${e(me.name.split(' ')[0])}.</em>`; subt = 'The whole organisation at a glance — Founder & CEO view.';
      body = `${demoNote}${kpis([[children.length, 'Students', '#/admin/students'], [parents.length, 'Parents', '#/admin/families'], [teachers.filter((t) => t.status === 'approved').length, 'Teachers', '#/admin/staff'], [experts.length, 'Academic experts', '#/admin/staff'], [R.money(rev30).replace(/\.00$/, ""), 'Revenue · last 30 days', '#/admin/payments'], [openTickets.length, 'Open complaints & support', '#/admin/complaints'], [newEnq.length, 'New enquiries', '#/admin/enquiries'], [`${attPct}%`, 'Attendance', '#/admin/attendance'], [`${avgScore}/10`, 'Average assessment', '#/admin/assessments']])}
        ${failed.length || openTickets.length || newEnq.length ? `<div class="grid mt-3" style="gap:10px">${failed.map((p) => `<a class="notice ds-alert" href="#/admin/payments" style="border-left-color:var(--terra)">${I('alert', 14)} Payment failed — ${e(R.user(p.parentId)?.name)} · ${R.money(p.amount)} (${fd(p.date)})</a>`).join('')}${openTickets.filter((t) => t.type === 'Complaint').map((t) => `<a class="notice ds-alert" href="#/admin/complaints">${I('alert', 14)} Complaint: ${e(t.subject)} — ${e(R.user(t.parentId)?.name)}</a>`).join('')}${newEnq.length ? `<a class="notice ds-alert" href="#/admin/enquiries">${I('inbox', 14)} ${newEnq.length} new admission enquir${newEnq.length > 1 ? 'ies' : 'y'} waiting</a>` : ''}</div>` : ''}
        <div class="ds-split mt-4">
          <div class="panel"><div class="label muted">Last 6 months</div><div class="h3 mt-1">Revenue (USD)</div><div class="mt-2 in">${R.areaChart(revByMonth, months.map((m) => new Date(`${m}-15`).toLocaleString('en', { month: 'short' })))}</div></div>
          <div style="display:grid;gap:16px"><div class="panel row" style="gap:16px">${R.donut(attPct)}<div><div class="h4">Attendance</div><div class="small muted">${marked.length} classes marked</div></div></div>
            <div class="panel"><div class="h4">Enrolment by programme</div><div class="mt-2">${bars((s.programmes || []).filter((p) => p.status === 'active').map((p) => [R.programmeName(p.id).replace('Indian ', ''), children.filter((c) => c.programmes.includes(p.id)).length]))}</div></div></div></div>
        <div class="row between mt-6"><div class="label">Recent activity</div><a class="link" href="#/admin/activity">Activity log ${I('arrowUR', 14)}</a></div>
        <div class="list mt-2">${(s.activity || []).slice(0, 6).map((a) => `<div class="li"><div class="grow"><div class="title">${e(a.action)} <span class="muted small">· ${e(a.detail)}</span></div><div class="small muted">${e(a.who)} · ${e(R.ROLES[a.role]?.name || a.role)}</div></div><span class="tiny muted">${R.relative(a.at)}</span></div>`).join('')}</div>`;
    }

    if (sub === 'students') {
      title = 'Students'; subt = 'Every enrolled child. Assign teachers here — teachers only see students assigned to them.';
      const tOpts = teachers.filter((t) => t.status === 'approved');
      body = table(['Student', 'Parent', 'Programmes', 'Teachers', 'Assign teacher'], children.map((c) => `<tr><td><b>${e(c.name)}</b><div class="tiny muted">Age ${c.age} · ${e(R.AGE_GROUPS.find((a) => a.key === c.group)?.name || '')}</div></td><td class="small">${e(parentName(c))}<div class="tiny muted">${e(R.user(c.parentId)?.city || '')}</div></td>
        <td class="small">${c.programmes.map((p) => e(R.programmeName(p))).join(', ')}</td>
        <td class="small">${(c.teacherIds || []).map((t) => `${e(R.user(t)?.name || t)} <button class="btn xs" data-unassign="${c.id}" data-t="${t}" aria-label="Remove">×</button>`).join('<br>') || '<span class="muted">None</span>'}</td>
        <td><select class="select boxed" data-assign="${c.id}"><option value="">Add teacher…</option>${tOpts.filter((t) => !(c.teacherIds || []).includes(t.id)).map((t) => `<option value="${t.id}">${e(t.name)} · ${t.teacher.languages.map((l) => R.lang(l)?.name).join('/')}</option>`).join('')}</select></td></tr>`));
      mount = (root) => {
        R.$$('[data-assign]', root).forEach((x) => x.addEventListener('change', () => { if (!x.value) return; const c = R.child(x.dataset.assign); c.teacherIds = [...new Set([...(c.teacherIds || []), x.value])]; R.notify(x.value, 'New student assigned', `${c.name} has been assigned to you.`, '#/teach/students'); done('Assigned teacher', `${R.user(x.value)?.name} → ${c.name}`); R.toast('Teacher assigned', 'check'); R.route(); }));
        R.$$('[data-unassign]', root).forEach((x) => x.addEventListener('click', () => { const c = R.child(x.dataset.unassign); c.teacherIds = c.teacherIds.filter((t) => t !== x.dataset.t); done('Removed teacher', `${R.user(x.dataset.t)?.name} ✕ ${c.name}`); R.route(); }));
      };
    }

    if (sub === 'families') {
      title = 'Parents'; subt = 'Parent accounts, children and subscription status.';
      body = table(['Parent', 'Location', 'Children', 'Plan', 'Status', 'Renews'], parents.map((u) => { const sub2 = s.subscriptions?.[u.id]; const kids = R.childrenOf(u.id); return `<tr><td><div class="row">${R.avatar(u, 'sm')}<div><b>${e(u.name)}</b><div class="tiny muted">${e(u.email)}</div></div></div></td><td class="small">${e(u.city || '')}<div class="tiny muted">${e(R.tzLabel(u.tz))}</div></td><td class="small">${kids.map((c) => e(c.name)).join(', ') || (u.learner?.childName ? e(u.learner.childName) : '—')}</td><td>${e(sub2?.plan || u.learner?.plan || '—')}</td><td>${sub2 ? tag(sub2.status, statusTone(sub2.status)) : '—'}</td><td class="small">${sub2 ? fd(sub2.renews) : '—'}</td></tr>`; }));
    }

    if (sub === 'staff') {
      title = 'Staff & Permissions'; subt = 'Teacher, academic expert and administrator accounts, with role-based permissions.';
      const staff = s.users.filter((u) => ['teacher', 'expert', 'admin'].includes(u.role));
      const roleKeys = Object.keys(R.ROLES);
      body = `${table(['Name', 'Role', 'Email', 'Status', ''], staff.map((u) => `<tr><td><div class="row">${R.avatar(u, 'sm')}<b>${e(u.name)}</b></div></td><td>${e(R.ROLES[u.role]?.name || u.role)}</td><td class="small">${e(u.email)}</td><td>${tag(u.status || 'active', u.status === 'suspended' ? '' : 'lav')}</td><td>${u.id === me.id ? '' : `<button class="btn xs" data-staff="${u.id}">${u.status === 'suspended' ? 'Reactivate' : 'Deactivate'}</button>`}</td></tr>`))}
        ${panel(`${h3('Add staff account (demo)', 'Creates a login with the selected role. In production an invitation email would be sent.')}<form id="stf" class="form-grid mt-3">${inp('name', 'Full name', '', { req: true })}${inp('email', 'Email', '', { type: 'email', req: true })}${sel('role', 'Role', [['teacher', 'Teacher'], ['expert', 'Academic Expert']])}${sel('language', 'Language (teachers)', R.LANGUAGES.map((l) => [l.code, l.name]))}<div class="full"><button class="btn accent" type="submit">Create account</button></div></form>`)}
        <div class="label" style="margin-top:32px">Role-based permissions</div>
        ${table(['Permission', ...roleKeys.map((r) => R.ROLES[r].name)], R.PERMISSIONS.map(([p, m]) => `<tr><td class="small"><b>${e(p)}</b></td>${roleKeys.map((r) => `<td style="text-align:center">${m[r] ? `<span style="color:var(--terra)">${I('check', 16)}</span>` : '<span class="muted">—</span>'}</td>`).join('')}</tr>`))}
        <div class="grid g3 mt-3" style="gap:12px">${roleKeys.map((r) => `<div class="panel small"><b>${e(R.ROLES[r].name)}</b><div class="muted">${e(R.ROLES[r].scope)}</div></div>`).join('')}</div>`;
      mount = (root) => {
        R.$$('[data-staff]', root).forEach((b) => b.addEventListener('click', () => { const u = R.user(b.dataset.staff); u.status = u.status === 'suspended' ? (u.role === 'teacher' ? 'approved' : 'active') : 'suspended'; done(u.status === 'suspended' ? 'Deactivated staff' : 'Reactivated staff', u.name); R.toast(`${u.name}: ${u.status}`, 'check'); R.route(); }));
        R.$('#stf', root)?.addEventListener('submit', (ev) => {
          ev.preventDefault(); const d = R.formData(ev.target);
          if (!d.name || !/^\S+@\S+\.\S+$/.test(d.email || '')) return R.toast('Enter a name and valid email', 'alert');
          if (s.users.some((u) => u.email === d.email)) return R.toast('That email already exists', 'alert');
          const id = `${d.role === 'teacher' ? 't' : 'x'}${Date.now().toString(36)}`;
          const u = { id, role: d.role, name: d.name, email: d.email, password: 'demo1234', tz: 'Asia/Kolkata', accent: 'indigo', status: d.role === 'teacher' ? 'approved' : 'active', createdAt: new Date().toISOString() };
          if (d.role === 'teacher') u.teacher = { headline: '', bio: '', languages: [d.language], rate: 0, years: 0, quals: [], specialties: [], ages: [], speaks: [], lessonsBase: 0, calendar: null, availability: [] };
          else u.expert = { phd: '', specialism: '' };
          s.users.push(u); done('Created staff account', `${d.name} (${d.role})`); R.toast('Account created (demo)', 'check'); R.route();
        });
      };
    }

    if (sub === 'programmes') {
      title = 'Courses & Programmes'; subt = 'Departments and programmes offered by the academy.';
      body = `${table(['Programme', 'Department', 'Students', 'Status', ''], (s.programmes || []).map((p) => `<tr><td><b>${e(p.name)}</b></td><td class="small">${e(p.department)}</td><td>${children.filter((c) => c.programmes.includes(p.id)).length}</td><td>${tag(p.status, p.status === 'active' ? 'lav' : '')}</td><td><button class="btn xs" data-prog="${p.id}">${p.status === 'active' ? 'Mark planned' : 'Activate'}</button></td></tr>`))}
        ${panel(`${h3('Add programme')}<form id="pgf" class="form-grid mt-3">${inp('name', 'Programme name', '', { req: true })}${sel('department', 'Department', R.DEPARTMENTS.map((d) => [d.name, d.name]).concat([['Future programme', 'Future programme']]))}<div class="full"><button class="btn accent" type="submit">Add programme</button></div></form>`)}`;
      mount = (root) => {
        R.$$('[data-prog]', root).forEach((b) => b.addEventListener('click', () => { const p = s.programmes.find((x) => x.id === b.dataset.prog); p.status = p.status === 'active' ? 'planned' : 'active'; done('Programme status', `${p.name}: ${p.status}`); R.route(); }));
        R.$('#pgf', root)?.addEventListener('submit', (ev) => { ev.preventDefault(); const d = R.formData(ev.target); if (!d.name) return R.toast('Enter a name', 'alert'); const id = d.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `p${Date.now()}`; s.programmes.push({ id, name: d.name, department: d.department, status: 'planned' }); done('Added programme', d.name); R.toast('Programme added', 'check'); R.route(); });
      };
    }

    if (sub === 'assignments') {
      title = 'Homework & Assignments'; subt = 'All homework set by teachers across the academy.';
      const hw = s.homework || [];
      const rate = hw.length ? Math.round((100 * hw.filter((h) => h.status !== 'assigned').length) / hw.length) : 0;
      body = `${kpis([[hw.length, 'Total set'], [hw.filter((h) => h.status === 'assigned').length, 'Awaiting student'], [hw.filter((h) => h.status === 'submitted').length, 'Awaiting review'], [`${rate}%`, 'Completion rate']])}
        <div class="mt-4">${table(['Homework', 'Student', 'Teacher', 'Programme', 'Due', 'Status'], hw.map((h) => `<tr><td><b>${e(h.title)}</b></td><td>${e(R.child(h.childId)?.name || '—')}</td><td class="small">${e(R.user(h.teacherId)?.name || '—')}</td><td class="small">${e(R.programmeName(h.programme))}</td><td class="small">${fd(h.due)}</td><td>${tag(h.status, statusTone(h.status))}</td></tr>`))}</div>`;
    }

    if (sub === 'attendance') {
      title = 'Attendance'; subt = 'Attendance across all classes, by student.';
      const learners = s.users.filter((u) => u.role === 'learner');
      const rows = learners.map((u) => { const bs = s.bookings.filter((b) => b.learnerId === u.id && b.attendance); const pres = bs.filter((b) => b.attendance === 'present').length, late = bs.filter((b) => b.attendance === 'late').length, abs = bs.filter((b) => b.attendance === 'absent').length; const pct = bs.length ? Math.round((100 * (pres + late)) / bs.length) : null; return { u, pres, late, abs, pct, total: bs.length }; });
      body = `${kpis([[`${attPct}%`, 'Overall attendance'], [marked.length, 'Classes marked'], [s.bookings.filter((b) => R.isPast(b) && b.status !== 'cancelled' && !b.attendance).length, 'Not yet marked']])}
        <div class="mt-4">${table(['Student', 'Present', 'Late', 'Absent', 'Attendance'], rows.map((r) => `<tr><td><b>${e(R.displayLearner(r.u))}</b></td><td>${r.pres}</td><td>${r.late}</td><td>${r.abs}</td><td>${r.pct == null ? '—' : `<b>${r.pct}%</b>`}</td></tr>`))}</div>`;
    }

    if (sub === 'assessments') {
      title = 'Assessments & Reports'; subt = 'Monthly progress reports and placement assessments.';
      body = `${table(['Student', 'Programme', 'Month', 'Teacher', 'Weighted', 'Status', ''], (s.reports || []).map((r) => `<tr><td><b>${e(R.child(r.childId)?.name || '—')}</b></td><td>${e(R.programmeName(r.programme))}</td><td class="small">${e(r.month)}</td><td class="small">${e(R.user(r.teacherId)?.name || '—')}</td><td><b>${R.weighted(r.scores || {})}</b>/10</td><td>${tag(r.status, statusTone(r.status))}</td><td><button class="btn xs" data-pub="${r.id}">${r.status === 'published' ? 'Unpublish' : 'Publish'}</button></td></tr>`))}
        <div class="label" style="margin-top:32px">Placement assessments</div>
        ${table(['Child', 'Parent', 'Programme', 'Status', 'Recommendation'], (s.placements || []).map((p) => `<tr><td><b>${e(p.childName)}</b>, ${p.age}</td><td class="small">${e(p.parentName)} · ${e(p.country)}</td><td>${e(R.programmeName(p.programme))}</td><td>${tag(p.status, statusTone(p.status))}</td><td class="small">${e(p.recommendation || `${R.fDay(p.when, tz)} with ${R.user(p.expertId)?.name || 'expert'}`)}</td></tr>`))}`;
      mount = (root) => R.$$('[data-pub]', root).forEach((b) => b.addEventListener('click', () => { const r = s.reports.find((x) => x.id === b.dataset.pub); r.status = r.status === 'published' ? 'draft' : 'published'; if (r.status === 'published') { const c = R.child(r.childId); if (c) R.notify(c.parentId, 'New monthly report', `${c.name} · ${R.programmeName(r.programme)}`, '#/learn/reports'); } done(r.status === 'published' ? 'Published report' : 'Unpublished report', `${R.child(r.childId)?.name} · ${R.programmeName(r.programme)}`); R.route(); }));
    }

    if (sub === 'payments') {
      title = 'Payments'; subt = 'Demo payments — no real money moves. In production these come from the payment gateway.';
      const pays = (s.payments || []).slice().sort((a, b) => b.date.localeCompare(a.date));
      const total = paid.reduce((t, p) => t + net(p), 0);
      body = `${kpis([[R.money(rev30).replace(/\.00$/, ""), 'Last 30 days'], [R.money(total), 'Total received'], [failed.length, 'Failed payments'], [Object.values(s.subscriptions || {}).filter((x) => x.status === 'active').length, 'Active subscriptions']])}
        <div class="label" style="margin-top:32px">Subscriptions</div>
        ${table(['Parent', 'Plan', 'Amount', 'Status', 'Renews', 'Auto-renew'], Object.entries(s.subscriptions || {}).map(([pid, x]) => `<tr><td><b>${e(R.user(pid)?.name || pid)}</b></td><td>${e(x.plan)} <span class="tiny muted">${e(x.mode || '')}</span></td><td>${R.money(x.amount)}</td><td>${tag(x.status, statusTone(x.status))}</td><td class="small">${fd(x.renews)}</td><td>${x.autoRenew ? 'Yes' : 'No'}</td></tr>`))}
        <div class="label" style="margin-top:32px">Transactions</div>
        ${table(['Receipt', 'Parent', 'Description', 'Amount', 'Method', 'Date', 'Status', ''], pays.map((p) => `<tr><td class="small"><b>${e(p.receipt)}</b></td><td>${e(R.user(p.parentId)?.name || '—')}</td><td class="small">${e(p.description)}</td><td>${R.money(net(p))}${p.discount ? `<div class="tiny muted">−${R.money(p.discount)} discount</div>` : ''}</td><td class="small">${e(p.method)}</td><td class="small">${fd(p.date)}</td><td>${tag(p.status, statusTone(p.status))}</td><td>${p.status === 'paid' ? `<button class="btn xs" data-refund="${p.id}">Refund</button>` : p.status === 'failed' ? `<button class="btn xs solid" data-retry="${p.id}">Retry</button>` : ''}</td></tr>`))}`;
      mount = (root) => {
        R.$$('[data-refund]', root).forEach((b) => b.addEventListener('click', () => { const p = s.payments.find((x) => x.id === b.dataset.refund); if (!confirm(`Refund ${R.money(net(p))} to ${R.user(p.parentId)?.name}? (demo)`)) return; p.status = 'refunded'; R.notify(p.parentId, 'Refund issued', `${R.money(net(p))} — ${p.receipt}`, '#/learn/fees'); done('Refunded payment', `${p.receipt} · ${R.money(net(p))}`); R.toast('Marked refunded', 'check'); R.route(); }));
        R.$$('[data-retry]', root).forEach((b) => b.addEventListener('click', () => { const p = s.payments.find((x) => x.id === b.dataset.retry); p.status = 'paid'; p.date = new Date().toISOString(); const sb = s.subscriptions?.[p.parentId]; if (sb) { sb.status = 'active'; sb.renews = new Date(Date.now() + 30 * DAY).toISOString(); } done('Retried payment', `${p.receipt} succeeded (demo)`); R.toast('Payment succeeded (demo)', 'check'); R.route(); }));
      };
    }

    if (sub === 'content') {
      title = 'Website Content'; subt = 'Edit site-wide content without changing code.';
      const c = s.siteContent || (s.siteContent = {});
      body = `${panel(`${h3('Announcement banner', 'Shown at the top of the public website. Leave empty to hide.')}<form id="ctf" class="form-grid mt-3">${area('announcement', 'Announcement', c.announcement, { rows: 2 })}${inp('heroSupport', 'Homepage supporting line (optional override)', c.heroSupport, { full: true })}<div class="full"><button class="btn accent" type="submit">Save content</button></div></form>`)}
        <div class="grid g3 mt-3" style="gap:16px">${[['#/admin/fees', 'Fees, packages & discounts', 'clipboard'], ['#/admin/faculty', 'Teacher profiles', 'users'], ['#/admin/programmes', 'Courses & programmes', 'book']].map(([h, t, ic]) => `<a class="panel row" href="${h}" style="gap:14px"><span class="feature-ic">${I(ic, 20)}</span><b>${t}</b></a>`).join('')}</div>`;
      mount = (root) => R.$('#ctf', root)?.addEventListener('submit', (ev) => { ev.preventDefault(); const d = R.formData(ev.target); c.announcement = d.announcement; c.heroSupport = d.heroSupport; done('Updated website content', d.announcement ? 'Announcement set' : 'Announcement cleared'); R.toast('Website content saved', 'check'); R.route(); });
    }

    if (sub === 'notifications') {
      title = 'Notifications'; subt = 'Send announcements and reminders. Recipients see them on their dashboards.';
      const aud = [['all', 'Everyone'], ['learner', 'All parents'], ['student', 'All students'], ['teacher', 'All teachers'], ['expert', 'Academic experts']];
      body = `${panel(`${h3('Send notification')}<form id="nf" class="form-grid mt-3">${sel('to', 'Audience', aud)}${inp('title', 'Title', '', { req: true })}${area('text', 'Message', '', { req: true })}<div class="full"><button class="btn accent" type="submit">Send ${I('arrow', 16)}</button></div></form>`)}
        <div class="label" style="margin-top:32px">Sent & system notifications</div>
        ${table(['To', 'Title', 'Message', 'Read by', 'When'], (s.notifications || []).map((n) => `<tr><td class="small">${e(aud.find(([k]) => k === n.to)?.[1] || R.user(n.to)?.name || n.to)}</td><td><b>${e(n.title)}</b></td><td class="small">${e(n.text)}</td><td>${n.read.length}</td><td class="small">${R.relative(n.createdAt)}</td></tr>`))}`;
      mount = (root) => R.$('#nf', root)?.addEventListener('submit', (ev) => { ev.preventDefault(); const d = R.formData(ev.target); if (!d.title || !d.text) return R.toast('Add a title and message', 'alert'); R.demo.broadcast(d.to, d.title, d.text); R.toast('Notification sent', 'check'); R.route(); });
    }

    if (sub === 'complaints') {
      title = 'Complaints & Support'; subt = 'Parent questions, complaints and feedback.';
      const filter = q?.get('status') || '';
      const list = (s.tickets || []).filter((t) => !filter || t.status === filter);
      body = `<div class="row wrap" style="gap:8px">${['', 'open', 'in progress', 'closed'].map((st) => `<a class="tag ${filter === st ? 'lav' : ''}" href="#/admin/complaints${st ? `?status=${encodeURIComponent(st)}` : ''}">${st || 'All'} (${(s.tickets || []).filter((t) => !st || t.status === st).length})</a>`).join('')}</div>
        ${list.map((t) => panel(`<div class="row between wrap"><div>${tag(t.type, t.type === 'Complaint' ? 'tomato' : 'lav')} <span class="small muted">${e(R.user(t.parentId)?.name || '')} · ${R.relative(t.createdAt)}</span></div>
            <select class="select boxed" style="width:auto" data-tst="${t.id}">${['open', 'in progress', 'closed'].map((st) => `<option ${t.status === st ? 'selected' : ''}>${st}</option>`).join('')}</select></div>
          <div class="h3 mt-2">${e(t.subject)}</div>
          <div class="mt-2" style="display:grid;gap:8px">${t.messages.map((m) => `<div style="max-width:80%;${m.from === t.parentId ? 'background:var(--ivory)' : 'margin-left:auto;background:var(--navy);color:#fff'};padding:10px 14px;border-radius:14px"><div class="small">${e(m.text)}</div><div class="tiny" style="opacity:.6;margin-top:4px">${e(R.user(m.from)?.name || '')} · ${R.relative(m.at)}</div></div>`).join('')}</div>
          <form class="row mt-2" style="gap:10px" data-reply="${t.id}"><input class="input" name="text" placeholder="Reply to ${e(R.user(t.parentId)?.name || 'parent')}…" style="flex:1"><button class="btn accent" type="submit">Reply</button></form>`)).join('') || R.emptyState('Nothing here', 'No tickets match this filter.')}`;
      mount = (root) => {
        R.$$('[data-tst]', root).forEach((x) => x.addEventListener('change', () => { const t = s.tickets.find((y) => y.id === x.dataset.tst); t.status = x.value; done('Ticket status', `${t.subject}: ${x.value}`); R.toast('Status updated', 'check'); }));
        R.$$('[data-reply]', root).forEach((f) => f.addEventListener('submit', (ev) => { ev.preventDefault(); const t = f.elements.text.value.trim(); if (!t) return; const tk = s.tickets.find((y) => y.id === f.dataset.reply); R.demo.replyTicket(tk.id, t, tk.status === 'open' ? 'in progress' : tk.status); R.toast('Reply sent — parent notified', 'check'); R.route(); }));
      };
    }

    if (sub === 'analytics') {
      title = 'Reports & Analytics'; subt = 'Organisational performance across admissions, learning and revenue.';
      const byCountry = {}; parents.forEach((u) => { const k = R.tzLabel(u.tz) || u.tz; byCountry[k] = (byCountry[k] || 0) + 1; });
      (s.enquiries || []).forEach((x) => { if (x.country) byCountry[x.country] = (byCountry[x.country] || 0) + 1; });
      const hw = s.homework || [];
      const rate = hw.length ? Math.round((100 * hw.filter((h) => h.status !== 'assigned').length) / hw.length) : 0;
      const reps = s.reports || [];
      const avgK = (k) => (reps.length ? Math.round((reps.reduce((t, r) => t + (r.scores?.[k] || 0), 0) / reps.length) * 10) / 10 : 0);
      body = `${kpis([[children.length, 'Students'], [`${rate}%`, 'Homework completion'], [`${attPct}%`, 'Attendance'], [`${avgScore}/10`, 'Average score']])}
        <div class="grid g2 mt-4" style="gap:22px">
          ${panel(`${h3('Revenue by month (USD)')}<div class="mt-2">${bars(months.map((m, i) => [new Date(`${m}-15`).toLocaleString('en', { month: 'short' }), revByMonth[i]]))}</div>`)}
          ${panel(`${h3('Enrolment by programme')}<div class="mt-2">${bars((s.programmes || []).map((p) => [R.programmeName(p.id).replace('Indian ', ''), children.filter((c) => c.programmes.includes(p.id)).length]))}</div>`)}
          ${panel(`${h3('Families by location / time zone')}<div class="mt-2">${bars(Object.entries(byCountry).sort((a, b) => b[1] - a[1]).slice(0, 8))}</div>`)}
          ${panel(`${h3('Average score by skill', 'Out of 10, all reports')}<div class="mt-2">${bars(skills().map(([k, l]) => [l, avgK(k)]))}</div>`)}
          ${panel(`${h3('Age groups')}<div class="mt-2">${bars(R.AGE_GROUPS.map((g) => [g.name, children.filter((c) => c.group === g.key).length]))}</div>`)}
          ${panel(`${h3('Homework status')}<div class="mt-2">${bars([['Assigned', hw.filter((h) => h.status === 'assigned').length], ['Submitted', hw.filter((h) => h.status === 'submitted').length], ['Reviewed', hw.filter((h) => h.status === 'reviewed').length]])}</div>`)}
        </div>`;
    }

    if (sub === 'activity') {
      title = 'Activity Log'; subt = 'Every important action, by whom and when.';
      const role = q?.get('role') || '';
      const list = (s.activity || []).filter((a) => !role || a.role === role);
      const roles = [...new Set((s.activity || []).map((a) => a.role))];
      body = `<div class="row wrap" style="gap:8px"><a class="tag ${!role ? 'lav' : ''}" href="#/admin/activity">All (${(s.activity || []).length})</a>${roles.map((r) => `<a class="tag ${role === r ? 'lav' : ''}" href="#/admin/activity?role=${r}">${e(R.ROLES[r]?.name || r)}</a>`).join('')}</div>
        <div class="mt-3">${table(['When', 'Who', 'Role', 'Action', 'Detail'], list.map((a) => `<tr><td class="small">${R.relative(a.at)}<div class="tiny muted">${fd(a.at)}</div></td><td><b>${e(a.who)}</b></td><td class="small">${e(R.ROLES[a.role]?.name || a.role)}</td><td>${e(a.action)}</td><td class="small muted">${e(a.detail)}</td></tr>`))}</div>`;
    }

    return { html: R.dashShell('admin', sub, { title, sub: subt, body }), mount, dash: true, theme: 'admin' };
  };
})(window.R);
