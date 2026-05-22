/* ============================================================
   غُصين — GHUSAIN ERP  |  script.js
   Unified, clean, modular JavaScript
   ============================================================ */

'use strict';

/* ── Constants & State ─────────────────────────────────── */
const LS = {
  CART:   'ghusain_cart',
  ORDERS: 'ghusain_orders',
  ADMIN:  'ghusain_admin',
};

/* ── Product Catalog ───────────────────────────────────── */

const PRODUCTS = [

  // ===== قسم الورد =====
  {
    id: 1,
    name: 'وردة الليليوم ابيض  ',
    category: 'باقات',
    price: 85,
    image: 'ورد الليليوم ابيض.jpg',
    desc: 'زهرة ليليوم بيضاء أنيقة وعطرة',
    badge: 'الأكثر مبيعاً'
  },

  {
    id: 2,
    name: 'وردة الليليوم وردي',
    category: 'ورد',
    price: 90,
    image: 'ورد الليليوم حبة وردي.jpg',
    desc: 'ليليوم وردي فاخر بتفاصيل ناعمة',
    badge: 'جديد'
  },

  {
    id: 3,
    name: 'وردة الياسمين',
    category: 'ورد',
    price: 70,
    image: 'ياسمين ورد.jpg',
    desc: 'رائحة ياسمين هادئة وفاخرة',
    badge: null
  },

  {
    id: 4,
    name: 'وردة الكاميليا',
    category: 'ورد',
    price: 95,
    image: 'كاميليا وردة.jpg',
    desc: 'كاميليا كلاسيكية بجمال راقٍ',
    badge: 'حصري'
  },

  // ===== قسم الباقات =====
  {
    id: 5,
    name: 'باقة ورد الليليوم الأبيض',
    category: 'باقات ',
    price: 180,
    image: 'باقة ورد الليليوم ابيض حبة.jpg',
    desc: 'تنسيق أبيض فاخر للمناسبات الراقية',
    badge: null
  },

  {
    id: 6,
    name: 'باقة ورد عباد الشمس',
    category: 'باقات ',
    price: 140,
    image: 'عباد الشمس باقة.jpg',
    desc: 'باقة مليئة بالحياة والطاقة',
    badge: null
  },

  {
    id: 7,
    name: 'باقة ورد عباد الشمس مع عبارة ',
    category: 'باقات ',
    price: 165,
    image: 'عباد شمس باقة افضل.jpg',
    desc: 'باقة أنيقة مرفقة بعبارة خاصة',
    badge: 'مفضل'
  },

  {
    id: 8,
    name: 'باقة الكاميليا',
    category: 'باقات',
    price: 170,
    image: 'كاميليا باقة.jpg',
    desc: 'تنسيق فاخر بزهور الكاميليا',
    badge: null
  },

  {
    id: 9,
    name: 'باقة مكس ورد التوليب والكاميليا',
    category: 'باقات',
    price: 210,
    image: 'مكس توليب وكاميليا.jpg',
    desc: 'مزيج راقٍ من التوليب والكاميليا',
    badge: 'حصري'
  },

  {
    id: 10,
    name: 'باقة ورد الياسمين الأبيض',
    category: 'باقات',
    price: 160,
    image: 'ورد الياسمين باقة.jpg',
    desc: 'باقة ياسمين ناعمة وعطرة',
    badge: null
  },
   {
  id: 11,
  name: 'باقة  ورد كلاسيكية',
  category: 'باقات',
  price: 190,
  image: 'باقة  ورد انيقة.JPEG',
  desc: 'تنسيق رقيق يحمل من الودّ أكثر مما تحمله الأزهار',
  badge: 'جديد'
},

  // ===== قسم المسكات =====
  {
    id: 12,
    name: 'مسكة ورد البيوني',
    category: 'مسكات',
    price: 250,
    image: 'مسكة عروس بيوني.jpg',
    desc: 'مسكة عروس فاخرة بزهور البيوني',
    badge: 'الأكثر طلباً'
  },

  {
    id: 13,
    name: 'مسكة ورد التوليب  الأبيض',
    category: 'مسكات',
    price: 240,
    image: 'مسكة عروس شكل مختلف مع اسم.JPG',
    desc: 'تصميم توليب أبيض أنيق للعروس',
    badge: null
  },

  {
    id: 14,
    name: 'مسكة  ورد القرنفل الفاخر',
    category: 'مسكات',
    price: 230,
    image: 'مسكة عروس ورد قرنفل.jpg',
    desc: 'تنسيق قرنفل فاخر ولمسات راقية',
    badge: null
  },

  {
    id: 15,
    name: 'مسكة ورد أبيض',
    category: 'مسكات',
    price: 220,
    image: 'مسكة عروس.jpg',
    desc: 'مسكة عروس بيضاء ناعمة وكلاسيكية',
    badge: 'مميز'
  },



];
/* ═══════════════════════════════════════════════════════════
   CART FUNCTIONS
   ═══════════════════════════════════════════════════════════ */

