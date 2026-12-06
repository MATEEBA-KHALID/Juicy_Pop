/* =========================================================
   JUICY POP – script.js  (plain JavaScript, no frameworks)
   1. Data (the 7 flavours)
   2. Hero: change flavour on click
   3. Menu cards
   4. Cart (add / remove / total / saved in localStorage)
   5. Checkout & place order
   6. Small extras (navbar, scroll reveal, counters)
   ========================================================= */

/* ---------- 1. DATA ---------- */
// Each flavour holds the colours used for the hero background and the juice.
const flavours = [
  { name: 'Orange Burst',     emoji: '🍊', tagline: 'Sunshine squeezed into a glass.',     bg1: '#ffb02e', bg2: '#ff6a00', juice: '#ffa11a', juice2: '#e25f00', price: 350, rating: 5 },
  { name: 'Strawberry Blush', emoji: '🍓', tagline: 'Sweet, rosy and totally irresistible.', bg1: '#ff6f91', bg2: '#d6195a', juice: '#ff3d6e', juice2: '#b50f45', price: 400, rating: 5 },
  { name: 'Watermelon Splash',emoji: '🍉', tagline: 'Summer in every single sip.',           bg1: '#ff7b7b', bg2: '#1f9d55', juice: '#ff4f5e', juice2: '#c7283a', price: 320, rating: 4 },
  { name: 'Mango Tango',      emoji: '🥭', tagline: 'The king of fruits, dancing on ice.',  bg1: '#ffd43b', bg2: '#f08c00', juice: '#ffc21a', juice2: '#e08a00', price: 420, rating: 5 },
  { name: 'Kiwi Cooler',      emoji: '🥝', tagline: 'Zesty, green and super refreshing.',   bg1: '#a8e063', bg2: '#2b9348', juice: '#8fd13f', juice2: '#4f9d1f', price: 380, rating: 4 },
  { name: 'Blueberry Blast',  emoji: '🫐', tagline: 'Little berries, big flavour.',         bg1: '#6c8bff', bg2: '#2a2fa8', juice: '#4b63e8', juice2: '#2a31a0', price: 450, rating: 5 },
  { name: 'Grape Royale',     emoji: '🍇', tagline: 'Rich, deep and fit for royalty.',      bg1: '#b565e8', bg2: '#4a148c', juice: '#8e3fd1', juice2: '#5a1a99', price: 360, rating: 4 }
];

const DELIVERY_FEE = 100;        // Rs
const FREE_DELIVERY_ABOVE = 1500; // Rs

// Small helpers
const $ = (sel, root = document) => root.querySelector(sel);
const money = n => 'Rs ' + n.toLocaleString('en-PK');

/* ---------- 2. HERO ---------- */
const hero = $('#hero');
const glassWrap = $('#glassWrap');
const glassStage = $('#glassStage');
const nameEl = $('#flavourName');
let current = 0;

// Build the dot indicators
const dotsBox = $('#dots');
flavours.forEach((f, i) => {
  const b = document.createElement('button');
  b.className = 'dot';
  b.setAttribute('aria-label', f.name);
  b.addEventListener('click', e => { e.stopPropagation(); setFlavour(i); });
  dotsBox.appendChild(b);
});

// Floating background fruits (created once, emoji changes with flavour)
const floaters = $('#floaters');
for (let i = 0; i < 14; i++) {
  const s = document.createElement('span');
  s.style.left = Math.random() * 100 + '%';
  s.style.fontSize = 24 + Math.random() * 40 + 'px';
  s.style.animationDuration = 9 + Math.random() * 12 + 's';
  s.style.animationDelay = -Math.random() * 15 + 's';
  floaters.appendChild(s);
}

// Turn "Orange Burst" into animated letters: <span class="word"><span class="ch">O</span>...</span>
function buildLetters(text) {
  let delay = 0;
  return text.split(' ').map(word =>
    '<span class="word">' + [...word].map(ch => {
      delay += 0.045;
      return `<span class="ch" style="animation-delay:${delay}s">${ch}</span>`;
    }).join('') + '</span>'
  ).join(' ');
}

