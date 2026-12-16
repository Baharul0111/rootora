/* Rootora — interactive learning tools: alphabet explorer (listen, picture, trace, match) and India tile map + capitals quiz.
   Vocabulary to be verified by the Academic Director before launch. */
(function (R) {
  'use strict';
  const e = (s) => (R.esc ? R.esc(s) : String(s ?? ''));
  const I = (n, s) => (R.icon ? R.icon(n, s) : '');
  const $ = (sel, el) => (el ? el.querySelector(sel) : null);
  const $$ = (sel, el) => (el ? [...el.querySelectorAll(sel)] : []);
  const toast = (m, i) => R.toast && R.toast(m, i);
  const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  R.AUDIO = R.AUDIO || {}; // { hi: { 'अ': 'audio/hi/a.mp3' }, ... } — teacher recordings, filled in later

  // item: [letter, roman, word, wordRoman, meaning, emoji]; word '' = letter only
  const mk = (rows) => rows.map(([ch, roman, word = '', wordRoman = '', meaning = '', emoji = '']) => ({ ch, roman, word, wordRoman, meaning, emoji }));

  R.ALPHABETS = {
    hi: {
      vowels: mk([
        ['अ', 'a', 'अनानास', 'anaanaas', 'pineapple', '🍍'], ['आ', 'aa', 'आम', 'aam', 'mango', '🥭'], ['इ', 'i', 'इमारत', 'imaarat', 'building', '🏢'],
        ['ई', 'ii', 'ईंट', 'iint', 'brick', '🧱'], ['उ', 'u', 'उल्लू', 'ullu', 'owl', '🦉'], ['ऊ', 'uu', 'ऊन', 'uun', 'wool', '🧶'],
        ['ऋ', 'ri', 'ऋषि', 'rishi', 'sage', '🧘'], ['ए', 'e', 'एक', 'ek', 'one', '1️⃣'], ['ऐ', 'ai', 'ऐनक', 'ainak', 'spectacles', '👓'],
        ['ओ', 'o', 'ओस', 'os', 'dew', '💧'], ['औ', 'au', 'औरत', 'aurat', 'woman', '👩'], ['अं', 'am', 'अंगूर', 'angoor', 'grapes', '🍇'], ['अः', 'ah'],
      ]),
      consonants: mk([
        ['क', 'ka', 'कमल', 'kamal', 'lotus', '🪷'], ['ख', 'kha', 'खरगोश', 'khargosh', 'rabbit', '🐇'], ['ग', 'ga', 'गाय', 'gaay', 'cow', '🐄'],
        ['घ', 'gha', 'घर', 'ghar', 'house', '🏠'], ['ङ', 'nga'], ['च', 'cha', 'चम्मच', 'chammach', 'spoon', '🥄'],
        ['छ', 'chha', 'छाता', 'chhaata', 'umbrella', '☂️'], ['ज', 'ja', 'जहाज़', 'jahaaz', 'ship', '🚢'], ['झ', 'jha', 'झंडा', 'jhanda', 'flag', '🚩'],
        ['ञ', 'nya'], ['ट', 'ta', 'टमाटर', 'tamaatar', 'tomato', '🍅'], ['ठ', 'tha', 'ठेला', 'thela', 'handcart', '🛒'],
        ['ड', 'da', 'डाकिया', 'daakiya', 'postman', '📮'], ['ढ', 'dha', 'ढोल', 'dhol', 'drum', '🥁'], ['ण', 'na'],
        ['त', 'ta', 'तितली', 'titli', 'butterfly', '🦋'], ['थ', 'tha', 'थाली', 'thaali', 'plate', '🍽️'], ['द', 'da', 'दरवाज़ा', 'darwaaza', 'door', '🚪'],
        ['ध', 'dha', 'धनुष', 'dhanush', 'bow', '🏹'], ['न', 'na', 'नल', 'nal', 'tap', '🚰'], ['प', 'pa', 'पतंग', 'patang', 'kite', '🪁'],
        ['फ', 'pha', 'फल', 'phal', 'fruit', '🍎'], ['ब', 'ba', 'बतख़', 'batakh', 'duck', '🦆'], ['भ', 'bha', 'भालू', 'bhaalu', 'bear', '🐻'],
        ['म', 'ma', 'मछली', 'machhli', 'fish', '🐟'], ['य', 'ya'], ['र', 'ra', 'रेल', 'rel', 'train', '🚆'],
        ['ल', 'la', 'लालटेन', 'laalten', 'lantern', '🏮'], ['व', 'va', 'वन', 'van', 'forest', '🌳'], ['श', 'sha', 'शेर', 'sher', 'lion', '🦁'],
        ['ष', 'sha'], ['स', 'sa', 'सेब', 'seb', 'apple', '🍏'], ['ह', 'ha', 'हाथी', 'haathi', 'elephant', '🐘'],
        ['क्ष', 'ksha'], ['त्र', 'tra', 'त्रिशूल', 'trishul', 'trident', '🔱'], ['ज्ञ', 'gya'],
      ]),
    },
    bn: {
      vowels: mk([
        ['অ', 'o', 'অজগর', 'ojogor', 'python', '🐍'], ['আ', 'a', 'আম', 'aam', 'mango', '🥭'], ['ই', 'i', 'ইঁদুর', 'indur', 'mouse', '🐭'],
        ['ঈ', 'ii', 'ঈগল', 'igol', 'eagle', '🦅'], ['উ', 'u', 'উট', 'ut', 'camel', '🐪'], ['ঊ', 'uu', 'ঊষা', 'usha', 'dawn', '🌅'],
        ['ঋ', 'ri', 'ঋষি', 'rishi', 'sage', '🧘'], ['এ', 'e', 'এক', 'ek', 'one', '1️⃣'], ['ঐ', 'oi'],
        ['ও', 'o', 'ওষুধ', 'oshudh', 'medicine', '💊'], ['ঔ', 'ou'],
      ]),
      consonants: mk([
        ['ক', 'ko', 'কলা', 'kola', 'banana', '🍌'], ['খ', 'kho', 'খরগোশ', 'khorgosh', 'rabbit', '🐇'], ['গ', 'go', 'গরু', 'goru', 'cow', '🐄'],
        ['ঘ', 'gho', 'ঘড়ি', 'ghori', 'clock', '⏰'], ['ঙ', 'ngo'], ['চ', 'cho', 'চশমা', 'choshma', 'spectacles', '👓'],
        ['ছ', 'chho', 'ছাতা', 'chhata', 'umbrella', '☂️'], ['জ', 'jo', 'জল', 'jol', 'water', '💧'], ['ঝ', 'jho', 'ঝুড়ি', 'jhuri', 'basket', '🧺'],
        ['ঞ', 'nyo'], ['ট', 'to', 'টমেটো', 'tometo', 'tomato', '🍅'], ['ঠ', 'tho', 'ঠাকুমা', 'thakuma', 'grandmother', '👵'],
        ['ড', 'do', 'ডিম', 'dim', 'egg', '🥚'], ['ঢ', 'dho', 'ঢাক', 'dhak', 'drum', '🥁'], ['ণ', 'no'],
        ['ত', 'to', 'তারা', 'tara', 'star', '⭐'], ['থ', 'tho', 'থালা', 'thala', 'plate', '🍽️'], ['দ', 'do', 'দাঁত', 'dat', 'tooth', '🦷'],
        ['ধ', 'dho', 'ধান', 'dhan', 'paddy', '🌾'], ['ন', 'no', 'নৌকা', 'nouka', 'boat', '⛵'], ['প', 'po', 'পাখি', 'pakhi', 'bird', '🐦'],
        ['ফ', 'pho', 'ফুল', 'phul', 'flower', '🌼'], ['ব', 'bo', 'বই', 'boi', 'book', '📖'], ['ভ', 'bho', 'ভালুক', 'bhaluk', 'bear', '🐻'],
        ['ম', 'mo', 'মাছ', 'machh', 'fish', '🐟'], ['য', 'jo'], ['র', 'ro', 'রুটি', 'ruti', 'flatbread', '🫓'],
        ['ল', 'lo', 'লেবু', 'lebu', 'lemon', '🍋'], ['শ', 'sho', 'শিয়াল', 'shiyal', 'fox', '🦊'], ['ষ', 'sho', 'ষাঁড়', 'shar', 'bull', '🐂'],
        ['স', 'sho', 'সাপ', 'shap', 'snake', '🐍'], ['হ', 'ho', 'হাতি', 'hati', 'elephant', '🐘'],
        ['ড়', 'ro'], ['ঢ়', 'rho'], ['য়', 'yo'], ['ৎ', 't'], ['ং', 'ng'], ['ঃ', 'h'], ['ঁ', '˜ (nasal)'],
      ]),
    },
    as: {
      vowels: mk([
        ['অ', 'o', 'অসম', 'oxom', 'Assam', '🗺️'], ['আ', 'a', 'আম', 'aam', 'mango', '🥭'], ['ই', 'i', 'ইন্দুৰ', 'indur', 'mouse', '🐭'],
        ['ঈ', 'i'], ['উ', 'u', 'উট', 'ut', 'camel', '🐪'], ['ঊ', 'u'], ['ঋ', 'ri'],
        ['এ', 'e', 'এক', 'ek', 'one', '1️⃣'], ['ঐ', 'oi'], ['ও', 'o'], ['ঔ', 'ou'],
      ]),
      consonants: mk([
        ['ক', 'ko', 'কল', 'kol', 'banana', '🍌'], ['খ', 'kho'], ['গ', 'go', 'গৰু', 'goru', 'cow', '🐄'],
        ['ঘ', 'gho', 'ঘৰ', 'ghor', 'house', '🏠'], ['ঙ', 'ngo'], ['চ', 'so', 'চৰাই', 'sorai', 'bird', '🐦'],
        ['ছ', 'so', 'ছাতি', 'sati', 'umbrella', '☂️'], ['জ', 'zo', 'জাহাজ', 'zahaz', 'ship', '🚢'], ['ঝ', 'zo'],
        ['ঞ', 'nyo'], ['ট', 'to', 'টুপী', 'tupi', 'cap', '🧢'], ['ঠ', 'tho'],
        ['ড', 'do'], ['ঢ', 'dho', 'ঢোল', 'dhol', 'drum', '🥁'], ['ণ', 'no'],
        ['ত', 'to', 'তৰা', 'tora', 'star', '⭐'], ['থ', 'tho'], ['দ', 'do', 'দাঁত', 'dat', 'tooth', '🦷'],
        ['ধ', 'dho', 'ধান', 'dhan', 'paddy', '🌾'], ['ন', 'no', 'নাও', 'nao', 'boat', '⛵'], ['প', 'po', 'পানী', 'pani', 'water', '💧'],
        ['ফ', 'pho', 'ফুল', 'phul', 'flower', '🌼'], ['ব', 'bo', 'বাঘ', 'bagh', 'tiger', '🐅'], ['ভ', 'bho', 'ভালুক', 'bhaluk', 'bear', '🐻'],
        ['ম', 'mo', 'মাছ', 'mas', 'fish', '🐟'], ['য', 'zo'], ['ৰ', 'ro', 'ৰজা', 'roza', 'king', '👑'],
        ['ল', 'lo'], ['ৱ', 'wo'], ['শ', 'xo', 'শিয়াল', 'xial', 'fox', '🦊'], ['ষ', 'xo'],
        ['স', 'xo', 'সাপ', 'xap', 'snake', '🐍'], ['হ', 'ho', 'হাতী', 'hati', 'elephant', '🐘'],
        ['ক্ষ', 'khyo'], ['ড়', 'ro'], ['ঢ়', 'rho'], ['য়', 'yo'], ['ৎ', 't'], ['ং', 'ng'], ['ঃ', 'h'], ['ঁ', '˜ (nasal)'],
      ]),
    },
  };

  const LANG = { hi: { name: 'Hindi', font: 'hi', family: "'Tiro Devanagari Hindi', serif", voice: 'hi' }, bn: { name: 'Bengali', font: 'bn', family: "'Tiro Bangla', serif", voice: 'bn' }, as: { name: 'Assamese', font: 'as', family: "'Tiro Bangla', serif", voice: null } };

  // ---------- audio ----------
  const findVoice = (prefix) => {
    if (!prefix || typeof speechSynthesis === 'undefined') return null;
    return speechSynthesis.getVoices().find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix)) || null;
  };
  function speak(code, text, ch, noteEl) {
    const url = R.AUDIO?.[code]?.[ch];
    const note = (m) => { if (noteEl) noteEl.textContent = m; };
    note('');
    if (url) { try { new Audio(url).play(); } catch { note('Audio could not play.'); } return; }
    if (code === 'as') { note('Teacher recording coming soon — Assamese audio is recorded by our native-speaking teachers.'); return; }
    const v = findVoice(LANG[code].voice);
    if (!v) { note(`Your device doesn’t have a ${LANG[code].name} voice installed. Teacher recordings are coming soon.`); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = v.lang; u.rate = 0.8;
    speechSynthesis.speak(u);
  }

  // ---------- tracing canvas ----------
  function setupTrace(canvas, ch, family) {
    if (!canvas || !canvas.getContext) return () => {};
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = () => { const w = canvas.clientWidth || 280; const h = canvas.clientHeight || 220; canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); return [w, h]; };
    const guide = () => {
      const [w, h] = size();
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(20,36,61,.10)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = `${Math.floor(h * 0.72)}px ${family}`; ctx.fillText(ch, w / 2, h / 2 + h * 0.04);
      ctx.strokeStyle = 'rgba(197,161,90,.45)'; ctx.setLineDash([6, 6]); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, h * 0.25); ctx.lineTo(w, h * 0.25); ctx.moveTo(0, h * 0.8); ctx.lineTo(w, h * 0.8); ctx.stroke(); ctx.setLineDash([]);
    };
    guide();
    if (document.fonts?.load) document.fonts.load(`40px ${family}`, ch).then(guide).catch(() => {});
    let drawing = false;
    const pt = (ev) => { const r = canvas.getBoundingClientRect(); return [ev.clientX - r.left, ev.clientY - r.top]; };
    canvas.addEventListener('pointerdown', (ev) => { drawing = true; canvas.setPointerCapture?.(ev.pointerId); const [x, y] = pt(ev); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 0.1, y + 0.1); ctx.strokeStyle = '#B9674B'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); ev.preventDefault(); });
    canvas.addEventListener('pointermove', (ev) => { if (!drawing) return; const [x, y] = pt(ev); ctx.lineTo(x, y); ctx.stroke(); ev.preventDefault(); });
    const end = () => { drawing = false; };
    canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', end); canvas.addEventListener('pointerleave', end);
    return guide;
  }

  // ---------- alphabet explorer ----------
  R.alphabetExplorer = (code) => {
    const A = R.ALPHABETS[code]; const L = LANG[code];
    if (!A || !L) return { html: '', mount() {} };
    const tiles = (list) => list.map((it, i) => `<button type="button" class="lt-tile ${L.font}" data-i="${i}" aria-label="Letter ${e(it.roman)}${it.word ? `, as in ${e(it.meaning)}` : ''}">${e(it.ch)}<small>${e(it.roman)}</small></button>`).join('');
    const html = `<div class="lt-explorer" data-code="${code}">
      <div class="lt-tabs" role="tablist" aria-label="${L.name} alphabet">
        <button type="button" role="tab" class="lt-tab on" data-tab="vowels" aria-selected="true">Vowels <span>${A.vowels.length}</span></button>
        <button type="button" role="tab" class="lt-tab" data-tab="consonants" aria-selected="false">Consonants <span>${A.consonants.length}</span></button>
        <button type="button" role="tab" class="lt-tab" data-tab="match" aria-selected="false">${I('target', 14)} Picture match</button>
      </div>
      <div class="lt-body">
        <div class="lt-grid" data-pane="letters">${tiles(A.vowels)}</div>
        <div class="lt-match" data-pane="match" hidden></div>
        <div class="lt-detail" aria-live="polite"><p class="muted small">Tap a letter to hear it, see a picture word and practise writing it.</p></div>
      </div>
    </div>`;

    const mount = (root) => {
      const box = root && (root.matches?.('.lt-explorer') ? root : $(`.lt-explorer[data-code="${code}"]`, root));
      if (!box) return;
      const grid = $('.lt-grid', box), detail = $('.lt-detail', box), match = $('.lt-match', box);
      if (!grid || !detail || !match) return;
      let tab = 'vowels';
      if (typeof speechSynthesis !== 'undefined' && speechSynthesis.onvoiceschanged === null) speechSynthesis.onvoiceschanged = () => {};

      const show = (it) => {
        detail.innerHTML = `<div class="lt-card">
          <div class="lt-big ${L.font}">${e(it.ch)}</div>
          <div class="h4">“${e(it.roman)}”</div>
          ${it.word ? `<div class="lt-word"><span class="lt-emoji" aria-hidden="true">${it.emoji}</span><div><div class="${L.font} lt-w">${e(it.word)}</div><div class="small muted">${e(it.wordRoman)} · ${e(it.meaning)}</div></div></div>` : ''}
          <div class="row wrap mt-1"><button type="button" class="btn sm accent lt-listen">${I('headphones', 16)} Listen</button>${it.word ? `<button type="button" class="btn sm lt-listen-word">${I('play', 14)} Say the word</button>` : ''}</div>
          <p class="tiny muted lt-note" role="status"></p>
        </div>
        <div class="lt-trace"><div class="row between"><span class="label">Trace the letter</span><button type="button" class="btn xs lt-clear">${I('refresh', 12)} Clear</button></div>
          <canvas class="lt-canvas" aria-label="Tracing area for ${e(it.roman)}"></canvas></div>`;
        const note = $('.lt-note', detail);
        $('.lt-listen', detail)?.addEventListener('click', () => speak(code, it.ch, it.ch, note));
        $('.lt-listen-word', detail)?.addEventListener('click', () => speak(code, it.word, it.word, note));
        const redraw = setupTrace($('.lt-canvas', detail), it.ch, L.family);
        $('.lt-clear', detail)?.addEventListener('click', redraw);
      };

      grid.addEventListener('click', (ev) => {
        const b = ev.target.closest('.lt-tile'); if (!b) return;
        $$('.lt-tile', grid).forEach((t) => t.classList.toggle('on', t === b));
        show(A[tab][+b.dataset.i]);
      });

      // picture match
      const pool = [...A.vowels, ...A.consonants].filter((x) => x.word);
      let score = 0, streak = 0, badge = false;
      const round = () => {
        if (pool.length < 4) { match.innerHTML = '<p class="muted">More picture words coming soon.</p>'; return; }
        const opts = shuffle(pool).slice(0, 4); const ans = opts[Math.floor(Math.random() * 4)];
        match.innerHTML = `<div class="lt-q"><span class="lt-emoji big" aria-hidden="true">${ans.emoji}</span><div><div class="h4">Which letter starts “${e(ans.meaning)}”?</div><div class="small muted">Score ${score} · streak ${streak}</div></div></div>
          <div class="lt-opts">${opts.map((o) => `<button type="button" class="lt-opt ${L.font}" data-ch="${e(o.ch)}">${e(o.ch)}</button>`).join('')}</div><p class="small lt-fb" role="status"></p>`;
        $$('.lt-opt', match).forEach((b) => b.addEventListener('click', () => {
          const ok = b.dataset.ch === ans.ch; const fb = $('.lt-fb', match);
          $$('.lt-opt', match).forEach((x) => { x.disabled = true; if (x.dataset.ch === ans.ch) x.classList.add('ok'); });
          if (ok) { score++; streak++; fb.innerHTML = `Yes! <span class="${L.font}">${e(ans.word)}</span> (${e(ans.wordRoman)}) starts with <span class="${L.font}">${e(ans.ch)}</span>.`; }
          else { streak = 0; b.classList.add('no'); fb.innerHTML = `Not quite — <span class="${L.font}">${e(ans.word)}</span> starts with <span class="${L.font}">${e(ans.ch)}</span>.`; }
          if (score === 5 && !badge) { badge = true; toast(`Badge earned: ${L.name} Picture Explorer!`, 'award'); }
          setTimeout(round, ok ? 1100 : 1800);
        }));
      };

      $$('.lt-tab', box).forEach((t) => t.addEventListener('click', () => {
        tab = t.dataset.tab;
        $$('.lt-tab', box).forEach((x) => { const on = x === t; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); });
        const isMatch = tab === 'match';
        grid.hidden = isMatch; detail.hidden = isMatch; match.hidden = !isMatch;
        if (isMatch) round();
        else { grid.innerHTML = tiles(A[tab]); detail.innerHTML = '<p class="muted small">Tap a letter to hear it, see a picture word and practise writing it.</p>'; }
      }));
    };
    return { html, mount };
  };

  // ---------- India ----------
  // [id, name, type, capital, region, languages, feature, col, row] — approximate tile cartogram, not a boundary map
  R.INDIA = [
    ['JK', 'Jammu and Kashmir', 'UT', 'Srinagar (summer) · Jammu (winter)', 'North', 'Kashmiri, Dogri, Urdu, Hindi', 'Famous for Dal Lake and its colourful shikara boats.', 2, 0],
    ['LA', 'Ladakh', 'UT', 'Leh', 'North', 'Ladakhi, Hindi', 'A cold, high mountain desert with the blue Pangong Lake.', 3, 0],
    ['PB', 'Punjab', 'State', 'Chandigarh', 'North', 'Punjabi', 'Home of the Golden Temple in Amritsar and lively bhangra dance.', 2, 1],
    ['HP', 'Himachal Pradesh', 'State', 'Shimla', 'North', 'Hindi, Pahari', 'Snowy Himalayan mountains and apple orchards.', 3, 1],
    ['CH', 'Chandigarh', 'UT', 'Chandigarh', 'North', 'Hindi, Punjabi, English', 'A planned city with the famous Rock Garden.', 1, 2],
    ['HR', 'Haryana', 'State', 'Chandigarh', 'North', 'Hindi, Haryanvi', 'Kurukshetra here is linked to the story of the Bhagavad Gita.', 2, 2],
    ['UK', 'Uttarakhand', 'State', 'Dehradun', 'North', 'Hindi, Garhwali, Kumaoni', 'The river Ganga begins at the Gangotri glacier here.', 3, 2],
    ['SK', 'Sikkim', 'State', 'Gangtok', 'North-East', 'Nepali, Bhutia, Lepcha', 'Kangchenjunga, India’s highest mountain, rises over Sikkim.', 5, 2],
    ['AR', 'Arunachal Pradesh', 'State', 'Itanagar', 'North-East', 'English, Nyishi, Adi and many more', 'India’s first sunrise is seen here — the “land of the dawn-lit mountains”.', 7, 2],
    ['RJ', 'Rajasthan', 'State', 'Jaipur', 'West', 'Hindi, Rajasthani', 'The Thar Desert, camels and grand hill forts.', 1, 3],
    ['DL', 'Delhi', 'UT', 'New Delhi', 'North', 'Hindi, English, Punjabi, Urdu', 'India’s capital, with the Red Fort and India Gate.', 2, 3],
    ['UP', 'Uttar Pradesh', 'State', 'Lucknow', 'North', 'Hindi, Urdu', 'Home of the Taj Mahal in Agra.', 3, 3],
    ['BR', 'Bihar', 'State', 'Patna', 'East', 'Hindi, Maithili, Bhojpuri', 'Ancient Nalanda was one of the world’s first great universities.', 4, 3],
    ['WB', 'West Bengal', 'State', 'Kolkata', 'East', 'Bengali', 'Durga Puja and the Royal Bengal tigers of the Sundarbans.', 5, 3],
    ['AS', 'Assam', 'State', 'Dispur', 'North-East', 'Assamese, Bodo', 'One-horned rhinos in Kaziranga, tea gardens and Bihu.', 6, 3],
    ['NL', 'Nagaland', 'State', 'Kohima', 'North-East', 'English, Nagamese, Naga languages', 'Celebrates the colourful Hornbill Festival every December.', 7, 3],
    ['GJ', 'Gujarat', 'State', 'Gandhinagar', 'West', 'Gujarati', 'The only wild home of Asiatic lions, in Gir forest.', 1, 4],
    ['MP', 'Madhya Pradesh', 'State', 'Bhopal', 'Central', 'Hindi', 'The “heart of India”, with tigers in Kanha National Park.', 2, 4],
    ['CG', 'Chhattisgarh', 'State', 'Raipur', 'Central', 'Hindi, Chhattisgarhi', 'The wide Chitrakote waterfall on the Indravati river.', 3, 4],
    ['JH', 'Jharkhand', 'State', 'Ranchi', 'East', 'Hindi, Santali', 'Forests, waterfalls and rich mineral resources.', 4, 4],
    ['MG', 'Meghalaya', 'State', 'Shillong', 'North-East', 'Khasi, Garo, English', 'One of the rainiest places on Earth, with living root bridges.', 6, 4],
    ['MN', 'Manipur', 'State', 'Imphal', 'North-East', 'Meitei (Manipuri)', 'Loktak Lake has floating islands called phumdis.', 7, 4],
    ['DD', 'Dadra and Nagar Haveli and Daman and Diu', 'UT', 'Daman', 'West', 'Gujarati, Hindi', 'Seaside towns with old Portuguese-era forts.', 0, 5],
    ['MH', 'Maharashtra', 'State', 'Mumbai', 'West', 'Marathi', 'Ajanta and Ellora caves, and Ganesh Chaturthi celebrations.', 1, 5],
    ['TG', 'Telangana', 'State', 'Hyderabad', 'South', 'Telugu, Urdu', 'The Charminar is the symbol of Hyderabad.', 2, 5],
    ['OD', 'Odisha', 'State', 'Bhubaneswar', 'East', 'Odia', 'The Konark Sun Temple and the Rath Yatra in Puri.', 4, 5],
    ['TR', 'Tripura', 'State', 'Agartala', 'North-East', 'Bengali, Kokborok', 'The white Ujjayanta Palace stands in Agartala.', 6, 5],
    ['MZ', 'Mizoram', 'State', 'Aizawl', 'North-East', 'Mizo', 'Known for Cheraw, the bamboo dance.', 7, 5],
    ['GA', 'Goa', 'State', 'Panaji', 'West', 'Konkani', 'India’s smallest state by area, famous for its beaches.', 0, 6],
    ['KA', 'Karnataka', 'State', 'Bengaluru', 'South', 'Kannada', 'The Mysuru Dasara festival and the ruins of Hampi.', 1, 6],
    ['AP', 'Andhra Pradesh', 'State', 'Amaravati', 'South', 'Telugu', 'Birthplace of Kuchipudi dance.', 2, 6],
    ['LD', 'Lakshadweep', 'UT', 'Kavaratti', 'Islands', 'Malayalam', 'Tiny coral islands in the Arabian Sea.', 0, 7],
    ['KL', 'Kerala', 'State', 'Thiruvananthapuram', 'South', 'Malayalam', 'Backwater boat rides, Onam and Kathakali dance.', 1, 7],
    ['TN', 'Tamil Nadu', 'State', 'Chennai', 'South', 'Tamil', 'Bharatanatyam dance and the Meenakshi Temple in Madurai.', 2, 7],
    ['PY', 'Puducherry', 'UT', 'Puducherry', 'South', 'Tamil, Telugu, Malayalam, English', 'Seaside streets with French-style buildings.', 3, 7],
    ['AN', 'Andaman and Nicobar Islands', 'UT', 'Sri Vijaya Puram (formerly Port Blair)', 'Islands', 'Hindi, Bengali, English', 'Coral reefs and the historic Cellular Jail.', 5, 7],
  ].map(([id, name, type, capital, region, languages, feature, col, row]) => ({ id, name, type, capital, region, languages, feature, col, row }));

  const REGIONS = ['North', 'North-East', 'East', 'Central', 'West', 'South', 'Islands'];
  const rkey = (r) => r.toLowerCase().replace(/[^a-z]/g, '');

  R.indiaMap = () => {
    const cols = Math.max(...R.INDIA.map((s) => s.col)) + 1, rows = Math.max(...R.INDIA.map((s) => s.row)) + 1;
    const html = `<div class="lt-india">
      <div class="lt-tabs" role="tablist" aria-label="India activities">
        <button type="button" role="tab" class="lt-tab on" data-mode="explore" aria-selected="true">${I('pin', 14)} Explore the map</button>
        <button type="button" role="tab" class="lt-tab" data-mode="quiz" aria-selected="false">${I('target', 14)} States & capitals quiz</button>
      </div>
      <div class="lt-india-body">
        <div>
          <div class="lt-map" style="--cols:${cols};--rows:${rows}" role="group" aria-label="Tile map of India's 28 states and 8 Union Territories">
            ${R.INDIA.map((s) => `<button type="button" class="lt-st r-${rkey(s.region)}${s.type === 'UT' ? ' ut' : ''}" style="grid-column:${s.col + 1};grid-row:${s.row + 1}" data-id="${s.id}" aria-label="${e(s.name)} (${s.type === 'UT' ? 'Union Territory' : 'State'})" title="${e(s.name)}">${s.id}</button>`).join('')}
          </div>
          <div class="lt-legend">${REGIONS.map((r) => `<span><i class="r-${rkey(r)}"></i>${r}</span>`).join('')}<span><i class="ut"></i>Union Territory</span></div>
          <p class="tiny muted mt-1">Simplified tile map — each square is one state or UT, placed roughly where it is. Not to scale.</p>
        </div>
        <div class="lt-side" aria-live="polite"></div>
      </div>
    </div>`;

    const mount = (root) => {
      const box = root && (root.matches?.('.lt-india') ? root : $('.lt-india', root));
      if (!box) return;
      const side = $('.lt-side', box), map = $('.lt-map', box);
      if (!side || !map) return;
      let mode = 'explore';
      const intro = () => { side.innerHTML = `<div class="lt-card"><div class="h4">28 States · 8 Union Territories</div><p class="small muted mt-1">Tap any square to learn its name, capital, language and something special about it.</p></div>`; };
      const info = (s) => {
        side.innerHTML = `<div class="lt-card lt-info">
          <span class="tag dot lt-reg r-${rkey(s.region)}">${s.type === 'UT' ? 'Union Territory' : 'State'} · ${s.region}</span>
          <div class="h3 mt-1">${e(s.name)}</div>
          <dl><dt>Capital</dt><dd>${e(s.capital)}</dd><dt>Language${s.languages.includes(',') ? 's' : ''}</dt><dd>${e(s.languages)}</dd></dl>
          <p class="small">${I('sparkle', 14)} ${e(s.feature)}</p></div>`;
      };
      let score = 0, streak = 0, badge = false;
      const states = R.INDIA.filter((s) => s.type === 'State');
      const quiz = () => {
        const ans = states[Math.floor(Math.random() * states.length)];
        const caps = [...new Set(states.map((s) => s.capital))].filter((c) => c !== ans.capital);
        const opts = shuffle([ans.capital, ...shuffle(caps).slice(0, 3)]);
        $$('.lt-st', map).forEach((b) => b.classList.toggle('on', b.dataset.id === ans.id));
        side.innerHTML = `<div class="lt-card"><div class="label muted">Score ${score} · streak ${streak}</div><div class="h4 mt-1">What is the capital of ${e(ans.name)}?</div>
          <div class="lt-opts col">${opts.map((o) => `<button type="button" class="lt-opt txt" data-v="${e(o)}">${e(o)}</button>`).join('')}</div><p class="small lt-fb" role="status"></p></div>`;
        $$('.lt-opt', side).forEach((b) => b.addEventListener('click', () => {
          const ok = b.dataset.v === ans.capital; const fb = $('.lt-fb', side);
          $$('.lt-opt', side).forEach((x) => { x.disabled = true; if (x.dataset.v === ans.capital) x.classList.add('ok'); });
          if (ok) { score++; streak++; fb.textContent = `Correct! ${ans.feature}`; } else { streak = 0; b.classList.add('no'); fb.textContent = `The capital of ${ans.name} is ${ans.capital}.`; }
          if (streak === 5 && !badge) { badge = true; toast('Badge earned: Capital Champion!', 'award'); }
          setTimeout(quiz, ok ? 1600 : 2400);
        }));
      };
      map.addEventListener('click', (ev) => {
        const b = ev.target.closest('.lt-st'); if (!b || mode !== 'explore') return;
        $$('.lt-st', map).forEach((x) => x.classList.toggle('on', x === b));
        info(R.INDIA.find((s) => s.id === b.dataset.id));
      });
      $$('.lt-tab', box).forEach((t) => t.addEventListener('click', () => {
        mode = t.dataset.mode;
        $$('.lt-tab', box).forEach((x) => { const on = x === t; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); });
        map.classList.toggle('quiz', mode === 'quiz');
        $$('.lt-st', map).forEach((x) => x.classList.remove('on'));
        if (mode === 'quiz') quiz(); else intro();
      }));
      intro();
    };
    return { html, mount };
  };
})(window.R = window.R || {});
