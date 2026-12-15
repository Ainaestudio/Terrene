(() => {
  const hdr = document.getElementById('hdr');
  const onScroll = () => hdr.classList.toggle('is-solid', scrollY > innerHeight * 0.75);
  addEventListener('scroll', onScroll, {passive: true}); onScroll();

  const burger = document.getElementById('burger');
  burger.addEventListener('click', () => {
    const open = hdr.classList.toggle('menu-open');
    burger.setAttribute('aria-expanded', open);
  });
  document.querySelectorAll('#nav a').forEach(a => a.addEventListener('click', () => {
    hdr.classList.remove('menu-open'); burger.setAttribute('aria-expanded', false);
  }));

  // reveal
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), {rootMargin: '0px 0px -8% 0px'}) : null;
  document.querySelectorAll('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('in'));

  // filtros: menú lateral de categorías
  const cards = document.querySelectorAll('.card');
  const items = document.querySelectorAll('.side__item');
  const grid = document.getElementById('grid');
  const setFilter = f => {
    items.forEach(it => it.classList.toggle('is-active', it.dataset.filter === f));
    cards.forEach(c => {
      const hide = f !== 'all' && c.dataset.cat !== f;
      c.classList.toggle('is-hidden', hide);
      if (!hide) c.classList.add('in');
    });
  };
  items.forEach(it => it.addEventListener('click', () => {
    setFilter(it.dataset.filter);
    if (grid.getBoundingClientRect().top < 0) document.getElementById('coleccion').scrollIntoView({behavior: 'smooth'});
  }));

  // políticas: pop up negro a pantalla completa
  const POL = {"compra": {"t": "Políticas de compra", "intro": "Cada mueble Terrené se fabrica a pedido, a partir de madera rescatada. Así funciona el proceso de compra, desde la cotización hasta la entrega.", "s": [["Cotización", "Escríbenos por WhatsApp, correo o Instagram con la pieza que te interesa y, si la necesitas a medida, las dimensiones de tu espacio. Te enviamos una cotización con medidas, madera, terminación y valor."], ["Anticipo", "Para iniciar la fabricación se requiere el pago del 50% del valor total como anticipo. Con ese pago reservamos la madera y agendamos tu pieza en el taller."], ["Saldo", "El 50% restante se paga una vez terminado el mueble, antes de la entrega o del despacho. Te avisamos y enviamos fotos cuando la pieza esté lista."], ["Medios de pago", "Recibimos transferencia bancaria. Los datos se envían junto con la cotización aprobada."], ["Modificaciones", "Cualquier cambio solicitado una vez iniciada la fabricación puede implicar costos adicionales y extender los plazos de entrega."]]}, "envio": {"t": "Políticas de envío", "intro": "Nuestros muebles son piezas grandes y únicas, por eso cada despacho se coordina de forma personalizada.", "s": [["Costo", "El costo de envío no está incluido en el valor del mueble. Se cotiza y se paga por separado una vez que la pieza está terminada, según su tamaño y destino."], ["Cobertura", "Despachamos dentro de Santiago y a regiones, a través de transporte de confianza. También puedes coordinar el retiro de tu pieza con nosotros."], ["Coordinación", "Acordamos contigo el día y el rango horario de entrega. Es importante que alguien pueda recibir el mueble y que el acceso permita su ingreso."], ["Recepción", "Al momento de la entrega, revisa el mueble junto a quien lo despacha. Cualquier observación debe informarse en ese instante."]]}, "devolucion": {"t": "Políticas de devolución", "intro": "Como cada pieza se fabrica especialmente para ti, nuestras condiciones de devolución son distintas a las de un producto en stock.", "s": [["Fabricación a pedido", "Todos los muebles Terrené son fabricados a pedido, por lo que no se realizan devoluciones ni reembolsos una vez iniciada la producción."], ["Antes de fabricar", "Si necesitas anular tu pedido antes de que comience la fabricación, escríbenos lo antes posible y revisaremos tu caso."], ["Al recibir", "Revisa tu mueble al momento de la entrega. Si notas algún problema de fabricación, infórmalo en ese instante para buscar juntos una solución."], ["Madera natural", "Las variaciones de tono, veta, textura y nudos son propias de la madera rescatada y no constituyen fallas ni defectos, por lo que no son motivo de devolución."]]}, "plazos": {"t": "Plazos de entrega", "intro": "Trabajamos sin apuro y con dedicación: cada pieza se selecciona, se trabaja y se termina a mano.", "s": [["Plazo de fabricación", "Los plazos se conversan y acuerdan al momento de cotizar, según la pieza, sus medidas y la carga del taller."], ["Inicio", "El plazo comienza a correr desde la confirmación del anticipo del 50%."], ["Avisos", "Te mantenemos al tanto del avance y te avisamos apenas tu mueble esté terminado para coordinar el pago del saldo y la entrega."], ["Cambios", "Las modificaciones solicitadas durante la fabricación pueden extender el plazo acordado."]]}, "garantia": {"t": "Garantía y cuidado", "intro": "La madera rescatada ya vivió una historia; con algunos cuidados simples, tu mueble seguirá acompañándote por muchos años.", "s": [["Responsabilidad", "Terrené no se hace responsable por daños ocasionados por terceros, mal uso, golpes, manipulación indebida, traslado posterior a la entrega, ni por condiciones externas ajenas a la fabricación."], ["Materialidad", "Al tratarse de madera natural, pueden existir variaciones de tono, veta, textura y nudos. Son parte de su carácter y no constituyen fallas."], ["Limpieza", "Limpia con un paño suave y seco, o levemente húmedo. Evita productos abrasivos, cloro o químicos fuertes que dañen la terminación."], ["Ubicación", "Evita la exposición directa y prolongada al sol, a la lluvia o a fuentes de calor como estufas; la madera puede moverse o cambiar de tono."], ["Uso diario", "Usa posavasos y bases para objetos calientes o húmedos, y levanta el mueble en vez de arrastrarlo para cuidar sus uniones."]]}};
  const pol = document.getElementById('pol');
  let polLast = null;
  const esc = s => s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const showPol = k => {
    const d = POL[k]; if (!d) return;
    document.getElementById('pol-title').textContent = d.t;
    document.getElementById('pol-intro').textContent = d.intro;
    document.getElementById('pol-list').innerHTML = d.s.map((s, i) =>
      `<div class="pol__item"><span>${String(i + 1).padStart(2, '0')}</span><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div>`).join('');
    document.getElementById('pol-nav').innerHTML = Object.keys(POL).map(key =>
      `<button type="button" data-k="${key}" class="${key === k ? 'is-on' : ''}">/ ${esc(POL[key].t)}</button>`).join('');
    pol.scrollTop = 0;
  };
  const openPol = (k, from) => {
    polLast = from || null; showPol(k);
    pol.hidden = false; document.documentElement.style.overflow = 'hidden';
    requestAnimationFrame(() => pol.classList.add('is-open'));
    document.getElementById('pol-x').focus();
  };
  const closePol = () => {
    pol.classList.remove('is-open'); document.documentElement.style.overflow = '';
    setTimeout(() => { pol.hidden = true; }, 350);
    if (polLast) polLast.focus();
  };
  document.querySelectorAll('[data-policy]').forEach(a => a.addEventListener('click', ev => { ev.preventDefault(); openPol(a.dataset.policy, a); }));
  document.getElementById('pol-x').addEventListener('click', closePol);
  document.getElementById('pol-nav').addEventListener('click', ev => { const b = ev.target.closest('button[data-k]'); if (b) showPol(b.dataset.k); });
  addEventListener('keydown', ev => { if (ev.key === 'Escape' && !pol.hidden) closePol(); });

  // menú: marca la sección actual
  const links = [...document.querySelectorAll('#nav a')];
  const secIO = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('is-current', a.getAttribute('href') === '#' + e.target.id));
  }), {rootMargin: '-45% 0px -50% 0px'});
  ['nosotros', 'coleccion', 'condiciones', 'contacto'].forEach(id => { const el = document.getElementById(id); if (el) secIO.observe(el); });

  // carrusel: duplica las piezas para el loop y abre la ficha al hacer clic
  const track = document.getElementById('marquee-track');
  if (track) {
    const base = [...track.children];
    const fill = () => {
      // repite el set hasta cubrir la pantalla y luego lo duplica para el loop continuo
      let reps = Math.max(1, Math.ceil((innerWidth * 1.2) / Math.max(1, track.scrollWidth)));
      for (let r = 1; r < reps; r++) base.forEach(n => { const c = n.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.tabIndex = -1; track.appendChild(c); });
      [...track.children].forEach(n => { const c = n.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.tabIndex = -1; track.appendChild(c); });
    };
    if (document.readyState === 'complete') fill(); else addEventListener('load', fill, {once: true});
    track.addEventListener('click', ev => {
      const it = ev.target.closest('.mq'); if (!it || !it.dataset.idx) return;
      const card = document.querySelector(`.card[data-idx="${it.dataset.idx}"] .card__btn`); if (card) card.click();
    });
  }

  // modal
  const IMGS = {};
  const R = n => (document.querySelector(`img[data-n="${n}"]`) || {}).src || IMGS[n] || ('img/' + n);
  const modal = document.getElementById('modal');
  const $ = id => document.getElementById(id);
  const show = (d, i) => {
    $('m-img').src = R(d.imgs[i]); $('m-img').alt = d.name;
    [...$('m-thumbs').children].forEach((b, k) => b.classList.toggle('is-on', k === i));
  };
  cards.forEach(card => card.querySelector('.card__btn').addEventListener('click', () => {
    const d = JSON.parse(card.querySelector('.card__data').textContent);
    $('m-cat').textContent = d.cat;
    $('m-name').textContent = d.name;
    $('m-desc').innerHTML = d.desc.map(p => `<p>${p}</p>`).join('');
    $('m-mat').textContent = d.mat;
    $('m-dims').innerHTML = d.dims ? ['Alto', 'Ancho', 'Profundidad'].map((l, k) =>
      `<div class="spec__row"><dt>${l}</dt><dd>${d.dims[k]} cm</dd></div>`).join('')
      : `<div class="spec__row"><dt>Dimensiones</dt><dd>Consultar / a medida</dd></div>`;
    $('m-thumbs').style.display = d.imgs.length > 1 ? '' : 'none';
    $('m-thumbs').innerHTML = d.imgs.map((s, k) =>
      `<button type="button" aria-label="Foto ${k + 1}"><img src="${R(s)}" alt=""></button>`).join('');
    [...$('m-thumbs').children].forEach((b, k) => b.addEventListener('click', () => show(d, k)));
    show(d, 0);
    $('m-wa').href = d.wa;
    $('m-mail').href = 'mailto:contacto.terrene@gmail.com?subject=' + encodeURIComponent('Cotización ' + d.name) +
      '&body=' + encodeURIComponent('Hola Terrené, me gustaría cotizar el/la ' + d.name + '.');
    modal.showModal();
    document.documentElement.style.overflow = 'hidden';
  }));
  const close = () => modal.close();
  $('m-close').addEventListener('click', close);
  modal.addEventListener('click', e => { if (e.target === modal) close(); });
  modal.addEventListener('close', () => document.documentElement.style.overflow = '');
})();


