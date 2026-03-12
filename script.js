'use strict';

const PRODUCTS = [
  { id:  1, name: 'Laptop Pro 16"',          price: 109999, emoji: '💻' },
  { id:  2, name: 'Ultrabook Slim 14"',       price:  74999, emoji: '💻' },
  { id:  3, name: 'Gaming Laptop RTX',        price: 139999, emoji: '🎮' },
  { id:  4, name: 'MacBook Alternative',      price:  94999, emoji: '💻' },
  { id:  5, name: 'Chromebook 13"',           price:  29999, emoji: '💻' },
  { id:  6, name: 'Mini PC Desktop',          price:  34999, emoji: '🖥️' },
  { id:  7, name: 'All-in-One PC 24"',        price:  64999, emoji: '🖥️' },
  { id:  8, name: 'Workstation Tower',        price: 189999, emoji: '🖥️' },

  { id:  9, name: 'Monitor 27" 4K',           price:  33999, emoji: '🖥️' },
  { id: 10, name: 'Ultrawide Monitor 34"',    price:  52999, emoji: '🖥️' },
  { id: 11, name: 'Gaming Monitor 144Hz',     price:  24999, emoji: '🖥️' },
  { id: 12, name: 'Portable Monitor 15"',     price:  14999, emoji: '📺' },
  { id: 13, name: 'OLED Monitor 27"',         price:  74999, emoji: '🖥️' },

  { id: 14, name: 'Smartphone Pro Max',       price:  79999, emoji: '📱' },
  { id: 15, name: 'Android Flagship',         price:  59999, emoji: '📱' },
  { id: 16, name: 'Budget Smartphone',        price:  12999, emoji: '📱' },
  { id: 17, name: 'Tablet 11" Pro',           price:  54999, emoji: '📟' },
  { id: 18, name: 'E-Reader Kindle-style',    price:  13999, emoji: '📖' },
  { id: 19, name: 'Stylus Pen Pro',           price:   8499, emoji: '✏️' },
  { id: 20, name: 'Phone Gimbal Stabiliser',  price:   9999, emoji: '📱' },

  { id: 21, name: 'Wireless Earbuds ANC',     price:   7499, emoji: '🎧' },
  { id: 22, name: 'Over-Ear Headphones',      price:  14999, emoji: '🎧' },
  { id: 23, name: 'Noise Cancelling ANC',     price:  24999, emoji: '🎧' },
  { id: 24, name: 'Bluetooth Speaker 360°',   price:   5999, emoji: '🔊' },
  { id: 25, name: 'Party Speaker 60W',        price:  12999, emoji: '🔊' },
  { id: 26, name: 'Soundbar 2.1CH',           price:  18999, emoji: '🔊' },
  { id: 27, name: 'Studio Microphone',        price:   9999, emoji: '🎙️' },
  { id: 28, name: 'USB Audio Interface',      price:   7499, emoji: '🎛️' },
  { id: 29, name: 'Vinyl Record Player',      price:  11999, emoji: '🎵' },
  { id: 30, name: 'Bone Conduction Earphones',price:   5499, emoji: '🎧' },

  { id: 31, name: 'Gaming Console',           price:  49999, emoji: '🕹️' },
  { id: 32, name: 'Gaming Headset 7.1',       price:   6499, emoji: '🎮' },
  { id: 33, name: 'Mechanical Keyboard RGB',  price:  12499, emoji: '⌨️' },
  { id: 34, name: 'Gaming Mouse 12000DPI',    price:   4999, emoji: '🖱️' },
  { id: 35, name: 'Mouse Pad XL',             price:   1299, emoji: '🖱️' },
  { id: 36, name: 'Gaming Chair',             price:  22999, emoji: '🪑' },
  { id: 37, name: 'Controller Wireless',      price:   5999, emoji: '🕹️' },
  { id: 38, name: 'Gaming Desk 140cm',        price:  14999, emoji: '🪴' },
  { id: 39, name: 'Stream Deck Mini',         price:  12999, emoji: '🎮' },
  { id: 40, name: 'VR Headset',               price:  44999, emoji: '🥽' },

  { id: 41, name: 'Compact 65% Keyboard',     price:   7999, emoji: '⌨️' },
  { id: 42, name: 'Wireless Keyboard & Mouse',price:   3499, emoji: '⌨️' },
  { id: 43, name: 'Ergonomic Split Keyboard', price:  17999, emoji: '⌨️' },
  { id: 44, name: 'Numpad Wireless',          price:   1999, emoji: '🔢' },
  { id: 45, name: 'Drawing Tablet A5',        price:   6999, emoji: '🖊️' },

  { id: 46, name: 'SSD 1TB NVMe',             price:   7999, emoji: '💾' },
  { id: 47, name: 'SSD 2TB Portable',         price:  12999, emoji: '💾' },
  { id: 48, name: 'External HDD 2TB',         price:   5499, emoji: '🗄️' },
  { id: 49, name: 'Flash Drive 128GB',        price:    999, emoji: '💿' },
  { id: 50, name: 'MicroSD Card 256GB',       price:   1799, emoji: '💿' },
  { id: 51, name: 'NAS Drive 4TB',            price:  18999, emoji: '🗄️' },

  { id: 52, name: 'WiFi 6 Router',            price:   8999, emoji: '📡' },
  { id: 53, name: 'Mesh WiFi System 3-pack',  price:  19999, emoji: '📡' },
  { id: 54, name: 'Network Switch 8-port',    price:   3499, emoji: '🔀' },
  { id: 55, name: 'Powerline Adapter Kit',    price:   4999, emoji: '🔌' },
  { id: 56, name: '4G LTE Pocket Router',     price:   5999, emoji: '📶' },

  { id: 57, name: 'Webcam 4K Autofocus',      price:   8299, emoji: '📷' },
  { id: 58, name: 'Action Camera 4K',         price:  32999, emoji: '🎥' },
  { id: 59, name: 'Drone Camera 4K',          price:  89999, emoji: '🚁' },
  { id: 60, name: 'Ring Light 18" Pro',        price:   5499, emoji: '💡' },
  { id: 61, name: 'Camera Tripod 170cm',      price:   2999, emoji: '📸' },
  { id: 62, name: 'DSLR Mirrorless Kit',      price: 124999, emoji: '📸' },
  { id: 63, name: 'Green Screen 2mx2m',       price:   3499, emoji: '🟩' },

  { id: 64, name: 'Smart Speaker',            price:   9999, emoji: '🔊' },
  { id: 65, name: 'Smart Bulb Pack of 4',     price:   2499, emoji: '💡' },
  { id: 66, name: 'Smart Doorbell Camera',    price:   8999, emoji: '🔔' },
  { id: 67, name: 'Smart Plug Pack of 4',     price:   2999, emoji: '🔌' },
  { id: 68, name: 'Robot Vacuum Cleaner',     price:  24999, emoji: '🤖' },
  { id: 69, name: 'Smart Thermostat',         price:  12999, emoji: '🌡️' },
  { id: 70, name: 'Security Camera Indoor',   price:   3999, emoji: '📹' },
  { id: 71, name: 'Smart Lock',               price:  11999, emoji: '🔒' },

  { id: 72, name: 'Smartwatch Pro GPS',       price:  20999, emoji: '⌚' },
  { id: 73, name: 'Fitness Band',             price:   4999, emoji: '🏃' },
  { id: 74, name: 'Smart Glasses',            price:  29999, emoji: '👓' },
  { id: 75, name: 'Sleep Tracker Ring',       price:  15999, emoji: '💍' },
  { id: 76, name: 'Smart Posture Trainer',    price:   6499, emoji: '🧘' },

  { id: 77, name: 'USB-C Hub 10-in-1',        price:   4149, emoji: '🔌' },
  { id: 78, name: 'Wireless Charger 15W',     price:   2999, emoji: '⚡' },
  { id: 79, name: 'GaN Charger 100W',         price:   3499, emoji: '⚡' },
  { id: 80, name: 'Magnetic Cable Pack',      price:   1499, emoji: '🔋' },
  { id: 81, name: 'Power Bank 20000mAh',      price:   4999, emoji: '🔋' },
  { id: 82, name: 'Solar Power Bank',         price:   3299, emoji: '☀️' },
  { id: 83, name: 'Laptop Stand Adjustable',  price:   2999, emoji: '🖥️' },
  { id: 84, name: 'Monitor Arm Dual',         price:   6999, emoji: '🦾' },

  { id: 85, name: 'Laser Printer',            price:  18999, emoji: '🖨️' },
  { id: 86, name: 'Document Scanner',         price:  12999, emoji: '📄' },
  { id: 87, name: 'Label Maker',              price:   3999, emoji: '🏷️' },
  { id: 88, name: 'Desk Organiser LED',       price:   2499, emoji: '🗂️' },
  { id: 89, name: 'Wireless Presenter Remote',price:   2199, emoji: '📊' },
  { id: 90, name: 'Privacy Screen Filter 15"',price:   2999, emoji: '🔏' },

  { id: 91, name: 'Smart TV 55" 4K',          price:  49999, emoji: '📺' },
  { id: 92, name: 'Fire Stick 4K Max',        price:   6999, emoji: '📺' },
  { id: 93, name: 'Chromecast with TV',       price:   6999, emoji: '📺' },
  { id: 94, name: 'Projector Portable 1080p', price:  24999, emoji: '📽️' },
  { id: 95, name: 'HDMI 2.1 Cable 2m',        price:    899, emoji: '🔗' },

  { id: 96, name: 'Laptop Backpack 17"',      price:   3999, emoji: '🎒' },
  { id: 97, name: 'Phone Case Magsafe',       price:   1299, emoji: '📱' },
  { id: 98, name: 'Screen Cleaning Kit',      price:    599, emoji: '🧹' },
  { id: 99, name: 'Cable Management Box',     price:   1499, emoji: '📦' },
  { id:100, name: 'Anti-Theft Laptop Lock',   price:   1999, emoji: '🔐' },
];

