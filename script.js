
// Product Data
const products = [
    { id: 1, name: "Smart Watch", price: 1499, category: "Electronics", image: "⌚" },
    { id: 2, name: "Headphones", price: 999, category: "Electronics", image: "🎧" },
    { id: 3, name: "Running Shoes", price: 1299, category: "Fashion", image: "👟" },
    { id: 4, name: "Backpack", price: 799, category: "Fashion", image: "🎒" },
    { id: 5, name: "Notebook", price: 120, category: "Stationery", image: "📓" },
    { id: 6, name: "Water Bottle", price: 299, category: "Accessories", image: "🍶" },
    { id: 7, name: "Desk Lamp", price: 650, category: "Home", image: "💡" },
    { id: 8, name: "Sunglasses", price: 499, category: "Fashion", image: "🕶️" }
];

// Display Products
const productList = document.getElementById("productList");

function displayProducts() {
    productList.innerHTML = "";

    products.forEach(function(product) {
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">${product.image}</div>
            <h3>${product.name}</h3>
            <p>${product.category}</p>
            <div class="price">₹${product.price}</div>
            <button class="add-btn" data-id="${product.id}">
                Add to Cart
            </button>
        `;

        productList.appendChild(card);
    });
}

displayProducts();

// Shopping Cart
let cart = JSON.parse(localStorage.getItem("cart")) || {};

// Add Product to Cart
productList.addEventListener("click", function(event) {
    if (event.target.classList.contains("add-btn")) {
        const id = event.target.dataset.id;

        cart[id] = (cart[id] || 0) + 1;

        saveCart();
    }
});

// Save Cart
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

// Display Cart
function displayCart() {
    const cartItems = document.getElementById("cartItems");
    cartItems.innerHTML = "";

    let count = 0;
    let subtotal = 0;

    if (Object.keys(cart).length === 0) {
        cartItems.innerHTML =
            '<p class="empty-cart">Your cart is empty!</p>';
    }

    Object.keys(cart).forEach(function(id) {
        const product = products.find(p => p.id === Number(id));
        const quantity = cart[id];

        count += quantity;
        subtotal += product.price * quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <h4>${product.name}</h4>
                    <p>₹${product.price} × ${quantity}</p>
                    <div class="quantity-controls">
                        <button onclick="changeQuantity(${id}, -1)">−</button>
                        <span>${quantity}</span>
                        <button onclick="changeQuantity(${id}, 1)">+</button>
                    </div>
                </div>
                <button class="remove-btn"
                    onclick="removeItem(${id})">Remove</button>
            </div>
        `;
    });

    const delivery = subtotal > 0 && subtotal < 500 ? 40 : 0;

    document.getElementById("cartCount").textContent = count;
    document.getElementById("subtotal").textContent = "₹" + subtotal;
    document.getElementById("delivery").textContent = "₹" + delivery;
    document.getElementById("total").textContent =
        "₹" + (subtotal + delivery);
}

// Change Quantity
function changeQuantity(id, delta) {
    cart[id] = (cart[id] || 0) + delta;

    if (cart[id] <= 0) {
        delete cart[id];
    }

    saveCart();
}

// Remove Product
function removeItem(id) {
    delete cart[id];
    saveCart();
}

displayCart();
// Checkout Function
const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutDialog = document.getElementById("checkoutDialog");
const checkoutDetails = document.getElementById("checkoutDetails");
const checkoutTotal = document.getElementById("checkoutTotal");
const closeDialog = document.getElementById("closeDialog");

checkoutBtn.addEventListener("click", function() {
    if (Object.keys(cart).length === 0) {
        alert("Your cart is empty! Please add products first.");
        return;
    }

    checkoutDetails.innerHTML = "";

    let subtotal = 0;

    Object.keys(cart).forEach(function(id) {
        const product = products.find(p => p.id === Number(id));
        const quantity = cart[id];

        subtotal += product.price * quantity;

        checkoutDetails.innerHTML += `
            <p>${product.name} × ${quantity} = ₹${product.price * quantity}</p>
        `;
    });

    const delivery = subtotal < 500 ? 40 : 0;
    const total = subtotal + delivery;

    checkoutTotal.textContent =
        "Total Amount: ₹" + total;

    checkoutDialog.showModal();
});

closeDialog.addEventListener("click", function() {
    checkoutDialog.close();
});