/* =========================================================
   Heaven's Perfumes — site scripts (no dependencies)
   ========================================================= */

/* ---------- Product catalogue ----------
   Edit names, notes and prices here. A price of null shows "Rs. [PRICE]". */
const PRODUCTS = {
  '01': { name: "Heaven's No. 01", type: 'Oud · Woody', gender: 'For Him', price: null, mrp: null },
  '02': { name: "Heaven's No. 02", type: 'Rose · Floral', gender: 'For Her', price: null, mrp: null },
  '03': { name: "Heaven's No. 03", type: 'Citrus · Fresh', gender: 'Unisex', price: null, mrp: null },
  '04': { name: "Heaven's No. 04", type: 'Amber · Musk', gender: 'For Him', price: null, mrp: null },
  '05': { name: "Heaven's No. 05", type: 'Vanilla · Sweet', gender: 'For Her', price: null, mrp: null },
  '06': { name: "Heaven's No. 06", type: 'Oud · Rose', gender: 'Unisex', price: null, mrp: null },
  '07': { name: "Heaven's No. 07", type: 'Leather · Spice', gender: 'For Him', price: null, mrp: null },
  '08': { name: "Heaven's No. 08", type: 'Jasmine · Floral', gender: 'For Her', price: null, mrp: null },
  '09': { name: "Heaven's No. 09", type: 'Aqua · Fresh', gender: 'For Him', price: null, mrp: null },
  '10': { name: "Heaven's No. 10", type: 'Fruity · Bright', gender: 'For Her', price: null, mrp: null },
  '11': { name: "Heaven's No. 11", type: 'Musk · Clean', gender: 'Unisex', price: null, mrp: null },
  '12': { name: "Heaven's No. 12", type: 'Sandal · Woody', gender: 'Unisex', price: null, mrp: null }
};

const money = (n) => (n == null ? 'Rs. [PRICE]' : 'Rs. ' + Number(n).toLocaleString('en-IN'));
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* ---------- Toast ---------- */
let toastTimer;
function toast(msg) {
  let el = $('.toast');
  if (!el) {
    el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-on'), 2200);
}

/* ---------- Cart (saved in this browser) ---------- */
const CART_KEY = 'heavens-cart';
const Cart = {
  read() {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { return []; }
  },
  write(items) {
    try { localStorage.setItem(CART_KEY, JSON.stringify(items)); } catch (e) { /* storage blocked */ }
    updateCartCount();
  },
  add(id, size = '50 ml', qty = 1) {
    const items = Cart.read();
    const hit = items.find((i) => i.id === id && i.size === size);
    if (hit) hit.qty += qty; else items.push({ id, size, qty });
    Cart.write(items);
  },
  count() { return Cart.read().reduce((n, i) => n + i.qty, 0); }
};
function updateCartCount() {
  const n = Cart.count();
  $$('.cart-count').forEach((el) => { el.textContent = n; el.hidden = n === 0; });
}

document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-add]');
  if (!btn) return;
  e.preventDefault();
  const id = btn.dataset.add;
  const size = btn.dataset.size || ($('.sizes .is-active') ? $('.sizes .is-active').dataset.size : '50 ml');
  const qtyEl = $('[data-qty-value]');
  const qty = btn.dataset.useQty && qtyEl ? parseInt(qtyEl.textContent, 10) || 1 : 1;
  Cart.add(id, size, qty);
  toast((PRODUCTS[id] ? PRODUCTS[id].name : 'Item') + ' added to cart');
  if (btn.dataset.go) window.location.href = btn.dataset.go;
});