function getCart() {
  try { return JSON.parse(localStorage.getItem(LS.CART)) || []; }
  catch { return []; }
}

function saveCart(cart) {
  localStorage.setItem(LS.CART, JSON.stringify(cart));
  updateCartCounter();
}

function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const cart = getCart();
  const existing = cart.find(i => i.id === productId);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  saveCart(cart);
  showNotification(`✿  أُضيفت "${product.name}" إلى السلة`);
  bumpCartCounter();
}

function removeFromCart(productId) {
  const cart = getCart().filter(i => i.id !== productId);
  saveCart(cart);
  if (typeof renderCart === 'function') renderCart();
}

function updateQty(productId, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart(cart);
  renderCart();
}

function getCartTotal() {
  return getCart().reduce((sum, i) => sum + i.price * i.qty, 0);
}

function getCartCount() {
  return getCart().reduce((sum, i) => sum + i.qty, 0);
}

function updateCartCounter() {
  const count = getCartCount();
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
}

function bumpCartCounter() {
  document.querySelectorAll('.cart-count').forEach(el => {
    el.classList.remove('bump');
    void el.offsetWidth; // reflow
    el.classList.add('bump');
    setTimeout(() => el.classList.remove('bump'), 300);
  });
}

/* ═══════════════════════════════════════════════════════════
   ORDERS FUNCTIONS
   ═══════════════════════════════════════════════════════════ */

function getOrders() {
  try { return JSON.parse(localStorage.getItem(LS.ORDERS)) || []; }
  catch { return []; }
}

function saveOrders(orders) {
  localStorage.setItem(LS.ORDERS, JSON.stringify(orders));
}

function checkout() {
  const cart = getCart();
  if (cart.length === 0) {
    showNotification('سلتك فارغة!', 'error');
    return;
  }

  const orders = getOrders();
  const newOrder = {
    id: 'GHS-' + Date.now().toString().slice(-6),
    date: new Date().toLocaleDateString('ar-SA', { year: 'numeric', month: 'long', day: 'numeric' }),
    dateISO: new Date().toISOString(),
    items: cart,
    total: getCartTotal(),
    status: 'قيد التجهيز',
    itemCount: getCartCount(),
  };

  orders.unshift(newOrder);
  saveOrders(orders);
  saveCart([]);

  showNotification('✓  تم تقديم طلبك بنجاح!');
  setTimeout(() => window.location.href = 'orders.html', 1200);
}

/* ═══════════════════════════════════════════════════════════
   ADMIN / AUTH FUNCTIONS
   ═══════════════════════════════════════════════════════════ */

function loginAdmin() {
  const user = document.getElementById('admin-user')?.value.trim();
  const pass = document.getElementById('admin-pass')?.value.trim();

  if (!user || !pass) {
    showNotification('يرجى ملء جميع الحقول', 'error');
    return;
  }

  // Demo credentials
  if (user === 'admin' && pass === 'ghusain2025') {
    localStorage.setItem(LS.ADMIN, 'true');
    showNotification('✓  مرحباً بك في لوحة التحكم');
    setTimeout(() => window.location.href = 'dashboard.html', 1000);
  } else {
    showNotification('بيانات الدخول غير صحيحة', 'error');
    const card = document.querySelector('.login-card');
    if (card) {
      card.style.animation = 'none';
      card.style.transform = 'translateX(-8px)';
      setTimeout(() => { card.style.transform = ''; }, 150);
      setTimeout(() => { card.style.transform = 'translateX(8px)'; }, 200);
      setTimeout(() => { card.style.transform = ''; }, 350);
    }
  }
}

function logoutAdmin() {
  localStorage.removeItem(LS.ADMIN);
  showNotification('تم تسجيل الخروج بنجاح');
  setTimeout(() => window.location.href = 'admin-login.html', 1000);
}

function checkAdmin() {
  if (localStorage.getItem(LS.ADMIN) !== 'true') {
    window.location.href = 'admin-login.html';
  }
}

