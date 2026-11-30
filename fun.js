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
      post: 'Post Office', postSub: 'Write a letter to Santa', lodge: 'Postcard Lodge', lodgeSub: 'Christmas around the world',
      lodgeTitle: 'Christmas Around the World', lodgeQ: 'This year’s question: What treat do you leave for Santa?', lodgeSend: '📮 Send a postcard', elves: 'From the Orvix elves', guest: 'From a friend', guestFrom: (c) => `From ${c}`, lodgeNote: 'Every visitor postcard is checked by an elf before it goes on the wall.', loadingCards: 'Fetching postcards…', barn: 'Reindeer Barn', barnSub: 'Meet the team', hangar: 'Sleigh Hangar', hangarSub: 'Flight status',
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
      post: 'Correo', postSub: 'Escríbele a Santa', lodge: 'Cabaña de postales', lodgeSub: 'La Navidad en el mundo',
      lodgeTitle: 'La Navidad en el mundo', lodgeQ: 'La pregunta de este año: ¿Qué le dejas a Santa?', lodgeSend: '📮 Enviar una postal', elves: 'De los duendes de Orvix', guest: 'De un amigo', guestFrom: (c) => `Desde ${c}`, lodgeNote: 'Un duende revisa cada postal de los visitantes antes de colgarla.', loadingCards: 'Buscando postales…', barn: 'Establo de renos', barnSub: 'Conoce al equipo', hangar: 'Hangar del trineo', hangarSub: 'Estado del vuelo',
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
      <div class="vdoors">${door('post', '📮', T.post, T.postSub)}${door('barn', '🦌', T.barn, T.barnSub)}${door('hangar', '🛷', T.hangar, T.hangarSub)}${door('lodge', '🖼️', T.lodge, T.lodgeSub)}</div>`;
  }
  function openVillage() {
    const b = openDlg(villageHtml(), { wide: true, cls: 'village-dlg', label: T.villageTitle });
    b.querySelectorAll('.vdoor').forEach((d) => d.addEventListener('click', () => {
      const k = d.dataset.door;
      const go = () => (k === 'post' ? (location.href = '/mail/') : k === 'barn' ? openBarn() : k === 'lodge' ? openLodge() : openHangar());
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
  // ---------- Postcard lodge: Christmas Around the World ----------
  const SB = 'https://zvsmraxymejejulscptc.supabase.co', ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp2c21yYXh5bWVqZWp1bHNjcHRjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU5Mjk4MTcsImV4cCI6MjExMTUwNTgxN30.XLBBX4u-Xk8BolYtoPd7AIC_NJogJg8QZTub9X6Sjzs';
  const ELF_CARDS = (LANG === 'es' ? [
    ['🇲🇽', 'México', '🪅', 'Las Posadas: nueve noches antes de Navidad, las familias van de casa en casa cantando y rompen una piñata de estrella.', '#b8243a', '#f2a541'],
    ['🇵🇭', 'Filipinas', '⭐', 'Faroles de estrella llamados parol iluminan las ventanas toda la temporada.', '#244a8a', '#ffd38d'],
    ['🇳🇱', 'Países Bajos', '🥕', 'El 5 de diciembre, los niños dejan zanahorias y heno en sus zapatos para el caballo de Sinterklaas.', '#d86f1e', '#ffe0a8'],
    ['🇩🇪', 'Alemania', '🥾', 'El 6 de diciembre, los niños limpian sus botas y encuentran dulces de San Nicolás dentro.', '#1f6b47', '#e8d9b0'],
    ['🇮🇸', 'Islandia', '📚', 'En Nochebuena se regalan libros y las familias pasan la noche leyendo con chocolate caliente.', '#1c3e6e', '#9cc7ff'],
    ['🇯🇵', 'Japón', '🍰', 'Un esponjoso pastel de fresas con crema es el postre favorito de Navidad.', '#c23a6b', '#ffd6e4'],
    ['🇦🇺', 'Australia', '🏖️', 'La Navidad llega en verano, así que muchas familias la celebran con un picnic en la playa.', '#1f8aa8', '#ffe9a8'],
    ['🇮🇹', 'Italia', '🧹', 'El 6 de enero, la Befana vuela en su escoba para llenar las medias de dulces.', '#6b3e9b', '#f0d7ff'],
    ['🇬🇧', 'Reino Unido', '🥧', 'Muchos niños le dejan a Santa un pastelito de frutas y una zanahoria para los renos.', '#7a1424', '#f4c28a'],
    ['🇺🇦', 'Ucrania', '🕸️', 'Se dice que los adornos brillantes de telaraña en el árbol traen buena suerte.', '#2d5aa8', '#ffe066'],
    ['🇸🇪', 'Suecia', '🕯️', 'El 13 de diciembre, día de Santa Lucía, los niños llevan coronas de velas y comparten bollos de azafrán.', '#2a4f8f', '#ffd27a'],
    ['🇵🇷', 'Puerto Rico', '🎶', 'Los amigos salen de parranda: visitas sorpresa con villancicos y música hasta tarde.', '#1d7a4f', '#ffd38d'],
  ] : [
    ['🇲🇽', 'Mexico', '🪅', 'Las Posadas: for nine nights before Christmas, families walk house to house singing, then break a star-shaped piñata.', '#b8243a', '#f2a541'],
    ['🇵🇭', 'Philippines', '⭐', 'Glowing star lanterns called parols light up windows all season long.', '#244a8a', '#ffd38d'],
    ['🇳🇱', 'Netherlands', '🥕', 'On December 5, kids leave carrots and hay in their shoes for Sinterklaas’s horse.', '#d86f1e', '#ffe0a8'],
    ['🇩🇪', 'Germany', '🥾', 'On December 6, children polish their boots and find treats from St. Nicholas inside.', '#1f6b47', '#e8d9b0'],
    ['🇮🇸', 'Iceland', '📚', 'Families give books on Christmas Eve and spend the night reading with hot chocolate.', '#1c3e6e', '#9cc7ff'],
    ['🇯🇵', 'Japan', '🍰', 'A fluffy strawberry shortcake is the favorite Christmas treat.', '#c23a6b', '#ffd6e4'],
    ['🇦🇺', 'Australia', '🏖️', 'Christmas comes in summer, so many families celebrate with a beach picnic.', '#1f8aa8', '#ffe9a8'],
    ['🇮🇹', 'Italy', '🧹', 'On January 6, La Befana flies on her broom to fill stockings with sweets.', '#6b3e9b', '#f0d7ff'],
    ['🇬🇧', 'United Kingdom', '🥧', 'Many kids leave Santa a mince pie and a carrot for the reindeer.', '#7a1424', '#f4c28a'],
    ['🇺🇦', 'Ukraine', '🕸️', 'Sparkly spiderweb ornaments on the tree are said to bring good luck.', '#2d5aa8', '#ffe066'],
    ['🇸🇪', 'Sweden', '🕯️', 'On December 13, St. Lucia Day, children wear candle crowns and share saffron buns.', '#2a4f8f', '#ffd27a'],
    ['🇵🇷', 'Puerto Rico', '🎶', 'Friends go on parrandas: surprise caroling visits with music late into the night.', '#1d7a4f', '#ffd38d'],
  ]);
  const cardHtml = (art, a, b, msg, from, badge, stamp) => `<li><article class="postcard" tabindex="0">
      <div class="pc-art" style="--a:${a};--b:${b}" aria-hidden="true"><span>${art}</span></div>
      <span class="pc-stamp" aria-hidden="true">${stamp}</span>
      <p class="pc-msg">${esc(msg)}</p><span class="pc-from">${esc(from)}</span>${badge ? `<span class="pc-badge">${badge}</span>` : ''}</article></li>`;
  async function openLodge() {
    if (!document.querySelector('link[data-np-hand]')) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.dataset.npHand = '1'; l.href = 'https://fonts.googleapis.com/css2?family=Gochi+Hand&family=Unbounded:wght@800&family=Figtree:wght@600;800&display=swap'; document.head.appendChild(l); }
    const elf = ELF_CARDS.map(([flag, c, art, msg, a, b]) => cardHtml(art, a, b, msg, c, T.elves, flag)).join('');
    const bd = openDlg(`${backBtn}<h3>${T.lodgeTitle}</h3><p>${T.lodgeQ}</p>
      <div class="np-row"><a class="np-btn np-red" href="/mail/#postcard">${T.lodgeSend}</a></div><p class="np-note">${T.lodgeNote}</p>
      <ul class="pc-wall" id="pcWall">${elf}</ul><p class="np-note" id="pcLoading">${T.loadingCards}</p>`, { wide: true, label: T.lodgeTitle });
    wireBack(bd);
    try {
      const r = await fetch(`${SB}/rest/v1/santa_postcards?select=message,country,created_at&status=eq.approved&order=created_at.desc&limit=80`, { headers: { apikey: ANON, authorization: `Bearer ${ANON}` } });
      const rows = r.ok ? await r.json() : [];
      const arts = ['🍪', '🥛', '🥕', '☕', '🧁', '🍫'];
      const guest = rows.map((p, i) => cardHtml(arts[i % arts.length], ['#244a8a', '#b8243a', '#1f6b47'][i % 3], '#ffd38d', p.message, p.country ? T.guestFrom(p.country) : T.guest, '', '📮')).join('');
      const wall = bd.querySelector('#pcWall'); if (wall && guest) wall.insertAdjacentHTML('afterbegin', guest);
    } catch { /* offline: elves' cards only */ }
    bd.querySelector('#pcLoading')?.remove();
  }
  if (location.hash === '#village') setTimeout(openVillage, 600);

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
  // Kling takeoff clip (sleigh leaves the workshop). Plays at takeoff instead of the painted hangar doors;
  // the doors stay as the fallback (slow network, reduced motion, autoplay blocked).
  const clip = document.createElement('video');
  clip.className = 'rv-clip'; clip.muted = true; clip.playsInline = true; clip.preload = 'none'; clip.setAttribute('aria-hidden', 'true');
  clip.poster = '/takeoff/takeoff-poster.jpg';
  clip.innerHTML = '<source src="/takeoff/takeoff.webm" type="video/webm"><source src="/takeoff/takeoff.mp4" type="video/mp4">';
  reveal.prepend(clip);
  let clipLoaded = false;
  const warmClip = () => { if (clipLoaded || reduce.matches) return; clipLoaded = true; clip.preload = 'auto'; clip.load(); };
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
    reveal.hidden = false; reveal.classList.remove('go', 'still', 'film'); void reveal.offsetWidth;
    const film = !reduce.matches && clip.readyState >= 3;
    reveal.classList.add(reduce.matches ? 'still' : film ? 'film' : 'go');
    if (film) { try { clip.currentTime = 0; const pr = clip.play(); if (pr) pr.catch(() => { reveal.classList.replace('film', 'go'); }); } catch { reveal.classList.replace('film', 'go'); } }
    else warmClip();
    const w = API.where(Math.max(API.now(), DEP + 1000));
    if (API.focus && API.globeOn && API.globeOn()) API.focus(w.pos.lat, w.pos.lon, 1.4, 4000);
    bells();
    clearTimeout(revealT); revealT = setTimeout(() => { reveal.hidden = true; reveal.classList.remove('go', 'still', 'film'); clip.pause(); }, reduce.matches ? 3500 : film ? 9000 : 4200);
  }
  window.OrvixFun.reveal = doReveal;
  if (/[?&]preview=takeoff\b/.test(location.search) && box) { // ?preview=takeoff plays the takeoff moment now
    warmClip(); const go = () => { box.scrollIntoView({ block: 'center', behavior: 'smooth' }); setTimeout(doReveal, 700); };
    if (reduce.matches) setTimeout(go, 1500); else { clip.addEventListener('canplaythrough', go, { once: true }); setTimeout(() => { if (clip.readyState < 3) go(); }, 8000); }
  }

  // ---------- one loop for placement + clock checks ----------
  function loop() {
    placeVillage();
    const t = API.now();
    if (t < DEP && DEP - t < 10 * 60000) warmClip();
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

// ---------- Part 2: advent calendar, game, certificate, elf names, share card ----------
(() => {
  const F = window.OrvixFun; if (!F) return;
  const API = window.SantaAPI;
  const { openDlg, LANG, esc, el, dlg } = F;
  const ES = LANG === 'es';
  const $ = (id) => document.getElementById(id);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const L = ES ? {
    fun: 'Calendario de Adviento del Polo Norte', funSub: 'Cada día hasta Nochebuena se abre una puertita nueva.',
    door: (n) => `Puerta ${n}`, locked: (n) => `Esta puerta se abre el ${n} de diciembre. ¡Vuelve pronto!`, lockedT: '¡Todavía no!',
    joke: 'Chiste del día', fact: 'Dato del Polo Norte', act: 'Actividad', reveal: 'Ver la respuesta',
    tGame: 'Atrapa los regalos', tGameS: 'Mueve el trineo y atrapa los regalos. ¡Cuidado con el carbón!',
    tElf: 'Tu nombre de duende', tElfS: 'Descubre cómo te llamarías en el taller de Santa.',
    tCert: 'Certificado de la Lista de Buenos', tCertS: 'Imprímelo con tu nombre y el sello del Polo Norte.',
    tShare: 'Comparte tu hora de Santa', tShareS: 'Una tarjeta con la hora en que Santa visita tu ciudad.',
    tVillage: 'Visita la aldea', tVillageS: 'Correo, establo de renos y hangar del trineo.',
    name: 'Tu nombre', namePh: 'Escribe tu nombre', make: 'Crear', again: 'Otro nombre', elfIs: 'Tu nombre de duende es…',
    certTitle: 'Lista Oficial de Niños Buenos', certLine: 'Por la presente se certifica que', certWas: (p) => `ha sido muy bueno este año (¡${p}% bueno!)`, certSign: 'Santa Claus',
    nice: 'Nivel de bondad', print: '🖨 Imprimir', download: '⬇ Descargar', share: 'Compartir', copied: '¡Enlace copiado!',
    gameStart: 'Toca o haz clic para empezar', gameOver: '¡Fin del juego!', score: 'Puntos', best: 'Récord', lives: 'Vidas', playAgain: 'Jugar otra vez',
    gameHelp: 'Mueve el trineo con el ratón, el dedo o las flechas. Regalos = puntos, estrella = +5, carbón = pierdes una vida.',
    shareTitle: 'Santa visita', shareAt: (t) => `alrededor de las ${t} en Nochebuena`, shareFoot: 'Síguelo en vivo en orvixsantatracker.com',
    shareNote: 'Usa tu ubicación aproximada. Toca "Usar mi ubicación exacta" en el mapa para afinarla.',
    goMail: '✉ Escribir mi carta', goGame: '🎁 Jugar', goElf: '🧝 Mi nombre de duende', goCert: '🏅 Mi certificado', goPractice: '🛷 Vuelo de práctica', goShare: '📤 Compartir', goMap: '🗺️ Ver el mapa',
  } : {
    fun: 'North Pole Advent Calendar', funSub: 'A new door opens every day until Christmas Eve.',
    door: (n) => `Door ${n}`, locked: (n) => `This door opens on December ${n}. Come back soon!`, lockedT: 'Not yet!',
    joke: 'Joke of the day', fact: 'North Pole fact', act: 'Activity', reveal: 'Show the answer',
    tGame: 'Catch the Presents', tGameS: 'Steer the sleigh and catch the presents. Watch out for coal!',
    tElf: 'Your elf name', tElfS: "Find out what they'd call you in Santa's workshop.",
    tCert: 'Nice List certificate', tCertS: 'Print it with your name and the North Pole seal.',
    tShare: 'Share your Santa time', tShareS: 'A card with the time Santa visits your town.',
    tVillage: 'Visit the village', tVillageS: 'Post office, reindeer barn and sleigh hangar.',
    name: 'Your name', namePh: 'Type your name', make: 'Make it', again: 'Another one', elfIs: 'Your elf name is…',
    certTitle: 'Official Nice List', certLine: 'This certifies that', certWas: (p) => `has been very nice this year (${p}% nice!)`, certSign: 'Santa Claus',
    nice: 'Nice-o-meter', print: '🖨 Print', download: '⬇ Download', share: 'Share', copied: 'Link copied!',
    gameStart: 'Tap or click to start', gameOver: 'Game over!', score: 'Score', best: 'Best', lives: 'Lives', playAgain: 'Play again',
    gameHelp: 'Steer with your mouse, finger or arrow keys. Presents = points, stars = +5, coal = lose a life.',
    shareTitle: 'Santa visits', shareAt: (t) => `around ${t} on Christmas Eve night`, shareFoot: 'Follow him live at orvixsantatracker.com',
    shareNote: 'Uses your approximate location. Tap "Use my exact location" under the map to fine-tune it.',
    goMail: '✉ Write my letter', goGame: '🎁 Play the game', goElf: '🧝 Get my elf name', goCert: '🏅 Get my certificate', goPractice: '🛷 Launch a practice flight', goShare: '📤 Share my Santa time', goMap: '🗺️ Go to the map',
  };
  const DOORS = ES ? [
    ['j', '¿Qué come un muñeco de nieve en el desayuno?', '¡Copos de avena!'],
    ['f', 'La nariz de los renos calienta el aire helado antes de que llegue a sus pulmones.'],
    ['a', 'Hoy es un gran día para escribirle tu carta a Santa.', 'mail'],
    ['j', '¿Qué hace un reno en el gimnasio?', '¡Se reno-va!'],
    ['f', 'Las pezuñas de los renos son blanditas en verano y duras en invierno, para no resbalar en el hielo.'],
    ['a', 'Juega a Atrapa los regalos. ¿Cuántos puedes atrapar?', 'game'],
    ['j', '¿Qué le dijo un árbol de Navidad a otro?', '¡Qué bien te quedan esas luces!'],
    ['f', 'Casi todos los copos de nieve tienen seis lados.'],
    ['a', 'Descubre tu nombre de duende.', 'elf'],
    ['j', '¿Cuál es el colmo de un muñeco de nieve?', 'Tener la cabeza fría y el corazón calentito.'],
    ['f', 'Los renos son los únicos venados en los que machos y hembras tienen astas.'],
    ['a', 'Lanza un vuelo de práctica y mira a Santa dar la vuelta al mundo.', 'practice'],
    ['j', '¿Qué le dijo la estrella al árbol?', '¡Siempre estaré en lo más alto por ti!'],
    ['f', 'Los ojos de los renos cambian de dorado en verano a azul en invierno para ver mejor en las noches largas.'],
    ['a', 'Reto de bondad: haz algo lindo por alguien hoy y cuéntaselo a un adulto.', ''],
    ['j', '¿Por qué el árbol de Navidad no sabe coser?', '¡Porque siempre pierde las agujas!'],
    ['f', 'La nieve parece blanca, pero cada cristal de hielo es transparente. La luz que rebota entre ellos la hace ver blanca.'],
    ['a', 'Imprime tu certificado de la Lista de Buenos.', 'cert'],
    ['j', '¿Qué le dijo un muñeco de nieve a otro?', '¿Hueles a zanahoria?'],
    ['f', 'En nuestro rastreador, Santa visita 7.302 lugares en una sola noche.'],
    ['a', 'Dibuja el trineo de Santa y déjalo junto a las galletas en Nochebuena.', ''],
    ['j', '¿Dónde guardan los duendes su dinero?', '¡En el banco de nieve!'],
    ['a', 'Comparte a qué hora llega Santa a tu ciudad.', 'share'],
    ['a', '¡Esta es la noche! Sigue a Santa en vivo, deja galletas y zanahorias, y a dormir temprano.', 'map'],
  ] : [
    ['j', 'What do you call an elf who sings?', 'A wrapper!'],
    ['f', "A reindeer's nose warms up icy air before it reaches its lungs."],
    ['a', 'Today is a great day to write your letter to Santa.', 'mail'],
    ['j', 'Why did the Christmas tree go to the barber?', 'It needed a trim!'],
    ['f', 'Reindeer hooves are soft and spongy in summer and hard-edged in winter, so they can grip the ice.'],
    ['a', 'Play Catch the Presents. How many can you catch?', 'game'],
    ['j', 'What do elves learn in school?', 'The elf-abet!'],
    ['f', 'Almost every snowflake has six sides.'],
    ['a', 'Find out your elf name.', 'elf'],
    ['j', 'Why does Santa go down the chimney?', 'Because it soots him!'],
    ['f', 'Reindeer are the only deer where both boys and girls grow antlers.'],
    ['a', 'Launch a practice flight and watch Santa circle the world.', 'practice'],
    ['j', 'What do you get when you cross a snowman and a dog?', 'Frostbite!'],
    ['f', 'Reindeer eyes turn from golden in summer to blue in winter, to see better in the long Arctic nights.'],
    ['a', 'Kindness challenge: do something nice for someone today, then tell a grown-up about it.', ''],
    ['j', 'Why was the Christmas tree bad at knitting?', 'It kept dropping its needles!'],
    ['f', 'Snow looks white, but every ice crystal is clear. Light bouncing between them makes it look white.'],
    ['a', 'Print your Official Nice List certificate.', 'cert'],
    ['j', 'What did one snowman say to the other?', '"Do you smell carrots?"'],
    ['f', 'On our tracker, Santa visits 7,302 places in one night.'],
    ['a', "Draw Santa's sleigh and leave it next to the cookies on Christmas Eve.", ''],
    ['j', 'How does a snowman get around town?', 'He rides an icicle!'],
    ['a', 'Share the time Santa visits your town.', 'share'],
    ['a', "Tonight's the night! Track Santa live, leave out cookies and carrots, and get to bed early.", 'map'],
  ];
  const ACTION = { mail: [L.goMail, () => { location.href = '/mail/'; }], game: [L.goGame, () => openGame()], elf: [L.goElf, () => openElf()], cert: [L.goCert, () => openCert()],
    practice: [L.goPractice, () => { dlg.close(); $('launch')?.click(); }], share: [L.goShare, () => openShare()], map: [L.goMap, () => { dlg.close(); $('flight-map')?.scrollIntoView({ behavior: 'smooth' }); }] };

  // ---------- Advent calendar ----------
  const preview = /[?&]preview=advent\b/.test(location.search);
  function openUntil() {
    if (preview) return 24;
    const d = new Date(); const m = d.getMonth();
    if (m === 11) return Math.min(24, d.getDate());
    return m === 0 ? 24 : 0; // all open after Christmas until the new year ends; locked before December
  }
  const seen = (() => { try { return new Set(JSON.parse(localStorage.getItem('npDoors') || '[]')); } catch { return new Set(); } })();
  const remember = (n) => { seen.add(n); try { localStorage.setItem('npDoors', JSON.stringify([...seen])); } catch { /* private mode */ } };
  const ICON = { j: '😄', f: '❄️', a: '⭐' };
  function openDoor(n) {
    const open = openUntil();
    if (n > open) { openDlg(`<h3>${L.lockedT} 🔒</h3><p>${L.locked(n)}</p>`, { label: L.door(n) }); return; }
    const [k, a, b] = DOORS[n - 1];
    const kick = k === 'j' ? L.joke : k === 'f' ? L.fact : L.act;
    let html = `<span class="np-kicker">${L.door(n)} · ${kick}</span><h3>${ICON[k]} ${esc(a)}</h3>`;
    if (k === 'j') html += `<div class="np-answer"><button type="button" class="np-btn np-gold" id="npAns">${L.reveal}</button><p class="np-big" id="npAnsT" hidden>${esc(b)}</p></div>`;
    if (k === 'a' && b && ACTION[b]) html += `<div class="np-row"><button type="button" class="np-btn np-red" id="npAct">${ACTION[b][0]}</button></div>`;
    const bd = openDlg(html, { label: L.door(n) });
    bd.querySelector('#npAns')?.addEventListener('click', (e) => { e.target.hidden = true; bd.querySelector('#npAnsT').hidden = false; });
    bd.querySelector('#npAct')?.addEventListener('click', ACTION[b]?.[1]);
    remember(n); paintDoors();
  }
  let doorsEl = null;
  function paintDoors() {
    if (!doorsEl) return;
    const open = openUntil();
    doorsEl.querySelectorAll('.door').forEach((d) => {
      const n = +d.dataset.n;
      d.classList.toggle('locked', n > open); d.classList.toggle('today', n === open && !seen.has(n));
      d.classList.toggle('opened', n <= open && seen.has(n));
      d.querySelector('.door-seen').textContent = n <= open && seen.has(n) ? ICON[DOORS[n - 1][0]] : '';
      d.setAttribute('aria-label', `${L.door(n)}${n > open ? ' 🔒' : ''}`);
    });
  }
  if (API) {
    const sec = el('section', 'np-fun', `<div class="np-head adv-head"><div><h2 id="npFunT">${L.fun}</h2><p>${L.funSub}</p></div></div><div class="advent"></div><div class="np-tiles"></div>`);
    sec.id = 'fun'; sec.setAttribute('aria-labelledby', 'npFunT');
    doorsEl = sec.querySelector('.advent');
    for (let n = 1; n <= 24; n++) { const d = el('button', 'door', `<span class="door-n">${n}</span><span class="door-seen" aria-hidden="true"></span>`); d.style.setProperty('--dx', `${((n - 1) % 8) / 7 * 100}%`); d.style.setProperty('--dy', `${Math.floor((n - 1) / 8) / 2 * 100}%`); d.type = 'button'; d.dataset.n = n; d.onclick = () => openDoor(n); doorsEl.appendChild(d); }
    const tiles = [['gift', L.tGame, L.tGameS, () => openGame()], ['elf', L.tElf, L.tElfS, () => openElf()], ['medal', L.tCert, L.tCertS, () => openCert()], ['mail', L.tShare, L.tShareS, () => openShare()]];
    const tl = sec.querySelector('.np-tiles');
    for (const [i, t, s, f] of tiles) { const b = el('button', 'np-tile', `<img src="/advent/icon-${i}.png" alt="" width="88" height="88" loading="lazy"><b>${t}</b><span>${s}</span>`); b.type = 'button'; b.onclick = f; tl.appendChild(b); }
    const anchor = document.querySelector('.jetpal')?.closest('section') || document.querySelector('main > section:last-of-type');
    if (anchor) anchor.before(sec); else document.querySelector('main')?.appendChild(sec);
    paintDoors();
  }

  // ---------- Elf name ----------
  const ELF = ES ? [['Chispita', 'Copito', 'Cascabel', 'Canelita', 'Galletita', 'Brillito', 'Turrón', 'Estrellita', 'Nevadito', 'Dulcito', 'Lucerito', 'Chocolatín', 'Burbuja', 'Merengue', 'Piñita', 'Pepito'],
    ['Botasnieve', 'Bastón de Caramelo', 'Muérdago', 'Cascabeles', 'Escarcha', 'Purpurina', 'Mazapán', 'Gorrito Feliz', 'Copo Dorado', 'Papel de Regalo', 'Trineo Veloz', 'Juguetón', 'Malvavisco', 'Polvorón', 'Campanita', 'Calcetín Rojo']]
    : [['Twinkle', 'Jingle', 'Sparkle', 'Snowy', 'Pepper', 'Tinsel', 'Cocoa', 'Buddy', 'Holly', 'Sugarplum', 'Frosty', 'Ginger', 'Merry', 'Cookie', 'Starry', 'Poppy'],
      ['McSnowboots', 'Candycane', 'Gumdrop', 'Mistletoe', 'Sprinkleton', 'Fuzzyhat', 'Peppermint', 'Snowflake', 'Glitterbell', 'Wrappington', 'Toyspark', 'Marshmallow', 'Puddingfoot', 'Sleighbell', 'Twinkletoes', 'Cinnamon']];
  const hash = (s) => { let h = 2166136261; for (const c of s) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const elfName = (name, salt = 0) => { const h = hash(name.trim().toLowerCase() + '|' + salt); return `${ELF[0][h % 16]} ${ELF[1][(h >>> 8) % 16]}`; };
  function openElf() {
    const b = openDlg(`<span class="np-kicker">🧝 ${L.tElf}</span><h3>${L.tElfS}</h3><div class="np-field"><label for="npElfN">${L.name}</label><input id="npElfN" maxlength="30" placeholder="${L.namePh}" autocomplete="off"></div>
      <div class="np-row"><button type="button" class="np-btn np-gold" id="npElfGo">${L.make}</button></div><div id="npElfOut" hidden><p>${L.elfIs}</p><p class="np-big" id="npElfName"></p><div class="np-row"><button type="button" class="np-btn np-ghost" id="npElfAgain">${L.again}</button></div></div>`, { label: L.tElf });
    let salt = 0;
    const go = () => { const n = b.querySelector('#npElfN').value; if (!n.trim()) { b.querySelector('#npElfN').focus(); return; } b.querySelector('#npElfName').textContent = elfName(n, salt) + ' 🎄'; b.querySelector('#npElfOut').hidden = false; };
    b.querySelector('#npElfGo').onclick = () => { salt = 0; go(); };
    b.querySelector('#npElfAgain').onclick = () => { salt++; go(); };
    b.querySelector('#npElfN').addEventListener('keydown', (e) => { if (e.key === 'Enter') { salt = 0; go(); } });
    b.querySelector('#npElfN').focus();
  }

  // ---------- Canvas helpers ----------
  const loadImg = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
  async function fonts() {
    if (!document.querySelector('link[data-np-hand]')) {
      const l = document.createElement('link'); l.rel = 'stylesheet'; l.dataset.npHand = '1';
      l.href = 'https://fonts.googleapis.com/css2?family=Gochi+Hand&family=Unbounded:wght@800&family=Figtree:wght@600;800&display=swap';
      document.head.appendChild(l);
    }
    try { await Promise.race([Promise.all(['40px "Gochi Hand"', '800 40px Unbounded', '800 20px Figtree'].map((f) => document.fonts.load(f))), new Promise((r) => setTimeout(r, 2500))]); } catch { /* fall back */ }
  }
  function stars(ctx, w, h, n, seed = 7) {
    let s = seed; const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < n; i++) { ctx.globalAlpha = 0.3 + r() * 0.7; ctx.beginPath(); ctx.arc(r() * w, r() * h * 0.75, r() * 1.8 + 0.4, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
  }
  function wrapText(ctx, text, x, y, maxW, lh) {
    const words = text.split(' '); let line = '', yy = y;
    for (const w of words) { const t = line ? line + ' ' + w : w; if (ctx.measureText(t).width > maxW && line) { ctx.fillText(line, x, yy); line = w; yy += lh; } else line = t; }
    ctx.fillText(line, x, yy); return yy;
  }
  function imageActions(b, canvas, file, title) {
    const url = canvas.toDataURL('image/png');
    b.querySelector('#npImgPrint').onclick = () => {
      const w = open('', '_blank'); if (!w) return;
      w.document.write(`<title>${esc(title)}</title><style>@page{margin:8mm}body{margin:0;display:grid;place-items:center;min-height:100vh}img{max-width:100%;max-height:100vh}</style><img src="${url}" onload="setTimeout(()=>print(),200)">`); w.document.close();
    };
    b.querySelector('#npImgDl').onclick = () => { const a = document.createElement('a'); a.href = url; a.download = file; a.click(); };
    const sh = b.querySelector('#npImgShare');
    canvas.toBlob((blob) => {
      const f = blob && new File([blob], file, { type: 'image/png' });
      if (f && navigator.canShare && navigator.canShare({ files: [f] })) { sh.hidden = false; sh.onclick = () => navigator.share({ files: [f], title, text: title + ' · orvixsantatracker.com' }).catch(() => {}); }
    });
  }
  const imgBtns = `<div class="np-row"><button type="button" class="np-btn np-gold" id="npImgPrint">${L.print}</button><button type="button" class="np-btn np-ghost" id="npImgDl">${L.download}</button><button type="button" class="np-btn np-red" id="npImgShare" hidden>${L.share}</button></div>`;

  // ---------- Nice List certificate ----------
  async function drawCert(name, nice) {
    await fonts();
    const c = document.createElement('canvas'); c.width = 1600; c.height = 1130; const x = c.getContext('2d');
    const g = x.createRadialGradient(800, 500, 100, 800, 560, 1000); g.addColorStop(0, '#fffaf0'); g.addColorStop(1, '#f2deb8');
    x.fillStyle = g; x.fillRect(0, 0, 1600, 1130);
    x.strokeStyle = '#b8243a'; x.lineWidth = 26; x.strokeRect(30, 30, 1540, 1070);
    x.strokeStyle = '#c79a3a'; x.lineWidth = 6; x.strokeRect(62, 62, 1476, 1006);
    x.setLineDash([4, 10]); x.lineWidth = 3; x.strokeRect(80, 80, 1440, 970); x.setLineDash([]);
    const holly = (cx, cy, s) => { x.save(); x.translate(cx, cy); x.scale(s, s); x.fillStyle = '#1f6b47'; for (const a of [-0.6, 0.6]) { x.save(); x.rotate(a); x.beginPath(); x.ellipse(0, -34, 16, 36, 0, 0, 7); x.fill(); x.restore(); } x.fillStyle = '#d6344a'; for (const [dx, dy] of [[-10, 4], [10, 4], [0, -8]]) { x.beginPath(); x.arc(dx, dy, 10, 0, 7); x.fill(); } x.restore(); };
    holly(140, 150, 1.4); holly(1460, 150, 1.4); holly(140, 980, 1.4); holly(1460, 980, 1.4);
    x.textAlign = 'center'; x.fillStyle = '#8f1d2e'; x.font = '800 92px Unbounded, Figtree, sans-serif'; x.fillText(L.certTitle, 800, 250);
    x.fillStyle = '#7a6650'; x.font = '600 40px Figtree, sans-serif'; x.fillText('★ ★ ★', 800, 315); x.fillText(L.certLine, 800, 410);
    x.fillStyle = '#1f3c88'; let fs = 150; x.font = `${fs}px "Gochi Hand", cursive`; while (x.measureText(name).width > 1200 && fs > 60) { fs -= 8; x.font = `${fs}px "Gochi Hand", cursive`; } x.fillText(name, 800, 560);
    x.strokeStyle = '#c79a3a'; x.lineWidth = 3; x.beginPath(); x.moveTo(380, 590); x.lineTo(1220, 590); x.stroke();
    x.fillStyle = '#4a2416'; x.font = '600 46px Figtree, sans-serif'; wrapText(x, L.certWas(nice), 800, 670, 1100, 58);
    x.fillStyle = '#1f3c88'; x.font = '84px "Gochi Hand", cursive'; x.fillText(L.certSign, 470, 900);
    x.strokeStyle = '#7a6650'; x.lineWidth = 2; x.beginPath(); x.moveTo(250, 925); x.lineTo(690, 925); x.stroke();
    x.fillStyle = '#7a6650'; x.font = '600 28px Figtree, sans-serif'; x.fillText(new Date().toLocaleDateString(ES ? 'es' : 'en-US', { month: 'long', day: 'numeric', year: 'numeric' }), 470, 965);
    // seal
    x.save(); x.translate(1170, 870); x.fillStyle = '#c79a3a'; x.beginPath(); for (let i = 0; i < 48; i++) { const r = i % 2 ? 128 : 142, a = i * Math.PI / 24; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); x.fill();
    x.fillStyle = '#b8243a'; x.beginPath(); x.arc(0, 0, 118, 0, 7); x.fill();
    const v = await loadImg('/santa-village.webp'); if (v) { x.save(); x.beginPath(); x.arc(0, -6, 82, 0, 7); x.clip(); x.fillStyle = '#0e2347'; x.fill(); x.drawImage(v, -78, -84, 156, 156 * v.height / v.width); x.restore(); }
    x.fillStyle = '#fff'; x.font = '800 22px Figtree, sans-serif'; x.fillText('NORTH POLE', 0, 104); x.restore();
    x.fillStyle = '#9a8670'; x.font = '600 22px Figtree, sans-serif'; x.fillText('orvixsantatracker.com', 800, 1040);
    return c;
  }
  async function openCert(preset = {}) {
    const b = openDlg(`<span class="np-kicker">🏅 ${L.tCert}</span><h3>${L.tCertS}</h3>
      <div class="np-field"><label for="npCertN">${L.name}</label><input id="npCertN" maxlength="30" placeholder="${L.namePh}" autocomplete="off"></div>
      <div class="np-field"><label for="npCertNice">${L.nice}: <span id="npCertP">95</span>%</label><input id="npCertNice" type="range" min="50" max="100" step="5" value="95"></div>
      <div class="np-row"><button type="button" class="np-btn np-red" id="npCertGo">${L.make}</button></div><div id="npCertOut" hidden><img class="np-img" alt="">${imgBtns}</div>`, { wide: true, label: L.tCert });
    const n = b.querySelector('#npCertN'), r = b.querySelector('#npCertNice');
    if (preset.name) n.value = preset.name; if (preset.nice) r.value = Math.max(50, Math.round(preset.nice / 5) * 5);
    const sync = () => (b.querySelector('#npCertP').textContent = r.value); sync(); r.oninput = sync;
    const go = async () => {
      if (!n.value.trim()) { n.focus(); return; }
      const c = await drawCert(n.value.trim(), +r.value);
      const img = b.querySelector('#npCertOut img'); img.src = c.toDataURL('image/png'); img.alt = `${L.certTitle}: ${n.value.trim()}`;
      b.querySelector('#npCertOut').hidden = false; imageActions(b, c, 'nice-list-certificate.png', L.certTitle);
    };
    b.querySelector('#npCertGo').onclick = go; n.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
    if (preset.name) go(); else n.focus();
  }
  F.certificate = openCert;

  // ---------- Share card ----------
  function myStop() {
    const you = API.you(); if (!you) return null;
    let best = null, bd = 1e9; const toR = Math.PI / 180;
    for (const s of API.stops()) {
      const dLat = (s.lat - you.lat) * toR, dLon = (s.lon - you.lon) * toR;
      const a = Math.sin(dLat / 2) ** 2 + Math.cos(you.lat * toR) * Math.cos(s.lat * toR) * Math.sin(dLon / 2) ** 2;
      if (a < bd) { bd = a; best = s; }
    }
    return best;
  }
  async function openShare() {
    const s = myStop(); if (!s) return;
    await fonts();
    const time = new Date(API.atStop(s)).toLocaleTimeString(ES ? 'es' : [], { hour: 'numeric', minute: '2-digit' });
    const c = document.createElement('canvas'); c.width = 1200; c.height = 630; const x = c.getContext('2d');
    const g = x.createLinearGradient(0, 0, 0, 630); g.addColorStop(0, '#071226'); g.addColorStop(1, '#1b3560'); x.fillStyle = g; x.fillRect(0, 0, 1200, 630);
    x.fillStyle = '#3fe0a322'; x.beginPath(); x.ellipse(380, 90, 420, 90, -0.15, 0, 7); x.fill();
    stars(x, 1200, 630, 140);
    x.fillStyle = '#eef4ff'; x.beginPath(); x.ellipse(860, 700, 520, 150, 0, 0, 7); x.fill();
    const v = await loadImg('/santa-village.webp'); if (v) x.drawImage(v, 660, 150, 400, 400 * v.height / v.width);
    x.textAlign = 'left'; x.fillStyle = '#ffd38d'; x.font = '800 34px Figtree, sans-serif'; x.fillText('🎅 ' + L.shareTitle, 70, 170);
    x.fillStyle = '#ffffff'; let fs = 92; x.font = `800 ${fs}px Unbounded, Figtree, sans-serif`; while (x.measureText(s.name).width > 580 && fs > 44) { fs -= 6; x.font = `800 ${fs}px Unbounded, Figtree, sans-serif`; }
    x.fillText(s.name, 70, 280);
    x.fillStyle = '#dbe6f3'; x.font = '600 38px Figtree, sans-serif'; wrapText(x, L.shareAt(time), 70, 350, 560, 48);
    x.fillStyle = '#e2475c'; x.beginPath(); x.roundRect(70, 470, 560, 70, 35); x.fill();
    x.fillStyle = '#fff'; x.font = '800 26px Figtree, sans-serif'; x.fillText(L.shareFoot, 96, 515);
    const b = openDlg(`<span class="np-kicker">📤 ${L.tShare}</span><h3>${esc(s.city)}</h3><img class="np-img" alt="${esc(L.shareTitle + ' ' + s.name)}" src="${c.toDataURL('image/png')}">${imgBtns}${API.you().exact ? '' : `<p class="np-note">${L.shareNote}</p>`}`, { wide: true, label: L.tShare });
    imageActions(b, c, 'santa-visits.png', `${L.shareTitle} ${s.name}`);
  }

  // ---------- Catch the Presents ----------
  function openGame() {
    const b = openDlg(`<span class="np-kicker">🎁 ${L.tGame}</span><div class="np-game"><canvas width="800" height="500" aria-label="${L.tGame}" tabindex="0"></canvas></div>
      <div class="np-game-ui"><span>${L.gameHelp}</span></div>`, { wide: true, label: L.tGame, close: () => { running = false; cancelAnimationFrame(raf); removeEventListener('keydown', key); removeEventListener('keyup', keyUp); } });
    const cv = b.querySelector('canvas'), x = cv.getContext('2d'), W = 800, H = 500;
    let best = 0; try { best = +localStorage.getItem('npBest') || 0; } catch { /* */ }
    let running = false, over = false, raf = 0, last = 0, score = 0, lives = 3, items = [], spawn = 0, elapsed = 0, px = W / 2, target = W / 2, dir = 0, flash = 0;
    const snow = Array.from({ length: 60 }, () => [Math.random() * W, Math.random() * H, 0.5 + Math.random() * 1.5]);
    const COL = ['#e2475c', '#2f9a62', '#4f86c6', '#d9a23a', '#9b59d0'];
    function drawSleigh(cx) {
      const y = H - 58; x.save(); x.translate(cx, y);
      x.fillStyle = '#c62a40'; x.beginPath(); x.moveTo(-60, -26); x.lineTo(46, -26); x.quadraticCurveTo(66, -26, 62, -4); x.lineTo(56, 18); x.lineTo(-52, 18); x.quadraticCurveTo(-70, -2, -60, -26); x.fill();
      x.fillStyle = '#ffd38d'; x.fillRect(-56, -30, 104, 7);
      x.strokeStyle = '#ffd38d'; x.lineWidth = 5; x.beginPath(); x.moveTo(-66, 30); x.lineTo(52, 30); x.quadraticCurveTo(78, 30, 74, 8); x.stroke();
      x.fillStyle = '#7a4a22'; x.beginPath(); x.ellipse(-8, -34, 30, 18, 0, 0, 7); x.fill();
      x.restore();
    }
    function drawItem(it) {
      x.save(); x.translate(it.x, it.y); x.rotate(it.r);
      if (it.t === 'gift') { x.fillStyle = it.c; x.fillRect(-16, -16, 32, 32); x.fillStyle = '#fff'; x.fillRect(-3, -16, 6, 32); x.fillRect(-16, -3, 32, 6); x.beginPath(); x.ellipse(-6, -19, 6, 4, -0.5, 0, 7); x.ellipse(6, -19, 6, 4, 0.5, 0, 7); x.fill(); }
      else if (it.t === 'star') { x.fillStyle = '#ffd38d'; x.shadowColor = '#ffd38d'; x.shadowBlur = 16; x.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 8 : 20, a = i * Math.PI / 5 - Math.PI / 2; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); x.fill(); }
      else { x.fillStyle = '#1b1b22'; x.beginPath(); x.moveTo(-15, 4); x.lineTo(-8, -13); x.lineTo(9, -14); x.lineTo(16, 2); x.lineTo(6, 14); x.lineTo(-10, 12); x.closePath(); x.fill(); x.fillStyle = '#555'; x.fillRect(-4, -8, 6, 4); }
      x.restore();
    }
    function frame(now) {
      if (!running) return;
      const dt = Math.min(0.05, (now - last) / 1000 || 0); last = now; elapsed += dt;
      const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#071226'); g.addColorStop(1, '#1b3560'); x.fillStyle = g; x.fillRect(0, 0, W, H);
      x.fillStyle = '#fff'; for (const s of snow) { s[1] += s[2] * 30 * dt; if (s[1] > H) { s[1] = -4; s[0] = Math.random() * W; } x.globalAlpha = 0.6; x.fillRect(s[0], s[1], s[2] * 1.6, s[2] * 1.6); } x.globalAlpha = 1;
      x.fillStyle = '#eef4ff'; x.fillRect(0, H - 22, W, 22);
      if (!over) {
        if (dir) target = Math.max(60, Math.min(W - 60, target + dir * 520 * dt));
        px += (target - px) * Math.min(1, dt * 14);
        spawn -= dt; const speed = 150 + elapsed * 6;
        if (spawn <= 0) { const r = Math.random(); items.push({ x: 30 + Math.random() * (W - 60), y: -20, t: r < 0.18 + Math.min(0.12, elapsed / 300) ? 'coal' : r > 0.93 ? 'star' : 'gift', c: COL[Math.floor(Math.random() * COL.length)], r: 0, vr: (Math.random() - 0.5) * 2, v: speed * (0.8 + Math.random() * 0.5) }); spawn = Math.max(0.35, 0.9 - elapsed / 90); }
        for (const it of items) { it.y += it.v * dt; it.r += it.vr * dt;
          if (!it.done && it.y > H - 100 && it.y < H - 40 && Math.abs(it.x - px) < 66) { it.done = true; if (it.t === 'coal') { lives--; flash = 0.3; if (lives <= 0) { over = true; if (score > best) { best = score; try { localStorage.setItem('npBest', String(best)); } catch { /* */ } } } } else score += it.t === 'star' ? 5 : 1; }
        }
        items = items.filter((it) => !it.done && it.y < H + 30);
      }
      items.forEach(drawItem); drawSleigh(px);
      if (flash > 0) { flash -= dt; x.fillStyle = `rgba(226,71,92,${flash})`; x.fillRect(0, 0, W, H); }
      x.fillStyle = '#fff'; x.font = '800 22px Figtree, sans-serif'; x.textAlign = 'left'; x.fillText(`${L.score}: ${score}`, 18, 34); x.textAlign = 'right'; x.fillText(`${'❤️'.repeat(Math.max(0, lives))}  ${L.best}: ${best}`, W - 18, 34);
      if (over) { x.fillStyle = '#0b1630dd'; x.fillRect(0, 0, W, H); x.textAlign = 'center'; x.fillStyle = '#ffd38d'; x.font = '800 54px Unbounded, Figtree, sans-serif'; x.fillText(L.gameOver, W / 2, H / 2 - 30); x.fillStyle = '#fff'; x.font = '700 28px Figtree, sans-serif'; x.fillText(`${L.score}: ${score} · ${L.best}: ${best}`, W / 2, H / 2 + 20); x.font = '700 22px Figtree, sans-serif'; x.fillText(L.playAgain + ' →', W / 2, H / 2 + 70); }
      raf = requestAnimationFrame(frame);
    }
    function start() { score = 0; lives = 3; items = []; elapsed = 0; spawn = 0.5; over = false; px = target = W / 2; running = true; last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); }
    function intro() { const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#071226'); g.addColorStop(1, '#1b3560'); x.fillStyle = g; x.fillRect(0, 0, W, H); stars(x, W, H, 60); drawSleigh(W / 2); x.textAlign = 'center'; x.fillStyle = '#ffd38d'; x.font = '800 46px Unbounded, Figtree, sans-serif'; x.fillText(L.tGame, W / 2, 180); x.fillStyle = '#fff'; x.font = '700 24px Figtree, sans-serif'; x.fillText(L.gameStart, W / 2, 240); }
    const toX = (e) => { const r = cv.getBoundingClientRect(); return ((e.clientX - r.left) / r.width) * W; };
    cv.addEventListener('pointerdown', (e) => { if (!running || over) start(); target = toX(e); cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', (e) => { if (running) target = Math.max(60, Math.min(W - 60, toX(e))); });
    const key = (e) => { if (!dlg.open) return; if (e.key === 'ArrowLeft') { dir = -1; e.preventDefault(); } else if (e.key === 'ArrowRight') { dir = 1; e.preventDefault(); } else if ((e.key === ' ' || e.key === 'Enter') && (!running || over) && document.activeElement === cv) { e.preventDefault(); start(); } };
    const keyUp = (e) => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') dir = 0; };
    addEventListener('keydown', key); addEventListener('keyup', keyUp);
    fonts().then(intro); intro(); cv.focus();
  }
  F.openGame = openGame; F.openElf = openElf; F.openShare = openShare;

  // ---------- Christmas Eve: Santa is near you ----------
  if (API) {
    const toast = el('div', 'np-toast', '<i aria-hidden="true">🔔</i><span></span><button type="button">OK</button>');
    toast.setAttribute('role', 'status'); document.body.appendChild(toast);
    let hideT = 0;
    const say = (icon, text) => { toast.querySelector('i').textContent = icon; toast.querySelector('span').textContent = text; toast.classList.add('show'); clearTimeout(hideT); hideT = setTimeout(() => toast.classList.remove('show'), 12000); };
    toast.querySelector('button').onclick = () => toast.classList.remove('show');
    const NEAR = ES ? ['¡Santa ya casi llega a tu casa! Hora de dormir 😴', (c) => `🎁 ¡Santa acaba de pasar por ${c}!`] : ['Santa is almost at your house! Time for bed 😴', (c) => `🎁 Santa just visited ${c}!`];
    let mine = null, mineKey = '', fired = '';
    setInterval(() => {
      const you = API.you(); if (!you) return;
      const k = you.lat + '/' + you.lon; if (k !== mineKey) { mine = myStop(); mineKey = k; }
      if (!mine) return;
      const t = API.now(), T = API.atStop(mine);
      if (t < T - 20 * 60000) { fired = ''; return; }
      if (t < T && fired === '') {
        fired = 'near'; say('🛷', NEAR[0]);
        if (API.focus && API.globeOn && API.globeOn()) API.focus(you.lat, you.lon, 2.2, 15000);
        if (document.getElementById('musicBtn')?.getAttribute('aria-pressed') === 'true') { try { const AC = window.AudioContext || window.webkitAudioContext, c = new AC(), t0 = c.currentTime; for (let i = 0; i < 12; i++) { const o = c.createOscillator(), g = c.createGain(), tt = t0 + i * 0.1; o.type = 'triangle'; o.frequency.value = 2400 + Math.random() * 1200; g.gain.setValueAtTime(0.0001, tt); g.gain.exponentialRampToValueAtTime(0.05, tt + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, tt + 0.3); o.connect(g); g.connect(c.destination); o.start(tt); o.stop(tt + 0.35); } setTimeout(() => c.close(), 2500); } catch { /* */ } }
      } else if (t >= T && t < T + 15 * 60000 && fired !== 'here') { fired = 'here'; say('🎄', NEAR[1](mine.name)); }
    }, 1000);
  }
})();
