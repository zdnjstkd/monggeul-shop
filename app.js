const API = 'https://mqiqxkatfbrpmqvwnsxo.supabase.co/rest/v1';
const KEY = 'sb_publishable_4yLQkr1Wh_pxrtE31VnXPQ_aAxI82_v'; // 브라우저 공개용 키 (RLS로 보호)
const CATEGORIES = ['인형', '키링', '카드', '피규어'];
const app = document.getElementById('app');
const PRIMARY = 'inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-primary text-on-primary border-2 border-b-4 border-primary-container font-label text-label-lg transition-transform hover:-translate-y-0.5 disabled:opacity-50 disabled:pointer-events-none';
const PANEL = 'rounded-xl bg-surface-container-lowest border-2 border-b-4 border-outline-variant p-gutter-lg';
const FIELD = 'mt-1 w-full rounded-md bg-surface-container-lowest border-2 border-outline-variant focus:border-primary focus:ring-0';

const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const won = (n) => Number(n).toLocaleString('ko-KR') + '원';
const icon = (n) => `<span class="material-symbols-outlined" aria-hidden="true">${n}</span>`;

async function api(path, options = {}) {
  const res = await fetch(API + path, { ...options, headers: { apikey: KEY, 'Content-Type': 'application/json' } });
  const body = await res.json().catch(() => null);
  if (!res.ok) throw Object.assign(new Error(body?.message || '요청에 실패했습니다.'), { code: body?.code });
  return body;
}

let products = null;
async function loadProducts(force) {
  if (!products || force) products = await api('/products?select=*&order=featured.desc,id');
  return products;
}

let cart = {};
try { cart = JSON.parse(localStorage.getItem('monggeul-cart')) || {}; } catch { cart = {}; }
function saveCart() {
  try { localStorage.setItem('monggeul-cart', JSON.stringify(cart)); } catch { /* 저장소를 못 쓰면 현재 화면에서만 유지 */ }
  document.getElementById('cart-count').textContent = Object.values(cart).reduce((a, b) => a + b, 0);
}
const maxQty = (p) => Math.min(10, p.stock);

let toastTimer;
function toast(text) {
  const el = document.getElementById('toast');
  el.textContent = text; el.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { el.hidden = true; }, 2500);
}

const card = (p) => `
  <article class="flex flex-col h-full p-gutter-md rounded-lg bg-surface-container-lowest border-2 border-b-4 border-outline-variant transition-transform hover:-translate-y-0.5">
    <a href="#/product/${esc(p.slug)}" class="block aspect-square w-full rounded-md bg-surface-container-low overflow-hidden mb-gutter-md">
      <img src="${esc(p.image_path)}" alt="${esc(p.name)}" loading="lazy" class="w-full h-full object-cover"></a>
    <span class="font-label text-label-sm text-secondary">${esc(p.character)} · ${esc(p.category)}</span>
    <h3 class="font-title text-title-md mb-gutter-md"><a href="#/product/${esc(p.slug)}" class="hover:underline">${esc(p.name)}</a></h3>
    <div class="mt-auto flex items-center justify-between pt-gutter-sm border-t border-outline-variant">
      <span class="font-title text-title-lg text-primary tabular-nums">${won(p.price)}</span>
      ${p.stock ? `<a href="#/product/${esc(p.slug)}" class="px-gutter-md py-2 rounded-full bg-primary text-on-primary font-label text-label-md">보기</a>` : '<span class="font-label text-label-md text-error">품절</span>'}
    </div>
  </article>`;

const stepper = (qty, max, id) => `
  <div class="inline-flex items-center rounded-full bg-surface-container-low border-2 border-outline-variant p-1">
    <button type="button" data-step="-1" data-id="${id}" aria-label="수량 줄이기" ${qty <= 1 ? 'disabled' : ''} class="w-9 h-9 rounded-full hover:bg-surface-container disabled:opacity-40">${icon('remove')}</button>
    <span class="w-10 text-center font-title text-title-md tabular-nums" aria-live="polite">${qty}</span>
    <button type="button" data-step="1" data-id="${id}" aria-label="수량 늘리기" ${qty >= max ? 'disabled' : ''} class="w-9 h-9 rounded-full hover:bg-surface-container disabled:opacity-40">${icon('add')}</button>
  </div>`;

function home(list) {
  app.replaceChildren(document.getElementById('home-template').content.cloneNode(true));
  document.getElementById('featured').innerHTML = list.filter((p) => p.featured).slice(0, 4).map(card).join('');
}

