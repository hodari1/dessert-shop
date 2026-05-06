"use strict";
// ============================================================
//  PART 1: TYPES
//  We define the "shape" of our data before using it
// ============================================================
// ============================================================
//  PART 2: DATA
//  Our list of 9 dessert products
// ============================================================
const products = [
    {
        id: 1,
        category: "Waffle",
        name: "Waffle with Berries",
        price: 6.50,
        image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=400&q=80"
    },
    {
        id: 2,
        category: "Crème Brûlée",
        name: "Vanilla Bean Crème Brûlée",
        price: 7.00,
        image: "https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=400&q=80"
    },
    {
        id: 3,
        category: "Macaron",
        name: "Macaron Mix of Five",
        price: 8.00,
        image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=400&q=80"
    },
    {
        id: 4,
        category: "Tiramisu",
        name: "Classic Tiramisu",
        price: 5.50,
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&q=80"
    },
    {
        id: 5,
        category: "Baklava",
        name: "Pistachio Baklava",
        price: 4.00,
        image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?w=400&q=80"
    },
    {
        id: 6,
        category: "Pie",
        name: "Lemon Meringue Pie",
        price: 5.00,
        image: "https://images.unsplash.com/photo-1518398046578-8cca57782e17?w=400&q=80"
    },
    {
        id: 7,
        category: "Cake",
        name: "Red Velvet Cake",
        price: 4.50,
        image: "https://images.unsplash.com/photo-1586985289071-9e6e03f36e00?w=400&q=80"
    },
    {
        id: 8,
        category: "Brownie",
        name: "Salted Caramel Brownie",
        price: 4.50,
        image: "https://images.unsplash.com/photo-1548907040-4baa42d10919?w=400&q=80"
    },
    {
        id: 9,
        category: "Panna Cotta",
        name: "Vanilla Panna Cotta",
        price: 6.50,
        image: "image/cake.jpg"
    }
];
// ============================================================
//  PART 3: CART STATE
//  A Map stores our cart. Key = product id, Value = CartItem
// ============================================================
const cart = new Map();
// ============================================================
//  PART 4: HELPER FUNCTIONS
// ============================================================
// Formats a number as price e.g. 6.5 → "$6.50"
function fmt(price) {
    return `$${price.toFixed(2)}`;
}
// Adds up all item prices × quantities
function cartTotal() {
    let total = 0;
    cart.forEach(item => {
        total += item.product.price * item.qty;
    });
    return total;
}
// Adds up all item quantities
function cartCount() {
    let count = 0;
    cart.forEach(item => {
        count += item.qty;
    });
    return count;
}
// ============================================================
//  PART 5: RENDER PRODUCTS
//  Builds each product card and puts it in the grid
// ============================================================
function renderProducts() {
    const grid = document.getElementById("products-grid");
    grid.innerHTML = ""; // clear old cards first
    products.forEach(product => {
        const inCart = cart.has(product.id);
        const qty = inCart ? cart.get(product.id).qty : 0;
        // Create a div for each product card
        const card = document.createElement("div");
        card.className = "product-card";
        // Build the HTML inside the card
        card.innerHTML = `
      <div class="product-img-wrap ${inCart ? "in-cart" : ""}" >

        <img src="${product.image}" alt="${product.name}" />

        ${inCart
            // If item IS in cart → show the +/- stepper
            ? `<div class="qty-stepper">
               <button class="qty-btn" data-action="decrease" data-id="${product.id}">−</button>
               <span class="qty-value">${qty}</span>
               <button class="qty-btn" data-action="increase" data-id="${product.id}">+</button>
             </div>`
            // If item is NOT in cart → show Add to Cart button
            : `<button class="btn-add" data-action="add" data-id="${product.id}">
               + Add to Cart
             </button>`}

      </div>

      <div class="product-info">
        <p class="product-category">${product.category}</p>
        <p class="product-name">${product.name}</p>
        <p class="product-price">${fmt(product.price)}</p>
      </div>
    `;
        grid.appendChild(card);
    });
    // After building all cards, attach click events
    attachProductEvents();
}
// ============================================================
//  PART 6: BUTTON CLICK EVENTS ON PRODUCT CARDS
// ============================================================
function attachProductEvents() {
    const grid = document.getElementById("products-grid");
    grid.onclick = (e) => {
        // Find which button was clicked
        const btn = e.target.closest("[data-action]");
        if (!btn)
            return;
        const action = btn.dataset.action; // "add", "increase", or "decrease"
        const id = parseInt(btn.dataset.id); // which product
        if (action === "add")
            addToCart(id);
        if (action === "increase")
            changeQty(id, +1);
        if (action === "decrease")
            changeQty(id, -1);
    };
}
// ============================================================
//  PART 7: CART ACTIONS
// ============================================================
function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.set(id, { product, qty: 1 });
    render(); // re-draw everything
}
function changeQty(id, delta) {
    const item = cart.get(id);
    if (!item)
        return;
    const newQty = item.qty + delta;
    if (newQty <= 0) {
        cart.delete(id); // remove from cart if qty hits 0
    }
    else {
        item.qty = newQty;
    }
    render(); // re-draw everything
}
function removeFromCart(id) {
    cart.delete(id);
    render();
}
// ============================================================
//  PART 8: RENDER CART SIDEBAR
// ============================================================
function renderCart() {
    const emptyEl = document.getElementById("cart-empty");
    const itemsEl = document.getElementById("cart-items");
    const footerEl = document.getElementById("cart-footer");
    const countEl = document.getElementById("cart-count");
    const totalEl = document.getElementById("cart-total-price");
    // Update the count in the title e.g. "Your Cart (3)"
    countEl.textContent = String(cartCount());
    if (cart.size === 0) {
        // Cart is empty → show empty message, hide list and footer
        emptyEl.style.display = "flex";
        itemsEl.style.display = "none";
        footerEl.style.display = "none";
        return;
    }
    // Cart has items → hide empty message, show list and footer
    emptyEl.style.display = "none";
    itemsEl.style.display = "flex";
    footerEl.style.display = "block";
    // Build each cart item row
    itemsEl.innerHTML = "";
    cart.forEach(({ product, qty }) => {
        const li = document.createElement("li");
        li.className = "cart-item";
        li.innerHTML = `
      <div class="cart-item-info">
        <p class="cart-item-name">${product.name}</p>
        <div class="cart-item-details">
          <span class="cart-item-qty">${qty}x</span>
          <span class="cart-item-unit">@ ${fmt(product.price)}</span>
          <span class="cart-item-subtotal">${fmt(product.price * qty)}</span>
        </div>
      </div>
      <button class="cart-item-remove" data-remove-id="${product.id}">✕</button>
    `;
        itemsEl.appendChild(li);
    });
    // Update total price
    totalEl.textContent = fmt(cartTotal());
    // Remove button clicks
    itemsEl.onclick = (e) => {
        const btn = e.target.closest("[data-remove-id]");
        if (!btn)
            return;
        removeFromCart(parseInt(btn.dataset.removeId));
    };
}
// ============================================================
//  PART 9: MODAL
// ============================================================
function openModal() {
    if (cart.size === 0)
        return;
    const overlay = document.getElementById("modal-overlay");
    const modalItems = document.getElementById("modal-items");
    const modalTotal = document.getElementById("modal-total-price");
    // Build the order summary list
    modalItems.innerHTML = "";
    cart.forEach(({ product, qty }) => {
        const li = document.createElement("li");
        li.className = "modal-item";
        li.innerHTML = `
      <div class="modal-item-left">
        <img class="modal-item-thumb" src="${product.image}" alt="${product.name}" />
        <div>
          <p class="modal-item-name">${product.name}</p>
          <div class="modal-item-details">
            <span class="modal-item-qty">${qty}x</span>
            <span class="modal-item-unit">@ ${fmt(product.price)}</span>
          </div>
        </div>
      </div>
      <span class="modal-item-subtotal">${fmt(product.price * qty)}</span>
    `;
        modalItems.appendChild(li);
    });
    modalTotal.textContent = fmt(cartTotal());
    // Show the modal
    overlay.style.display = "flex";
}
function closeModal() {
    document.getElementById("modal-overlay").style.display = "none";
}
function startNewOrder() {
    cart.clear(); // empty the cart
    closeModal(); // hide the modal
    render(); // re-draw everything fresh
}
// ============================================================
//  PART 10: MASTER RENDER
//  One function that re-draws both products and cart together
// ============================================================
function render() {
    renderProducts();
    renderCart();
}
// ============================================================
//  PART 11: START THE APP
//  Runs when the page finishes loading
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
    render(); // draw products and cart for the first time
    // Wire up the buttons
    document.getElementById("btn-confirm").onclick = openModal;
    document.getElementById("btn-new-order").onclick = startNewOrder;
    // Click the dark overlay background to close modal
    document.getElementById("modal-overlay").onclick = (e) => {
        if (e.target === e.currentTarget)
            closeModal();
    };
});