/* ═══════════════════════════════════════════════════════════
   RENDER: STORE
   ═══════════════════════════════════════════════════════════ */

function renderStore(filter = 'الكل') {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  const filtered = filter === 'الكل' ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);

  grid.innerHTML = filtered.map(p => `
    <div class="product-card" data-id="${p.id}">
      <div class="product-img-wrap">
        <img src="${p.image}" alt="${p.name}" class="product-image">
        ${p.badge ? `<span class="product-badge badge badge-green">${p.badge}</span>` : ''}
      </div>
      <div class="product-body">
        <div class="product-category">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.desc}</div>
        <div class="product-footer">
          <div class="product-price">${p.price} <span>ر.س</span></div>
          <button class="btn btn-primary btn-sm" onclick="addToCart(${p.id})">
            أضف للسلة ✿
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function initCategoryFilter() {
  const chips = document.querySelectorAll('.cat-chip');
  if (!chips.length) return;

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      renderStore(chip.dataset.cat);
    });
  });
}

/* ═══════════════════════════════════════════════════════════
   RENDER: CART
   ═══════════════════════════════════════════════════════════ */

function renderCart() {
  const wrap  = document.getElementById('cart-items');
  const empty = document.getElementById('cart-empty');
  const summarySection = document.getElementById('cart-summary');
  if (!wrap) return;

  const cart = getCart();

  if (cart.length === 0) {
    wrap.innerHTML = '';
    if (empty) empty.classList.remove('hidden');
    if (summarySection) summarySection.classList.add('hidden');
    return;
  }

  if (empty) empty.classList.add('hidden');
  if (summarySection) summarySection.classList.remove('hidden');

  wrap.innerHTML = cart.map(item => `
   <div class="cart-item-img">
  <img src="${item.image}" alt="${item.name}" class="cart-product-image">
</div>
      <div class="cart-item-info">
        <div class="cart-item-cat">${item.category}</div>
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${(item.price * item.qty).toLocaleString('ar-SA')} ر.س</div>
      </div>
      <div class="cart-item-actions">
        <div class="qty-control">
          <button onclick="updateQty(${item.id}, -1)">−</button>
          <span class="qty-val">${item.qty}</span>
          <button onclick="updateQty(${item.id}, +1)">+</button>
        </div>
        <button class="btn btn-danger btn-sm" onclick="removeFromCart(${item.id})">حذف</button>
      </div>
    </div>
  `).join('');

  // Update summary
  const subtotal = getCartTotal();
  const shipping = subtotal > 0 ? 20 : 0;
  const total = subtotal + shipping;

  const el = id => document.getElementById(id);
  if (el('subtotal')) el('subtotal').textContent = subtotal.toLocaleString('ar-SA') + ' ر.س';
  if (el('shipping')) el('shipping').textContent = shipping.toLocaleString('ar-SA') + ' ر.س';
  if (el('total'))    el('total').textContent    = total.toLocaleString('ar-SA') + ' ر.س';
}

/* ═══════════════════════════════════════════════════════════
   RENDER: ORDERS
   ═══════════════════════════════════════════════════════════ */

function renderOrders() {
  const wrap  = document.getElementById('orders-list');
  const empty = document.getElementById('orders-empty');
  if (!wrap) return;

  const orders = getOrders();

  if (orders.length === 0) {
    wrap.innerHTML = '';
    if (empty) empty.classList.remove('hidden');
    return;
  }

  if (empty) empty.classList.add('hidden');

  const statusColors = {
    'قيد التجهيز': 'badge-warn',
    'تم الشحن':    'badge-green',
    'مكتمل':       'badge-olive',
    'ملغي':        'badge-blush',
  };

  wrap.innerHTML = orders.map(order => `
    <div class="order-card">
      <div class="order-header">
        <div class="order-id">طلب #${order.id}</div>
        <div class="order-meta">
          <span>📅 ${order.date}</span>
          <span>📦 ${order.itemCount} عنصر</span>
          <span class="badge ${statusColors[order.status] || 'badge-grey'}">${order.status}</span>
        </div>
      </div>
      <div class="order-items-list">
        ${order.items.map(item => `
          <div class="order-item-row">
            <div class="item-name">${item.emoji} ${item.name}</div>
            <div>${item.qty} × ${item.price} ر.س</div>
          </div>
        `).join('')}
      </div>
      <div class="order-footer">
        <span class="text-muted" style="font-size:0.85rem">شكراً لثقتك بغُصين 🌿</span>
        <div class="order-total">الإجمالي: ${order.total.toLocaleString('ar-SA')} ر.س</div>
      </div>
    </div>
  `).join('');
}

/* ═══════════════════════════════════════════════════════════
   RENDER: DASHBOARD
   ═══════════════════════════════════════════════════════════ */

function loadDashboard() {
  checkAdmin();

  const orders = getOrders();
  const totalOrders   = orders.length;
  const totalRevenue  = orders.reduce((s, o) => s + o.total, 0);
  const totalProducts = orders.reduce((s, o) => s + o.itemCount, 0);

  const setEl = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setEl('stat-orders',   totalOrders);
  setEl('stat-revenue',  totalRevenue.toLocaleString('ar-SA') + ' ر.س');
  setEl('stat-products', totalProducts);
  setEl('stat-customers', Math.max(3, totalOrders + 2)); // mock

  // Recent orders table
  const tbody = document.getElementById('recent-orders-body');
  if (tbody) {
    if (orders.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--grey-400);padding:2rem">لا توجد طلبات بعد</td></tr>`;
    } else {
      tbody.innerHTML = orders.slice(0, 5).map(o => `
        <tr>
          <td><strong>${o.id}</strong></td>
          <td>${o.date}</td>
          <td>${o.itemCount} عنصر</td>
          <td><span class="badge badge-warn">${o.status}</span></td>
          <td><strong>${o.total.toLocaleString('ar-SA')} ر.س</strong></td>
        </tr>
      `).join('');
    }
  }
}

