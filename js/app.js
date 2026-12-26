// Réglages du restaurant
const WHATSAPP = '213563755788'; // numéro qui reçoit les commandes
const LIVRAISON = true;          // false si pas de livraison

// Sauces : b blanche, c curry, h piquante, s sucrée, p poulet
// [image, nom, prix, sauces]
const MENU = [
  ['classic','Classic',650,'b'], ['spicy','Spicy',750,'bh'],
  ['sweet','Sweet',750,'bs'], ['mix','Mix',850,'bsh'],
  ['curry-thai','Curry Thai',800,'c'], ['curry-spicy','Curry Spicy',850,'ch'],
  ['curry-sweet','Curry Sweet',850,'cs'], ['curry-mix','Curry Mix',900,'csh']
];
const PRIX = { b: 100, c: 100, h: 100, s: 100, p: 300 };

const T = {
  fr: {
    v3d: 'Voir en 3D', soonTitle: 'Bientôt disponible', soonText: 'La vue 3D et la réalité augmentée (AR) arrivent bientôt.', ok: 'OK',
    badge: 'Nouveau', open: 'Ouvert maintenant', closed: 'Fermé, ouvre à {h}:00',
    navMenu: 'Menu', navFind: 'Nous trouver', cart: 'Panier', title: 'Chaud, croustillant<br><em>et coulant</em>',
    intro: 'Riz blanc, poulet croustillant, vos sauces, oignons frits et persil.',
    order: 'J’ai faim, je commande', from: 'Dès', until: 'jusqu’à', choose: 'Choisissez votre bol', all: 'Tout', white: 'Sauce blanche', curry: 'Curry',
    opened: 'On vient d’ouvrir', address: 'Bd du 11 Décembre 1960, Val d’Hydra,<br>El Biar, Alger',
    monThu: 'Lundi à jeudi', fri: 'Vendredi', sat: 'Samedi', sun: 'Dimanche', directions: 'Itinéraire',
    footer: 'Thaisty Crousty, street food thaï', yourOrder: 'Votre commande', total: 'Total', mode: 'Mode',
    pickup: 'À emporter', delivery: 'Livraison', name: 'Nom', phone: 'Téléphone', addr: 'Adresse', note: 'Remarque',
    send: 'Envoyer sur WhatsApp', add: 'Ajouter au panier', added: 'Ajouté ✓', extras: '+ Suppléments (facultatif)',
    empty: 'Votre panier est vide. Ajoutez un bol depuis le menu.', need: 'Ajoutez au moins un bol avant d’envoyer.',
    confirm: 'Appuyez sur Envoyer dans WhatsApp pour confirmer.', da: 'DA', sep: ', ',
    start: 'Riz blanc, poulet crousty', end: 'oignons frits, persil',
    s: { b: 'sauce blanche', c: 'sauce curry', h: 'sauce piquante', s: 'sauce sucrée' },
    x: { b: 'Sauce blanche en plus', c: 'Sauce curry en plus', h: 'Sauce piquante en plus', s: 'Sauce sucrée en plus', p: 'Poulet en plus' }
  },
  en: {
    v3d: 'View in 3D', soonTitle: 'Coming soon', soonText: 'The 3D view and augmented reality (AR) are coming soon.', ok: 'OK',
    badge: 'New', open: 'Open now', closed: 'Closed, opens at {h}:00',
    navMenu: 'Menu', navFind: 'Find us', cart: 'Cart', title: 'Hot, crispy<br><em>&amp; dripping</em>',
    intro: 'White rice, crispy chicken, your sauces, fried onions and parsley.',
    order: 'I’m hungry, order', from: 'From', until: 'until', choose: 'Choose your bowl', all: 'All', white: 'White sauce', curry: 'Curry',
    opened: 'Now open', address: 'Bd du 11 Décembre 1960, Val d’Hydra,<br>El Biar, Algiers',
    monThu: 'Monday to Thursday', fri: 'Friday', sat: 'Saturday', sun: 'Sunday', directions: 'Directions',
    footer: 'Thaisty Crousty, Thai street food', yourOrder: 'Your order', total: 'Total', mode: 'Order type',
    pickup: 'Takeaway', delivery: 'Delivery', name: 'Name', phone: 'Phone', addr: 'Address', note: 'Note',
    send: 'Send on WhatsApp', add: 'Add to cart', added: 'Added ✓', extras: '+ Extras (optional)',
    empty: 'Your cart is empty. Add a bowl from the menu.', need: 'Add at least one bowl before sending.',
    confirm: 'Press Send in WhatsApp to confirm.', da: 'DA', sep: ', ',
    start: 'White rice, crousty chicken', end: 'fried onions, parsley',
    s: { b: 'white sauce', c: 'curry sauce', h: 'spicy sauce', s: 'sweet sauce' },
    x: { b: 'Extra white sauce', c: 'Extra curry sauce', h: 'Extra spicy sauce', s: 'Extra sweet sauce', p: 'Extra chicken' }
  },
  ar: {
    v3d: 'عرض ثلاثي الأبعاد', soonTitle: 'قريبًا', soonText: 'العرض ثلاثي الأبعاد والواقع المعزز (AR) سيتوفران قريبًا.', ok: 'حسنًا',
    badge: 'جديد', open: 'مفتوح الآن', closed: 'مغلق، يفتح على الساعة {h}:00',
    navMenu: 'القائمة', navFind: 'موقعنا', cart: 'السلة', title: 'ساخن ومقرمش<br><em>وغارق بالصلصة</em>',
    intro: 'أرز أبيض، دجاج مقرمش، صلصاتك المفضلة، بصل مقلي وبقدونس.',
    order: 'جوعان؟ اطلب الآن', from: 'ابتداءً من', until: 'حتى', choose: 'اختر طبقك', all: 'الكل', white: 'الصلصة البيضاء', curry: 'الكاري',
    opened: 'افتتحنا حديثًا', address: 'شارع 11 ديسمبر 1960، فال حيدرة،<br>الأبيار، الجزائر العاصمة',
    monThu: 'الإثنين إلى الخميس', fri: 'الجمعة', sat: 'السبت', sun: 'الأحد', directions: 'الاتجاهات',
    footer: 'Thaisty Crousty، ستريت فود تاي', yourOrder: 'طلبك', total: 'المجموع', mode: 'طريقة الاستلام',
    pickup: 'أستلمه من المحل', delivery: 'توصيل', name: 'الاسم', phone: 'رقم الهاتف', addr: 'العنوان', note: 'ملاحظة',
    send: 'أرسل عبر واتساب', add: 'أضف إلى السلة', added: 'تمت الإضافة ✓', extras: '+ إضافات (اختياري)',
    empty: 'سلتك فارغة. أضف طبقًا من القائمة.', need: 'أضف طبقًا واحدًا على الأقل قبل الإرسال.',
    confirm: 'اضغط على «إرسال» في واتساب لتأكيد طلبك.', da: 'دج', sep: '، ',
    start: 'أرز أبيض، دجاج مقرمش', end: 'بصل مقلي، بقدونس',
    s: { b: 'صلصة بيضاء', c: 'صلصة الكاري', h: 'صلصة حارة', s: 'صلصة حلوة' },
    x: { b: 'صلصة بيضاء إضافية', c: 'صلصة كاري إضافية', h: 'صلصة حارة إضافية', s: 'صلصة حلوة إضافية', p: 'دجاج إضافي' }
  }
};

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const cart = [];
let t = T.fr, filter = 'all';
const da = n => n + ' ' + t.da;

