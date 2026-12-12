(() => {
  'use strict';

  const TEXT = `¡Feliz cumpleaños amorcito!

Hoy es un día muy especial porque celebramos a una personita que llegó a mi vida de una manera tan repentina y especial, que también se ha convertido en alguien muy importante para mí y en la persona que mas amo.

Quiero que sepas lo mucho que te amo y lo feliz que me hace compartir momentos contigo. Gracias por cada sonrisa, cada abrazo, cada conversación y por todos esos pequeños momentos que, aunque parezcan sencillos, significan muchísimo para mí como pueden ser las llamadas antes de dormir o incluso que me pelees a lo largo del día, eso me hace sentir que en verdad te importo y que me amas <3.

Ojalá pudiera hacer que este día estuviera lleno de flores, corazones y todas las cosas bonitas del mundo como lo había pensado pero pues por problemas que están fuera de mi alcance no pude realizarlo entonces pues espero poder compensarlo de alguna otra manera, lo bueno es que ya casi nos veremos y serán mutos días.

Disfruta muchísimo tu día, nunca dejes de sonreír y recuerda lo especial que eres para mí.
Creo que esto es lo mejor que podría hacer por la distancia y me siento feliz de hacerlo porque me inspiras a hacer este tipo de cosas jsjsjs, nadie se pone a programar paginas web así porque si.

Te amo muchísimo. Feliz cumpleaños preciosa. 💗`;

  const $ = id => document.getElementById(id);
  const scene = $('scene'), letter = $('letter'), textEl = $('text');
  const openBtn = $('openBtn'), resetBtn = $('resetBtn'), fx = $('fx');
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];

  let timers = [], typeTimer = null, busy = false, cheerTimer = null;
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const clearAll = () => { timers.forEach(clearTimeout); timers = []; clearTimeout(typeTimer); };

  /* ---------- Decoración de fondo ---------- */
  const decor = $('decor');
  const bits = [['✿', '#ff9fb8'], ['❀', '#ffffff'], ['♥', '#ff7fa0'], ['✿', '#ffc2d4'], ['♥', '#e8506e']];
  for (let i = 0; i < 28; i++) {
    const [ch, color] = pick(bits), el = document.createElement('i');
    el.textContent = ch;
    el.style.cssText = `left:${rand(0, 97)}%;top:${rand(0, 95)}%;font-size:${rand(11, 26)}px;color:${color};` +
      `--d:${rand(4, 8)}s;--s:${rand(-6, 0)}s;--x:${rand(-14, 14)}px`;
    decor.appendChild(el);
  }

  /* ---------- Ilustraciones locales (assets/) ---------- */
  document.querySelectorAll('.pal[data-src]').forEach(box => {
    const img = new Image();
    img.onload = () => { box.replaceChildren(img); };   // si el archivo existe, reemplaza el dibujo
    img.alt = '';
    img.src = box.dataset.src;
  });

  /* ---------- Explosiones (escalan según la pantalla) ---------- */
  const PINKS = ['#ff7fa0', '#ff9fb8', '#ffb3c9', '#ff5c85'];
  const REDS = ['#e0213f', '#d6213b', '#ff3b5c'];
  const GOLD = ['#ffd45e', '#fff1a0', '#ffe08a', '#ffffff'];
  const PETALS = ['#ffb3c9', '#ff9fb8', '#ffc9d8', '#ff8fae'];

  function cheer() {   // los personajes saltan de alegría
    document.body.classList.remove('cheer'); void document.body.offsetWidth;
    document.body.classList.add('cheer');
    clearTimeout(cheerTimer); cheerTimer = setTimeout(() => document.body.classList.remove('cheer'), 2200);
  }

  function burst(origin, count, power) {
    const W = innerWidth, H = innerHeight;
    const k = Math.max(.6, Math.min(1.25, Math.min(W, H * .75) / 520));      // tamaño según pantalla
    const reach = Math.hypot(W, H) / 2 * power;                               // alcance hasta los bordes
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches ? .5 : 1;
    const n = Math.round(count * calm * (W < 600 ? .85 : 1));
    const T = (x, y, s, r) => `translate(${origin.x + x}px,${origin.y + y}px) translate(-50%,-50%) rotate(${r}deg) scale(${s})`;
    cheer();
    for (let i = 0; i < n; i++) {
      const el = document.createElement('div'), t = Math.random();
      el.className = 'p';
      if (t < .36) {                                   // corazones: pequeños a muy grandes
        const big = Math.random() < .2;
        el.textContent = '♥'; el.style.fontSize = (big ? rand(42, 70) : rand(13, 30)) * k + 'px';
        el.style.color = pick(Math.random() < .55 ? PINKS : REDS);
      } else if (t < .60) {                            // pétalos
        const s = rand(14, 26) * k;
        el.classList.add('petal'); el.style.width = s * .75 + 'px'; el.style.height = s + 'px';
        el.style.setProperty('--c', pick(PETALS));
      } else if (t < .74) {                            // estrellas
        el.textContent = '★'; el.style.fontSize = rand(14, 30) * k + 'px'; el.style.color = pick(GOLD);
        el.style.textShadow = '0 0 8px #fff7c2';
      } else if (t < .89) {                            // destellos
        el.textContent = pick(['✦', '✧', '✶']); el.style.fontSize = rand(12, 28) * k + 'px';
        el.style.color = pick(GOLD); el.style.textShadow = '0 0 10px #fff, 0 0 18px #ffd45e';
      } else {                                         // pequeños brillos
        const s = rand(4, 9) * k;
        el.classList.add('dot'); el.style.width = el.style.height = s + 'px';
      }
      fx.appendChild(el);

      const a = rand(0, Math.PI * 2), d = reach * (.2 + .8 * Math.sqrt(Math.random()));
      const dx = Math.cos(a) * d, dy = Math.sin(a) * d * .9 - rand(0, 40) * k;
      const g = rand(30, 120) * k, sway = (el.classList.contains('petal') ? rand(-50, 50) : rand(-14, 14)) * k;
      const spin = Math.random() < .65 ? rand(-720, 720) : rand(-90, 90);
      el.animate([
        { transform: T(0, 0, .1, 0), opacity: 1 },
        { transform: T(dx * .5, dy * .5, 1.05, spin * .35), opacity: 1, offset: .2 },
        { transform: T(dx * .9 + sway, dy * .9 + g * .4, 1, spin * .8), opacity: 1, offset: .6 },
        { transform: T(dx + sway, dy + g, .25, spin), opacity: 0 }
      ], { duration: rand(2400, 4200) * (power < .8 ? .75 : 1), delay: rand(0, 180),
           easing: 'cubic-bezier(.1,.7,.25,1)', fill: 'both' }).onfinish = () => el.remove();
    }
  }

  const sceneOrigin = () => { const r = scene.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height * .25 }; };
  const letterOrigin = () => { const r = letter.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height * .2 }; };

  /* ---------- Escritura progresiva ---------- */
  function type() {
    const chars = Array.from(TEXT);
    let i = 0;
    textEl.classList.add('typing');
    (function step() {
      if (i >= chars.length) { textEl.classList.remove('typing'); return; }
      const c = chars[i++];
      textEl.textContent += c;
      letter.scrollTop = letter.scrollHeight;
      const wait = c === '\n' ? 280 : '.!?'.includes(c) ? 240 : c === ',' ? 110 : 24;
      typeTimer = setTimeout(step, wait);
    })();
  }

  /* ---------- Secuencia (tiempos en ms) ---------- */
  function open() {
    if (busy) return;
    busy = true; openBtn.disabled = true;
    scene.classList.add('open');                                   //    0  solapa se abre
    later(() => scene.classList.add('rise'), 900);                 //  900  la carta sube lentamente (con rebote)
    later(() => burst(sceneOrigin(), 170, 1), 1500);               // 1500  explosión grande al salir
    later(() => burst(letterOrigin(), 70, .65), 2950);             // 2950  explosión pequeña al terminar de salir
    later(() => scene.classList.add('reading'), 4000);             // 4000  la carta se centra y se agranda
    later(type, 5200);                                             // 5200  comienza a escribirse
  }

  function reset() {
    clearAll();
    fx.replaceChildren();
    document.body.classList.remove('cheer');
    textEl.textContent = '';
    textEl.classList.remove('typing');
    openBtn.disabled = true; busy = true;
    scene.classList.add('resetting');
    scene.classList.remove('reading');
    later(() => scene.classList.remove('rise'), 800);
    later(() => scene.classList.remove('open'), 1700);
    later(() => { scene.classList.remove('resetting'); busy = false; openBtn.disabled = false; letter.scrollTop = 0; }, 2700);
  }

  openBtn.addEventListener('click', open);
  resetBtn.addEventListener('click', reset);
})();
