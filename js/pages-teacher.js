/* Rootora demo — teacher dashboard + admin dashboard */
(function (R) {
  'use strict';
  const e = R.esc, I = R.icon;

  const monthKey = (iso, tz) => R.dayKey(iso, tz).slice(0, 7);
  const monthLabel = (k) => new Date(Date.UTC(+k.slice(0, 4), +k.slice(5, 7) - 1, 15)).toLocaleString('en-US', { month: 'short', year: 'numeric' });

  function weeklyBars(bookings, tz) {
    const weeks = Array.from({ length: 8 }, (_, i) => ({ start: Date.now() - (7 - i) * 7 * 86400000, n: 0 }));
    bookings.filter((b) => b.status !== 'cancelled').forEach((b) => {
      const t = Date.parse(b.start);
      const w = weeks.find((x) => t >= x.start - 7 * 86400000 && t < x.start);
      if (w) w.n++;
    });
    const max = Math.max(1, ...weeks.map((w) => w.n));
    return `<div class="bars">${weeks.map((w) => `<div class="bar" style="height:${Math.max(3, (w.n / max) * 100)}%" data-tip="${w.n} classes · week of ${R.fmt(new Date(w.start - 7 * 86400000).toISOString(), tz, { month: 'short', day: 'numeric' })}"></div>`).join('')}</div>
      <div class="row between tiny muted mt-1"><span>8 weeks ago</span><span>This week</span></div>`;
  }

  // ---------- Complete class modal (attendance + 4-skill assessment) ----------
  R.completeModal = (b) => {
    const s = R.user(b.learnerId); const l = R.lang(b.language); const me = R.me();
    const prev = R.db.state.assessments.filter((a) => a.learnerId === s.id && a.language === b.language).sort((a, x) => x.createdAt.localeCompare(a.createdAt))[0];
    R.modal(`<span class="eyebrow">Class report</span><h2 class="h3 mt-1">${e(R.displayLearner(s))} · ${l.name}</h2><p class="small muted">${R.fDayLong(b.start, me.tz)} · ${R.fTime(b.start, me.tz)}</p>
      <form id="cf" class="stack mt-2">
        <div class="field"><span class="label">Attendance</span><div class="seg block"><button type="button" data-att="present" aria-pressed="true">${I('check', 16)} Present</button><button type="button" data-att="late" aria-pressed="false">${I('clock', 16)} Late</button><button type="button" data-att="absent" aria-pressed="false">${I('x', 16)} Absent</button></div></div>
        <div id="scores" class="stack"><span class="label">Skill scores (out of 10) ${prev ? `<span class="muted" style="font-weight:500">· last month in grey</span>` : ''}</span>
          ${R.SKILLS.map(([k, label, c]) => `<div class="skill-row" style="grid-template-columns:92px 1fr 40px"><span>${label}</span><input type="range" min="1" max="10" value="${prev ? Math.min(10, prev[k] + 1) : 5}" name="${k}" style="accent-color:${c}" aria-label="${label}"><b id="v_${k}">${prev ? Math.min(10, prev[k] + 1) : 5}</b></div>${prev ? `<div class="tiny muted" style="margin:-8px 0 0 104px">last: ${prev[k]}</div>` : ''}`).join('')}
        </div>
        <div class="field"><label>Note for the parent</label><textarea class="textarea" name="note" style="min-height:80px" placeholder="What went well, what to practise at home…"></textarea></div>
        <button class="btn block lg" type="submit">${I('check', 18)} Save report</button>
      </form>`, {
      onMount: (m) => {
        let att = 'present';
        R.$$('[data-att]', m).forEach((x) => x.addEventListener('click', () => { att = x.dataset.att; R.$$('[data-att]', m).forEach((y) => y.setAttribute('aria-pressed', y === x)); R.$('#scores', m).style.display = att === 'absent' ? 'none' : ''; }));
        R.$$('input[type=range]', m).forEach((r) => r.addEventListener('input', () => { R.$(`#v_${r.name}`, m).textContent = r.value; }));
        R.$('#cf', m).addEventListener('submit', (ev) => {
          ev.preventDefault(); const d = R.formData(ev.target);
          R.api.complete(b.id, { attendance: att, note: d.note, scores: { reading: +d.reading, writing: +d.writing, listening: +d.listening, speaking: +d.speaking } });
          R.closeModal(); R.toast('Report saved — the parent can see it now.', 'check'); R.route();
        });
      },
    });
  };

  // ======================================================================
  R.pages.teach = ({ sub, query }) => {
    const me = R.me(); const tz = me.tz; const view = sub || '';
    const all = R.bookingsFor(me.id).filter((b) => b.teacherId === me.id);
    const upcoming = all.filter((b) => b.status === 'scheduled' && !R.isPast(b));
    const toClose = all.filter((b) => R.isPast(b) && b.status !== 'cancelled' && !b.attendance).reverse();
    const st = R.teacherStats(me.id);
    const mk = monthKey(new Date().toISOString(), tz);
    const thisMonth = all.filter((b) => b.status !== 'cancelled' && monthKey(b.start, tz) === mk);
    let title = '', subtitle = '', actions = `<a class="btn ghost" href="#/teachers/${me.id}">${I('eye', 18)} View public profile</a>`, body = '', mount = null;

    if (view === '') {
      const h = +R.fmt(new Date().toISOString(), tz, { hour: 'numeric', hourCycle: 'h23' });
      title = `${h < 12 ? 'Suprabhat' : h < 17 ? 'Namaskar' : 'Shubho sondhya'}, ${e(me.name.split(' ')[0])}`;
      subtitle = `${R.plural(upcoming.length, 'upcoming class', 'upcoming classes')} · times in ${e(R.tzLabel(tz))}`;
      const checklist = [
        ['Write your headline and bio', Boolean(me.teacher.headline && me.teacher.bio.length > 40), '#/teach/profile'],
        ['Set your hourly rate & experience', me.teacher.rate > 0 && me.teacher.years > 0, '#/teach/profile'],
        ['Add weekly availability', me.teacher.availability.length > 0, '#/teach/availability'],
        ['Connect Google Calendar for Meet links', Boolean(me.teacher.calendar), '#/teach/integrations'],
      ];
      const doneN = checklist.filter((c) => c[1]).length;
      const next = upcoming[0];
      body = `${doneN < 4 ? `<div class="card ivory checklist" style="margin-bottom:20px"><div class="card-title"><h2 class="h4">Finish setting up (${doneN}/4)</h2><div class="progress" style="width:160px"><i style="width:${doneN * 25}%"></i></div></div>${checklist.map(([l, d, h]) => `<a class="ci ${d ? 'done' : ''}" href="${h}"><span class="cb">${I('check', 14)}</span><span class="lbl small" style="font-weight:600">${l}</span>${d ? '' : `<span style="margin-left:auto">${I('chevR', 18)}</span>`}</a>`).join('')}</div>` : ''}
        ${me.status === 'pending' ? `<div class="card row" style="margin-bottom:20px;border-color:var(--marigold)"><span class="icon-tile warm">${I('clock', 20)}</span><div><b>Your profile is under review</b><div class="small muted">The academy team will approve it shortly. You can keep editing meanwhile.</div></div></div>` : ''}
        <div class="grid g-4">
          ${[['calendar', upcoming.length, 'Upcoming classes', ''], ['video', thisMonth.length, 'Classes this month', ''], ['wallet', thisMonth.reduce((s, b) => s + b.price, 0), 'Earned this month', '', '$'], ['star', st.rating || 0, `Rating · ${st.reviews} reviews`, '']].map(([ic, v, l, suf, pre], i) =>
            `<div class="card kpi" data-reveal style="--d:${i}"><span class="icon-tile ${i === 3 ? 'warm' : ''}" style="width:40px;height:40px;border-radius:12px">${I(ic, 18)}</span><span class="kv mt-1" data-count="${v}" data-pre="${pre || ''}" data-suf="${suf}">0</span><span class="kl">${l}</span></div>`).join('')}
        </div>
        <div class="grid mt-2" style="grid-template-columns:minmax(0,1.5fr) minmax(0,1fr)">
          <div class="card"><div class="card-title"><h2 class="h4">Next classes</h2><a class="link-arrow small" href="#/teach/schedule">Schedule ${I('arrowUR', 14)}</a></div>
            ${next ? `<div class="card next-class" style="padding:20px;margin-bottom:8px"><div class="row between wrap"><div><span class="badge" style="background:rgba(255,255,255,.14);color:var(--ivory)">${R.isLive(next) ? '<span class="live-dot" style="width:7px;height:7px"></span> Starting soon' : 'Up next'}</span><div class="h4 mt-1" style="color:var(--ivory)">${e(R.displayLearner(R.user(next.learnerId)))} · ${R.lang(next.language).name}</div><div class="small muted">${R.fDay(next.start, tz)} · ${R.fTime(next.start, tz)} ${R.tzAbbr(tz, next.start)}${next.notes ? ` · “${e(next.notes)}”` : ''}</div></div><button class="btn ${R.isLive(next) ? 'hot' : ''} sm" style="${R.isLive(next) ? '' : '--bg:rgba(255,255,255,.12)'}" data-action="join" data-id="${next.id}">${I('video', 16)} ${R.isLive(next) ? 'Start Meet' : 'Meet link'}</button></div></div>` : ''}
            <div class="list">${upcoming.slice(1, 5).map((b) => R.classRow(b, 'teacher')).join('') || (next ? '' : R.emptyState('calendar', 'No classes booked yet', 'Add availability so families can book you.', '<a class="btn sm" href="#/teach/availability">Set availability</a>'))}</div></div>
          <div class="stack">
            <div class="card"><div class="card-title"><h2 class="h4">Needs your report</h2><span class="badge ${toClose.length ? 'hot' : ''}">${toClose.length}</span></div>
              <div class="list">${toClose.slice(0, 3).map((b) => `<div class="li">${R.avatar(R.user(b.learnerId), 'sm')}<div class="grow"><div class="title small">${e(R.displayLearner(R.user(b.learnerId)))}</div><div class="tiny muted">${R.fDay(b.start, tz)} · ${R.lang(b.language).name}</div></div><button class="btn xs hot" data-action="complete" data-id="${b.id}">Report</button></div>`).join('') || '<p class="small muted">All caught up ✨</p>'}</div></div>
            <div class="card" style="margin-top:20px"><div class="card-title"><h2 class="h4">Classes per week</h2></div>${weeklyBars(all, tz)}</div>
          </div>
        </div>`;
    }

    if (view === 'schedule') {
      title = 'Schedule'; subtitle = 'Upcoming classes grouped by day. Reports for finished classes feed the parent dashboard.';
      const groups = upcoming.reduce((m, b) => { const k = R.dayKey(b.start, tz); (m[k] = m[k] || []).push(b); return m; }, {});
      body = `${toClose.length ? `<div class="card" style="margin-bottom:20px;border-color:var(--vermilion)"><div class="card-title"><h2 class="h4 row" style="gap:8px">${I('clipboard', 20)} Finished — add attendance & assessment</h2><span class="badge hot">${toClose.length}</span></div><div class="list">${toClose.map((b) => R.classRow(b, 'teacher')).join('')}</div></div>` : ''}
        ${Object.entries(groups).map(([k, list]) => `<div class="card" style="margin-bottom:16px"><div class="card-title"><h2 class="h4">${R.fDayLong(list[0].start, tz)}</h2><span class="chip">${R.plural(list.length, 'class', 'classes')}</span></div><div class="list">${list.map((b) => R.classRow(b, 'teacher')).join('')}</div></div>`).join('') || `<div class="card">${R.emptyState('calendar', 'No upcoming classes', 'Families book from your open availability.')}</div>`}
        <details class="card"><summary class="h4" style="cursor:pointer">Past classes (${all.filter((b) => R.isPast(b) || b.status === 'cancelled').length})</summary><div class="list mt-2">${all.filter((b) => (R.isPast(b) || b.status === 'cancelled') && (b.attendance || b.status === 'cancelled')).reverse().slice(0, 25).map((b) => R.classRow(b, 'teacher')).join('')}</div></details>`;
    }

    if (view === 'availability') {
      title = 'Weekly availability'; subtitle = 'Click or drag to paint the times families can book. Shown in your time zone; families see it in theirs.';
      actions = `<button class="btn ghost" id="clearAv">${I('trash', 18)} Clear</button><button class="btn" id="saveAv">${I('check', 18)} Save availability</button>`;
      const START = 240, END = 1440, STEP = 30;
      const on = new Set();
      me.teacher.availability.forEach((b) => { for (let t = b.start; t < b.end; t += STEP) on.add(`${b.weekday}:${t}`); });
      const etDiff = R.tzOffset(tz, new Date()) - R.tzOffset('America/New_York', new Date());
      const usPrime = (wd, t) => { let m = t - etDiff, d = wd; if (m < 0) { m += 1440; d = (d + 6) % 7; } if (m >= 1440) { m -= 1440; d = (d + 1) % 7; } return (d >= 1 && d <= 5 && m >= 1020 && m < 1260) || ((d === 0 || d === 6) && m >= 540 && m < 780); };
      const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      let grid = '<div></div>' + days.map((d) => `<div class="hd">${d}</div>`).join('');
      for (let t = START; t < END; t += STEP) {
        grid += `<div class="tm">${t % 60 === 0 ? R.minToLabel(t) : ''}</div>`;
        for (let wd = 0; wd < 7; wd++) grid += `<div class="cell ${on.has(`${wd}:${t}`) ? 'on' : ''} ${usPrime(wd, t) ? 'us' : ''}" data-c="${wd}:${t}" title="${days[wd]} ${R.minToLabel(t)}"></div>`;
      }
      body = `<div class="grid" style="grid-template-columns:minmax(0,1fr) 300px;align-items:start">
        <div class="card"><div class="avail" id="avail">${grid}</div></div>
        <div class="stack sticky">
          <div class="card"><div class="h4">Your time zone</div>${R.tzSelect(tz, 'id="avtz" style="margin-top:10px"')}<div class="hint mt-1">Currently ${R.tzAbbr(tz)}</div></div>
          <div class="card ivory small stack"><div class="row"><span style="width:18px;height:18px;border-radius:5px;background:var(--emerald)"></span> Available to book</div><div class="row"><span style="width:18px;height:18px;border-radius:5px;background:var(--ivory-2);box-shadow:inset 0 0 0 1.5px rgba(227,66,34,.4)"></span> Popular US family hours</div><p class="tiny muted mb-0">US families mostly book weekday evenings (5–9pm ET) and weekend mornings (9am–1pm ET). Those slots are outlined in red.</p></div>
          <div class="card"><div class="h4" id="avSum"></div><div class="tiny muted mt-1">Slots are offered in 60-minute classes and 30-minute placement classes.</div></div>
        </div></div>`;
      mount = (root) => {
        const sum = () => { R.$('#avSum', root).textContent = `${(on.size * STEP / 60).toFixed(1)} hours a week`; };
        let painting = null;
        const paint = (cell) => { const k = cell.dataset.c; if (painting === 'add') on.add(k); else on.delete(k); cell.classList.toggle('on', painting === 'add'); };
        const av = R.$('#avail', root);
        av.addEventListener('pointerdown', (ev) => { const c = ev.target.closest('.cell'); if (!c) return; painting = on.has(c.dataset.c) ? 'remove' : 'add'; paint(c); sum(); ev.preventDefault(); });
        av.addEventListener('pointerover', (ev) => { const c = ev.target.closest('.cell'); if (c && painting) { paint(c); sum(); } });
        av.addEventListener('pointermove', (ev) => { if (!painting || ev.pointerType === 'mouse') return; const c = document.elementFromPoint(ev.clientX, ev.clientY)?.closest?.('.cell'); if (c) { paint(c); sum(); } });
        const stop = () => { painting = null; }; window.addEventListener('pointerup', stop); R.addCleanup(() => window.removeEventListener('pointerup', stop));
        R.$('#clearAv').addEventListener('click', () => { on.clear(); R.$$('.cell.on', root).forEach((c) => c.classList.remove('on')); sum(); });
        R.$('#saveAv').addEventListener('click', () => {
          const blocks = [];
          for (let wd = 0; wd < 7; wd++) { let s = null; for (let t = START; t <= END; t += STEP) { const has = on.has(`${wd}:${t}`); if (has && s === null) s = t; if (!has && s !== null) { blocks.push({ weekday: wd, start: s, end: t }); s = null; } } }
          R.api.setAvailability(blocks);
          const ntz = R.$('#avtz', root).value; if (ntz !== me.tz) R.api.updateMe({ base: { tz: ntz } });
          R.toast(`Saved — ${R.plural(R.slots(me.id, 60, 14).length, 'bookable slot')} in the next 2 weeks`, 'check');
        });
        sum();
      };
    }

    if (view === 'students') {
      title = 'Students'; subtitle = 'Families you teach, with their latest assessment.'; actions = '';
      const ids = [...new Set(all.filter((b) => b.status !== 'cancelled').map((b) => b.learnerId))];
      body = `<div class="card"><div class="table-wrap"><table class="table"><thead><tr><th>Learner</th><th>Parent / contact</th><th>Language</th><th>Classes</th><th>Latest scores (R · W · L · S)</th><th>Last class</th></tr></thead><tbody>
        ${ids.map((id) => { const s = R.user(id); const bs = all.filter((b) => b.learnerId === id && b.status !== 'cancelled'); const a = R.db.state.assessments.filter((x) => x.learnerId === id && x.teacherId === me.id).sort((x, y) => y.createdAt.localeCompare(x.createdAt))[0];
          return `<tr><td><div class="row">${R.avatar(s, 'sm')}<b>${e(R.displayLearner(s))}</b></div></td><td class="small">${e(s.name)}<br><span class="muted">${e(s.city || '')} · ${R.tzAbbr(s.tz)}</span></td><td>${[...new Set(bs.map((b) => b.language))].map(R.langChip).join(' ')}</td><td><b>${bs.filter((b) => b.status === 'completed').length}</b> <span class="muted small">/ ${bs.length}</span></td><td>${a ? `<div class="row" style="gap:6px">${R.SKILLS.map(([k, , c]) => `<span class="chip" style="height:26px;border-color:${c};color:${c}">${a[k]}</span>`).join('')}</div>` : '<span class="muted small">—</span>'}</td><td class="small">${R.fDay(bs.at(-1).start, tz)}</td></tr>`; }).join('')}
        </tbody></table></div></div>`;
    }

    if (view === 'materials') {
      title = 'Materials'; subtitle = 'Share worksheets, stories and videos with the families you teach.'; actions = '';
      const mats = R.db.state.materials.filter((m) => m.teacherId === me.id);
      body = `<div class="grid" style="grid-template-columns:minmax(0,1fr) 340px;align-items:start">
        <div class="card"><div class="list">${mats.map((m) => `<div class="li"><span class="icon-tile">${I(m.kind === 'video' ? 'play' : m.kind === 'story' ? 'book' : 'file', 20)}</span><div class="grow"><div class="title">${e(m.title)}</div><div class="tiny muted">${R.lang(m.language).name} · ${m.kind} · ${R.relative(m.createdAt)}</div></div><a class="icon-btn" href="${e(m.url)}" target="_blank" rel="noopener" aria-label="Open">${I('external', 18)}</a><button class="icon-btn" data-del="${m.id}" aria-label="Delete">${I('trash', 18)}</button></div>`).join('') || R.emptyState('book', 'No materials yet', 'Add your first worksheet or story link.')}</div></div>
        <form class="card stack" id="mf"><div class="h4">Add material</div>
          <div class="field"><label>Title</label><input class="input" name="title" required placeholder="Vowel practice sheet"></div>
          <div class="field"><label>Link (Google Drive, YouTube…)</label><input class="input" name="url" type="url" required placeholder="https://"></div>
          <div class="form-grid"><div class="field"><label>Type</label><select class="select" name="kind">${['worksheet', 'story', 'video', 'audio', 'link'].map((k) => `<option>${k}</option>`).join('')}</select></div><div class="field"><label>Language</label><select class="select" name="language">${me.teacher.languages.map((c) => `<option value="${c}">${R.lang(c).name}</option>`).join('')}</select></div></div>
          <button class="btn" type="submit">${I('upload', 18)} Share with my students</button></form></div>`;
      mount = (root) => {
        R.$('#mf', root).addEventListener('submit', (ev) => { ev.preventDefault(); R.api.addMaterial(R.formData(ev.target)); R.toast('Material shared with your students', 'check'); R.route(); });
        R.$$('[data-del]', root).forEach((b) => b.addEventListener('click', () => { R.api.removeMaterial(b.dataset.del); R.toast('Removed', 'trash'); R.route(); }));
      };
    }

    if (view === 'earnings') {
      title = 'Earnings'; subtitle = 'Class fees by month (demo figures). Payouts are monthly in the live version.'; actions = '';
      const byM = {};
      all.filter((b) => b.status !== 'cancelled' && R.isPast(b)).forEach((b) => { const k = monthKey(b.start, tz); byM[k] = byM[k] || { n: 0, sum: 0 }; byM[k].n++; byM[k].sum += b.price; });
      const keys = Object.keys(byM).sort(); const max = Math.max(1, ...keys.map((k) => byM[k].sum));
      body = `<div class="grid g-3"><div class="card kpi"><span class="kl">This month</span><span class="kv">${R.money(byM[mk]?.sum || 0)}</span><span class="kd">${R.plural(byM[mk]?.n || 0, 'class', 'classes')}</span></div><div class="card kpi"><span class="kl">All time (on Rootora demo)</span><span class="kv">${R.money(keys.reduce((s, k) => s + byM[k].sum, 0))}</span></div><div class="card kpi"><span class="kl">Your hourly rate</span><span class="kv">${R.money(me.teacher.rate)}</span><a class="link-arrow small" href="#/teach/profile">Change ${I('arrowUR', 14)}</a></div></div>
        <div class="card mt-2"><div class="card-title"><h2 class="h4">Monthly fees</h2></div><div class="bars" style="height:160px">${keys.map((k) => `<div class="bar" style="height:${(byM[k].sum / max) * 100}%" data-tip="${monthLabel(k)} · ${R.money(byM[k].sum)}"></div>`).join('')}</div><div class="row between tiny muted mt-1">${keys.map((k) => `<span>${monthLabel(k).split(' ')[0]}</span>`).join('')}</div></div>
        <div class="card mt-2"><table class="table"><thead><tr><th>Month</th><th>Classes</th><th>Fees</th><th>Status</th></tr></thead><tbody>${keys.reverse().map((k) => `<tr><td>${monthLabel(k)}</td><td>${byM[k].n}</td><td><b>${R.money(byM[k].sum)}</b></td><td>${k === mk ? '<span class="badge warm">In progress</span>' : '<span class="badge">Paid out</span>'}</td></tr>`).join('')}</tbody></table></div>`;
    }

    if (view === 'profile') {
      title = 'Public profile'; subtitle = 'This is what families see. Changes preview live on the right.'; actions = `<a class="btn ghost" href="#/teachers/${me.id}">${I('eye', 18)} Open profile</a>`;
      const T = me.teacher;
      body = `<div class="grid" style="grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);align-items:start">
        <form class="card" id="tpf"><div class="form-grid">
          <div class="field full"><label>Name</label><input class="input" name="name" value="${e(me.name)}" required></div>
          <div class="field full"><label>Headline</label><input class="input" name="headline" maxlength="90" value="${e(T.headline)}" placeholder="One line families will remember"></div>
          <div class="field full"><label>About you</label><textarea class="textarea" name="bio" style="min-height:140px">${e(T.bio)}</textarea></div>
          <div class="field"><label>Hourly rate (USD)</label><input class="input" type="number" min="10" max="100" name="rate" value="${T.rate}"></div>
          <div class="field"><label>Years of teaching</label><input class="input" type="number" min="0" max="50" name="years" value="${T.years}"></div>
          <div class="field"><label>City</label><input class="input" name="city" value="${e(me.city || '')}"></div>
          <div class="field"><label>Languages you speak</label><input class="input" name="speaks" value="${e(T.speaks.join(', '))}"></div>
          <div class="field full"><span class="label">Languages you teach</span><div class="row wrap">${R.LANGUAGES.map((l) => `<label class="check-card" style="padding:10px 14px"><input type="checkbox" name="languages" value="${l.code}" ${T.languages.includes(l.code) ? 'checked' : ''}><span class="${l.fontClass}">${l.native}</span><span class="small">${l.name}</span><span class="tick">${I('check', 14)}</span></label>`).join('')}</div></div>
          <div class="field full"><span class="label">Age groups</span><div class="row wrap">${R.AGE_GROUPS.map((a) => `<label class="check-card" style="padding:10px 14px"><input type="checkbox" name="ages" value="${a.key}" ${T.ages.includes(a.key) ? 'checked' : ''}><span class="small">${a.ages}</span><span class="tick">${I('check', 14)}</span></label>`).join('')}</div></div>
          <div class="field full"><label>Qualifications <span class="muted" style="font-weight:500">(one per line)</span></label><textarea class="textarea" name="quals" style="min-height:90px">${e(T.quals.join('\n'))}</textarea></div>
          <div class="field full"><label>Specialties <span class="muted" style="font-weight:500">(comma separated)</span></label><input class="input" name="specialties" value="${e(T.specialties.join(', '))}"></div>
        </div><button class="btn mt-3" type="submit">${I('check', 18)} Save profile</button></form>
        <div class="sticky"><div class="tiny muted" style="font-weight:800;letter-spacing:.14em;text-transform:uppercase;margin-bottom:10px">Live preview</div><div id="pv"></div></div></div>`;
      mount = (root) => {
        const form = R.$('#tpf', root);
        const read = () => { const d = R.formData(form); return { base: { name: d.name, city: d.city }, teacher: { headline: d.headline, bio: d.bio, rate: Number(d.rate) || 25, years: Number(d.years) || 0, languages: d.languages.length ? d.languages : T.languages, ages: d.ages, quals: d.quals.split('\n').map((s) => s.trim()).filter(Boolean), specialties: d.specialties.split(',').map((s) => s.trim()).filter(Boolean), speaks: d.speaks.split(',').map((s) => s.trim()).filter(Boolean) } }; };
        const preview = () => { const p = read(); R.$('#pv', root).innerHTML = R.teacherCard({ ...me, ...p.base, teacher: { ...T, ...p.teacher } }).replace('data-reveal', ''); };
        form.addEventListener('input', preview);
        form.addEventListener('submit', (ev) => { ev.preventDefault(); R.api.updateMe(read()); R.toast('Profile saved and live', 'check'); R.refreshChrome?.(); });
        preview();
      };
    }

    if (view === 'integrations') {
      title = 'Google Meet & Calendar'; subtitle = 'When a family books you, Rootora creates the Google Calendar event with a Meet link and Google emails the invite to both of you.'; actions = '';
      const c = me.teacher.calendar;
      body = `<div class="grid g-2">
        <div class="card"><div class="row between"><div class="row">${I('google', 34)}<div><div class="h4">Google Calendar</div><div class="small muted">${c ? `Connected as <b>${e(c)}</b>` : 'Not connected'}</div></div></div><span class="badge ${c ? '' : 'warm'}">${c ? 'Connected' : 'Action needed'}</span></div>
          <hr class="rule"><div class="stack small">${[['calendar', 'Each booking is added to your Google Calendar'], ['meet', 'A unique Google Meet link is created for every class'], ['mail', 'Google emails the invitation to you and the family'], ['refresh', 'Cancellations update both calendars automatically']].map(([ic, t]) => `<div class="row">${I(ic, 18)} ${t}</div>`).join('')}</div>
          <button class="btn ${c ? 'ghost' : ''} mt-3" id="gcal">${c ? 'Disconnect' : `${I('google', 18)} Connect Google Calendar`}</button></div>
        <div class="card ivory"><div class="h4">How a booking flows</div><ol class="small" style="padding-left:18px;line-height:1.9;margin:12px 0 0"><li>Family picks one of your open slots (in their time zone).</li><li>Rootora reserves the slot so nobody else can take it.</li><li>Google Calendar event + Meet link are created on your calendar.</li><li>Invitation emails go to you and the parent — just like any Google Meet invite.</li><li>Both of you join from the dashboard or from the email.</li></ol>
          <p class="tiny muted mt-2">Demo note: this switch is simulated. The live version uses Google OAuth and the Calendar API.</p></div></div>`;
      mount = (root) => R.$('#gcal', root).addEventListener('click', () => {
        if (c) { R.api.connectCalendar(false); R.toast('Google Calendar disconnected', 'info'); R.route(); return; }
        R.modal(`<div style="font-family:Roboto,Arial,sans-serif"><div style="display:grid;place-items:center">${I('google', 28)}</div><h2 style="font-weight:400;font-size:1.3rem;text-align:center;margin:14px 0">Rootora Academy wants to access your Google Account</h2>
          <div class="card flat stack small"><div class="row">${I('calendar', 18)} See, create and edit events on your calendars</div><div class="row">${I('meet', 18)} Create Google Meet conferences</div></div>
          <div class="row mt-3" style="justify-content:flex-end"><button class="btn ghost sm" data-close>Cancel</button><button class="btn sm" style="--bg:#1a73e8" id="allow">Allow</button></div></div>`, { onMount: (m) => R.$('#allow', m).addEventListener('click', () => { R.api.connectCalendar(true); R.closeModal(); R.confetti(30); R.toast('Google Calendar connected — new bookings get Meet links', 'check'); R.route(); }) });
      });
    }

    if (view === 'inbox') { ({ title, subtitle, body, mount } = R.inboxView(me)); actions = ''; }

    return { html: R.dashShell('teacher', view, { title, subtitle, actions, body }), mount, dash: true };
  };

  // ======================================================================
  // ADMIN
  // ======================================================================
  R.pages.admin = ({ sub }) => {
    const me = R.me(); const tz = me.tz; const view = sub || ''; const S = R.db.state;
    let title = '', subtitle = '', actions = '', body = '', mount = null;
    const teachers = S.users.filter((u) => u.role === 'teacher');
    const learners = S.users.filter((u) => u.role === 'learner');
    const mk = monthKey(new Date().toISOString(), tz);
    const monthB = S.bookings.filter((b) => b.status !== 'cancelled' && monthKey(b.start, tz) === mk);

    if (view === '') {
      title = 'Academy overview'; subtitle = 'Rootora at a glance — demo data.';
      const byLang = R.LANGUAGES.map((l) => ({ l, n: S.bookings.filter((b) => b.language === l.code && b.status !== 'cancelled').length }));
      const maxL = Math.max(1, ...byLang.map((x) => x.n));
      body = `<div class="grid g-4">${[['users', learners.length, 'Families', ''], ['cap', teachers.filter((t) => t.status === 'approved').length, 'Active teachers', ''], ['calendar', monthB.length, 'Classes this month', ''], ['wallet', monthB.reduce((s, b) => s + b.price, 0), 'Private class revenue (month)', '$']].map(([ic, v, l, pre], i) => `<div class="card kpi" data-reveal style="--d:${i}"><span class="icon-tile" style="width:40px;height:40px;border-radius:12px">${I(ic, 18)}</span><span class="kv mt-1" data-count="${v}" data-pre="${pre}">0</span><span class="kl">${l}</span></div>`).join('')}</div>
        <div class="grid mt-2" style="grid-template-columns:minmax(0,1fr) minmax(0,1.4fr)">
          <div class="card"><div class="card-title"><h2 class="h4">Classes by language</h2></div><div class="stack">${byLang.map(({ l, n }) => `<div class="skill-row" style="grid-template-columns:90px 1fr 40px"><span>${l.name}</span><div class="progress"><i data-w="${(n / maxL) * 100}%" style="--c:${l.color}"></i></div><b>${n}</b></div>`).join('')}</div>
            <hr class="rule"><div class="card-title" style="margin-bottom:8px"><h2 class="h4">Needs attention</h2></div>
            <a class="li" href="#/admin/teachers"><span class="icon-tile warm" style="width:36px;height:36px">${I('cap', 18)}</span><span class="grow small"><b>${teachers.filter((t) => t.status === 'pending').length} teacher application(s)</b><br><span class="muted">Review and approve</span></span>${I('chevR', 18)}</a>
            <a class="li" href="#/admin/messages"><span class="icon-tile" style="width:36px;height:36px">${I('message', 18)}</span><span class="grow small"><b>${S.messages.length} contact messages</b><br><span class="muted">From the website form</span></span>${I('chevR', 18)}</a></div>
          <div class="card"><div class="card-title"><h2 class="h4">Recently booked</h2><a class="link-arrow small" href="#/admin/bookings">All ${I('arrowUR', 14)}</a></div><div class="list">${S.bookings.slice().sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 6).map((b) => R.classRow(b, 'admin')).join('')}</div></div>
        </div>`;
      mount = (root) => R.$$('.progress > i[data-w]', root).forEach((b) => requestAnimationFrame(() => { b.style.width = b.dataset.w; }));
    }

    if (view === 'teachers') {
      title = 'Teachers'; subtitle = 'Approve applications and manage the faculty.';
      body = `<div class="card"><div class="table-wrap"><table class="table"><thead><tr><th>Teacher</th><th>Languages</th><th>Rate</th><th>Rating</th><th>Google</th><th>Status</th><th></th></tr></thead><tbody>
        ${teachers.sort((a, b) => (a.status === 'pending' ? -1 : 1) - (b.status === 'pending' ? -1 : 1)).map((t) => { const st = R.teacherStats(t.id); return `<tr><td><div class="row">${R.avatar(t, 'sm')}<div><b>${e(t.name)}</b><div class="tiny muted">${e(t.email)}</div></div></div></td><td>${t.teacher.languages.map(R.langChip).join(' ')}</td><td>${R.money(t.teacher.rate)}/hr</td><td>${R.stars(st.rating, st.reviews)}</td><td>${t.teacher.calendar ? `<span class="badge">${I('check', 12)} Connected</span>` : '<span class="badge gray">No</span>'}</td><td>${t.status === 'approved' ? '<span class="badge">Approved</span>' : t.status === 'pending' ? '<span class="badge warm">Pending</span>' : '<span class="badge gray">Suspended</span>'}</td>
          <td><div class="row" style="gap:6px;justify-content:flex-end">${t.status !== 'approved' ? `<button class="btn xs" data-st="approved" data-t="${t.id}">Approve</button>` : `<button class="btn xs ghost" data-st="suspended" data-t="${t.id}">Suspend</button>`}<a class="btn xs ghost" href="#/teachers/${t.id}">View</a></div></td></tr>`; }).join('')}</tbody></table></div></div>`;
      mount = (root) => R.$$('[data-st]', root).forEach((b) => b.addEventListener('click', () => { R.api.setTeacherStatus(b.dataset.t, b.dataset.st); R.toast(b.dataset.st === 'approved' ? 'Teacher approved — now visible to families' : 'Teacher suspended', 'check'); R.route(); }));
    }

    if (view === 'learners') {
      title = 'Families'; subtitle = 'Registered parents and learners.';
      body = `<div class="card"><div class="table-wrap"><table class="table"><thead><tr><th>Parent / learner</th><th>Child</th><th>Location</th><th>Plan</th><th>Classes</th><th>Joined</th></tr></thead><tbody>
        ${learners.map((u) => `<tr><td><div class="row">${R.avatar(u, 'sm')}<div><b>${e(u.name)}</b><div class="tiny muted">${e(u.email)}</div></div></div></td><td>${u.learner.learnerType === 'child' ? `${e(u.learner.childName || '—')}${u.learner.childAge ? `, ${u.learner.childAge}` : ''}` : '<span class="muted">Self</span>'}</td><td class="small">${e(u.city || '—')}<br><span class="muted">${R.tzAbbr(u.tz)}</span></td><td>${u.learner.plan ? `<span class="badge">${u.learner.plan}</span>` : '<span class="muted small">—</span>'}</td><td>${S.bookings.filter((b) => b.learnerId === u.id && b.status !== 'cancelled').length}</td><td class="small muted">${R.fDay(u.createdAt, tz)}</td></tr>`).join('')}</tbody></table></div></div>`;
    }

    if (view === 'bookings') {
      title = 'All classes'; subtitle = 'Every booking across the academy, with Meet links.';
      body = `<div class="card"><div class="list">${S.bookings.slice().sort((a, b) => b.start.localeCompare(a.start)).slice(0, 60).map((b) => R.classRow(b, 'admin')).join('')}</div></div>`;
    }

    if (view === 'emails') {
      title = 'Email log'; subtitle = 'Every email the system sent (simulated in the demo).';
      body = `<div class="card inbox"><div class="mlist">${S.emails.slice(0, 80).map((m, i) => `<button class="mi ${i === 0 ? 'active' : ''}" data-mail="${m.id}"><div class="row between tiny muted"><span>To ${e(m.to)}</span><span>${R.relative(m.createdAt)}</span></div><div class="small" style="margin-top:4px;font-weight:600">${e(m.subject)}</div></button>`).join('')}</div><div class="mview" id="mview"></div></div>`;
      mount = (root) => { const show = (id) => { R.$('#mview', root).innerHTML = R.emailView(S.emails.find((x) => x.id === id)); R.$$('.mi', root).forEach((b) => b.classList.toggle('active', b.dataset.mail === id)); }; R.$$('[data-mail]', root).forEach((b) => b.addEventListener('click', () => show(b.dataset.mail))); if (S.emails[0]) show(S.emails[0].id); };
    }

    if (view === 'messages') {
      title = 'Messages'; subtitle = 'Contact-form messages from the website.';
      body = S.messages.map((m) => `<div class="card" style="margin-bottom:14px"><div class="row between wrap"><div class="row">${R.avatar({ name: m.name, accent: 'teal' })}<div><b>${e(m.name)}</b><div class="tiny muted">${e(m.email)} · ${R.relative(m.createdAt)}</div></div></div><span class="badge">${e(m.topic)}</span></div><p class="mb-0" style="margin:12px 0 0">${e(m.message)}</p><a class="btn xs ghost mt-2" href="mailto:${e(m.email)}">${I('mail', 14)} Reply</a></div>`).join('') || `<div class="card">${R.emptyState('message', 'No messages', '')}</div>`;
    }

    if (view === 'settings') {
      title = 'Settings & integrations'; subtitle = 'What the live version connects to.';
      body = `<div class="grid g-2">${[
        ['google', 'Google Sign-In', 'Families and teachers sign in with Google (OAuth 2.0).', 'Ready in live build'],
        ['meet', 'Google Calendar & Meet', 'Creates the event + Meet link and emails invites to both people.', 'Ready in live build'],
        ['mail', 'Branded email (SMTP)', 'Welcome emails, reminders and receipts from hello@rootora.academy.', 'Ready in live build'],
        ['wallet', 'Payments (Stripe)', 'Monthly plans and private class invoices.', 'Next phase'],
      ].map(([ic, t, d, s]) => `<div class="card row" style="align-items:flex-start"><span class="icon-tile">${I(ic, 24)}</span><div class="grow"><div class="h4">${t}</div><p class="small muted mb-0" style="margin:4px 0 8px">${d}</p><span class="badge ${s.startsWith('Next') ? 'warm' : ''}">${s}</span></div></div>`).join('')}</div>
        <div class="card ivory mt-2 row between wrap"><div class="row">${I('refresh', 20)}<span class="small"><b>Reset demo data</b> — restores sample families, teachers and a class starting in a few minutes.</span></div><button class="btn sm" data-action="demo-reset">Reset now</button></div>`;
    }

    return { html: R.dashShell('admin', view, { title, subtitle, actions, body }), mount, dash: true };
  };
})(window.R);