function catalog(list, params) {
  const category = CATEGORIES.includes(params.get('category')) ? params.get('category') : '';
  const sort = params.get('sort') || 'featured';
  const shown = list.filter((p) => !category || p.category === category);
  if (sort === 'price-asc') shown.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') shown.sort((a, b) => b.price - a.price);
  const link = (c, s) => '#/products?' + new URLSearchParams({ ...(c && { category: c }), ...(s !== 'featured' && { sort: s }) });
  app.innerHTML = `
    <section class="flex flex-col gap-gutter-lg">
      <div><h1 class="font-display text-display-lg-mobile md:text-display-lg">전체 굿즈</h1>
      <p class="text-body-lg text-on-surface-variant">타보, 루모, 퐁퐁의 굿즈를 모아보세요.</p></div>
      <div class="rounded-lg bg-surface-container-low border-2 border-outline-variant p-gutter-md flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
        <nav aria-label="카테고리" class="flex flex-wrap gap-gutter-sm">${['', ...CATEGORIES].map((c) => `
          <a href="${esc(link(c, sort))}" ${c === category ? 'aria-current="true"' : ''} class="px-gutter-md py-2 rounded-full border-2 font-label text-label-md ${c === category ? 'bg-primary text-on-primary border-primary' : 'bg-surface-container-lowest border-outline-variant hover:bg-secondary-container'}">${c || '전체'}</a>`).join('')}</nav>
        <div class="flex items-center gap-gutter-md"><span class="font-label text-label-md text-on-surface-variant">총 ${shown.length}개 상품</span>
          <label class="font-label text-label-md">정렬 <select id="sort" class="ml-1 rounded-full bg-surface-container-lowest border-2 border-outline-variant text-label-md">
            ${[['featured', '추천순'], ['price-asc', '낮은 가격순'], ['price-desc', '높은 가격순']].map(([v, t]) => `<option value="${v}" ${v === sort ? 'selected' : ''}>${t}</option>`).join('')}</select></label></div>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">${shown.map(card).join('')}</div>
    </section>`;
  document.getElementById('sort').onchange = (e) => { location.hash = link(category, e.target.value); };
}

function detail(list, slug) {
  const p = list.find((x) => x.slug === slug);
  if (!p) return message('상품을 찾을 수 없어요', '주소를 다시 확인해 주세요.');
  let qty = 1;
  const draw = () => {
    app.innerHTML = `
      <section class="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-start">
        <div class="${PANEL}"><img src="${esc(p.image_path)}" alt="${esc(p.name)}" class="w-full aspect-square object-cover rounded-lg"></div>
        <div class="${PANEL} flex flex-col gap-gutter-lg">
          <div class="flex flex-wrap justify-between gap-gutter-sm font-label text-label-md">
            <a href="#/products?category=${encodeURIComponent(p.category)}" class="px-gutter-md py-1 rounded-full bg-secondary-container text-on-secondary-container">${esc(p.character)} · ${esc(p.category)}</a>
            <span class="${p.stock ? 'text-secondary' : 'text-error'}">${p.stock ? `재고 ${p.stock}개` : '품절'}</span></div>
          <div><h1 class="font-headline text-headline-lg">${esc(p.name)}</h1><p class="font-display text-headline-lg text-primary">${won(p.price)}</p></div>
          <p class="text-body-lg text-on-surface-variant">${esc(p.description)}</p>
          <div class="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md border-t border-outline-variant">${stepper(qty, maxQty(p), p.id)}
            <span class="font-display text-headline-md text-primary">${won(p.price * qty)}</span></div>
          <button id="add" type="button" class="${PRIMARY}" ${p.stock ? '' : 'disabled'}>${icon('shopping_bag')} 장바구니에 담기</button>
        </div>
      </section>`;
    app.querySelectorAll('[data-step]').forEach((b) => { b.onclick = () => { qty += Number(b.dataset.step); draw(); }; });
    document.getElementById('add').onclick = () => {
      const want = (cart[p.id] || 0) + qty;
      cart[p.id] = Math.min(want, maxQty(p)); saveCart();
      toast(want > maxQty(p) ? `한 번에 ${maxQty(p)}개까지 담을 수 있어요` : '장바구니에 담았어요');
    };
  };
  draw();
}