function applyFilter() {
  $$('[data-f]').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === filter));
  $$('.card').forEach(c => c.hidden = filter !== 'all' && c.dataset.type !== filter);
}

// Animations et prix en direct
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const bump = el => !calm && el.animate([{ scale: 1 }, { scale: 1.2 }, { scale: 1 }], 350);
const io = new IntersectionObserver(list => list.forEach(x => {
  if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); }
}), { threshold: .1 });

function price(card, animate) {
  const btn = card.querySelector('[data-add]'), badge = card.querySelector('h3 b');
  const sum = [...card.querySelectorAll('input:checked')].reduce((n, x) => n + PRIX[x.value], MENU[btn.dataset.add][2]);
  badge.textContent = da(sum);
  btn.textContent = `${t.add} · ${da(sum)}`;
  if (animate) bump(badge);
}

function fly(img) {
  if (calm) return;
  const a = img.getBoundingClientRect(), b = $('#openCart').getBoundingClientRect(), c = img.cloneNode();
  c.className = 'fly';
  Object.assign(c.style, { left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px' });
  document.body.append(c);
  c.animate([{ transform: 'none' }, { transform: `translate(${b.x + b.width / 2 - a.x - a.width / 2}px,${b.y + b.height / 2 - a.y - a.height / 2}px) scale(.08)`, opacity: .5 }],
    { duration: 750, easing: 'cubic-bezier(.5,-.2,.7,1)' }).onfinish = () => { c.remove(); bump($('#openCart')); };
}

function menu() {
  $('#grid').innerHTML = MENU.map(([img, nom, prix, s], i) => `
  <article class="card" data-type="${s.includes('c') ? 'curry' : 'blanche'}">
    <img src="images/${img}.jpg" alt="${nom}" loading="lazy">
    <button class="v3d" type="button">⬡ ${t.v3d}</button>
    <div>
      <h3><span dir="ltr">${nom}</span><b>${da(prix)}</b></h3>
      <p>${[t.start, ...[...s].map(k => t.s[k]), t.end].join(t.sep)}</p>
      <details class="extras"><summary>${t.extras}</summary><div class="opts">${[...s, 'p'].map(k =>
        `<label class="opt"><input type="checkbox" value="${k}"><span class="tick"></span><span class="nm">${t.x[k]}</span><b><bdi dir="ltr">+${PRIX[k]}</bdi> ${t.da}</b></label>`).join('')}</div></details>
      <button class="btn" data-add="${i}">${t.add} · ${da(prix)}</button>
    </div>
  </article>`).join('');
  applyFilter();
  $$('.card').forEach(c => io.observe(c));
}

const total = () => cart.reduce((s, l) => s + l.pu * l.q, 0);

function render() {
  $('#count').textContent = cart.reduce((s, l) => s + l.q, 0);
  $('#total').textContent = da(total());
  $('#msg').textContent = '';
  $('#items').innerHTML = cart.length ? cart.map((l, i) => `
    <li><div><span dir="ltr">${MENU[l.m][1]}</span><small>${l.ext.map(k => t.x[k]).join(t.sep)} ${da(l.pu * l.q)}</small></div>
    <div class="qty"><button data-i="${i}" data-d="-1">−</button>${l.q}<button data-i="${i}" data-d="1">+</button></div></li>`).join('')
    : `<li>${t.empty}</li>`;
}

// Horaires : 0 = dimanche, 26 = 2h du matin
const HOURS = [[11,26],[11,26],[11,26],[11,26],[11,26],[18,27],[11,27]];
function status() {
  const now = new Date(Date.now() + 36e5); // heure d'Alger (UTC+1)
  const d = now.getUTCDay(), h = now.getUTCHours() + now.getUTCMinutes() / 60, y = (d + 6) % 7;
  const late = h + 24 < HOURS[y][1];
  const open = late || h >= HOURS[d][0];
  const end = (late ? HOURS[y][1] : HOURS[d][1]) - 24;
  $$('.status').forEach(el => {
    el.className = 'status' + (open ? '' : ' off');
    el.textContent = open ? `${t.open} · ${t.until} ${String(end).padStart(2, '0')}:00` : t.closed.replace('{h}', HOURS[d][0]);
  });
  $$('[data-days]').forEach(r => r.classList.toggle('today', r.dataset.days.includes(late ? y : d)));
}
setInterval(status, 60000);

function heroText() {
  $('#from').textContent = da(Math.min(...MENU.map(x => x[2])));
  $('#perks').textContent = [t.pickup, LIVRAISON && t.delivery, 'WhatsApp'].filter(Boolean).join(' · ');
}

function setLang(code) {
  if (!T[code]) code = 'fr';
  t = T[code];
  document.documentElement.lang = code;
  document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
  $$('[data-i18n]').forEach(e => e.innerHTML = t[e.dataset.i18n]);
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === code));
  menu();
  render();
  status();
  heroText();
  const map = $('#map'), url = map.src.replace(/hl=\w+/, 'hl=' + code);
  if (url !== map.src) map.src = url;
  try { localStorage.setItem('lang', code); } catch {}
}
$$('[data-lang]').forEach(b => b.onclick = () => setLang(b.dataset.lang));
$$('[data-f]').forEach(b => b.onclick = () => { filter = b.dataset.f; applyFilter(); });

