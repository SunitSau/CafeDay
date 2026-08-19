const menuData = [
  // Coffee (4 Items)
  { id: 1, code: "ESP-101", name: "Espresso Dark", category: "Coffee", price: 120, desc: "Concentrated roast with rich aroma." },
  { id: 2, code: "LAT-102", name: "Iced Caramel Latte", category: "Coffee", price: 180, desc: "Chilled espresso with fresh milk & caramel." },
  { id: 3, code: "CAP-103", name: "Cyber Cappuccino", category: "Coffee", price: 160, desc: "Creamy froth with cocoa powder sprinkle." },
  { id: 4, code: "MOA-104", name: "Hazelnut Mocha", category: "Coffee", price: 190, desc: "Rich chocolate espresso blended with hazelnut." },

  // Teas (4 Items)
  { id: 5, code: "MTC-201", name: "Matcha Green Tea", category: "Teas", price: 210, desc: "Ceremonial grade Japanese green tea." },
  { id: 6, code: "EGL-202", name: "Earl Grey Lavender", category: "Teas", price: 150, desc: "Classic black tea with floral lavender notes." },
  { id: 7, code: "CHA-203", name: "Masala Chai", category: "Teas", price: 90, desc: "Traditional Indian tea infused with spices." },
  { id: 8, code: "PEA-204", name: "Peach Iced Tea", category: "Teas", price: 140, desc: "Refreshing cold brew tea with sweet peach flavor." },

  // Pastries (4 Items)
  { id: 9, code: "CRO-301", name: "Butter Croissant", category: "Pastries", price: 140, desc: "Flaky golden baked classic French pastry." },
  { id: 10, code: "MUF-302", name: "Choco Chip Muffin", category: "Pastries", price: 130, desc: "Loaded with rich dark chocolate chunks." },
  { id: 11, code: "DON-303", name: "Glazed Cyber Donut", category: "Pastries", price: 110, desc: "Classic soft donut with vanilla glaze." },
  { id: 12, code: "TAR-304", name: "Blueberry Tart", category: "Pastries", price: 170, desc: "Crisp pastry shell filled with blueberry compote." },

  // Snacks (4 Items)
  { id: 13, code: "AVO-401", name: "Avocado Toast", category: "Snacks", price: 220, desc: "Toasted sourdough with fresh smashed avocado." },
  { id: 14, code: "PAN-402", name: "Paneer Tikka Wrap", category: "Snacks", price: 190, desc: "Grilled spicy paneer wrapped in flatbread." },
  { id: 15, code: "FRI-403", name: "Peri Peri Fries", category: "Snacks", price: 150, desc: "Crispy potato fries tossed in peri peri spices." },
  { id: 16, code: "SAN-404", name: "Cheese Jalapeño Panini", category: "Snacks", price: 210, desc: "Pressed sourdough sandwich with melted cheese & jalapeños." }
];

let cart = JSON.parse(localStorage.getItem('cafeday_cart')) || [];

document.addEventListener('DOMContentLoaded', () => {
  renderMenu();
  updateCartUI();
});