// ---------- Newsletter flotante ----------
// Los correos se guardan en la planilla "Newsletter Terrené" (Google Sheets, cuenta hola@ainaestudio.cl)
// mediante Apps Script. Si esta URL queda vacía, se abre un correo a Terrené con la suscripción.
const NEWSLETTER_URL = 'https://script.google.com/macros/s/AKfycbygOfwHSIMzwMEL63mxSOIb5X0viCgH_BYnSs3E9bcUZxVtA7woTU2PtnHdY9XiPGhmWg/exec';
(() => {
  const box = document.getElementById('nl'); if (!box) return;
  let closed = false;
  try { closed = sessionStorage.getItem('terrene-nl') === '1'; } catch (e) {}
  const check = () => { if (!closed && scrollY > innerHeight * 1.2) { box.classList.add('is-on'); removeEventListener('scroll', check); } };
  addEventListener('scroll', check, {passive: true});
  const ftr = document.querySelector('.ftr');
  if (ftr) new IntersectionObserver(es => box.classList.toggle('is-away', es[0].isIntersecting)).observe(ftr);
  document.getElementById('nl-close').addEventListener('click', () => {
    box.classList.remove('is-on'); closed = true;
    try { sessionStorage.setItem('terrene-nl', '1'); } catch (e) {}
  });
  document.querySelectorAll('.js-nl').forEach(form => form.addEventListener('submit', async ev => {
    ev.preventDefault();
    const email = form.email.value.trim();
    if (NEWSLETTER_URL) {
      try { await fetch(NEWSLETTER_URL, {method: 'POST', mode: 'no-cors', body: new URLSearchParams({email, origen: form.id === 'nl-form' ? 'cuadro flotante' : 'pie de página'})}); } catch (e) {}
    } else {
      location.href = 'mailto:contacto.terrene@gmail.com?subject=' + encodeURIComponent('Suscripción newsletter') +
        '&body=' + encodeURIComponent('Quiero suscribirme al newsletter de Terrené: ' + email);
    }
    form.parentElement.classList.add('is-done');
    try { sessionStorage.setItem('terrene-nl', '1'); } catch (e) {}
    if (form.id === 'nl-form') setTimeout(() => box.classList.remove('is-on'), 4000);
  }));
})();