$('#grid').onclick = e => {
  if (e.target.closest('.v3d')) return $('#soon').showModal();
  const btn = e.target.closest('[data-add]');
  if (!btn) return;
  const m = +btn.dataset.add;
  const boxes = [...btn.parentElement.querySelectorAll('input:checked')];
  const ext = boxes.map(b => b.value);
  const found = cart.find(l => l.m === m && l.ext.join() === ext.join());
  if (found) found.q++;
  else cart.push({ m, ext, q: 1, pu: MENU[m][2] + ext.reduce((s, k) => s + PRIX[k], 0) });
  const card = btn.closest('.card');
  fly(card.querySelector('img'));
  boxes.forEach(b => b.checked = false);
  price(card);
  btn.parentElement.querySelector('details').open = false;
  render();
  btn.textContent = t.added;
  setTimeout(() => price(card), 1200);
};

$('#grid').onchange = e => price(e.target.closest('.card'), true);

$('#items').onclick = e => {
  const { i, d } = e.target.dataset;
  if (i === undefined) return;
  cart[i].q += Number(d);
  if (!cart[i].q) cart.splice(i, 1);
  render();
};

$('#openCart').onclick = () => $('#cart').showModal();
$('#closeCart').onclick = () => $('#cart').close();

const form = $('#order');
if (!LIVRAISON) form.mode.remove(1);
form.mode.onchange = () => {
  const liv = form.mode.value === 'delivery';
  $('#addr').hidden = !liv;
  form.adresse.required = liv;
};

// Le message au restaurant reste toujours en français
form.onsubmit = e => {
  e.preventDefault();
  if (!cart.length) { $('#msg').textContent = t.need; return; }
  const f = Object.fromEntries(new FormData(form)), fr = T.fr, liv = f.mode === 'delivery';
  const text = [
    'Nouvelle commande Thaisty Crousty',
    ...cart.map(l => `${l.q} x ${MENU[l.m][1]}${l.ext.length ? ' (' + l.ext.map(k => fr.x[k]).join(', ') + ')' : ''} : ${l.pu * l.q} DA`),
    `Total : ${total()} DA${liv ? ' (hors livraison)' : ''}`,
    `Mode : ${fr[f.mode]}`, `Nom : ${f.nom}`, `Téléphone : ${f.tel}`,
    liv && `Adresse : ${f.adresse}`, f.note && `Remarque : ${f.note}`
  ].filter(Boolean).join('\n');
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank');
  $('#msg').textContent = t.confirm;
};

let saved;
try { saved = localStorage.getItem('lang'); } catch {}
setLang(saved || 'fr');