/* ---------- Header: sticky on scroll + mobile drawer ---------- */
function initHeader() {
  const header = $('.site-header--overlay');
  if (header) {
    const hero = $('.hero');
    const onScroll = () => header.classList.toggle('is-stuck', window.scrollY > (hero ? hero.offsetHeight - 120 : 520));
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
  const drawer = $('.drawer');
  if (!drawer) return;
  const open = () => { drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; };
  const close = () => { drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; };
  $$('[data-drawer-open]').forEach((b) => b.addEventListener('click', open));
  $$('[data-drawer-close]').forEach((b) => b.addEventListener('click', close));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
}

/* ---------- Home hero slider ---------- */
function initHero() {
  const hero = $('.hero');
  if (!hero) return;
  const slides = [
    { a: 'Scent made', b: 'to be felt.', body: 'Long-lasting perfumes for him, for her and for every moment in between.' },
    { a: 'Find your', b: 'signature.', body: 'Oud, florals, fresh citrus and warm amber, all in one place.' },
    { a: 'Just', b: 'arrived.', body: 'Discover the newest additions to the Heaven’s collection.' }
  ];
  const box = $('.hero__slide', hero);
  const a = $('[data-hero-a]', hero), b = $('[data-hero-b]', hero), body = $('[data-hero-body]', hero), count = $('[data-hero-count]', hero);
  let i = 0, timer;
  const show = (n) => {
    i = (n + slides.length) % slides.length;
    box.classList.add('is-fading');
    setTimeout(() => {
      a.textContent = slides[i].a; b.textContent = slides[i].b; body.textContent = slides[i].body;
      count.textContent = '0' + (i + 1);
      box.classList.remove('is-fading');
    }, 300);
  };
  const auto = () => { clearInterval(timer); timer = setInterval(() => show(i + 1), 6000); };
  $('[data-hero-prev]', hero).addEventListener('click', () => { show(i - 1); auto(); });
  $('[data-hero-next]', hero).addEventListener('click', () => { show(i + 1); auto(); });
  auto();
}

/* ---------- Stacked 3D carousel ---------- */
function initStack() {
  const root = $('[data-stack]');
  if (!root) return;
  const cards = $$('.stack__card', root);
  const dots = $$('.dots button', root);
  const n = cards.length, originals = dots.length || n;
  const pos = { '0': 'is-active', '-1': 'is-l1', '1': 'is-r1', '-2': 'is-l2', '2': 'is-r2' };
  let current = 0, timer = null;

  const render = () => {
    cards.forEach((card, k) => {
      let d = k - current;
      while (d < -Math.floor(n / 2)) d += n;
      while (d > Math.floor((n - 1) / 2)) d -= n;
      card.className = 'stack__card ' + (pos[String(d)] || '');
      card.setAttribute('aria-hidden', d === 0 ? 'false' : 'true');
      card.tabIndex = d === 0 ? 0 : -1;
    });
    dots.forEach((dot, k) => dot.classList.toggle('is-active', current % originals === k));
  };
  const go = (step) => { current = (current + step + n) % n; render(); };
  const start = () => { stop(); timer = setInterval(() => go(1), 4000); };
  const stop = () => { if (timer) clearInterval(timer); timer = null; };

  dots.forEach((dot, k) => dot.addEventListener('click', () => { current = current - (current % originals) + k; render(); start(); }));
  root.addEventListener('mouseenter', stop);
  root.addEventListener('mouseleave', start);

  // drag / swipe
  const wrap = $('.stack__wrap', root);
  let startX = null, moved = false;
  wrap.addEventListener('pointerdown', (e) => { startX = e.clientX; moved = false; stop(); });
  wrap.addEventListener('pointermove', (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 40) { go(dx > 0 ? -1 : 1); startX = e.clientX; moved = true; }
  });
  const end = () => { startX = null; start(); };
  wrap.addEventListener('pointerup', end);
  wrap.addEventListener('pointerleave', end);
  // a click on a side card brings it to the front instead of following the link
  cards.forEach((card) => card.addEventListener('click', (e) => {
    if (moved || !card.classList.contains('is-active')) {
      e.preventDefault();
      if (!moved) { const k = cards.indexOf(card); current = k; render(); }
    }
  }));
  cards.forEach((c) => c.addEventListener('dragstart', (e) => e.preventDefault()));

  render();
  start();
}

/* ---------- Filters (Shop) & gender tabs (Collections) ---------- */
function initFilters() {
  $$('[data-filter-group]').forEach((group) => {
    const target = $(group.dataset.filterGroup);
    const counter = $('[data-filter-count]');
    const chips = $$('[data-filter]', group);
    const apply = (value) => {
      chips.forEach((c) => {
        const on = c.dataset.filter === value;
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      let shown = 0;
      $$('.card', target).forEach((card) => {
        const ok = value === 'all' || (card.dataset.cats || '').split(' ').includes(value);
        card.classList.toggle('is-hidden', !ok);
        if (ok) shown++;
      });
      if (counter) counter.textContent = shown + ' products';
    };
    chips.forEach((c) => c.addEventListener('click', () => apply(c.dataset.filter)));
    // collection panels on the same page jump to their tab
    $$('[data-tab-jump]').forEach((a) => a.addEventListener('click', () => apply(a.dataset.tabJump)));
    const initial = chips.find((c) => c.classList.contains('is-active'));
    apply(initial ? initial.dataset.filter : 'all');
  });
}

/* ---------- Video cards ---------- */
function initReels() {
  $$('.reel__play').forEach((btn) => btn.addEventListener('click', () => {
    const media = btn.closest('.reel__media');
    const src = media.dataset.video;
    if (!src) { toast('Video coming soon'); return; }
    let video = $('video', media);
    if (!video) {
      video = document.createElement('video');
      video.src = src; video.playsInline = true; video.loop = true; video.muted = true;
      media.appendChild(video);
    }
    if (video.paused) { video.play(); btn.style.opacity = '0'; } else { video.pause(); btn.style.opacity = '1'; }
  }));
}

/* ---------- Product page ---------- */
function initProduct() {
  const page = $('[data-product-page]');
  if (!page) return;
  const id = new URLSearchParams(location.search).get('p') || '01';
  const p = PRODUCTS[id] || PRODUCTS['01'];
  $$('[data-p-name]').forEach((el) => { el.textContent = p.name; });
  $$('[data-p-type]').forEach((el) => { el.textContent = p.type; });
  $$('[data-p-gender]').forEach((el) => { el.textContent = p.gender; });
  $$('[data-p-price]').forEach((el) => { el.textContent = money(p.price) + ' INR'; });
  $$('[data-p-mrp]').forEach((el) => { el.textContent = p.mrp == null ? 'Rs. [MRP]' : money(p.mrp); });
  $$('[data-add-current]').forEach((el) => { el.dataset.add = id; });
  document.title = p.name + " — Heaven's Perfumes";

  // gallery
  const main = $('.gallery__main img');
  $$('.gallery__thumbs button').forEach((btn, k, all) => btn.addEventListener('click', () => {
    all.forEach((b) => b.classList.toggle('is-active', b === btn));
    main.style.opacity = '0';
    setTimeout(() => { main.src = btn.dataset.src; main.alt = btn.dataset.alt; main.style.opacity = '1'; }, 150);
  }));

  // size chips
  $$('.sizes .chip').forEach((chip, k, all) => chip.addEventListener('click', () => {
    all.forEach((c) => { c.classList.toggle('is-active', c === chip); c.setAttribute('aria-checked', c === chip ? 'true' : 'false'); });
  }));

  // quantity
  const qtyEl = $('[data-qty-value]');
  $('[data-qty-minus]').addEventListener('click', () => { qtyEl.textContent = Math.max(1, parseInt(qtyEl.textContent, 10) - 1); });
  $('[data-qty-plus]').addEventListener('click', () => { qtyEl.textContent = parseInt(qtyEl.textContent, 10) + 1; });

  // tabs
  const tabs = $$('.tabs button');
  tabs.forEach((tab) => tab.addEventListener('click', () => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      $('#' + t.getAttribute('aria-controls')).hidden = !on;
    });
  }));
}