function cartPage(list) {
  for (const id of Object.keys(cart)) {
    const p = list.find((x) => String(x.id) === id);
    const n = p ? Math.min(Math.floor(Number(cart[id])) || 0, maxQty(p)) : 0;
    if (n > 0) cart[id] = n; else delete cart[id];
  }
  saveCart();
  const items = list.filter((p) => cart[p.id]);
  if (!items.length) return message('장바구니가 비어 있어요', '마음에 드는 친구를 담아보세요.');
  const total = () => items.reduce((s, p) => s + p.price * (cart[p.id] || 0), 0);
  app.innerHTML = `
    <section class="flex flex-col gap-gutter-xl"><h1 class="font-display text-display-lg-mobile md:text-display-lg">장바구니</h1>
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div id="items" class="lg:col-span-7 flex flex-col gap-gutter-md"></div>
        <form id="order" class="lg:col-span-5 ${PANEL} flex flex-col gap-gutter-md">
          <h2 class="font-headline text-headline-md">주문서 작성</h2>
          <label class="font-label text-label-md">이름<input name="name" required maxlength="50" autocomplete="name" class="${FIELD}"></label>
          <label class="font-label text-label-md">연락처<input name="phone" type="tel" required pattern="[0-9\\-]{9,14}" title="숫자와 하이픈(-)으로 입력해 주세요" placeholder="010-0000-0000" autocomplete="tel" class="${FIELD}"></label>
          <label class="font-label text-label-md">주소<input name="address" required minlength="5" maxlength="300" autocomplete="street-address" class="${FIELD}"></label>
          <div class="flex justify-between items-center pt-gutter-md border-t border-outline-variant"><span class="font-title text-title-md">총 상품 금액</span><span id="total" class="font-display text-headline-md text-primary"></span></div>
          <p class="text-body-md text-on-surface-variant">온라인 결제 없이 주문만 접수합니다. 입력한 정보는 주문 처리를 위해 저장됩니다.</p>
          <p id="error" role="alert" hidden class="text-body-md text-error"></p>
          <button type="submit" class="${PRIMARY}">주문 접수하기</button>
        </form></div></section>`;
  const drawItems = () => {
    document.getElementById('total').textContent = won(total());
    const box = document.getElementById('items');
    box.innerHTML = items.filter((p) => cart[p.id]).map((p) => `
      <article class="${PANEL} flex flex-wrap items-center justify-between gap-gutter-md">
        <div class="flex items-center gap-gutter-md"><img src="${esc(p.image_path)}" alt="" class="w-20 h-20 rounded-md object-cover">
          <div><h3 class="font-title text-title-md">${esc(p.name)}</h3><p class="text-body-md text-on-surface-variant">개당 ${won(p.price)}</p></div></div>
        <div class="flex items-center gap-gutter-md">${stepper(cart[p.id], maxQty(p), p.id)}
          <span class="font-title text-title-lg text-primary tabular-nums">${won(p.price * cart[p.id])}</span>
          <button type="button" data-remove="${p.id}" aria-label="${esc(p.name)} 삭제" class="w-9 h-9 rounded-full border-2 border-outline-variant hover:bg-tertiary-container">${icon('close')}</button></div>
      </article>`).join('');
    box.querySelectorAll('[data-step]').forEach((b) => { b.onclick = () => { cart[b.dataset.id] += Number(b.dataset.step); saveCart(); drawItems(); }; });
    box.querySelectorAll('[data-remove]').forEach((b) => { b.onclick = () => { delete cart[b.dataset.remove]; saveCart(); Object.keys(cart).length ? drawItems() : cartPage(list); }; });
  };
  drawItems();
  document.getElementById('order').onsubmit = async (e) => {
    e.preventDefault();
    const form = new FormData(e.target), button = e.target.querySelector('[type=submit]'), error = document.getElementById('error');
    button.disabled = true; error.hidden = true;
    try {
      const result = await api('/rpc/place_order', { method: 'POST', body: JSON.stringify({
        p_name: form.get('name'), p_phone: form.get('phone'), p_address: form.get('address'),
        p_items: Object.entries(cart).map(([id, quantity]) => ({ product_id: Number(id), quantity })) }) });
      cart = {}; saveCart(); products = null;
      message('주문이 접수됐어요!', `주문번호 ${result.order_id.slice(0, 8)} · 총 ${won(result.total)}`);
    } catch (err) {
      error.textContent = err.code === 'P0001' ? err.message : '주문을 접수하지 못했어요. 입력 내용과 인터넷 연결을 확인해 주세요.';
      error.hidden = false; button.disabled = false;
    }
  };
}

function message(title, text) {
  app.innerHTML = `<section class="${PANEL} text-center flex flex-col items-center gap-gutter-md"><h1 class="font-display text-headline-lg">${esc(title)}</h1><p class="text-body-lg text-on-surface-variant">${esc(text)}</p><a href="#/products" class="${PRIMARY}">굿즈 보러 가기</a></section>`;
}

async function route() {
  const hash = location.hash;
  const [path, query] = (hash.slice(1) || '/').split('?');
  document.querySelectorAll('nav[aria-label="주 메뉴"] a').forEach((el) => {
    if (el.getAttribute('href') === '#' + path) el.setAttribute('aria-current', 'page'); else el.removeAttribute('aria-current');
  });
  try {
    const list = [...await loadProducts(path === '/cart')];
    if (hash !== location.hash) return;
    if (path === '/products') catalog(list, new URLSearchParams(query));
    else if (path.startsWith('/product/')) detail(list, path.slice(9));
    else if (path === '/cart') cartPage(list);
    else home(list);
  } catch (err) {
    console.error(err);
    message('상품을 불러오지 못했어요', '잠시 후 새로고침해 주세요.');
  }
}
addEventListener('hashchange', () => { scrollTo(0, 0); route(); });
saveCart(); route();