// Navigation Functions
function goToOrderPage() {
  document.getElementById('hero-page').style.display = 'none';
  document.getElementById('order-page').style.display = 'block';
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function goToHeroPage() {
  document.getElementById('order-page').style.display = 'none';
  document.getElementById('hero-page').style.display = 'flex';
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function renderMenu() {
  const wrapper = document.getElementById('categories-wrapper');
  const search = document.getElementById('search-input').value.toLowerCase().trim();
  wrapper.innerHTML = '';

  const categories = [...new Set(menuData.map(i => i.category))];

  categories.forEach(cat => {
    const itemsInCat = menuData.filter(i => 
      i.category === cat && 
      (i.name.toLowerCase().includes(search) || i.code.toLowerCase().includes(search))
    );

    if (itemsInCat.length > 0) {
      const catSection = document.createElement('section');
      catSection.className = 'category-section';

      const catTitle = document.createElement('h2');
      catTitle.className = 'category-title';
      catTitle.textContent = `// ${cat}`;
      catSection.appendChild(catTitle);

      const grid = document.createElement('div');
      grid.className = 'menu-grid';

      itemsInCat.forEach(item => {
        const cartItem = cart.find(ci => ci.id === item.id);
        const qty = cartItem ? cartItem.qty : 0;

        const card = document.createElement('div');
        card.className = 'menu-card';
        card.innerHTML = `
          <div>
            <span class="item-code-badge">${item.code}</span>
            <div class="card-title">${item.name}</div>
            <div class="card-desc">${item.desc}</div>
          </div>
          <div class="card-footer">
            <span class="price">₹${item.price}</span>
            <div id="btn-container-${item.id}">
              ${renderCardControl(item.id, qty)}
            </div>
          </div>
        `;
        grid.appendChild(card);
      });

      catSection.appendChild(grid);
      wrapper.appendChild(catSection);
    }
  });

  if (wrapper.children.length === 0) {
    wrapper.innerHTML = `<p style="text-align:center; color:#777; padding: 2rem;">No menu items match your search.</p>`;
  }
}

function renderCardControl(id, qty) {
  if (qty === 0) {
    return `<button class="add-btn" onclick="addToCart(${id})">+ ADD</button>`;
  } else {
    const decIcon = qty === 1 ? '🗑' : '-';
    return `
      <div class="card-qty-control">
        <button class="card-qty-btn" onclick="updateQty(${id}, -1)">${decIcon}</button>
        <span class="card-qty-num">${qty}</span>
        <button class="card-qty-btn" onclick="updateQty(${id}, 1)">+</button>
      </div>
    `;
  }
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.style.display = 'block';
  setTimeout(() => { toast.style.display = 'none'; }, 2000);
}

function addToCart(id) {
  const product = menuData.find(item => item.id === id);
  cart.push({ ...product, qty: 1 });
  showToast(`${product.name} added to cart!`);
  saveAndUpdateCart();
}

function updateQty(id, change) {
  const item = cart.find(i => i.id === id);
  if (item) {
    item.qty += change;
    if (item.qty <= 0) {
      cart = cart.filter(i => i.id !== id);
      showToast(`Item removed from cart.`);
    }
  }
  saveAndUpdateCart();
}

function saveAndUpdateCart() {
  localStorage.setItem('cafeday_cart', JSON.stringify(cart));
  renderMenu();
  updateCartUI();
}

function updateCartUI() {
  const desktopCartItems = document.querySelector('.desktop-cart-items');
  const mobileCartItems = document.querySelector('.mobile-cart-items');
  const countBadges = document.querySelectorAll('.cart-count-badge');
  const totalVals = document.querySelectorAll('.cart-total-val');

  desktopCartItems.innerHTML = '';
  mobileCartItems.innerHTML = '';
  let total = 0;
  let count = 0;

  cart.forEach(item => {
    total += item.price * item.qty;
    count += item.qty;
    const decIcon = item.qty === 1 ? '🗑' : '-';
    
    const itemHTML = `
      <div class="cart-item">
        <div>
          <div><strong>${item.name}</strong></div>
          <div style="font-size: 0.8rem; color: #8899a6;">₹${item.price} each</div>
        </div>
        <div class="card-qty-control">
          <button class="card-qty-btn" onclick="updateQty(${item.id}, -1)">${decIcon}</button>
          <span class="card-qty-num">${item.qty}</span>
          <button class="card-qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
        </div>
      </div>
    `;

    desktopCartItems.innerHTML += itemHTML;
    mobileCartItems.innerHTML += itemHTML;
  });

  countBadges.forEach(b => b.textContent = count);
  totalVals.forEach(v => v.textContent = `₹${total}`);
}

function toggleCart(open) {
  document.getElementById('cart-drawer').classList.toggle('open', open);
  document.getElementById('cart-overlay').classList.toggle('open', open);
}

// Step 1: Open Payment Selection Modal
function openPaymentModal() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  toggleCart(false);
  document.getElementById('payment-modal').classList.add('open');
}

function closePaymentModal() {
  document.getElementById('payment-modal').classList.remove('open');
}

// Step 2: Confirm Payment & Generate Order Ticket Modal
function confirmPaymentAndComplete() {
  const paymentType = document.querySelector('input[name="payment-method"]:checked').value;
  const orderId = '#CD-' + Math.floor(1000 + Math.random() * 9000);
  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  document.getElementById('ticket-id').textContent = orderId;
  document.getElementById('ticket-payment').textContent = paymentType === 'online' ? 'Paid Online' : 'Cash on Pickup';
  document.getElementById('ticket-total').textContent = `₹${total}`;

  // Populate Table Grid in Receipt
  const gridBody = document.getElementById('ticket-grid-body');
  gridBody.innerHTML = cart.map(i => `
    <tr>
      <td>${i.name} <br><small style="color:#777">(${i.code})</small></td>
      <td class="txt-center">${i.qty}</td>
      <td class="txt-right">₹${i.price}</td>
      <td class="txt-right">₹${i.price * i.qty}</td>
    </tr>
  `).join('');

  closePaymentModal();
  document.getElementById('order-modal').classList.add('open');
  cart = [];
  saveAndUpdateCart();
}

function closeModal() {
  document.getElementById('order-modal').classList.remove('open');
}