/* ═══════════════════════════════════════════════════════════
   NOTIFICATION SYSTEM
   ═══════════════════════════════════════════════════════════ */

let _notifTimer = null;

function showNotification(msg, type = 'success') {
  let el = document.getElementById('notification');
  if (!el) {
    el = document.createElement('div');
    el.id = 'notification';
    document.body.appendChild(el);
  }

  el.textContent = msg;
  el.className   = type === 'error' ? 'error' : '';

  clearTimeout(_notifTimer);
  el.classList.add('show');

  _notifTimer = setTimeout(() => el.classList.remove('show'), 3000);
}

/* ═══════════════════════════════════════════════════════════
   INVENTORY (Mock Data)
   ═══════════════════════════════════════════════════════════ */

const INVENTORY = [
  { id: 1, name: 'وردة داماسك',   sku: 'GHS-001', stock: 42,  min: 10, status: 'متوفر' },
  { id: 2, name: 'زنبق الوادي',   sku: 'GHS-002', stock: 8,   min: 10, status: 'منخفض' },
  { id: 3, name: 'بيونيا وردية',  sku: 'GHS-003', stock: 25,  min: 10, status: 'متوفر' },
  { id: 4, name: 'أوركيد أبيض',   sku: 'GHS-004', stock: 3,   min: 10, status: 'نفد تقريباً' },
  { id: 5, name: 'دوار الشمس',    sku: 'GHS-005', stock: 60,  min: 10, status: 'متوفر' },
  { id: 6, name: 'لافندر عبق',    sku: 'GHS-006', stock: 18,  min: 10, status: 'متوفر' },
  { id: 7, name: 'كاميليا ناعمة', sku: 'GHS-007', stock: 0,   min: 10, status: 'نفد' },
  { id: 8, name: 'ياسمين بستاني', sku: 'GHS-008', stock: 35,  min: 10, status: 'متوفر' },
];

function renderInventory(filter = '') {
  const tbody = document.getElementById('inventory-body');
  if (!tbody) return;

  const data = filter
    ? INVENTORY.filter(i => i.name.includes(filter) || i.sku.includes(filter))
    : INVENTORY;

  const statusMap = {
    'متوفر':      { cls: 'badge-green', bar: 'high' },
    'منخفض':      { cls: 'badge-warn',  bar: 'medium' },
    'نفد تقريباً':{ cls: 'badge-blush', bar: 'low' },
    'نفد':        { cls: 'badge-grey',  bar: 'low' },
  };

  tbody.innerHTML = data.map(item => {
    const pct = Math.min(100, Math.round((item.stock / 60) * 100));
    const s   = statusMap[item.status] || { cls: 'badge-grey', bar: 'low' };
    return `
      <tr>
        <td><strong>${item.name}</strong></td>
        <td style="color:var(--grey-400);font-size:0.85rem">${item.sku}</td>
        <td>
          <div class="stock-bar-wrap">
            <div class="stock-bar">
              <div class="stock-bar-fill ${s.bar}" style="width:${pct}%"></div>
            </div>
            <span class="stock-val">${item.stock}</span>
          </div>
        </td>
        <td>${item.min}</td>
        <td><span class="badge ${s.cls}">${item.status}</span></td>
        <td>
          <button class="btn btn-outline btn-sm">تعديل</button>
        </td>
      </tr>
    `;
  }).join('');
}

