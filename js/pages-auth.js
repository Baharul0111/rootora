/* Rootora demo — sign in, register, simulated Google sign-in */
(function (R) {
  'use strict';
  const e = R.esc, I = R.icon;

  const artPanel = (title, text) => `<div class="auth-art">
    <div style="position:absolute;inset:-10%;opacity:.7;pointer-events:none">${R.orbitSvg()}</div>
    <a href="#/" class="brand" style="color:var(--ivory);position:relative">${R.brandMark(40)}<span>Rootora<small style="color:rgba(249,235,215,.6)">Academy</small></span></a>
    <div style="position:relative">
      <div class="sphere" style="--s:110px;position:relative;margin-bottom:28px"><span class="hi">अ</span></div>
      <h2 class="display big" style="color:var(--ivory)">${title}</h2>
      <p style="color:rgba(249,235,215,.78);max-width:28rem;margin-top:14px">${text}</p>
    </div>
    <div class="row wrap" style="position:relative;gap:8px">${R.LANGUAGES.map((l) => `<span class="chip" style="background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.18);color:var(--ivory)"><span class="${l.fontClass}">${l.greeting}</span>&nbsp;· ${l.name}</span>`).join('')}</div>
  </div>`;

  const goAfterAuth = (u, next) => { location.hash = next && next.startsWith('#/') ? next : R.dashHome(u); };

  // Simulated Google account chooser (looks like Google's, clearly labelled as demo)
  R.googleFlow = ({ role = 'learner', next } = {}) => {
    const accounts = role === 'teacher'
      ? [{ name: 'Moumita Das', email: 'moumita@teach.rootora', uid: 't3' }]
      : [{ name: 'Priya Sen', email: 'priya@demo.rootora', uid: 'u1' }];
    R.modal(`<div class="center" style="font-family:Roboto,Arial,sans-serif">
        <div style="display:grid;place-items:center">${I('google', 30)}</div>
        <h2 style="font-weight:400;font-size:1.5rem;margin:14px 0 4px">Choose an account</h2>
        <p class="small muted" style="margin:0">to continue to <b style="color:var(--emerald)">Rootora Academy</b></p>
      </div>
      <div class="stack mt-3" style="border-top:1px solid #e8eaed">
        ${accounts.map((a) => `<button class="row" data-g="${a.uid}" style="width:100%;padding:14px 6px;border-bottom:1px solid #e8eaed;text-align:left">${R.avatar({ name: a.name, accent: 'indigo' })}<span><b class="small" style="display:block">${a.name}</b><span class="tiny muted">${a.email}</span></span><span class="badge gray" style="margin-left:auto">Demo</span></button>`).join('')}
        <form id="gNew" class="stack" style="padding:14px 6px">
          <div class="small" style="font-weight:600">${I('user', 16)} Use another account</div>
          <input class="input sm" name="name" placeholder="Full name" required>
          <input class="input sm" name="email" type="email" placeholder="you@gmail.com" required>
          <button class="btn sm block" style="--bg:#1a73e8" type="submit">Continue</button>
        </form>
      </div>
      <p class="tiny muted center mt-2">Demo: real Google Sign-In is added when the backend goes live.${role === 'teacher' ? ' Teachers also grant Google Calendar access so Meet links are created automatically.' : ''}</p>`, {
      onMount: (m) => {
        const consent = (done) => {
          if (role !== 'teacher') return done();
          m.innerHTML = `<div style="font-family:Roboto,Arial,sans-serif"><div style="display:grid;place-items:center">${I('google', 28)}</div>
            <h2 style="font-weight:400;font-size:1.3rem;text-align:center;margin:14px 0">Rootora Academy wants to access your Google Account</h2>
            <div class="card flat stack small"><div class="row">${I('calendar', 18)} See, create and edit events on your Google Calendar</div><div class="row">${I('meet', 18)} Create Google Meet links for your classes</div><div class="row">${I('user', 18)} See your name and email address</div></div>
            <div class="row mt-3" style="justify-content:flex-end"><button class="btn ghost sm" data-close>Cancel</button><button class="btn sm" style="--bg:#1a73e8" id="allow">Allow</button></div></div>`;
          R.$('#allow', m).addEventListener('click', done);
        };
        R.$$('[data-g]', m).forEach((b) => b.addEventListener('click', () => consent(() => {
          const u = R.api.loginAs(b.dataset.g); R.closeModal(); R.toast(`Signed in with Google as ${u.name}`, 'check'); goAfterAuth(u, next);
        })));
        R.$('#gNew', m).addEventListener('submit', (ev) => {
          ev.preventDefault(); const d = R.formData(ev.target);
          consent(() => {
            const existing = R.db.state.users.find((u) => u.email.toLowerCase() === d.email.toLowerCase());
            const u = existing ? R.api.loginAs(existing.id) : R.api.register({ ...d, role, google: true, tz: R.browserTz });
            R.closeModal(); R.toast(existing ? `Welcome back, ${u.name.split(' ')[0]}` : 'Account created with Google', 'check'); goAfterAuth(u, existing ? next : `${R.dashHome(u)}?welcome=1`);
          });
        });
      },
    });
  };

  R.pages.signin = ({ query }) => {
    const next = query.get('next') || '';
    const html = `<div class="auth">${artPanel('Welcome <em class="accent" style="color:var(--marigold)">back.</em>', 'Sign in to see upcoming classes, join Google Meet, and follow your child’s progress.')}
      <div class="auth-form"><div class="auth-box" data-reveal>
        <span class="eyebrow">Sign in</span><h1 class="h2 mt-1">Good to see you</h1>
        <div class="seg block mt-3" role="group" aria-label="Account type"><button data-r="learner" aria-pressed="true">${I('users', 16)} Parent / Learner</button><button data-r="teacher" aria-pressed="false">${I('cap', 16)} Teacher</button></div>
        <button class="btn google block lg mt-3" id="gbtn">${I('google', 20)} Continue with Google</button>
        <div class="divider">or with email</div>
        <form id="sf" class="stack">
          <div class="field"><label for="se">Email</label><input class="input" id="se" name="email" type="email" required autocomplete="email" placeholder="you@example.com"></div>
          <div class="field"><label for="sp">Password</label><input class="input" id="sp" name="password" type="password" required autocomplete="current-password" placeholder="••••••••"></div>
          <button class="btn block lg" type="submit">Sign in ${I('arrow', 18, 'i-arrow')}</button>
        </form>
        <p class="small muted center mt-2">New to Rootora? <a class="link-arrow" href="#/register${next ? `?next=${encodeURIComponent(next)}` : ''}">Create an account</a></p>
        <div class="card ivory mt-3"><div class="tiny" style="font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--vermilion)">Demo accounts · password demo1234</div>
          <div class="stack mt-1">${[['priya@demo.rootora', 'Parent — Priya Sen'], ['moumita@teach.rootora', 'Teacher — Moumita Das'], ['admin@rootora.academy', 'Admin']].map(([em, l]) => `<button class="row between small w-full" data-fill="${em}" style="padding:6px 0"><span>${l}</span><span class="muted">${em}</span></button>`).join('')}</div></div>
      </div></div></div>`;
    const mount = (root) => {
      let role = 'learner';
      R.$$('[data-r]', root).forEach((b) => b.addEventListener('click', () => { role = b.dataset.r; R.$$('[data-r]', root).forEach((x) => x.setAttribute('aria-pressed', x === b)); }));
      R.$('#gbtn', root).addEventListener('click', () => R.googleFlow({ role, next }));
      R.$$('[data-fill]', root).forEach((b) => b.addEventListener('click', () => { R.$('#se', root).value = b.dataset.fill; R.$('#sp', root).value = 'demo1234'; R.$('#sp', root).focus(); }));
      R.$('#sf', root).addEventListener('submit', (ev) => {
        ev.preventDefault(); const d = R.formData(ev.target);
        try { const u = R.api.login(d.email, d.password); R.toast(`Welcome back, ${u.name.split(' ')[0]}!`, 'check'); goAfterAuth(u, next); }
        catch (err) { R.toast(err.message, 'alert'); }
      });
    };
    return { html, mount, bare: true };
  };

  R.pages.register = ({ query }) => {
    const next = query.get('next') || '';
    let role = query.get('role') === 'teacher' ? 'teacher' : 'learner';
    const html = `<div class="auth">${artPanel('Plant the <em class="accent" style="color:var(--marigold)">roots</em> today.', 'Create a free account, book a free 30-minute placement class, and meet a teacher from home.')}
      <div class="auth-form"><div class="auth-box" data-reveal>
        <span class="eyebrow">Admission · Online registration</span><h1 class="h2 mt-1">Create your account</h1>
        <div class="seg block mt-3" role="group" aria-label="I am a"><button data-r="learner" aria-pressed="${role === 'learner'}">${I('users', 16)} Parent / Learner</button><button data-r="teacher" aria-pressed="${role === 'teacher'}">${I('cap', 16)} Teacher</button></div>
        <button class="btn google block lg mt-3" id="gbtn">${I('google', 20)} Sign up with Google</button>
        <div class="divider">or with email</div>
        <form id="rf" class="stack"></form>
        <p class="small muted center mt-2">Already have an account? <a class="link-arrow" href="#/signin">Sign in</a></p>
      </div></div></div>`;
    const mount = (root) => {
      const form = R.$('#rf', root);
      const langBoxes = (label) => `<div class="field"><span class="label">${label}</span><div class="grid g-3" style="gap:8px">${R.LANGUAGES.map((l) => `<label class="check-card" style="flex-direction:column;align-items:flex-start;gap:2px;padding:12px"><input type="checkbox" name="languages" value="${l.code}"><span class="${l.fontClass}" style="font-size:1.3rem">${l.native}</span><span class="tiny muted">${l.name}</span></label>`).join('')}</div></div>`;
      const render = () => {
        form.innerHTML = role === 'learner' ? `
          <div class="field"><span class="label">Who is learning?</span><div class="seg block" role="group"><button type="button" data-who="child" aria-pressed="true">${I('sprout', 16)} My child</button><button type="button" data-who="self" aria-pressed="false">${I('user', 16)} Myself</button></div><input type="hidden" name="learnerType" value="child"></div>
          <div class="form-grid" id="childFields"><div class="field"><label for="cn">Child’s first name</label><input class="input" id="cn" name="childName" placeholder="e.g. Aarav"></div><div class="field"><label for="ca">Age</label><input class="input" id="ca" name="childAge" type="number" min="4" max="18" placeholder="8"></div></div>
          ${langBoxes('Languages of interest')}
          <div class="field"><label for="rn">Your full name</label><input class="input" id="rn" name="name" required minlength="2" autocomplete="name"></div>
          <div class="form-grid"><div class="field"><label for="re">Email</label><input class="input" id="re" name="email" type="email" required autocomplete="email"></div><div class="field"><label for="rp">Password</label><input class="input" id="rp" name="password" type="password" required minlength="8" autocomplete="new-password" placeholder="8+ characters"></div></div>
          <div class="field"><label>Your time zone</label>${R.tzSelect(R.browserTz, 'name="tz"')}<span class="hint">Detected automatically — all class times will be shown in this zone.</span></div>
          <button class="btn hot block lg" type="submit">Create account ${I('arrow', 18, 'i-arrow')}</button>`
          : `
          ${langBoxes('Languages you teach')}
          <div class="field"><label for="rn">Full name</label><input class="input" id="rn" name="name" required minlength="2"></div>
          <div class="form-grid"><div class="field"><label for="re">Email</label><input class="input" id="re" name="email" type="email" required></div><div class="field"><label for="rp">Password</label><input class="input" id="rp" name="password" type="password" required minlength="8" placeholder="8+ characters"></div></div>
          <div class="field"><label>Your time zone</label>${R.tzSelect('Asia/Kolkata', 'name="tz"')}</div>
          <div class="card ivory small row">${I('meet', 22)} After sign-up, connect Google Calendar so every class gets a Meet link automatically.</div>
          <button class="btn hot block lg" type="submit">Apply as a teacher ${I('arrow', 18, 'i-arrow')}</button>`;
        R.$$('[data-who]', form).forEach((b) => b.addEventListener('click', () => {
          R.$$('[data-who]', form).forEach((x) => x.setAttribute('aria-pressed', x === b));
          form.learnerType.value = b.dataset.who; R.$('#childFields', form).hidden = b.dataset.who === 'self';
        }));
      };
      R.$$('[data-r]', root).forEach((b) => b.addEventListener('click', () => { role = b.dataset.r; R.$$('[data-r]', root).forEach((x) => x.setAttribute('aria-pressed', x === b)); render(); }));
      R.$('#gbtn', root).addEventListener('click', () => R.googleFlow({ role, next }));
      form.addEventListener('submit', (ev) => {
        ev.preventDefault(); const d = R.formData(form);
        if (role === 'teacher' && !d.languages.length) return R.toast('Choose at least one language you teach.', 'alert');
        try {
          const u = R.api.register({ ...d, role });
          R.confetti(40); R.toast('Account created — a welcome email is in your inbox.', 'check');
          goAfterAuth(u, next || `${R.dashHome(u)}?welcome=1`);
        } catch (err) { R.toast(err.message, 'alert'); }
      });
      render();
    };
    return { html, mount, bare: true };
  };
})(window.R);