let cart = [];

const STORAGE_KEY = 'cartsync_cart';

const saveCart = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
};

const loadCart = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    cart = raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.warn('[CartSync] Failed to parse cart from localStorage:', err);
    cart = [];
  }
};

const addItem = (productId) => {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    
    existing.quantity += 1;
  } else {
    
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();      
  renderCart();    
  renderProducts();
};

const removeItem = (productId) => {
  cart = cart.filter(item => item.id !== productId);

  saveCart();
  renderCart();
  renderProducts();
};

const updateQty = (productId, delta) => {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.quantity += delta;

  if (item.quantity < 1) {
    
    removeItem(productId);
    return;          
  }

  saveCart();
  renderCart();
};

const clearCart = () => {
  cart = [];
  saveCart();
  renderCart();
  renderProducts();
};

const renderProducts = () => {
  const grid = document.getElementById('product-grid');
  grid.innerHTML = PRODUCTS.map(product => {
    const inCart = cart.some(i => i.id === product.id);

    const rating   = (3.8 + (product.id * 17 % 10) / 10).toFixed(1);
    const reviews  = ((product.id * 137 + 51) % 3000) + 50;
    const fullStars = Math.floor(rating);
    const halfStar  = (rating - fullStars) >= 0.5;
    const starsHtml = '★'.repeat(fullStars) + (halfStar ? '½' : '') + '☆'.repeat(5 - fullStars - (halfStar ? 1 : 0));

    const mrp      = Math.round(product.price * (1 + (10 + (product.id * 7 % 30)) / 100));
    const discount = Math.round((1 - product.price / mrp) * 100);

    return `
      <div class="product-card" id="product-${product.id}">
        <div class="product-img-area">
          <div class="product-emoji">${product.emoji}</div>
          ${discount >= 15 ? `<span class="deal-badge">${discount}% off</span>` : ''}
        </div>
        <div class="product-info">
          <p class="product-name">${product.name}</p>
          <div class="product-rating">
            <span class="stars" title="${rating} out of 5">${starsHtml}</span>
            <span class="review-count">(${reviews.toLocaleString('en-IN')})</span>
          </div>
          <div class="product-pricing">
            <span class="price-current">₹${product.price.toLocaleString('en-IN')}</span>
            <span class="price-mrp">M.R.P: <s>₹${mrp.toLocaleString('en-IN')}</s></span>
            <span class="price-discount">(${discount}% off)</span>
          </div>
          <p class="free-delivery">🚚 FREE Delivery by <strong>Tomorrow</strong></p>
          <button
            class="btn-add ${inCart ? 'in-cart' : ''}"
            id="add-btn-${product.id}"
            onclick="addItem(${product.id})"
            aria-label="Add ${product.name} to cart">
            ${inCart ? '✓ Added to Cart' : 'Add to Cart'}
          </button>
        </div>
      </div>
    `;
  }).join('');
};

