/* Rootora v2 — sign in, register, simulated Google sign-in */
(function (R) {
  'use strict';
  const e = R.esc, I = R.icon;

  const art = (title) => `<div class="auth-art">${R.knot()}<h2 class="mega" style="position:relative">${title}</h2></div>`;
  const go = (u, next) => { location.hash = next && next.startsWith('#/') ? next : R.dashHome(u); };

  R.googleFlow = ({ role = 'learner', next } = {}) => {
    const acct = role === 'teacher' ? { name: 'Moumita Das', email: 'moumita@teach.rootora', uid: 't3' } : { name: 'Priya Sen', email: 'priya@demo.rootora', uid: 'u1' };
    R.modal(`<div class="center" style="font-family:Roboto,Arial,sans-serif"><div style="display:grid;place-items:center">${I('google', 30)}</div>
        <h2 style="font-weight:400;font-size:1.5rem;margin:14px 0 4px">Choose an account</h2><p class="small muted" style="margin:0">to continue to Rootora Academy</p></div>
      <button class="row w-full mt-3" data-g="${acct.uid}" style="padding:14px 4px;border-top:1px solid #e8eaed;border-bottom:1px solid #e8eaed;text-align:left">${R.avatar({ name: acct.name, accent: 'plum' })}<span><b class="small" style="display:block">${acct.name}</b><span class="tiny muted">${acct.email}</span></span></button>
      <form id="gNew" class="stack mt-3"><div class="label muted">Use another account</div>
        <input class="input" name="name" placeholder="Full name" required><input class="input" name="email" type="email" placeholder="you@gmail.com" required>
        <button class="btn solid block" type="submit">Continue</button></form>
      <p class="tiny muted center mt-3">Demo — real Google Sign-In comes with the live version.</p>`, {
      onMount: (m) => {
        const consent = (done) => {
          if (role !== 'teacher') return done();
          m.innerHTML = `<div style="font-family:Roboto,Arial,sans-serif"><div style="display:grid;place-items:center">${I('google', 28)}</div><h2 style="font-weight:400;font-size:1.3rem;text-align:center;margin:14px 0 20px">Rootora wants to access your Google Calendar</h2>
            <p class="small center muted">To create Google Meet links for your classes.</p><div class="row mt-3" style="justify-content:flex-end"><button class="btn sm" data-close>Cancel</button><button class="btn sm solid" id="allow">Allow</button></div></div>`;
          R.$('#allow', m).addEventListener('click', done);
        };
        R.$('[data-g]', m).addEventListener('click', (ev) => consent(() => { const u = R.api.loginAs(ev.currentTarget?.dataset?.g || acct.uid); R.closeModal(); R.toast(`Signed in as ${u.name}`, 'check'); go(u, next); }));
        R.$('#gNew', m).addEventListener('submit', (ev) => {
          ev.preventDefault(); const d = R.formData(ev.target);
          consent(() => {
            const ex = R.db.state.users.find((u) => u.email.toLowerCase() === d.email.toLowerCase());
            const u = ex ? R.api.loginAs(ex.id) : R.api.register({ ...d, role, google: true, tz: R.browserTz });
            R.closeModal(); R.toast(ex ? 'Welcome back' : 'Account created', 'check'); go(u, ex ? next : `${R.dashHome(u)}?welcome=1`);
          });
        });
      },
    });
  };

  R.pages.signin = ({ query }) => {
    const next = query.get('next') || '';
    const html = `<div class="auth">${art('Welcome<br><em>back.</em>')}
      <div class="auth-form"><div class="auth-box" data-reveal>
        <h1 class="h1">Sign in</h1>
        <div class="tabs block mt-4" role="group"><button data-r="learner" aria-pressed="true">Parent</button><button data-r="teacher" aria-pressed="false">Teacher</button></div>
        <button class="btn google block mt-3" id="gbtn">${I('google', 20)} Continue with Google</button>
        <div class="or">or</div>
        <form id="sf" class="stack">
          <div class="field"><label for="se">Email</label><input class="input" id="se" name="email" type="email" required autocomplete="email"></div>
          <div class="field"><label for="sp">Password</label><input class="input" id="sp" name="password" type="password" required autocomplete="current-password"></div>
          <button class="btn solid block mt-2" type="submit">Sign in ${I('chevR', 14)}</button>
        </form>
        <p class="small muted mt-3">New here? <a href="#/register${next ? `?next=${encodeURIComponent(next)}` : ''}" style="text-decoration:underline">Create an account</a></p>
        <div class="mt-4" style="padding-top:20px;border-top:1px solid var(--line)"><div class="label muted">Demo logins · password demo1234</div>
          <div class="row wrap mt-2">${[['priya@demo.rootora', 'Parent'], ['moumita@teach.rootora', 'Teacher'], ['admin@rootora.academy', 'Admin']].map(([em, l]) => `<button class="tag" data-fill="${em}">${l}</button>`).join('')}</div></div>
      </div></div></div>`;
    const mount = (root) => {
      let role = 'learner';
      R.$$('[data-r]', root).forEach((b) => b.addEventListener('click', () => { role = b.dataset.r; R.$$('[data-r]', root).forEach((x) => x.setAttribute('aria-pressed', x === b)); }));
      R.$('#gbtn', root).addEventListener('click', () => R.googleFlow({ role, next }));
      R.$$('[data-fill]', root).forEach((b) => b.addEventListener('click', () => { R.$('#se', root).value = b.dataset.fill; R.$('#sp', root).value = 'demo1234'; }));
      R.$('#sf', root).addEventListener('submit', (ev) => {
        ev.preventDefault(); const d = R.formData(ev.target);
        try { const u = R.api.login(d.email, d.password); R.toast(`Welcome back, ${u.name.split(' ')[0]}`, 'check'); go(u, next); } catch (err) { R.toast(err.message, 'alert'); }
      });
    };
    return { html, mount, bare: true };
  };

  R.pages.register = ({ query }) => {
    const next = query.get('next') || '';
    let role = query.get('role') === 'teacher' ? 'teacher' : 'learner';
    const html = `<div class="auth">${art('Plant the<br><em>roots.</em>')}
      <div class="auth-form"><div class="auth-box" data-reveal>
        <h1 class="h1">Join</h1>
        <div class="tabs block mt-4" role="group"><button data-r="learner" aria-pressed="${role === 'learner'}">Parent</button><button data-r="teacher" aria-pressed="${role === 'teacher'}">Teacher</button></div>
        <button class="btn google block mt-3" id="gbtn">${I('google', 20)} Sign up with Google</button>
        <div class="or">or</div>
        <form id="rf" class="stack"></form>
        <p class="small muted mt-3">Have an account? <a href="#/signin" style="text-decoration:underline">Sign in</a></p>
      </div></div></div>`;
    const mount = (root) => {
      const form = R.$('#rf', root);
      const langs = (label) => `<div class="field"><span class="label">${label}</span><div class="row wrap">${R.LANGUAGES.map((l) => `<label class="pick"><input type="checkbox" name="languages" value="${l.code}">${l.name}</label>`).join('')}</div></div>`;
      const render = () => {
        form.innerHTML = role === 'learner'
          ? `<div class="form-grid"><div class="field"><label for="cn">Child’s name</label><input class="input" id="cn" name="childName" placeholder="Aarav"></div><div class="field"><label for="ca">Age</label><input class="input" id="ca" name="childAge" type="number" min="4" max="18" placeholder="8"></div></div>
             <input type="hidden" name="learnerType" value="child">
             ${langs('Languages')}
             <div class="field"><label for="rn">Your name</label><input class="input" id="rn" name="name" required minlength="2"></div>
             <div class="field"><label for="re">Email</label><input class="input" id="re" name="email" type="email" required></div>
             <div class="field"><label for="rp">Password</label><input class="input" id="rp" name="password" type="password" required minlength="8"></div>
             <input type="hidden" name="tz" value="${R.browserTz}">
             <p class="tiny muted">Times will show in ${e(R.tzLabel(R.browserTz))}. Learning yourself? Change it later in Settings.</p>
             <button class="btn solid block" type="submit">Create account ${I('chevR', 14)}</button>`
          : `${langs('I teach')}
             <div class="field"><label for="rn">Full name</label><input class="input" id="rn" name="name" required minlength="2"></div>
             <div class="field"><label for="re">Email</label><input class="input" id="re" name="email" type="email" required></div>
             <div class="field"><label for="rp">Password</label><input class="input" id="rp" name="password" type="password" required minlength="8"></div>
             <input type="hidden" name="tz" value="Asia/Kolkata">
             <button class="btn solid block" type="submit">Apply to teach ${I('chevR', 14)}</button>`;
      };
      R.$$('[data-r]', root).forEach((b) => b.addEventListener('click', () => { role = b.dataset.r; R.$$('[data-r]', root).forEach((x) => x.setAttribute('aria-pressed', x === b)); render(); }));
      R.$('#gbtn', root).addEventListener('click', () => R.googleFlow({ role, next }));
      form.addEventListener('submit', (ev) => {
        ev.preventDefault(); const d = R.formData(form);
        if (role === 'teacher' && !d.languages.length) return R.toast('Choose a language you teach', 'alert');
        try { const u = R.api.register({ ...d, role }); R.confetti(40); go(u, next || `${R.dashHome(u)}?welcome=1`); } catch (err) { R.toast(err.message, 'alert'); }
      });
      render();
    };
    return { html, mount, bare: true };
  };
})(window.R);