function initInventorySearch() {
  const input = document.getElementById('inventory-search');
  if (!input) return;
  input.addEventListener('input', () => renderInventory(input.value.trim()));
}

/* ═══════════════════════════════════════════════════════════
   CUSTOMERS (Mock Data)
   ═══════════════════════════════════════════════════════════ */

const CUSTOMERS = [
  { id: 1, name: 'سارة الموسى',    email: 'sara@example.com',   phone: '050-111-2233', orders: 6,  spent: 780,  emoji: '👩' },
  { id: 2, name: 'منيرة العتيبي',  email: 'mnira@example.com',  phone: '055-222-3344', orders: 3,  spent: 420,  emoji: '👩‍🦱' },
  { id: 3, name: 'نورة الشمري',    email: 'noura@example.com',  phone: '056-333-4455', orders: 8,  spent: 1150, emoji: '🧕' },
  { id: 4, name: 'هند القحطاني',   email: 'hind@example.com',   phone: '058-444-5566', orders: 2,  spent: 210,  emoji: '👩‍🦰' },
  { id: 5, name: 'ريم الدوسري',    email: 'reem@example.com',   phone: '059-555-6677', orders: 11, spent: 1800, emoji: '👱‍♀️' },
  { id: 6, name: 'لجين المطيري',   email: 'lujain@example.com', phone: '050-666-7788', orders: 4,  spent: 550,  emoji: '🧑‍🦳' },
];

function renderCustomers() {
  const grid = document.getElementById('customers-grid');
  if (!grid) return;

  grid.innerHTML = CUSTOMERS.map(c => `
    <div class="customer-card">
      <div class="customer-avatar">${c.emoji}</div>
      <div class="customer-info">
        <div class="customer-name">${c.name}</div>
        <div class="customer-email">${c.email}</div>
        <div class="customer-meta">
          <span>📞 ${c.phone}</span>
          <span>🛍 ${c.orders} طلب</span>
          <span>💰 ${c.spent.toLocaleString('ar-SA')} ر.س</span>
        </div>
      </div>
    </div>
  `).join('');
}

/* ═══════════════════════════════════════════════════════════
   ACCOUNTING (Mock Data)
   ═══════════════════════════════════════════════════════════ */

function renderAccounting() {
  const orders = getOrders();
  const revenue  = orders.reduce((s, o) => s + o.total, 0) + 4250; // seed
  const expenses = 1800;
  const profit   = revenue - expenses;

  const setEl = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setEl('acc-revenue',  revenue.toLocaleString('ar-SA') + ' ر.س');
  setEl('acc-expenses', expenses.toLocaleString('ar-SA') + ' ر.س');
  setEl('acc-profit',   profit.toLocaleString('ar-SA') + ' ر.س');
  setEl('acc-orders',   orders.length + 18);

  // Chart bars
  const chartWrap = document.getElementById('revenue-chart');
  if (chartWrap) {
    const months = ['يناير','فبراير','مارس','أبريل','مايو','يونيو'];
    const vals   = [65, 78, 55, 90, 85, Math.min(100, Math.round(revenue / 80))];
    chartWrap.innerHTML = months.map((m, i) => `
      <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;">
        <div class="chart-bar-item green" title="${m}" style="height:${vals[i]}%;min-height:8px"></div>
        <span style="font-size:0.7rem;color:var(--grey-400)">${m.slice(0,3)}</span>
      </div>
    `).join('');
  }
}

/* ═══════════════════════════════════════════════════════════
   REPORTS (Mock Data)
   ═══════════════════════════════════════════════════════════ */