const renderCart = () => {
  const list       = document.getElementById('cart-list');
  const emptyState = document.getElementById('cart-empty');
  const footer     = document.getElementById('cart-footer');
  const badge      = document.getElementById('cart-badge');
  const totalEl    = document.getElementById('cart-total');

  if (cart.length === 0) {
    
    emptyState.classList.remove('hidden');
    list.innerHTML   = '';
    footer.classList.add('hidden');
    badge.classList.add('hidden');
    return;
  }

  
  emptyState.classList.add('hidden');
  footer.classList.remove('hidden');

  
  const totalQty = cart.reduce((sum, i) => sum + i.quantity, 0);
  badge.textContent = totalQty;
  badge.classList.remove('hidden');

  
  list.innerHTML = cart.map(item => `
    <li class="cart-item" id="cart-item-${item.id}">
      <span class="cart-item-emoji">${item.emoji}</span>
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-price">₹${(item.price * item.quantity).toLocaleString('en-IN')}</p>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" onclick="updateQty(${item.id}, -1)" aria-label="Decrease quantity">−</button>
        <span class="qty-value" aria-label="Quantity">${item.quantity}</span>
        <button class="qty-btn" onclick="updateQty(${item.id}, +1)" aria-label="Increase quantity">+</button>
      </div>
      <button class="btn-remove" onclick="removeItem(${item.id})" aria-label="Remove ${item.name}">✕</button>
    </li>
  `).join('');

  
  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
  totalEl.textContent = `₹${total.toLocaleString('en-IN')}`;
};

const syncCart = (event) => {
  
  if (event.key !== STORAGE_KEY) return;

  
  if (event.newValue === null) {
    cart = [];
  } else {
    try {
      
      cart = JSON.parse(event.newValue);
    } catch (err) {
      console.warn('[CartSync] Received invalid cart data:', err);
      return;
    }
  }

  
  renderCart();
  renderProducts();

  
  showSyncBanner();
};

const showSyncBanner = () => {
  const banner = document.getElementById('sync-banner');
  banner.classList.remove('hidden');

  
  clearTimeout(showSyncBanner._timer);
  showSyncBanner._timer = setTimeout(() => {
    banner.classList.add('hidden');
  }, 2500);
};

document.addEventListener('DOMContentLoaded', () => {

  loadCart();

  renderProducts();

  renderCart();

  document.getElementById('clear-cart-btn')
    .addEventListener('click', clearCart);

  window.addEventListener('storage', syncCart);

  console.log('[CartSync] Initialised. Listening for cross-tab storage events.');
});