// The main function: shows flavour number i
function setFlavour(i) {
  current = (i + flavours.length) % flavours.length;
  const f = flavours[current];

  // 1) Change CSS variables -> background + juice colour fade smoothly
  hero.style.setProperty('--bg1', f.bg1);
  hero.style.setProperty('--bg2', f.bg2);
  hero.style.setProperty('--juice', f.juice);
  hero.style.setProperty('--juice2', f.juice2);

  // 2) Update the text
  nameEl.innerHTML = buildLetters(f.name);
  $('#flavourTagline').textContent = f.tagline;
  $('#heroPrice').textContent = money(f.price);
  $('#flavourCount').textContent = `Flavour ${current + 1} / ${flavours.length}`;
  $('#bigText').textContent = f.name.split(' ')[0].toUpperCase();
  $('#garnish').textContent = f.emoji;
  floaters.querySelectorAll('span').forEach(s => (s.textContent = f.emoji));
  dotsBox.querySelectorAll('.dot').forEach((d, idx) => d.classList.toggle('active', idx === current));

  // 3) Restart the glass "pop + fill + ice" animation
  glassWrap.classList.remove('pop');
  void glassWrap.offsetWidth;      // forces the browser to reset the animation
  glassWrap.classList.add('pop');

  // 4) Burst of emoji particles
  burst(f.emoji);
}

// Emoji particles flying out of the glass
function burst(emoji) {
  for (let i = 0; i < 12; i++) {
    const p = document.createElement('span');
    p.className = 'burst';
    p.textContent = emoji;
    const angle = (Math.PI * 2 * i) / 12 + Math.random() * 0.4;
    const dist = 140 + Math.random() * 120;
    p.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
    p.style.setProperty('--dy', Math.sin(angle) * dist + 'px');
    p.style.setProperty('--rot', Math.random() * 360 - 180 + 'deg');
    p.addEventListener('animationend', () => p.remove());
    glassStage.appendChild(p);
  }
}

// Click anywhere on the hero -> next flavour (but not on buttons/links)
hero.addEventListener('click', e => {
  if (e.target.closest('a, button')) return;
  const r = document.createElement('span');
  r.className = 'ripple';
  const box = hero.getBoundingClientRect();
  r.style.left = e.clientX - box.left + 'px';
  r.style.top = e.clientY - box.top + 'px';
  r.addEventListener('animationend', () => r.remove());
  hero.appendChild(r);
  setFlavour(current + 1);
});
$('#nextBtn').addEventListener('click', e => { e.stopPropagation(); setFlavour(current + 1); });
$('#prevBtn').addEventListener('click', e => { e.stopPropagation(); setFlavour(current - 1); });
$('#heroAddBtn').addEventListener('click', e => { e.stopPropagation(); addToCart(current); });

// Keyboard support
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') setFlavour(current + 1);
  if (e.key === 'ArrowLeft') setFlavour(current - 1);
});

/* ---------- 3. MENU CARDS ---------- */
const menuGrid = $('#menuGrid');
flavours.forEach((f, i) => {
  const col = document.createElement('div');
  col.className = 'col-sm-6 col-lg-4 col-xl-3 reveal';
  col.style.transitionDelay = (i % 4) * 0.08 + 's';
  col.innerHTML = `
    <div class="card juice-card" style="--c1:${f.bg1};--c2:${f.bg2}">
      <div class="card-top">
        <span class="price-tag">${money(f.price)}</span>
        <span class="emoji">${f.emoji}</span>
      </div>
      <div class="card-body">
        <h5>${f.name}</h5>
        <div class="stars mb-2">${'★'.repeat(f.rating)}${'☆'.repeat(5 - f.rating)}</div>
        <p class="text-muted small">${f.tagline}</p>
        <button class="btn card-btn" data-id="${i}"><i class="bi bi-bag-plus-fill"></i> Add to Cart</button>
      </div>
    </div>`;
  menuGrid.appendChild(col);
});
// One listener for all "Add to Cart" buttons (event delegation)
menuGrid.addEventListener('click', e => {
  const btn = e.target.closest('.card-btn');
  if (btn) addToCart(Number(btn.dataset.id));
});

/* ---------- 4. CART ---------- */
// cart looks like { "0": 2, "3": 1 }  ->  flavour index : quantity
let cart = {};
try { cart = JSON.parse(localStorage.getItem('juicyCart')) || {}; } catch (e) { cart = {}; }

const cartToast = new bootstrap.Toast($('#cartToast'), { delay: 1800 });

function saveCart() {
  try { localStorage.setItem('juicyCart', JSON.stringify(cart)); } catch (e) { /* ignore */ }
}

function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
  renderCart();
  $('#toastBody').textContent = `${flavours[id].emoji} ${flavours[id].name} added to cart`;
  cartToast.show();
  const badge = $('#cartBadge');
  badge.classList.remove('bump'); void badge.offsetWidth; badge.classList.add('bump');
}

function changeQty(id, delta) {
  cart[id] = (cart[id] || 0) + delta;
  if (cart[id] <= 0) delete cart[id];
  saveCart();
  renderCart();
}

// Returns subtotal, delivery and total
function totals() {
  const subtotal = Object.entries(cart).reduce((sum, [id, q]) => sum + flavours[id].price * q, 0);
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_ABOVE ? 0 : DELIVERY_FEE;
  return { subtotal, delivery, total: subtotal + delivery };
}

