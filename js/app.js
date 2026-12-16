/* Rootora demo — router, global actions, boot */
(function (R) {
  'use strict';
  const I = R.icon, e = R.esc;
  const app = () => document.getElementById('app');

  // ---------- timers / cleanups per page ----------
  let timers = [], cleanups = [];
  R.addTimer = (t) => timers.push(t);
  R.addCleanup = (f) => cleanups.push(f);
  const clearPage = () => { timers.forEach(clearInterval); cleanups.forEach((f) => { try { f(); } catch { /* ignore */ } }); timers = []; cleanups = []; };

  // ---------- routing ----------
  const ROUTES = [
    [/^\/$/, 'home'], [/^\/languages$/, 'languages'], [/^\/languages\/(?<code>[a-z]+)$/, 'language'],
    [/^\/teachers$/, 'teachers'], [/^\/teachers\/(?<id>[\w-]+)$/, 'teacher'], [/^\/programs$/, 'programs'],
    [/^\/timetable$/, 'timetable'], [/^\/pricing$/, 'pricing'], [/^\/about$/, 'about'], [/^\/contact$/, 'contact'],
    [/^\/vision$/, 'vision'], [/^\/leadership$/, 'leadership'], [/^\/leadership\/(?<id>[\w-]+)$/, 'leader'], [/^\/research$/, 'research'], [/^\/heritage$/, 'heritage'], [/^\/faculty$/, 'faculty'],
    [/^\/assessment-team$/, 'assessmentTeam'], [/^\/care$/, 'care'], [/^\/levels$/, 'levels'], [/^\/geography$/, 'geography'], [/^\/culture$/, 'culture'], [/^\/how-it-works$/, 'howItWorks'], [/^\/admissions$/, 'admissions'], [/^\/faculty\/(?<id>[\w-]+)$/, 'facultyMember'], [/^\/policy\/(?<id>[\w-]+)$/, 'policy'],
    [/^\/signin$/, 'signin'], [/^\/register$/, 'register'],
    [/^\/learn(?:\/(?<sub>[\w-]+))?$/, 'learn', 'learner'], [/^\/teach(?:\/(?<sub>[\w-]+))?$/, 'teach', 'teacher'], [/^\/admin(?:\/(?<sub>[\w-]+))?$/, 'admin', 'admin'], [/^\/student(?:\/(?<sub>[\w-]+))?$/, 'student', 'student'], [/^\/expert(?:\/(?<sub>[\w-]+))?$/, 'expert', 'expert'],
  ];
  const parseHash = () => {
    const raw = location.hash.replace(/^#/, '') || '/';
    const [path, qs] = raw.split('?');
    return { path: path || '/', query: new URLSearchParams(qs || '') };
  };

  let lastPath = null;
  R.route = () => {
    const { path, query } = parseHash();
    if (path === '/dashboard') { const me = R.me(); location.replace(me ? R.dashHome(me) : '#/signin'); return; }
    let page = null, params = {}, role = null;
    for (const [re, name, needRole] of ROUTES) { const m = path.match(re); if (m) { page = name; params = m.groups || {}; role = needRole; break; } }
    if (role) {
      const me = R.me();
      if (!me) { location.replace(`#/signin?next=${encodeURIComponent(location.hash)}`); return; }
      if (me.role !== role) { location.replace(R.dashHome(me)); return; }
    }
    clearPage();
    const view = (R.pages[page] || R.pages.notFound)({ ...params, query });
    const render = () => {
      const dash = Boolean(view.dash);
      document.body.dataset.theme = view.theme || '';
      app().innerHTML = `${R.navHtml(path)}<main id="main" class="${dash ? '' : 'page'}">${view.html}</main>${dash || view.bare ? '' : R.footerHtml()}${R.demoBarHtml()}`;
      const main = document.getElementById('main');
      view.mount?.(main);
      R.reveal(main);
      R.mountCharts?.(main);
      if (path !== lastPath) window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
      lastPath = path;
      const titles = { teacher: `${R.user(params.id)?.name || 'Teacher'}`, leader: R.leader?.(params.id)?.name, signin: 'Login', register: 'Register', learn: 'Parent Dashboard', teach: 'Teacher Dashboard', admin: 'Admin Dashboard', timetable: 'Global Timetable', research: 'Research & Academic Development' };
      const t = view.title || titles[page] || `${(page || 'Page')[0].toUpperCase() + (page || 'page').slice(1)}`;
      document.title = page === 'home' ? `ROOTORA ACADEMY — ${t}` : `${t} · ROOTORA ACADEMY`;
      onScroll();
    };
    if (document.startViewTransition && lastPath !== null && path !== lastPath && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(render);
    else render();
  };

  // Re-render the nav + demo bar only (badge counts, avatar)
  R.refreshChrome = () => {
    const nav = document.getElementById('nav'); const drawer = document.getElementById('drawer'); const bar = document.getElementById('demoBar');
    if (!nav) return;
    const tmp = document.createElement('div'); tmp.innerHTML = R.navHtml(parseHash().path) + R.demoBarHtml();
    nav.replaceWith(tmp.querySelector('#nav')); drawer?.replaceWith(tmp.querySelector('#drawer')); bar?.replaceWith(tmp.querySelector('#demoBar'));
    onScroll();
  };

  function onScroll() { document.getElementById('nav')?.classList.toggle('scrolled', scrollY > 8); }
  addEventListener('scroll', onScroll, { passive: true });

  // ---------- global actions ----------
  const findBooking = (id) => R.db.state.bookings.find((b) => b.id === id);

  const ACTIONS = {
    logout() { R.api.logout(); R.toast('Signed out. See you soon!', 'logout'); location.hash = '#/'; R.route(); },
    drawer() { document.getElementById('drawer')?.classList.toggle('open'); },
    'demo-toggle'() { document.getElementById('demoBar')?.classList.toggle('open'); },
    'demo-as'(el) {
      const uid = el.dataset.uid;
      document.getElementById('demoBar')?.classList.remove('open');
      if (!uid) { R.api.logout(); R.toast('Now browsing as a visitor', 'globe'); location.hash = '#/'; R.route(); return; }
      const u = R.api.loginAs(uid);
      R.toast(`Now viewing as ${u.name}`, 'users');
      if (el.dataset.stay) { R.closeModal(); R.route(); return; }
      const target = R.dashHome(u);
      if (location.hash === target) R.route(); else location.hash = target;
    },
    'demo-reset'() { R.db.reset(true); R.toast('Demo data reset — a fresh class starts in ~8 minutes', 'refresh'); document.getElementById('demoBar')?.classList.remove('open'); R.route(); },
    copy(el) {
      const txt = el.dataset.text;
      (navigator.clipboard?.writeText(txt) || Promise.reject()).then(() => R.toast('Link copied', 'link')).catch(() => R.toast(txt, 'link'));
    },
    join(el) {
      const b = findBooking(el.dataset.id); if (!b) return;
      const me = R.me(); const tz = me?.tz || R.myTz(); const t = R.user(b.teacherId);
      const live = R.isLive(b);
      const mins = Math.round((Date.parse(b.start) - Date.now()) / 60000);
      R.modal(`<div class="center"><div style="display:grid;place-items:center">${I('meet', 56)}</div>
        <h2 class="h2 mt-3">${live ? (mins > 0 ? `Starts in <em>${mins} min.</em>` : 'Class is <em>live.</em>') : 'Google <em>Meet.</em>'}</h2>
        <p class="muted mt-2">${R.lang(b.language).name} with ${e(t.name)} · ${R.fDay(b.start, tz)}, ${R.fTime(b.start, tz)}</p>
        <button class="label mt-3" data-action="copy" data-text="${R.meetUrl(b)}" style="text-decoration:underline">meet.google.com/${b.meetCode}</button>
        <a class="btn ${live ? 'tomato' : 'solid'} block mt-4" href="https://meet.google.com/new" target="_blank" rel="noopener">${live ? 'Join now' : 'Open Google Meet'} ${I('chevR', 14)}</a>
        <p class="tiny muted mt-3">Demo: the code is simulated, so this opens a new Meet. In the live app teacher and family share one room.</p></div>`);
    },
    cancel(el) {
      const b = findBooking(el.dataset.id); if (!b) return; const me = R.me();
      R.modal(`<div class="label">Cancel class</div><h2 class="h2 mt-2">${R.fDay(b.start, me.tz)}<br><em>${R.fTime(b.start, me.tz)}</em></h2>
        <p class="muted mt-2">Both calendars update and a cancellation email is sent.</p>
        <form id="xf" class="stack mt-3"><div class="field"><label>Reason</label><select class="select" name="reason"><option>Schedule conflict</option><option>Unwell</option><option>Travelling</option><option>Other</option></select></div>
        <div class="row mt-2"><button class="btn" type="button" data-close>Keep</button><button class="btn tomato" type="submit">Cancel class</button></div></form>`, {
        onMount: (m) => R.$('#xf', m).addEventListener('submit', (ev) => { ev.preventDefault(); R.api.cancel(b.id, R.formData(ev.target).reason); R.closeModal(); R.toast('Class cancelled', 'check'); R.route(); }),
      });
    },
    review(el) {
      const b = findBooking(el.dataset.id); if (!b) return; const t = R.user(b.teacherId);
      R.modal(`<div class="center">${R.avatar(t, 'lg')}<h2 class="h2 mt-3">How was <em>${e(t.name.split(' ')[0])}?</em></h2>
        <div class="row mt-3" id="stars" style="justify-content:center;gap:4px">${[1, 2, 3, 4, 5].map((n) => `<button type="button" data-n="${n}" aria-label="${n} stars">${I('star', 36)}</button>`).join('')}</div></div>
        <form id="rvf" class="stack mt-3"><input class="input" name="comment" placeholder="One line for other parents (optional)"><button class="btn solid block" type="submit">Submit</button></form>`, {
        onMount: (m) => {
          let rating = 5;
          const paint = () => R.$$('[data-n]', m).forEach((s) => { s.innerHTML = I(+s.dataset.n <= rating ? 'star' : 'starO', 36); });
          R.$$('[data-n]', m).forEach((s) => s.addEventListener('click', () => { rating = +s.dataset.n; paint(); }));
          R.$('#rvf', m).addEventListener('submit', (ev) => { ev.preventDefault(); R.api.review(b.id, rating, R.formData(ev.target).comment); R.closeModal(); R.toast('Thank you!', 'heart'); R.route(); });
        },
      });
    },
    complete(el) { const b = findBooking(el.dataset.id); if (b) R.completeModal(b); },
  };

  document.addEventListener('click', (ev) => {
    const el = ev.target.closest('[data-action]');
    if (el && ACTIONS[el.dataset.action]) {
      if (el.tagName === 'A') ev.preventDefault();
      ACTIONS[el.dataset.action](el, ev);
      return;
    }
    // account menu
    const menu = document.getElementById('userMenu');
    if (menu) {
      if (ev.target.closest('#userMenu > button')) { menu.classList.toggle('open'); return; }
      if (!ev.target.closest('#userMenu .menu-pop')) menu.classList.remove('open');
    }
    const bar = document.getElementById('demoBar');
    if (bar && !ev.target.closest('#demoBar')) bar.classList.remove('open');
    // close the mobile drawer after picking a link
    if (ev.target.closest('#drawer a')) document.getElementById('drawer')?.classList.remove('open');
  });

  // ---------- boot ----------
  R.db.load();
  addEventListener('hashchange', R.route);
  // Keep "Live soon" badges fresh on dashboards
  setInterval(() => { if (/^#\/(learn|teach)\/?$/.test(location.hash) && !document.querySelector('.modal-root')) R.route(); }, 60000);
  R.route();
})(window.R);
