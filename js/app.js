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
    [/^\/signin$/, 'signin'], [/^\/register$/, 'register'],
    [/^\/learn(?:\/(?<sub>[\w-]+))?$/, 'learn', 'learner'], [/^\/teach(?:\/(?<sub>[\w-]+))?$/, 'teach', 'teacher'], [/^\/admin(?:\/(?<sub>[\w-]+))?$/, 'admin', 'admin'],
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
      app().innerHTML = `${R.navHtml(path)}<main id="main" class="${dash ? '' : 'page'}">${view.html}</main>${dash || view.bare ? '' : R.footerHtml()}${R.demoBarHtml()}`;
      const main = document.getElementById('main');
      view.mount?.(main);
      R.reveal(main);
      R.mountCharts?.(main);
      if (path !== lastPath) window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
      lastPath = path;
      const titles = { home: 'Rootora Academy — Your Roots. Their Future.', teacher: `${R.user(params.id)?.name || 'Teacher'} · Rootora Academy` };
      document.title = titles[page] || `${(page || 'Page')[0].toUpperCase() + (page || 'page').slice(1)} · Rootora Academy`;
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
      R.modal(`<div class="center">
        <div style="display:grid;place-items:center">${I('meet', 54)}</div>
        <h2 class="h3 mt-2">${live ? (mins > 0 ? `Class starts in ${R.plural(mins, 'minute')}` : 'Your class is live') : 'Google Meet link'}</h2>
        <p class="small muted">${R.lang(b.language).name} with ${e(t.name)} · ${R.fDayLong(b.start, tz)}, ${R.fTime(b.start, tz)}</p>
        <div class="card ivory row between mt-2" style="text-align:left"><span class="small"><b>meet.google.com/${b.meetCode}</b></span><button class="btn xs ghost" data-action="copy" data-text="${R.meetUrl(b)}">${I('link', 14)} Copy</button></div>
        ${live ? '' : `<p class="tiny muted mt-2">The Join button turns on 15 minutes before class.</p>`}
        <a class="btn ${live ? 'hot' : ''} block lg mt-3" href="https://meet.google.com/new" target="_blank" rel="noopener">${I('video', 18)} ${live ? 'Join Google Meet' : 'Open Google Meet'}</a>
        <p class="tiny muted mt-2">Demo note: this meeting code is simulated, so the button opens a fresh Google Meet. In the live app both teacher and family join the same room created by Google Calendar.</p></div>`);
    },
    cancel(el) {
      const b = findBooking(el.dataset.id); if (!b) return; const me = R.me();
      R.modal(`<span class="eyebrow">Cancel class</span><h2 class="h3 mt-1">Cancel ${R.fDay(b.start, me.tz)} at ${R.fTime(b.start, me.tz)}?</h2>
        <p class="small muted">Both calendars are updated and a cancellation email goes to ${me.role === 'teacher' ? 'the family' : 'the teacher'}.</p>
        <form id="xf" class="stack mt-2"><div class="field"><label>Reason (optional)</label><select class="select" name="reason"><option>Schedule conflict</option><option>Child is unwell</option><option>Travelling</option><option>Other</option></select></div>
        <div class="row"><button class="btn ghost" type="button" data-close>Keep class</button><button class="btn hot" type="submit">Cancel class</button></div></form>`, {
        onMount: (m) => R.$('#xf', m).addEventListener('submit', (ev) => { ev.preventDefault(); R.api.cancel(b.id, R.formData(ev.target).reason); R.closeModal(); R.toast('Class cancelled — cancellation emails sent', 'check'); R.route(); }),
      });
    },
    review(el) {
      const b = findBooking(el.dataset.id); if (!b) return; const t = R.user(b.teacherId);
      const prev = R.db.state.reviews.find((r) => r.bookingId === b.id);
      R.modal(`<div class="center">${R.avatar(t, 'lg')}<h2 class="h3 mt-2" style="margin-top:12px">How was class with ${e(t.name.split(' ')[0])}?</h2>
        <div class="row mt-2" id="stars" style="justify-content:center;gap:6px">${[1, 2, 3, 4, 5].map((n) => `<button type="button" data-n="${n}" aria-label="${n} stars" style="color:var(--marigold);transition:transform .2s">${I(n <= (prev?.rating || 5) ? 'star' : 'starO', 34)}</button>`).join('')}</div></div>
        <form id="rvf" class="stack mt-3"><textarea class="textarea" name="comment" placeholder="What did your child enjoy? (shown on the teacher’s profile)">${e(prev?.comment || '')}</textarea><button class="btn block" type="submit">Submit review</button></form>`, {
        onMount: (m) => {
          let rating = prev?.rating || 5;
          const paint = () => R.$$('[data-n]', m).forEach((s) => { s.innerHTML = I(+s.dataset.n <= rating ? 'star' : 'starO', 34); });
          R.$$('[data-n]', m).forEach((s) => s.addEventListener('click', () => { rating = +s.dataset.n; paint(); s.animate?.([{ transform: 'scale(1.3)' }, { transform: 'scale(1)' }], 250); }));
          R.$('#rvf', m).addEventListener('submit', (ev) => { ev.preventDefault(); R.api.review(b.id, rating, R.formData(ev.target).comment); R.closeModal(); R.toast('Thank you! Your review helps other families.', 'heart'); R.route(); });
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