function renderCart() {
  const box = $('#cartItems');
  const ids = Object.keys(cart);
  const count = ids.reduce((s, id) => s + cart[id], 0);
  $('#cartBadge').textContent = count;

  if (ids.length === 0) {
    box.innerHTML = '<div class="cart-empty"><i class="bi bi-bag-x"></i>Your cart is empty.<br>Add a juice! 🍹</div>';
  } else {
    box.innerHTML = ids.map(id => {
      const f = flavours[id];
      return `
        <div class="cart-item" style="--c1:${f.bg1};--c2:${f.bg2}">
          <div class="cart-emoji">${f.emoji}</div>
          <div class="flex-grow-1">
            <div class="fw-semibold">${f.name}</div>
            <small class="text-muted">${money(f.price)} each</small>
          </div>
          <div class="d-flex align-items-center gap-2">
            <button class="qty-btn" data-act="minus" data-id="${id}">−</button>
            <span>${cart[id]}</span>
            <button class="qty-btn" data-act="plus" data-id="${id}">+</button>
          </div>
        </div>`;
    }).join('');
  }

  const t = totals();
  $('#cartSubtotal').textContent = money(t.subtotal);
  $('#cartDelivery').textContent = t.delivery === 0 && t.subtotal > 0 ? 'FREE' : money(t.delivery);
  $('#cartTotal').textContent = money(t.total);
  $('#placeOrderBtn').disabled = ids.length === 0;
}

$('#cartItems').addEventListener('click', e => {
  const b = e.target.closest('.qty-btn');
  if (!b) return;
  changeQty(b.dataset.id, b.dataset.act === 'plus' ? 1 : -1);
});
$('#clearCartBtn').addEventListener('click', () => { cart = {}; saveCart(); renderCart(); });

/* ---------- 5. CHECKOUT ---------- */
const checkoutModalEl = $('#checkoutModal');
const checkoutModal = new bootstrap.Modal(checkoutModalEl);
const cartCanvasEl = $('#cartCanvas');
const form = $('#checkoutForm');

// "Place Order" in the cart -> close cart, open checkout form
$('#placeOrderBtn').addEventListener('click', () => {
  bootstrap.Offcanvas.getInstance(cartCanvasEl).hide();
  const t = totals();
  $('#checkoutSummary').innerHTML =
    Object.keys(cart).map(id =>
      `<div class="summary-line"><span>${flavours[id].emoji} ${flavours[id].name} × ${cart[id]}</span><span>${money(flavours[id].price * cart[id])}</span></div>`
    ).join('') +
    `<hr><div class="summary-line"><span>Delivery</span><span>${t.delivery ? money(t.delivery) : 'FREE'}</span></div>
     <div class="summary-line fw-bold fs-6"><span>Total</span><span>${money(t.total)}</span></div>`;
  $('#checkoutBody').classList.remove('d-none');
  $('#orderSuccess').classList.add('d-none');
  form.classList.remove('was-validated');
  checkoutModal.show();
});

// Confirm order
form.addEventListener('submit', e => {
  e.preventDefault();
  if (!form.checkValidity()) {          // Bootstrap's built-in validation
    form.classList.add('was-validated');
    return;
  }
  const orderId = '#JP' + Math.floor(1000 + Math.random() * 9000);
  $('#successName').textContent = $('#custName').value.trim();
  $('#successId').textContent = orderId;
  $('#checkoutBody').classList.add('d-none');
  $('#orderSuccess').classList.remove('d-none');

  cart = {};                            // empty the cart
  saveCart();
  renderCart();
  form.reset();
});

/* ---------- 6. EXTRAS ---------- */
// Navbar becomes solid after scrolling
const nav = $('#mainNav');
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 60));

// Scroll reveal + number counters (IntersectionObserver)
const observer = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add('show');
    en.target.querySelectorAll('[data-count]').forEach(countUp);
    observer.unobserve(en.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

function countUp(el) {
  const target = Number(el.dataset.count);
  const plus = el.dataset.plus ? '+' : '';
  const start = performance.now();
  const duration = 1600;
  (function frame(now) {
    const p = Math.min((now - start) / duration, 1);
    el.textContent = Math.floor(target * p).toLocaleString() + (p === 1 ? plus : '');
    if (p < 1) requestAnimationFrame(frame);
  })(start);
}

// Collapse the mobile menu after clicking a link
document.querySelectorAll('#navMenu .nav-link').forEach(l =>
  l.addEventListener('click', () => bootstrap.Collapse.getInstance($('#navMenu'))?.hide()));

// START
setFlavour(0);
renderCart();
