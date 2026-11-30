// Orvix Santa Tracker: English / Spanish. Spanish browsers get Spanish; ?lang=en|es or the header switch overrides.
// Runs in <head> and translates text as the page builds and updates (no cookies; the choice is kept in localStorage).
(() => {
  const q = new URLSearchParams(location.search).get('lang');
  let saved = null; try { saved = localStorage.getItem('santaLang'); } catch { /* private mode */ }
  if (q === 'es' || q === 'en') { saved = q; try { localStorage.setItem('santaLang', q); } catch { /* */ } }
  const lang = (saved || ((navigator.language || '').toLowerCase().startsWith('es') ? 'es' : 'en')) === 'es' ? 'es' : 'en';
  window.SANTA_LANG = lang;
  // The Spanish URL is its own page for search engines: point its canonical at itself.
  if (q === 'es') document.addEventListener('DOMContentLoaded', () => { const c = document.querySelector('link[rel=canonical]'); if (c) c.href = location.origin + location.pathname + '?lang=es'; });
  window.santaSetLang = (l) => { try { localStorage.setItem('santaLang', l); } catch { /* */ } const u = new URL(location.href); u.searchParams.set('lang', l); location.href = u.toString(); };
  // Header switch (added on both pages once the header exists)
  const addSwitch = () => {
    if (document.getElementById('langBtn')) return;
    let spot = document.querySelector('.hdr-actions');
    if (!spot) { // letter page: wrap the header link so the switch sits next to it
      const link = document.querySelector('header a.btn-ghost'); if (!link) return;
      spot = document.createElement('div'); spot.className = 'hdr-actions'; link.before(spot); spot.appendChild(link);
    }
    const b = document.createElement('button'); b.type = 'button'; b.id = 'langBtn'; b.setAttribute('data-no-tr', '');
    b.className = spot.querySelector('.share') ? 'share lang-btn' : 'btn btn-ghost lang-btn';
    const other = lang === 'es' ? ['English', 'EN'] : ['Español', 'ES'];
    b.innerHTML = `<span class="lb-long">${other[0]}</span><span class="lb-short">${other[1]}</span>`; b.lang = lang === 'es' ? 'en' : 'es';
    b.setAttribute('aria-label', lang === 'es' ? 'Switch to English' : 'Cambiar a español');
    b.onclick = () => window.santaSetLang(lang === 'es' ? 'en' : 'es');
    spot.prepend(b);
  };
  document.addEventListener('DOMContentLoaded', addSwitch);
  if (lang !== 'es') return;
  document.documentElement.lang = 'es';

  const D = {
    // Tracker
    'Track Santa': 'Rastrea a Santa', 'From the North Pole to your doorstep. Follow Santa’s Christmas Eve flight.': 'Del Polo Norte a tu puerta. Sigue el vuelo de Santa en Nochebuena.',
    'Santa reaches you in…': 'Santa llega a tu casa en…', Days: 'Días', Hours: 'Horas', Min: 'Min', Sec: 'Seg', 'Around midnight in your time zone.': 'Alrededor de la medianoche en tu zona horaria.',
    'Launch practice flight': 'Lanzar vuelo de práctica', '✉ Write to Santa': '✉ Escríbele a Santa', Snowfall: 'Nieve', 'At the gate': 'En la puerta', 'Loading the sleigh': 'Cargando el trineo',
    'Waiting for takeoff': 'Esperando el despegue', 'Awaiting takeoff': 'Esperando el despegue', 'Santa’s flight map': 'Mapa del vuelo de Santa', Globe: 'Globo', 'Flat map': 'Mapa plano',
    'Follow Santa': 'Seguir a Santa', 'Expand map': 'Ampliar mapa', 'Close map': 'Cerrar mapa', Delivered: 'Entregado', 'Next stop': 'Próxima parada', 'Night side (city lights)': 'Lado nocturno (luces de ciudades)',
    'You (about, from your time zone)': 'Tú (aprox., por tu zona horaria)', You: 'Tú', '📍 Use my exact location': '📍 Usar mi ubicación exacta', '📍 Finding you…': '📍 Buscándote…', '📍 Location not shared': '📍 Ubicación no compartida',
    'Last delivery': 'Última entrega', 'Next delivery': 'Próxima entrega', 'Practice flight': 'Vuelo de práctica', Play: 'Reproducir', Pause: 'Pausa', Slow: 'Lento', Fast: 'Rápido',
    'Back to live': 'Volver al vivo', 'Pinch with two fingers to zoom': 'Pellizca con dos dedos para acercar', 'Drag to spin, pinch with two fingers to zoom': 'Arrastra para girar, pellizca con dos dedos para acercar', 'Jump to a stop': 'Ir a una parada', 'Choose a city': 'Elige una ciudad', 'Next stop in': 'Próxima parada en', 'First stop in': 'Primera parada en',
    'Miles flown': 'Millas voladas', 'Avg. speed · mph': 'Velocidad media · mph', 'Places visited': 'Lugares visitados', 'Countries and territories': 'Países y territorios', 'Gifts delivered': 'Regalos entregados',
    'Cookies eaten': 'Galletas comidas', 'Carrots for the reindeer': 'Zanahorias para los renos', 'Just delivered': 'Recién entregado', 'Santa reaches you': 'Santa llega a tu casa', Midnight: 'Medianoche',
    'Times in': 'Horas en', 'Next stops': 'Próximas paradas', 'First stops': 'Primeras paradas', 'All stops': 'Todas las paradas', 'All stops delivered': 'Todas las paradas entregadas',
    'Track your own flight with Jetpal': 'Sigue tu propio vuelo con Jetpal', 'Check when to leave, find your gate and bag carousel, and play offline games in airplane mode.': 'Mira cuándo salir, encuentra tu puerta y la cinta de equipaje, y juega sin conexión en modo avión.',
    'Get Jetpal for iPhone': 'Descarga Jetpal para iPhone',
    'Orvix Santa Tracker is made by Orvix Studios LLC, the makers of Jetpal. Santa’s route, times and numbers are our own and just for fun.': 'Orvix Santa Tracker es de Orvix Studios LLC, los creadores de Jetpal. La ruta, las horas y las cifras de Santa son nuestras y solo por diversión.',
    'Not affiliated with or endorsed by NORAD or any government agency. Map from Natural Earth (public domain).': 'No está afiliado ni respaldado por NORAD ni por ninguna agencia gubernamental. Mapa de Natural Earth (dominio público).',
    'Imagery: NASA · Places: Natural Earth': 'Imágenes: NASA · Lugares: Natural Earth', 'Share tracker': 'Compartir', Music: 'Música', 'Music on': 'Música activada',
    'Santa has visited your area': 'Santa ya visitó tu zona', 'Check under the tree!': '¡Mira debajo del árbol!', 'Delivered. Check under the tree!': 'Entregado. ¡Mira debajo del árbol!',
    'Santa came by. See you next year!': 'Santa ya pasó. ¡Hasta el próximo año!', 'Santa has launched!': '¡Santa ha despegado!', 'Heading home to the North Pole.': 'De regreso al Polo Norte.',
    'Back at the North Pole': 'De vuelta en el Polo Norte', 'Flight complete': 'Vuelo completado', 'Every stop delivered. Merry Christmas!': 'Todas las paradas entregadas. ¡Feliz Navidad!',
    Done: 'Listo', Scheduled: 'Programado', 'North Pole': 'Polo Norte', 'In the air': 'En el aire', Delivering: 'Repartiendo', 'Link copied!': '¡Enlace copiado!', Copied: '¡Copiado!',
    // attributes
    Close: 'Cerrar', 'Map legend': 'Leyenda del mapa', 'Map view': 'Vista del mapa', 'Move through Santa’s flight': 'Recorre el vuelo de Santa', 'Orvix Santa Tracker home': 'Inicio de Orvix Santa Tracker',
    'Practice flight speed': 'Velocidad del vuelo de práctica', 'When Santa reaches you': 'Cuándo llega Santa', 'World map with Santa’s route': 'Mapa mundial con la ruta de Santa', 'Write a letter to Santa': 'Escríbele una carta a Santa',
    'Zoom in': 'Acercar', 'Zoom out': 'Alejar', 'Play Christmas music': 'Música navideña', 'Your location stays on this device. It is never sent or saved.': 'Tu ubicación se queda en este dispositivo. Nunca se envía ni se guarda.',
    'Globe showing day, night and Santa’s position': 'Globo con el día, la noche y la posición de Santa', 'Write to Santa: elves deliver a toy train full of letters to Santa at his desk': 'Escríbele a Santa: los duendes llevan un tren lleno de cartas a Santa',
    // Letter page
    'Write to Santa': 'Escríbele a Santa', 'Your letter flies straight to the North Pole, and Santa writes back! A grown-up helps you mail it.': '¡Tu carta vuela directo al Polo Norte y Santa te responde! Un adulto te ayuda a enviarla.',
    'Write a letter': 'Escribir una carta', 'Grown-ups: read letters': 'Adultos: leer cartas', 'Dear Santa,': 'Querido Santa:', 'My name is': 'Me llamo', 'your first name': 'tu nombre',
    'This year I\'ve been…': 'Este año he sido…', 'For Christmas I wish for:': 'Para Navidad quiero:', 'a wish…': 'un deseo…', '+ add another wish': '+ agregar otro deseo', 'P.S.': 'P.D.',
    'Tell Santa anything! Your favorite cookies, what you did this year, a question for the reindeer…': '¡Cuéntale a Santa lo que quieras! Tus galletas favoritas, lo que hiciste este año, una pregunta para los renos…',
    'Love,': 'Con cariño,', me: 'yo', 'Pick your paper': 'Elige tu papel', '✉ Mail my letter': '✉ Enviar mi carta', '🖨 Print my letter': '🖨 Imprimir mi carta',
    'A grown-up enters their email to send it. Only they can read your letters.': 'Un adulto pone su correo para enviarla. Solo él o ella puede leer tus cartas.',
    'Off to the North Pole!': '¡Rumbo al Polo Norte!', 'Santa is reading your letter': 'Santa está leyendo tu carta', 'Santa wrote back!': '¡Santa te respondió!', 'From the desk of Santa Claus': 'Del escritorio de Santa Claus',
    'SANTA\'S WORKSHOP · NORTH POLE': 'TALLER DE SANTA · POLO NORTE', '🖨 Print Santa\'s letter': '🖨 Imprimir la carta de Santa', '🏅 Get my Nice List certificate': '🏅 Mi certificado de la Lista de Buenos',
    'Write another letter': 'Escribir otra carta', 'See all letters': 'Ver todas las cartas', 'Grown-ups only': 'Solo para adultos',
    'Sign in with the email you used to mail the letters. We\'ll send you a 6-digit code.': 'Entra con el correo que usaste para enviar las cartas. Te enviaremos un código de 6 dígitos.',
    'Your email': 'Tu correo', 'Send my code': 'Enviar mi código', 'Code from your email': 'Código de tu correo', Back: 'Atrás', 'Sign in': 'Entrar', 'Sign out': 'Cerrar sesión',
    'Privacy note for parents': 'Nota de privacidad para padres', 'Grown-ups mail the letters.': 'Los adultos envían las cartas.',
    'Kids don\'t have accounts. A parent or guardian verifies their email with a one-time code before anything is sent.': 'Los niños no tienen cuenta. Un padre, madre o tutor verifica su correo con un código antes de enviar nada.',
    'What we keep:': 'Qué guardamos:', 'the parent\'s email, the child\'s first name, the wish list and message, and Santa\'s reply. Please don\'t put addresses, phone numbers or last names in a letter.': 'el correo del adulto, el nombre del niño, la lista de deseos, el mensaje y la respuesta de Santa. Por favor no pongas direcciones, teléfonos ni apellidos en la carta.',
    'Who can read it:': 'Quién puede leerla:', 'only the parent who mailed it. Letters are never shown publicly, sold, or used for ads.': 'solo el adulto que la envió. Las cartas nunca se muestran en público, no se venden ni se usan para anuncios.',
    'Santa\'s reply': 'La respuesta de Santa', 'is written by an AI service (Anthropic\'s Claude), which receives the letter text to write the reply and does not use it to train its models.': 'la escribe un servicio de IA (Claude, de Anthropic), que recibe el texto de la carta para responder y no lo usa para entrenar sus modelos.',
    'Delete anytime:': 'Borra cuando quieras:', 'sign in under "Grown-ups" and delete any letter. Questions:': 'entra en "Adultos" y borra cualquier carta. Preguntas:',
    'Orvix Santa Tracker is a just-for-fun site from Orvix Studios. Not affiliated with NORAD.': 'Orvix Santa Tracker es un sitio solo por diversión de Orvix Studios. No está afiliado a NORAD.',
    'Back to the Santa Tracker': 'Volver al rastreador de Santa', 'Made with ❄️ by Orvix ·': 'Hecho con ❄️ por Orvix ·', 'Grown-up time!': '¡Hora de un adulto!',
    'To mail this letter to the North Pole, a parent or guardian enters their email. We\'ll send a 6-digit code.': 'Para enviar esta carta al Polo Norte, un padre, madre o tutor pone su correo. Enviaremos un código de 6 dígitos.',
    'Parent\'s email': 'Correo del adulto', 'I\'m this child\'s parent or guardian, and I agree to the': 'Soy el padre, la madre o el tutor de este niño y acepto la', 'privacy note': 'nota de privacidad',
    'Not now': 'Ahora no', 'Send code': 'Enviar código', '6-digit code': 'Código de 6 dígitos', '✉ Mail it!': '✉ ¡Enviar!', 'Santa’s reply': 'La respuesta de Santa', 'Santa is still writing…': 'Santa todavía está escribiendo…',
    Print: 'Imprimir', Delete: 'Borrar', 'Tap again to delete forever': 'Toca otra vez para borrar para siempre', 'Draft saved ✓': 'Borrador guardado ✓', 'Write your name first!': '¡Primero escribe tu nombre!',
    'Add a wish or a message for Santa!': '¡Agrega un deseo o un mensaje para Santa!', 'Please enter a valid email.': 'Escribe un correo válido.', 'Please check the box to continue.': 'Marca la casilla para continuar.',
    'Enter the 6-digit code from your email.': 'Escribe el código de 6 dígitos de tu correo.', 'Sending…': 'Enviando…', 'Checking…': 'Comprobando…', 'Mailing…': 'Enviando…',
    'Please wait a minute before asking for another code.': 'Espera un minuto antes de pedir otro código.', 'That code didn’t work. Check it, or go back for a new one.': 'Ese código no funcionó. Revísalo o vuelve atrás para pedir otro.',
    'The North Pole mail is snowed in. Please try again in a moment.': 'El correo del Polo Norte está cubierto de nieve. Inténtalo de nuevo en un momento.',
    'Santa’s mailroom opens very soon! Your draft is saved.': '¡El correo de Santa abre muy pronto! Tu borrador está guardado.', 'Santa’s mailroom opens very soon!': '¡El correo de Santa abre muy pronto!',
    'Opening the mailbag…': 'Abriendo el saco de cartas…', 'No letters yet. Help your little one write one!': 'Todavía no hay cartas. ¡Ayuda a tu peque a escribir una!', 'No letters yet.': 'Todavía no hay cartas.',
    'Couldn’t open the mailbag. Try again in a moment.': 'No pudimos abrir el saco de cartas. Inténtalo en un momento.',
    'the nicest of the nice! 😇': '¡el más bueno de los buenos! 😇', 'super nice! 🌟': '¡súper bueno! 🌟', 'pretty nice 🙂': 'bastante bueno 🙂', 'nice most of the time 😅': 'bueno casi siempre 😅',
    'working on it! 🙈': '¡en eso estoy! 🙈', 'a little naughty… but trying! 😬': 'un poquito travieso… ¡pero lo intento! 😬', Wish: 'Deseo', 'Remove wish': 'Quitar deseo', 'Add a sticker': 'Agregar una pegatina',
    'Candy cane': 'Bastón de caramelo', Reindeer: 'Reno', Snowy: 'Nevado',
    'Send a postcard': 'Enviar una postal', 'Christmas Around the World': 'La Navidad en el mundo', "This year's question:": 'La pregunta de este año:', 'What treat do you leave for Santa?': '¿Qué le dejas a Santa?',
    'Your postcard': 'Tu postal', 'Country (optional)': 'País (opcional)', "Don't show a country": 'No mostrar el país', '📮 Send my postcard': '📮 Enviar mi postal',
    'Please leave out names, emails, phone numbers, schools and street addresses. An elf reads every postcard before it goes on the wall.': 'Por favor no pongas nombres, correos, teléfonos, escuelas ni direcciones. Un duende lee cada postal antes de colgarla en el muro.',
    'Preview: this is all that will be shown': 'Vista previa: esto es todo lo que se mostrará', 'See the postcard wall': 'Ver el muro de postales', '📮 Postcard sent!': '📮 ¡Postal enviada!',
    "Thanks! Your postcard is in the elves' mail sack. It will go up on the wall once an elf checks it.": '¡Gracias! Tu postal está en el saco de los duendes. Aparecerá en el muro cuando un duende la revise.',
    'Send another': 'Enviar otra', 'Back to the tracker': 'Volver al rastreador', 'Hot cocoa and gingerbread, plus carrots for the reindeer!': '¡Chocolate caliente y galletas de jengibre, y zanahorias para los renos!',
    'From a friend of the North Pole': 'De un amigo del Polo Norte', 'Write a few words first.': 'Escribe unas palabras primero.', 'Please leave out emails, links and phone numbers.': 'Por favor no pongas correos, enlaces ni teléfonos.',
    "🔔 Email me on Christmas Eve when Santa takes off, and again when he's about an hour away.": '🔔 Envíenme un correo en Nochebuena cuando Santa despegue, y otro cuando esté a una hora.',
    "To send a postcard, a grown-up enters their email. We'll send a 6-digit code. Your email is never shown.": 'Para enviar una postal, un adulto pone su correo. Enviaremos un código de 6 dígitos. Tu correo nunca se muestra.',
    "I'm a grown-up (18 or older), and I agree to the": 'Soy adulto (18 años o más) y acepto la', '📮 Send it!': '📮 ¡Enviar!', '🔔 Christmas Eve reminder emails:': '🔔 Recordatorios de Nochebuena por correo:',
    On: 'Activados', Off: 'Desactivados', 'Turn off': 'Desactivar', 'Turn on': 'Activar', 'Tap again to remove': 'Toca otra vez para quitar',
  };
  const DAY = { Mon: 'lun.', Tue: 'mar.', Wed: 'mié.', Thu: 'jue.', Fri: 'vie.', Sat: 'sáb.', Sun: 'dom.' };
  const WEEK = { Monday: 'lunes', Tuesday: 'martes', Wednesday: 'miércoles', Thursday: 'jueves', Friday: 'viernes', Saturday: 'sábado', Sunday: 'domingo' };
  const P = [
    [/^([\d,]+) \/ ([\d,]+) delivered$/, '$1 / $2 entregados'],
    [/^(\d+) of (\d+)$/, '$1 de $2'],
    [/^Takeoff in (.+)$/, 'Despegue en $1'],
    [/^In (.+)\. Time for bed soon!$/, 'En $1. ¡Pronto a dormir!'],
    [/^Arriving in (.+)$/, 'Llega en $1'],
    [/^Last delivery: (.+)$/, 'Última entrega: $1'],
    [/^Next stop: (.+), (\d{1,2}:\d{2}.*?) your time\.$/, 'Próxima parada: $1, a las $2, tu hora.'],
    [/^Next stop: (.+)$/, 'Próxima parada: $1'],
    [/^Takeoff (.+), your time\.$/, 'Despegue: $1, tu hora.'],
    [/^(.+) into Christmas Day, with (.+)$/, 'Noche del 24 al 25 de diciembre, con $2'],
    [/^(.+) into Christmas Day, between (.+) and (.+)$/, 'Noche del 24 al 25 de diciembre, entre $2 y $3'],
    [/^All ([\d,]+) places delivered\. Merry Christmas!$/, '¡Los $1 lugares entregados! ¡Feliz Navidad!'],
    [/^([\d,]+) places in (\d+) countries and territories\. Counts are just for fun\.$/, '$1 lugares en $2 países y territorios. Las cifras son solo por diversión.'],
    [/^Off to the North Pole, (.+)!$/, '¡Rumbo al Polo Norte, $1!'],
    [/^Mailing as (.+)\.$/, 'Enviando como $1.'],
    [/^Sending as (.+)\.$/, 'Enviando como $1.'],
    [/^From ([^.!?]+)$/, 'Desde $1'],
    [/^Signed in as (.+)$/, 'Sesión iniciada como $1'],
    [/^We sent a code to (.+)\. It may take a minute \(check spam too\)\.$/, 'Enviamos un código a $1. Puede tardar un minuto (revisa también el correo no deseado).'],
    [/^(.+)’s letter$/, 'Carta de $1'],
    [/^Nice-o-meter (\d+)%$/, 'Bondad $1%'],
  ];
  const tr = (s) => {
    const k = s.trim(); if (!k || !/[A-Za-z]/.test(k)) return s;
    let out = D[k];
    if (out == null) {
      out = k; let hit = false;
      for (const [re, rep] of P) if (re.test(out)) { out = out.replace(re, rep); hit = true; break; }
      const d = out.replace(/\b(Mon|Tue|Wed|Thu|Fri|Sat|Sun)\b(?= \d)/g, (m) => DAY[m]).replace(/\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/g, (m) => WEEK[m]).replace(/\bDecember (\d+)( at)?/g, (m, d, at) => `${d} de diciembre${at ? ' a las' : ''}`);
      if (d !== out) { out = d; hit = true; }
      if (!hit) return s;
    }
    return s.replace(k, out);
  };
  const ATTR = ['placeholder', 'aria-label', 'title', 'alt'];
  const skip = (n) => n && n.closest && n.closest('script,style,textarea,input,[data-no-tr],.np-city-box ul');
  function doText(n) { if (skip(n.parentElement)) return; const v = tr(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; }
  function doEl(e) {
    if (skip(e) && !(e.tagName === 'INPUT' || e.tagName === 'TEXTAREA')) return;
    for (const a of ATTR) { const v = e.getAttribute && e.getAttribute(a); if (v) { const t = tr(v); if (t !== v) e.setAttribute(a, t); } }
  }
  function walk(root) {
    if (root.nodeType === 3) return doText(root);
    if (root.nodeType !== 1) return;
    doEl(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let n; while ((n = w.nextNode())) n.nodeType === 3 ? doText(n) : doEl(n);
  }
  const mo = new MutationObserver((list) => {
    for (const m of list) {
      if (m.type === 'characterData') doText(m.target);
      else if (m.type === 'attributes') doEl(m.target);
      else m.addedNodes.forEach(walk);
    }
  });
  mo.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR });
  document.addEventListener('DOMContentLoaded', () => { walk(document.body); document.title = document.title.startsWith('Santa Tracker') ? 'Rastreador de Santa 2026: sigue a Santa en vivo en Nochebuena | Orvix'
    : document.title.startsWith('Write a Letter') ? 'Escríbele una carta a Santa (gratis, Santa te responde) | Orvix Santa Tracker'
    : document.title.replace('Write to Santa', 'Escríbele a Santa');
    const md = document.querySelector('meta[name=description]');
    if (md && /3D globe/.test(md.content)) md.content = 'Rastreador de Santa gratis: sigue el trineo de Santa en vivo en Nochebuena en un globo 3D, mira cuándo llega a tu ciudad, escríbele una carta a Santa y recibe respuesta, además de calendario de adviento y juegos.';
    else if (md && /Write a letter/.test(md.content)) md.content = 'Escríbele una carta a Santa y envíala directo al Polo Norte. ¡Santa te responde! Los padres guardan cada carta en privado.'; });
})();
