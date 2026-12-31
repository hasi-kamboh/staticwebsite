
const products = [
    {
        id: 1,
        name: "Premium Wireless Headphones",
        category: "Electronics",
        price: 8500,
        rating: 4.9,
        badge: "BEST SELLER",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        name: "Classic White Sneakers",
        category: "Fashion",
        price: 6500,
        rating: 4.8,
        badge: "POPULAR",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        name: "Minimalist Smart Watch",
        category: "Accessories",
        price: 12000,
        rating: 4.9,
        badge: "NEW",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        name: "Premium Sunglasses",
        category: "Accessories",
        price: 3500,
        rating: 4.7,
        badge: "TRENDING",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        name: "Modern Backpack",
        category: "Fashion",
        price: 5500,
        rating: 4.8,
        badge: "POPULAR",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        name: "Wireless Bluetooth Speaker",
        category: "Electronics",
        price: 7200,
        rating: 4.6,
        badge: "HOT DEAL",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 7,
        name: "Luxury Analog Watch",
        category: "Accessories",
        price: 9500,
        rating: 4.9,
        badge: "PREMIUM",
        image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 8,
        name: "Casual Cotton T-Shirt",
        category: "Fashion",
        price: 2200,
        rating: 4.5,
        badge: "NEW",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80"
    }
];

let cart = [];
let currentFilter = "All";
let searchTerm = "";

// Elements
const productGrid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");

// Format Pakistani currency
function formatPrice(price) {
    return "Rs. " + price.toLocaleString("en-PK");
}

// Render Products
function renderProducts() {
    let filteredProducts = products.filter(product => {
        const matchesCategory =
            currentFilter === "All" ||
            product.category === currentFilter;

        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.category.toLowerCase().includes(searchTerm.toLowerCase());

        return matchesCategory && matchesSearch;
    });

    if (sortSelect.value === "low") {
        filteredProducts.sort((a, b) => a.price - b.price);
    }

    if (sortSelect.value === "high") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    if (filteredProducts.length === 0) {
        productGrid.innerHTML = `
            <div class="no-products">
                <h3>No products found</h3>
                <p>Try another search or category.</p>
            </div>
        `;
        return;
    }

    productGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >

                <span class="product-badge">${product.badge}</span>
            </div>

            <div class="product-info">
                <span class="product-category">${product.category}</span>

                <h3>${product.name}</h3>

                <div class="rating">
                    ★★★★★ <span>${product.rating}</span>
                </div>

                <div class="product-bottom">
                    <span class="product-price">
                        ${formatPrice(product.price)}
                    </span>

                    <button
                        class="add-cart"
                        data-id="${product.id}"
                    >
                        + Add
                    </button>
                </div>
            </div>
        </div>
    `).join("");
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(item => item.id === productId);

    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();

    // Open cart automatically
    openCart();
}

// Update Cart
function updateCart() {
    const totalQuantity = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const totalPrice = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    cartCount.textContent = totalQuantity;
    cartTotal.textContent = formatPrice(totalPrice);

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <p class="empty-cart">Your cart is empty.</p>
        `;
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">

            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>${formatPrice(item.price)}</p>

                <div class="quantity-controls">
                    <button
                        data-action="decrease"
                        data-id="${item.id}"
                        aria-label="Decrease quantity"
                    >−</button>

                    <span>${item.quantity}</span>

                    <button
                        data-action="increase"
                        data-id="${item.id}"
                        aria-label="Increase quantity"
                    >+</button>
                </div>
            </div>

            <button
                class="remove-btn"
                data-action="remove"
                data-id="${item.id}"
            >
                Remove
            </button>
        </div>
    `).join("");
}

// Cart quantity controls
cartItems.addEventListener("click", function(event) {
    const button = event.target.closest("button");

    if (!button) return;

    const productId = Number(button.dataset.id);
    const action = button.dataset.action;

    const item = cart.find(product => product.id === productId);

    if (!item) return;

    if (action === "increase") {
        item.quantity++;
    }

    if (action === "decrease") {
        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(product => product.id !== productId);
        }
    }

    if (action === "remove") {
        cart = cart.filter(product => product.id !== productId);
    }

    updateCart();
});

// Product buttons
productGrid.addEventListener("click", function(event) {
    const button = event.target.closest(".add-cart");

    if (!button) return;

    addToCart(Number(button.dataset.id));
});

// Category filter buttons
document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", function() {
        document.querySelectorAll(".filter-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        currentFilter = this.dataset.filter;

        renderProducts();
    });
});

// Category cards
document.querySelectorAll(".category-card").forEach(button => {
    button.addEventListener("click", function() {
        currentFilter = this.dataset.category;

        document.querySelectorAll(".filter-btn").forEach(btn => {
            btn.classList.toggle(
                "active",
                btn.dataset.filter === currentFilter
            );
        });

        renderProducts();

        document.getElementById("products").scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Search
document.getElementById("searchToggle").addEventListener("click", function() {
    document.getElementById("searchBox").classList.toggle("active");

    if (document.getElementById("searchBox").classList.contains("active")) {
        searchInput.focus();
    }
});

searchInput.addEventListener("input", function() {
    searchTerm = this.value;
    renderProducts();
});

// Sorting
sortSelect.addEventListener("change", renderProducts);

// Cart Drawer
function openCart() {
    cartDrawer.classList.add("active");
    overlay.classList.add("active");
}

function closeCart() {
    cartDrawer.classList.remove("active");
    overlay.classList.remove("active");
}

document.getElementById("cartToggle").addEventListener("click", openCart);

document.getElementById("closeCart").addEventListener("click", closeCart);

overlay.addEventListener("click", closeCart);

// Mobile Menu
document.getElementById("menuToggle").addEventListener("click", function() {
    document.querySelector(".nav-links").classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", function() {
        document.querySelector(".nav-links").classList.remove("active");
    });
});

// Newsletter demo
document.getElementById("newsletterForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("emailInput").value.trim();
    const message = document.getElementById("newsletterMessage");

    if (!email) return;

    message.textContent = "Thank you for subscribing!";
    this.reset();
});

// Demo Checkout
document.getElementById("checkoutBtn").addEventListener("click", function() {
    if (cart.length === 0) {
        alert("Your cart is empty. Please add products first.");
        return;
    }

    alert(
        "Thank you for shopping at Nova Store!\n\n" +
        "Your order total is " + cartTotal.textContent +
        "\n\nThis is a demo checkout. No payment has been processed."
    );
});

// Initial rendering
renderProducts();
updateCart();