function renderreports() {
  const orders  = getOrders();
  const revenue = orders.reduce((s, o) => s + o.total, 0) + 4250;

  const setEl = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setEl('rep-revenue',  revenue.toLocaleString('ar-SA'));
  setEl('rep-orders',   orders.length + 18);
  setEl('rep-customers', CUSTOMERS.length);
  setEl('rep-products', PRODUCTS.length);
  setEl('rep-avg',      Math.round(revenue / Math.max(1, orders.length + 18)));

  // Monthly table
  const tbody = document.getElementById('monthly-body');
  if (!tbody) return;

  const months = [
    { m: 'يناير 2025',   orders: 14, rev: 1820, growth: '+12%' },
    { m: 'فبراير 2025',  orders: 18, rev: 2340, growth: '+28%' },
    { m: 'مارس 2025',    orders: 12, rev: 1560, growth: '-33%' },
    { m: 'أبريل 2025',   orders: 22, rev: 2860, growth: '+83%' },
    { m: 'مايو 2025',    orders: 20, rev: 2600, growth: '-9%'  },
    { m: 'يونيو 2025',   orders: orders.length + 5, rev: revenue, growth: '+' + Math.round(revenue / 26) + '%' },
  ];

  tbody.innerHTML = months.map(row => `
    <tr>
      <td>${row.m}</td>
      <td>${row.orders}</td>
      <td><strong>${row.rev.toLocaleString('ar-SA')} ر.س</strong></td>
      <td>
        <span class="badge ${row.growth.startsWith('+') ? 'badge-green' : 'badge-blush'}">
          ${row.growth}
        </span>
      </td>
    </tr>
  `).join('');
}

/* ═══════════════════════════════════════════════════════════
   HR (Mock Data)
   ═══════════════════════════════════════════════════════════ */

const EMPLOYEES = [
  { id: 1, name: 'نورا السالم',   pos: 'مديرة المتجر',    dept: 'الإدارة',       attend: '9/10', emoji: '👩‍💼', since: '2022' },
  { id: 2, name: 'هند الحربي',    pos: 'مصممة إبداعية',   dept: 'التصميم',       attend: '10/10', emoji: '🧑‍🎨', since: '2023' },
  { id: 3, name: 'منال العنزي',   pos: 'خبيرة تنسيق',    dept: 'العمليات',      attend: '8/10', emoji: '💐', since: '2022' },
  { id: 4, name: 'ريم البكر',     pos: 'محاسبة مالية',   dept: 'المالية',       attend: '10/10', emoji: '👩‍💻', since: '2024' },
  { id: 5, name: 'سلمى القاسم',   pos: 'خدمة عملاء',     dept: 'خدمة العملاء', attend: '7/10', emoji: '🌸', since: '2024' },
  { id: 6, name: 'دانة المنصور',  pos: 'مسؤولة المخزن',  dept: 'العمليات',      attend: '9/10', emoji: '📦', since: '2023' },
];

function renderHR() {
  const grid = document.getElementById('hr-grid');
  if (!grid) return;

  grid.innerHTML = EMPLOYEES.map(e => `
    <div class="employee-card">
      <div class="employee-cover">
        <div class="employee-avatar-wrap">
          <div class="employee-avatar">${e.emoji}</div>
        </div>
      </div>
      <div class="employee-body">
        <div class="employee-name">${e.name}</div>
        <div class="employee-pos">${e.pos}</div>
        <div class="employee-meta">
          <span>🏢 ${e.dept}</span>
          <span>📅 منذ ${e.since}</span>
          <span>✅ حضور ${e.attend}</span>
        </div>
      </div>
    </div>
  `).join('');
}

/* ═══════════════════════════════════════════════════════════
   PAGE INIT — Auto-detect current page
   ═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  // Always init cart counter
  updateCartCounter();

  const page = window.location.pathname.split('/').pop() || 'index.html';

  if (page === 'store.html' || page === 'index.html' || page === '') {
    renderStore();
    initCategoryFilter();
  }

  if (page === 'cart.html') {
    renderCart();
  }

  if (page === 'orders.html') {
    renderOrders();
  }

  if (page === 'dashboard.html') {
    loadDashboard();
  }

  if (page === 'inventory.html') {
    checkAdmin();
    renderInventory();
    initInventorySearch();
  }

  if (page === 'customers.html') {
    checkAdmin();
    renderCustomers();
  }

  if (page === 'accounting.html') {
    checkAdmin();
    renderAccounting();
  }

  if (page === 'reports.html') {
    checkAdmin();
    renderreports();
  }

  if (page === 'hr.html') {
    checkAdmin();
    renderHR();

  }

  // Enter key for login form
  document.getElementById('admin-pass')?.addEventListener('keydown', e => {
    if (e.key === 'Enter') loginAdmin();
  });
});