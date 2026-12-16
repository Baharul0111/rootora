/* ROOTORA ACADEMY — CEO/admin tools added in v6: faculty profiles, fees & offers, admissions & enquiries.
   Demo: saved in this browser. Production: these screens will write to the real database (Phase 3–4). */
(function (R) {
  'use strict';
  const e = R.esc, I = R.icon;
  const base = R.pages.admin;
  const fld = (name, label, val = '', { type = 'text', full = false, req = false, rows = 0, opts = null } = {}) => `<label class="field ${full ? 'full' : ''}"><span class="label">${label}${req ? ' *' : ''}</span>${
    opts ? `<select name="${name}">${opts.map(([v, l]) => `<option value="${e(v)}" ${String(v) === String(val) ? 'selected' : ''}>${e(l)}</option>`).join('')}</select>`
    : rows ? `<textarea name="${name}" rows="${rows}">${e(val || '')}</textarea>` : `<input name="${name}" type="${type}" value="${e(val ?? '')}" ${req ? 'required' : ''}>`}</label>`;

  const facultyForm = (f = {}) => `<form id="ff" class="form-grid">
      ${fld('name', 'Full name', f.name, { req: true })}${fld('designation', 'Designation', f.designation, { req: true })}
      ${fld('position', 'Subject position', f.position || '', { opts: [['', '— Other / additional —'], ...R.FACULTY_POSITIONS.map((p) => [p.key, p.title])] })}${fld('subject', 'Subject specialisation', f.subject)}
      ${fld('qualifications', 'Academic qualifications (separate with ;)', f.qualifications, { full: true })}
      ${fld('experience', 'Teaching experience', f.experience)}${fld('languages', 'Languages known', f.languages)}
      ${fld('ages', 'Age groups taught', f.ages)}${fld('photo', 'Photo URL', f.photo, { type: 'url' })}
      ${fld('bio', 'Short professional biography', f.bio, { full: true, rows: 4 })}
      <label class="row small full" style="gap:10px"><input type="checkbox" name="verified" value="yes" ${f.verified ? 'checked' : ''}> Qualifications and experience have been verified</label>
      <div class="full row" style="gap:10px"><button class="btn accent" type="submit">${f.id ? 'Save changes' : 'Add teacher'}</button>${f.id ? '<a class="btn" href="#/admin/faculty">Cancel</a>' : ''}</div></form>`;

  R.pages.admin = (args) => {
    const sub = args.sub || '';
    if (!['faculty', 'fees', 'enquiries'].includes(sub)) return base(args);
    const S = R.v6();
    let title = '', subt = '', body = '', mount = null;

    if (sub === 'faculty') {
      const editId = args.query?.get('edit');
      const editing = S.faculty.find((f) => f.id === editId);
      title = 'Faculty Profiles'; subt = 'Only active, verified profiles are shown on the public “Our Teachers” page.';
      body = `<div class="table-wrap"><table class="table"><thead><tr><th>Name</th><th>Position</th><th>Verified</th><th>Status</th><th></th></tr></thead><tbody>
        ${S.faculty.map((f) => `<tr><td><b>${e(f.name)}</b><div class="tiny muted">${e(f.designation)}</div></td><td class="small">${e(R.FACULTY_POSITIONS.find((p) => p.key === f.position)?.title || f.subject || '—')}</td>
          <td>${f.verified ? '<span class="tag lav">Verified</span>' : '<span class="tag">Not verified</span>'}</td><td>${f.active ? '<span class="tag dot" style="--c:#3a9d5d">Active</span>' : '<span class="tag">Inactive</span>'}</td>
          <td class="row" style="gap:6px"><a class="btn xs" href="#/admin/faculty?edit=${f.id}">Edit</a><button class="btn xs ${f.active ? '' : 'solid'}" data-tog="${f.id}">${f.active ? 'Deactivate' : 'Activate'}</button></td></tr>`).join('') || '<tr><td colspan="5" class="muted">No teacher profiles yet. Add the first one below.</td></tr>'}
        </tbody></table></div>
        <div class="panel mt-4"><div class="h3">${editing ? `Edit ${e(editing.name)}` : 'Add a teacher profile'}</div><div class="mt-3">${facultyForm(editing || {})}</div></div>`;
      mount = (root) => {
        R.$$('[data-tog]', root).forEach((b) => b.addEventListener('click', () => {
          const f = S.faculty.find((x) => x.id === b.dataset.tog);
          if (!f.active && !f.verified) return R.toast('Verify the profile before activating it', 'alert');
          f.active = !f.active; R.db.save(); R.toast(f.active ? 'Profile is now public' : 'Profile hidden from website', 'check'); R.route();
        }));
        R.$('#ff', root).addEventListener('submit', (ev) => {
          ev.preventDefault(); const d = R.formData(ev.target);
          if (!d.name?.trim() || !d.designation?.trim()) return R.toast('Name and designation are required', 'alert');
          const rec = { name: d.name.trim(), designation: d.designation.trim(), position: d.position, subject: d.subject || R.FACULTY_POSITIONS.find((p) => p.key === d.position)?.subject || '', qualifications: d.qualifications, experience: d.experience, languages: d.languages, ages: d.ages, photo: d.photo, bio: d.bio, verified: String(d.verified).includes('yes'), updatedAt: new Date().toISOString() };
          if (editing) Object.assign(editing, rec, { active: editing.active && rec.verified });
          else S.faculty.push({ id: `f${Date.now().toString(36)}`, active: false, createdAt: rec.updatedAt, ...rec });
          R.db.save(); R.toast(editing ? 'Saved' : 'Added — activate it to publish', 'check'); if (location.hash === '#/admin/faculty') R.route(); else location.hash = '#/admin/faculty';
        });
      };
    }

    if (sub === 'fees') {
      const P = S.fees;
      title = 'Fees & Offers'; subt = 'Changes here update the public Fees page and the admissions form immediately.';
      const row = (kind, p, i) => `<tr><td><input name="${kind}.${i}.name" value="${e(p.name)}"></td><td><input name="${kind}.${i}.classes" value="${e(p.classes)}"></td><td><input name="${kind}.${i}.fee" type="number" min="0" step="1" value="${e(p.fee)}"></td>${kind === 'group' ? `<td><textarea name="${kind}.${i}.features" rows="3">${e(p.features.join('\n'))}</textarea></td><td><input type="radio" name="featured" value="${i}" ${p.featured ? 'checked' : ''}></td>` : ''}</tr>`;
      body = `<form id="feeForm">
        <div class="panel"><div class="h3">Group plans <span class="small muted">(USD per month)</span></div><div class="table-wrap mt-2"><table class="table"><thead><tr><th>Name</th><th>Classes</th><th>Fee</th><th>Features (one per line)</th><th>Popular</th></tr></thead><tbody>${P.group.map((p, i) => row('group', p, i)).join('')}</tbody></table></div></div>
        <div class="panel mt-3"><div class="h3">Private packages <span class="small muted">(USD)</span></div><div class="table-wrap mt-2"><table class="table"><thead><tr><th>Name</th><th>Classes</th><th>Fee</th></tr></thead><tbody>${P.private.map((p, i) => row('private', p, i)).join('')}</tbody></table></div></div>
        <div class="panel mt-3"><div class="h3">Admission offers & discounts</div><p class="small muted">Shown as a banner on the Fees page. One per line as <b>Title | Details</b>, e.g. <i>Sibling discount | 10% off for a second child</i>.</p>
          <textarea name="offers" rows="4" style="width:100%">${e((P.offers || []).map((o) => `${o.title} | ${o.text}`).join('\n'))}</textarea></div>
        <button class="btn accent mt-3" type="submit">Save fees ${I('check', 16)}</button></form>`;
      mount = (root) => R.$('#feeForm', root).addEventListener('submit', (ev) => {
        ev.preventDefault();
        const f = ev.target; const val = (n) => f.elements[n]?.value ?? '';
        P.group.forEach((p, i) => { p.name = val(`group.${i}.name`); p.classes = val(`group.${i}.classes`); p.fee = Number(val(`group.${i}.fee`)) || 0; p.features = val(`group.${i}.features`).split('\n').map((x) => x.trim()).filter(Boolean); p.featured = String(i) === (f.elements.featured?.value || ''); });
        P.private.forEach((p, i) => { p.name = val(`private.${i}.name`); p.classes = val(`private.${i}.classes`); p.fee = Number(val(`private.${i}.fee`)) || 0; });
        P.offers = val('offers').split('\n').map((l) => l.split('|')).filter(([t]) => t && t.trim()).map(([t, x = '']) => ({ title: t.trim(), text: x.trim() }));
        R.db.save(); R.toast('Fees updated on the website', 'check');
      });
    }

    if (sub === 'enquiries') {
      const filter = args.query?.get('kind') || '';
      const kinds = [...new Set(S.enquiries.map((q) => q.kind))];
      const list = S.enquiries.filter((q) => !filter || q.kind === filter);
      title = 'Admissions & Enquiries'; subt = 'Registrations, contact, support, recruitment and partnership forms.';
      const skip = new Set(['id', 'kind', 'status', 'createdAt', 'consent']);
      body = `<div class="row wrap" style="gap:8px"><a class="tag ${!filter ? 'lav' : ''}" href="#/admin/enquiries">All (${S.enquiries.length})</a>${kinds.map((k) => `<a class="tag ${filter === k ? 'lav' : ''}" href="#/admin/enquiries?kind=${encodeURIComponent(k)}">${e(k)} (${S.enquiries.filter((q) => q.kind === k).length})</a>`).join('')}</div>
        <div class="list mt-3">${list.map((q) => `<div class="panel mt-2"><div class="row between wrap"><div><span class="tag lav">${e(q.kind)}</span> <span class="small muted">${R.relative ? R.relative(q.createdAt) : q.createdAt}</span></div>
          <select data-status="${q.id}" class="btn xs">${['new', 'contacted', 'assessment booked', 'enrolled', 'closed'].map((s) => `<option ${q.status === s ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
          <div class="h3 mt-2">${e(q.parentName || q.name || 'Enquiry')}${q.childName ? ` <span class="small muted">· child: ${e(q.childName)}${q.childAge ? `, ${e(q.childAge)}` : ''}</span>` : ''}</div>
          <div class="grid g2 mt-2 small" style="gap:6px 24px">${Object.entries(q).filter(([k, v]) => !skip.has(k) && v !== '' && v != null).map(([k, v]) => `<div><span class="muted">${e(k)}:</span> ${e(Array.isArray(v) ? v.join(', ') : v)}</div>`).join('')}</div></div>`).join('') || R.emptyState('No enquiries yet', 'Forms submitted on the website appear here.', '<a class="btn solid" href="#/admissions">Open admissions form</a>')}</div>`;
      mount = (root) => R.$$('[data-status]', root).forEach((s) => s.addEventListener('change', () => { S.enquiries.find((q) => q.id === s.dataset.status).status = s.value; R.db.save(); R.toast('Status updated', 'check'); }));
    }

    return { html: R.dashShell('admin', sub, { title, sub: subt, body }), mount, dash: true, theme: 'admin' };
  };
})(window.R);
