// Orvix Santa Tracker: North Pole extras. Original art and words; no trackers, cookies or analytics.
// Part 1: clickable village (Post Office, Reindeer Barn, Sleigh Hangar), city search, phone map bar,
// Back-to-live pill, takeoff reveal. Part 2 (below): advent calendar, game, certificate, elf names, share card.
(() => {
  const API = window.SantaAPI;
  const LANG = window.SANTA_LANG === 'es' ? 'es' : 'en';
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const T = {
    en: {
      village: 'Visit the North Pole village', villageTitle: 'Welcome to the North Pole!', villageSub: 'Pick a door to peek inside.',
      post: 'Post Office', postSub: 'Write a letter to Santa', barn: 'Reindeer Barn', barnSub: 'Meet the team', hangar: 'Sleigh Hangar', hangarSub: 'Flight status',
      back: '← Back to the village', close: 'Close', write: '✉ Write to Santa',
      barnTitle: 'The Reindeer Barn', barnIntro: 'Eight reindeer pull the sleigh on Christmas Eve. Here is the team:',
      snack: 'Favorite snack', job: 'Sleigh job',
      hangarTitle: 'The Sleigh Hangar', loading: 'Loading presents', launched: 'Santa has launched!', home: 'Santa is home, resting',
      takeoffIn: (d) => `Takeoff in ${d}`, loadedPct: (p) => `${p}% of the sleigh is packed`, packStarts: 'The elves start packing the sleigh on December 1.',
      overNow: (c) => `Now near ${c}`, delivered: (n, all) => `${n.toLocaleString()} of ${all.toLocaleString()} stops delivered`,
      homeSub: 'Every stop delivered. Merry Christmas!', followBtn: 'Follow Santa', practiceNote: 'Practice flight time',
      findCity: 'Find your city', cityPh: 'Type a city, like Orlando or Madrid', noCity: 'No stop by that name. Try a bigger city nearby.',
      arrives: 'Santa arrives', jump: 'Jump there', showMap: 'Show on map', yourTime: 'Times are in your time zone.',
      practiceMode: 'Practice flight', backLive: 'Back to live', lastDel: 'Last delivery', nextStop: 'Next stop', awaiting: 'Awaiting takeoff',
      revealSub: 'The hangar doors are open. Follow the sleigh!',
    },
    es: {
      village: 'Visita la aldea del Polo Norte', villageTitle: '¡Bienvenidos al Polo Norte!', villageSub: 'Elige una puerta para asomarte.',
      post: 'Correo', postSub: 'Escríbele a Santa', barn: 'Establo de renos', barnSub: 'Conoce al equipo', hangar: 'Hangar del trineo', hangarSub: 'Estado del vuelo',
      back: '← Volver a la aldea', close: 'Cerrar', write: '✉ Escríbele a Santa',
      barnTitle: 'El establo de renos', barnIntro: 'Ocho renos tiran del trineo en Nochebuena. Este es el equipo:',
      snack: 'Merienda favorita', job: 'Trabajo en el trineo',
      hangarTitle: 'El hangar del trineo', loading: 'Cargando regalos', launched: '¡Santa ha despegado!', home: 'Santa está en casa, descansando',
      takeoffIn: (d) => `Despegue en ${d}`, loadedPct: (p) => `${p}% del trineo está listo`, packStarts: 'Los duendes empiezan a cargar el trineo el 1 de diciembre.',
      overNow: (c) => `Ahora cerca de ${c}`, delivered: (n, all) => `${n.toLocaleString('es')} de ${all.toLocaleString('es')} paradas entregadas`,
      homeSub: '¡Todas las paradas entregadas. Feliz Navidad!', followBtn: 'Seguir a Santa', practiceNote: 'Hora del vuelo de práctica',
      findCity: 'Busca tu ciudad', cityPh: 'Escribe una ciudad, como Orlando o Madrid', noCity: 'No hay parada con ese nombre. Prueba una ciudad grande cercana.',
      arrives: 'Santa llega', jump: 'Ir allí', showMap: 'Ver en el mapa', yourTime: 'Horas en tu zona horaria.',
      practiceMode: 'Vuelo de práctica', backLive: 'Volver al vivo', lastDel: 'Última entrega', nextStop: 'Próxima parada', awaiting: 'Esperando el despegue',
      revealSub: 'Las puertas del hangar están abiertas. ¡Sigue al trineo!',
    },
  }[LANG];
  const REINDEER = {
    en: [
      ['Dasher', '💨', 'The speedster. Always first out of the barn and sets the pace for the whole team.', 'Frosty oat bars', 'Front left, pace setter'],
      ['Dancer', '💃', 'Lands so softly on rooftops that nobody inside wakes up. Twirls in falling snow.', 'Apple slices', 'Front right, smooth landings'],
      ['Prancer', '✨', 'Polishes her hooves every morning and trots like it is a parade.', 'Carrot coins', 'Second row, keeps everyone cheerful'],
      ['Vixen', '🧭', 'The clever navigator. Reads the stars and finds the quickest way around storms.', 'Crunchy lichen (real reindeer love it!)', 'Second row, map reader'],
      ['Comet', '☄️', 'Leaves a sparkly trail and spots city lights from far away.', 'Peppermint hay', 'Third row, lookout'],
      ['Cupid', '💗', 'The friendliest reindeer. Nuzzles every elf good morning.', 'Sugar snap peas', 'Third row, team spirit'],
      ['Donner', '💪', 'The strongest of all. Pulls extra hard when the toy sack is heaviest.', 'Warm barley mash', 'Back row, heavy lifting'],
      ['Blitzen', '⚡', 'Lightning-quick reflexes for windy nights and tricky chimneys.', 'Frozen blueberries', 'Back row, quick turns'],
    ],
    es: [
      ['Dasher', '💨', 'El veloz. Siempre el primero en salir del establo y marca el ritmo del equipo.', 'Barritas de avena heladas', 'Adelante a la izquierda, marca el paso'],
      ['Dancer', '💃', 'Aterriza tan suave en los techos que nadie se despierta. Baila en la nieve.', 'Rodajas de manzana', 'Adelante a la derecha, aterrizajes suaves'],
      ['Prancer', '✨', 'Pule sus pezuñas cada mañana y trota como si fuera un desfile.', 'Monedas de zanahoria', 'Segunda fila, mantiene a todos alegres'],
      ['Vixen', '🧭', 'La navegante astuta. Lee las estrellas y encuentra el camino más rápido.', 'Liquen crujiente (¡a los renos de verdad les encanta!)', 'Segunda fila, lee los mapas'],
      ['Comet', '☄️', 'Deja una estela brillante y ve las luces de las ciudades desde lejos.', 'Heno de menta', 'Tercera fila, vigía'],
      ['Cupid', '💗', 'El reno más cariñoso. Da los buenos días a cada duende.', 'Guisantes dulces', 'Tercera fila, espíritu de equipo'],
      ['Donner', '💪', 'El más fuerte. Tira con más ganas cuando el saco pesa mucho.', 'Puré tibio de cebada', 'Última fila, fuerza'],
      ['Blitzen', '⚡', 'Reflejos de rayo para noches de viento y chimeneas difíciles.', 'Arándanos congelados', 'Última fila, giros rápidos'],
    ],
  }[LANG];
  const fmtDur = (ms) => {
    ms = Math.max(0, ms); const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
    return d ? `${d}d ${h}h ${m}m` : h ? `${h}h ${m}m` : `${m}m ${String(s).padStart(2, '0')}s`;
  };
  const when = (ms) => new Date(ms).toLocaleString(LANG === 'es' ? 'es' : [], { weekday: 'short', hour: 'numeric', minute: '2-digit' });

  // ---------- Shared dialog ----------
  const dlg = el('dialog', 'np-dlg');
  dlg.setAttribute('aria-label', 'North Pole');
  const body = el('div', 'np-body');
  const x = el('button', 'np-x', '✕'); x.type = 'button'; x.setAttribute('aria-label', T.close); x.onclick = () => dlg.close();
  dlg.append(x, body); document.body.appendChild(dlg);
  let onClose = null;
  dlg.addEventListener('close', () => { if (onClose) { const f = onClose; onClose = null; f(); } dlg.classList.remove('wide', 'village-dlg'); });
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  function openDlg(html, { wide = false, cls = '', label = 'North Pole', close = null } = {}) {
    if (onClose) { const f = onClose; onClose = null; f(); }
    body.innerHTML = html; dlg.classList.toggle('wide', wide); if (cls) dlg.classList.add(cls);
    dlg.setAttribute('aria-label', label); onClose = close;
    if (!dlg.open) dlg.showModal();
    body.scrollTop = 0;
    return body;
  }
  window.OrvixFun = { openDlg, dlg, T, LANG, fmtDur, when, esc, el };

  if (!API) return; // the rest needs the tracker page

  const STOPS = API.stops(), DEP = API.dep(), ARR = API.arr(), NST = STOPS.length;
  const box = document.querySelector('#flight-map .mapbox');

  // ---------- 1. Clickable village ----------
  function villageHtml() {
    const door = (k, icon, t, s) => `<button type="button" class="vdoor" data-door="${k}"><span class="vdoor-sign">${icon} ${t}</span><span class="vdoor-wood"><i></i></span><span class="vdoor-sub">${s}</span></button>`;
    return `<div class="vscene"><div class="vsky" aria-hidden="true"></div><img src="/santa-village.webp" alt="" class="vhouse"><div class="vsnow" aria-hidden="true"></div></div>
      <h3 class="vtitle">${T.villageTitle}</h3><p class="vsub">${T.villageSub}</p>
      <div class="vdoors">${door('post', '📮', T.post, T.postSub)}${door('barn', '🦌', T.barn, T.barnSub)}${door('hangar', '🛷', T.hangar, T.hangarSub)}</div>`;
  }
  function openVillage() {
    const b = openDlg(villageHtml(), { wide: true, cls: 'village-dlg', label: T.villageTitle });
    b.querySelectorAll('.vdoor').forEach((d) => d.addEventListener('click', () => {
      const k = d.dataset.door;
      const go = () => (k === 'post' ? (location.href = '/mail/') : k === 'barn' ? openBarn() : openHangar());
      if (reduce.matches) return go();
      d.classList.add('opening'); setTimeout(go, 420);
    }));
    b.querySelector('.vdoor')?.focus();
  }
  const backBtn = `<button type="button" class="np-btn np-ghost np-back">${T.back}</button>`;
  function wireBack(b) { b.querySelector('.np-back')?.addEventListener('click', openVillage); }
  function openBarn() {
    const cards = REINDEER.map(([n, i, bio, snack, job]) => `<li class="deer"><span class="deer-i" aria-hidden="true">${i}</span><div><b>${n}</b><p>${bio}</p><small><b>${T.snack}:</b> ${snack}<br><b>${T.job}:</b> ${job}</small></div></li>`).join('');
    const b = openDlg(`${backBtn}<h3>${T.barnTitle}</h3><p>${T.barnIntro}</p><ul class="deer-list">${cards}</ul>`, { wide: true, label: T.barnTitle });
    wireBack(b);
  }
  let hangarTimer = null;
  function hangarState() {
    const t = API.now();
    if (t < DEP) {
      const start = new Date(new Date(DEP).getFullYear(), 11, 1).getTime();
      const pct = Math.max(1, Math.min(99, Math.round(100 * (t - start) / (DEP - start))));
      return { k: 'loading', title: T.loading, line: T.takeoffIn(fmtDur(DEP - t)), sub: t < start ? T.packStarts : T.loadedPct(pct), pct: t < start ? 0 : pct };
    }
    if (t < ARR) {
      const w = API.where(t), n = API.done(t);
      const near = STOPS[Math.min(NST - 1, Math.max(0, n - 1))];
      return { k: 'flying', title: T.launched, line: T.overNow(near.city), sub: T.delivered(n, NST), pct: Math.round(100 * n / NST) };
    }
    return { k: 'home', title: T.home, line: T.homeSub, sub: T.delivered(NST, NST), pct: 100 };
  }
  function openHangar() {
    const b = openDlg(`${backBtn}<h3>${T.hangarTitle}</h3>
      <div class="hangar"><div class="hangar-art" aria-hidden="true"><span class="hd l"></span><span class="hd r"></span><span class="hangar-sleigh">🛷</span></div>
      <div class="hangar-status" aria-live="polite"><span class="np-kicker" id="hgPractice" hidden>${T.practiceNote}</span><div class="np-big" id="hgTitle"></div><p id="hgLine"></p>
      <div class="hg-bar"><i id="hgBar"></i></div><p class="np-note" id="hgSub"></p></div></div>
      <div class="np-row"><button type="button" class="np-btn np-gold" id="hgFollow">${T.followBtn}</button></div>`, { wide: true, label: T.hangarTitle, close: () => clearInterval(hangarTimer) });
    wireBack(b);
    const tick = () => {
      const s = hangarState();
      $('hgTitle').textContent = s.title; $('hgLine').textContent = s.line; $('hgSub').textContent = s.sub;
      $('hgBar').style.width = s.pct + '%'; $('hgPractice').hidden = !API.inPractice();
      b.querySelector('.hangar').dataset.state = s.k;
    };
    tick(); clearInterval(hangarTimer); hangarTimer = setInterval(tick, 1000);
    $('hgFollow').onclick = () => { dlg.close(); API.follow(); $('flight-map').scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'center' }); };
  }
  // A real button laid over the village wherever it is drawn (globe or flat map), so mouse, touch and keyboard all work.
  const vbtn = el('button', 'village-hit'); vbtn.type = 'button'; vbtn.setAttribute('aria-label', T.village); vbtn.title = T.village;
  vbtn.addEventListener('click', openVillage);
  const hold = () => API.hold && API.hold(6000); // stop the globe spin while someone aims at the village
  vbtn.addEventListener('pointerenter', hold); vbtn.addEventListener('pointermove', hold); vbtn.addEventListener('focus', hold);
  box?.appendChild(vbtn);
  function flatVillage() {
    const v = $('village'); if (!v || getComputedStyle(v).display === 'none' || box.classList.contains('globe-on')) return null;
    const r = v.getBoundingClientRect(), b = box.getBoundingClientRect();
    return r.width ? { x: r.left - b.left, y: r.top - b.top, w: r.width, h: r.height } : null;
  }
  function placeVillage() {
    if (!box) return;
    let r = API.globeVillage ? API.globeVillage() : undefined;
    if (r === undefined) r = flatVillage();
    if (!r || r.w < 6) { vbtn.hidden = true; return; }
    const pad = Math.max(0, (44 - Math.min(r.w, r.h)) / 2); // at least 44px to tap
    vbtn.hidden = false;
    Object.assign(vbtn.style, { left: `${r.x - pad}px`, top: `${r.y - pad}px`, width: `${r.w + 2 * pad}px`, height: `${r.h + 2 * pad}px` });
  }

  // ---------- 2. City search ----------
  const NAMES = STOPS.map((s) => norm(s.name));
  const COUNTRY = STOPS.map((s) => norm(s.country || ''));
  const search = el('div', 'np-city', `<label for="npCity">${T.findCity}</label>
    <div class="np-city-box"><input id="npCity" type="search" autocomplete="off" spellcheck="false" placeholder="${T.cityPh}" role="combobox" aria-expanded="false" aria-controls="npCityList" aria-autocomplete="list">
    <ul id="npCityList" role="listbox" hidden></ul></div><p class="np-city-note">${T.yourTime}</p>`);
  const log = document.querySelector('.delivery-log');
  if (log) log.after(search);
  const jc = document.querySelector('.jump-control');
  if (jc) { jc.querySelector('label')?.setAttribute('hidden', ''); jc.querySelector('select')?.setAttribute('hidden', ''); }
  const input = search.querySelector('input'), list = search.querySelector('ul');
  let hits = [], active = -1;
  function find(q) {
    const n = norm(q.trim()); if (n.length < 2) return [];
    const [city, ctry] = n.split(',').map((s) => s.trim());
    const out = [];
    for (let i = 0; i < NST; i++) {
      const nm = NAMES[i];
      const score = nm === city ? 3 : nm.startsWith(city) ? 2 : nm.includes(city) ? 1 : 0;
      if (!score || (ctry && !COUNTRY[i].startsWith(ctry))) continue;
      out.push([score, STOPS[i].pop, i]);
    }
    return out.sort((a, b) => b[0] - a[0] || b[1] - a[1]).slice(0, 8).map((h) => h[2]);
  }
  function show() {
    hits = find(input.value); active = -1;
    if (input.value.trim().length < 2) { list.hidden = true; input.setAttribute('aria-expanded', 'false'); return; }
    list.innerHTML = hits.length ? hits.map((i, k) => {
      const s = STOPS[i], at = API.atStop(s);
      const canJump = API.practiceAllowed();
      return `<li role="option" id="npc${k}" data-i="${i}"><div><b>${esc(s.name)}</b>${s.country && s.country !== s.name ? `<span>, ${esc(s.country)}</span>` : ''}<small>${T.arrives}: ${when(at)}</small></div><button type="button" tabindex="-1" class="np-btn np-gold">${canJump ? T.jump : T.showMap}</button></li>`;
    }).join('') : `<li class="none">${T.noCity}</li>`;
    list.hidden = false; input.setAttribute('aria-expanded', 'true');
  }
  function pick(i) {
    const s = STOPS[i]; list.hidden = true; input.setAttribute('aria-expanded', 'false');
    input.value = s.country && s.country !== s.name ? `${s.name}, ${s.country}` : s.name;
    if (API.practiceAllowed()) API.jumpTo(API.atStop(s));
    if (API.focus && API.globeOn && API.globeOn()) API.focus(s.lat, s.lon, 2.2, 15000);
    $('flight-map').scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'center' });
  }
  input.addEventListener('input', show);
  input.addEventListener('focus', () => { if (input.value.trim().length >= 2) show(); });
  input.addEventListener('keydown', (e) => {
    if (list.hidden || !hits.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); active = (active + (e.key === 'ArrowDown' ? 1 : -1) + hits.length) % hits.length;
      list.querySelectorAll('li').forEach((li, k) => li.classList.toggle('on', k === active));
      input.setAttribute('aria-activedescendant', 'npc' + active);
    } else if (e.key === 'Enter') { e.preventDefault(); pick(hits[Math.max(0, active)]); }
    else if (e.key === 'Escape') { list.hidden = true; }
  });
  list.addEventListener('click', (e) => { const li = e.target.closest('li[data-i]'); if (li) pick(+li.dataset.i); });
  document.addEventListener('click', (e) => { if (!search.contains(e.target)) list.hidden = true; });

  // ---------- Back-to-live pill (on the map, whenever practice is on) ----------
  const pill = el('div', 'np-live', `<span>${T.practiceMode}</span><button type="button">${T.backLive}</button>`);
  pill.hidden = true; box?.appendChild(pill);
  pill.querySelector('button').onclick = () => { API.live(); input.value = ''; };

  // ---------- 3. Phone map bar ----------
  const bar = el('div', 'np-mbar', `<div><small>${T.lastDel}</small><b id="npLast"></b></div><div><small>${T.nextStop}</small><b id="npNext"></b></div><button type="button" class="np-btn np-gold">${T.followBtn}</button>`);
  bar.hidden = true; document.body.appendChild(bar);
  bar.querySelector('button').onclick = () => { API.follow(); $('flight-map').scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'start' }); };
  const phone = matchMedia('(max-width: 600px)');
  const inZone = (node, top, bottom) => { if (!node || node.hidden || !node.offsetParent) return false; const r = node.getBoundingClientRect(); return r.bottom > top && r.top < bottom; };
  function placeBar() {
    if (!phone.matches || !box || dlg.open || document.querySelector('dialog[open]')) { bar.hidden = true; return; }
    const r = box.getBoundingClientRect(), H = innerHeight, zone = H - 76;
    const visible = Math.min(r.bottom, H) - Math.max(r.top, 0);
    const mapOk = visible > Math.min(r.height, H) * 0.35;
    // keep clear of the map's own labels and controls, the practice slider and the city search
    const labelsInZone = r.bottom - 56 < H && r.bottom > zone;
    const clash = labelsInZone || inZone($('practice'), zone, H) || inZone(search, zone, H) || (r.top + 100 > zone && r.top < H);
    bar.hidden = !(mapOk && !clash);
    if (!bar.hidden) { $('npLast').textContent = $('lastDelivery')?.textContent || T.awaiting; $('npNext').textContent = $('nextDelivery')?.textContent || '–'; }
  }

  // ---------- 5. Takeoff reveal ----------
  const reveal = el('div', 'np-reveal', `<div class="rv-door l" aria-hidden="true"></div><div class="rv-door r" aria-hidden="true"></div><div class="rv-msg" role="status"><b>${T.launched}</b><span>${T.revealSub}</span></div>`);
  reveal.hidden = true; box?.appendChild(reveal);
  let prevT = API.now(), revealT = 0;
  function bells() {
    if ($('musicBtn')?.getAttribute('aria-pressed') !== 'true') return; // sound only if the visitor turned music on
    try {
      const AC = window.AudioContext || window.webkitAudioContext, ctx = new AC(), t0 = ctx.currentTime;
      for (let k = 0; k < 10; k++) {
        const o = ctx.createOscillator(), g = ctx.createGain(), t = t0 + k * 0.12 + Math.random() * 0.03;
        o.type = 'triangle'; o.frequency.value = 2200 + Math.random() * 1400;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.05, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
        o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.4);
      }
      setTimeout(() => ctx.close(), 2500);
    } catch { /* no audio */ }
  }
  function doReveal() {
    if (!box) return;
    reveal.hidden = false; reveal.classList.remove('go', 'still'); void reveal.offsetWidth;
    reveal.classList.add(reduce.matches ? 'still' : 'go');
    const w = API.where(Math.max(API.now(), DEP + 1000));
    if (API.focus && API.globeOn && API.globeOn()) API.focus(w.pos.lat, w.pos.lon, 1.4, 4000);
    bells();
    clearTimeout(revealT); revealT = setTimeout(() => { reveal.hidden = true; reveal.classList.remove('go', 'still'); }, reduce.matches ? 3500 : 4200);
  }
  window.OrvixFun.reveal = doReveal;

  // ---------- one loop for placement + clock checks ----------
  function loop() {
    placeVillage();
    const t = API.now();
    if (prevT < DEP && t >= DEP && t < DEP + 30 * 60000) doReveal();
    prevT = t;
    pill.hidden = !API.inPractice();
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
  let barRaf = 0;
  const queueBar = () => { cancelAnimationFrame(barRaf); barRaf = requestAnimationFrame(placeBar); };
  addEventListener('scroll', queueBar, { passive: true }); addEventListener('resize', queueBar); setInterval(placeBar, 1000); queueBar();
})();