/* ---------- Accordions ---------- */
function initAccordions() {
  $$('.acc__btn').forEach((btn) => btn.addEventListener('click', () => {
    const panel = $('#' + btn.getAttribute('aria-controls'));
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', open ? 'false' : 'true');
    $('span', btn).textContent = open ? '+' : '−';
    panel.hidden = open;
  }));
}

/* ---------- Cart page ---------- */
function initCartPage() {
  const list = $('[data-cart-list]');
  if (!list) return;
  const empty = $('[data-cart-empty]');
  const bottom = $('[data-cart-bottom]');
  const head = $('.cart-head');

  const render = () => {
    const items = Cart.read();
    list.innerHTML = '';
    empty.hidden = items.length > 0;
    bottom.hidden = items.length === 0;
    head.hidden = items.length === 0;
    let subtotal = 0, known = true;
    items.forEach((item, idx) => {
      const p = PRODUCTS[item.id] || { name: 'Item', type: '', price: null };
      if (p.price == null) known = false; else subtotal += p.price * item.qty;
      const row = document.createElement('div');
      row.className = 'cart-row';
      row.innerHTML = `
        <div class="cart-prod">
          <img src="assets/images/product.jpg" alt="${p.name} bottle" width="110" height="138" loading="lazy">
          <div class="cart-prod__info">
            <a href="product.html?p=${item.id}">${p.name}</a>
            <span>${money(p.price)}</span>
            <span>Volume: ${item.size}</span>
            <span>${p.type}</span>
          </div>
        </div>
        <div class="cart-qty">
          <div class="qty">
            <button type="button" aria-label="Decrease quantity of ${p.name}" data-dec="${idx}">−</button>
            <span>${item.qty}</span>
            <button type="button" aria-label="Increase quantity of ${p.name}" data-inc="${idx}">+</button>
          </div>
          <button type="button" class="icon-btn" aria-label="Remove ${p.name}" data-del="${idx}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>
          </button>
        </div>
        <span class="cart-total">${p.price == null ? 'Rs. [TOTAL]' : money(p.price * item.qty)}</span>`;
      list.appendChild(row);
    });
    $('[data-subtotal]').textContent = known ? money(subtotal) : 'Rs. [SUBTOTAL]';
    $('[data-total]').textContent = (known ? money(subtotal) : 'Rs. [TOTAL]') + ' INR';
  };

  list.addEventListener('click', (e) => {
    const items = Cart.read();
    const t = e.target.closest('button');
    if (!t) return;
    if (t.dataset.inc) items[+t.dataset.inc].qty++;
    if (t.dataset.dec) items[+t.dataset.dec].qty = Math.max(1, items[+t.dataset.dec].qty - 1);
    if (t.dataset.del) items.splice(+t.dataset.del, 1);
    Cart.write(items);
    render();
  });
  render();
}

/* ---------- Forms (newsletter, coupons, pincode) ---------- */
function initForms() {
  $$('form[data-toast]').forEach((form) => form.addEventListener('submit', (e) => {
    e.preventDefault();
    toast(form.dataset.toast);
    form.reset();
  }));
  $$('[data-apply-code]').forEach((btn) => btn.addEventListener('click', () => toast('Code ' + btn.dataset.applyCode + ' applied')));
}

/* ---------- Reveal on scroll ---------- */
function initReveal() {
  const els = $$('.reveal');
  if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('is-in')); return; }
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  els.forEach((el) => io.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  initHeader();
  initHero();
  initStack();
  initFilters();
  initReels();
  initProduct();
  initAccordions();
  initCartPage();
  initForms();
  initReveal();
});
