// E-Commerce Application JavaScript - Fixed Version
// Product data and application state management

// Product data from JSON
const products = [
    {
        "id": 1,
        "name": "Wireless Bluetooth Headphones",
        "price": 79.99,
        "originalPrice": 99.99,
        "category": "Electronics",
        "rating": 4.5,
        "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop",
        "description": "High-quality wireless headphones with noise cancellation",
        "inStock": true,
        "isOnSale": true
    },
    {
        "id": 2,
        "name": "Smart Watch Series 7",
        "price": 299.99,
        "originalPrice": 349.99,
        "category": "Electronics",
        "rating": 4.8,
        "image": "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=300&h=300&fit=crop",
        "description": "Advanced smartwatch with health monitoring",
        "inStock": true,
        "isOnSale": true
    },
    {
        "id": 3,
        "name": "Premium Coffee Maker",
        "price": 149.99,
        "originalPrice": 199.99,
        "category": "Home & Garden",
        "rating": 4.3,
        "image": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&h=300&fit=crop",
        "description": "Programmable coffee maker with thermal carafe",
        "inStock": true,
        "isOnSale": true
    },
    {
        "id": 4,
        "name": "Leather Jacket",
        "price": 199.99,
        "originalPrice": 0,
        "category": "Clothing",
        "rating": 4.6,
        "image": "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&h=300&fit=crop",
        "description": "Classic leather jacket for stylish look",
        "inStock": true,
        "isOnSale": false
    },
    {
        "id": 5,
        "name": "Running Shoes",
        "price": 89.99,
        "originalPrice": 0,
        "category": "Sports",
        "rating": 4.4,
        "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop",
        "description": "Comfortable running shoes for daily workouts",
        "inStock": true,
        "isOnSale": false
    },
    {
        "id": 6,
        "name": "JavaScript Guide Book",
        "price": 29.99,
        "originalPrice": 0,
        "category": "Books",
        "rating": 4.7,
        "image": "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&h=300&fit=crop",
        "description": "Complete guide to modern JavaScript development",
        "inStock": true,
        "isOnSale": false
    },
    {
        "id": 7,
        "name": "4K Webcam",
        "price": 129.99,
        "originalPrice": 159.99,
        "category": "Electronics",
        "rating": 4.2,
        "image": "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=300&h=300&fit=crop",
        "description": "Ultra HD webcam for professional streaming",
        "inStock": true,
        "isOnSale": true
    },
    {
        "id": 8,
        "name": "Indoor Plant Set",
        "price": 39.99,
        "originalPrice": 0,
        "category": "Home & Garden",
        "rating": 4.5,
        "image": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=300&h=300&fit=crop",
        "description": "Beautiful set of 3 indoor plants for home decoration",
        "inStock": true,
        "isOnSale": false
    },
    {
        "id": 9,
        "name": "Designer Sunglasses",
        "price": 159.99,
        "originalPrice": 0,
        "category": "Clothing",
        "rating": 4.3,
        "image": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=300&h=300&fit=crop",
        "description": "Stylish sunglasses with UV protection",
        "inStock": true,
        "isOnSale": false
    },
    {
        "id": 10,
        "name": "Yoga Mat",
        "price": 34.99,
        "originalPrice": 0,
        "category": "Sports",
        "rating": 4.6,
        "image": "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=300&fit=crop",
        "description": "Premium yoga mat for comfortable workouts",
        "inStock": true,
        "isOnSale": false
    },
    {
        "id": 11,
        "name": "Cookbook Collection",
        "price": 49.99,
        "originalPrice": 0,
        "category": "Books",
        "rating": 4.8,
        "image": "https://images.unsplash.com/photo-1544716278-e513176f20a5?w=300&h=300&fit=crop",
        "description": "Collection of 3 bestselling cookbooks",
        "inStock": true,
        "isOnSale": false
    },
    {
        "id": 12,
        "name": "Wireless Mouse",
        "price": 24.99,
        "originalPrice": 34.99,
        "category": "Electronics",
        "rating": 4.1,
        "image": "https://images.unsplash.com/photo-1527814050087-3793815479db?w=300&h=300&fit=crop",
        "description": "Ergonomic wireless mouse with long battery life",
        "inStock": true,
        "isOnSale": true
    },
    {
        "id": 13,
        "name": "Ceramic Vase Set",
        "price": 69.99,
        "originalPrice": 0,
        "category": "Home & Garden",
        "rating": 4.4,
        "image": "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=300&fit=crop",
        "description": "Elegant ceramic vase set for home decoration",
        "inStock": true,
        "isOnSale": false
    },
    {
        "id": 14,
        "name": "Cotton T-Shirt",
        "price": 19.99,
        "originalPrice": 0,
        "category": "Clothing",
        "rating": 4.2,
        "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop",
        "description": "Comfortable 100% cotton t-shirt",
        "inStock": true,
        "isOnSale": false
    },
    {
        "id": 15,
        "name": "Basketball",
        "price": 29.99,
        "originalPrice": 0,
        "category": "Sports",
        "rating": 4.5,
        "image": "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=300&h=300&fit=crop",
        "description": "Official size basketball for outdoor play",
        "inStock": true,
        "isOnSale": false
    },
    {
        "id": 16,
        "name": "Programming Handbook",
        "price": 39.99,
        "originalPrice": 0,
        "category": "Books",
        "rating": 4.7,
        "image": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop",
        "description": "Complete programming reference handbook",
        "inStock": true,
        "isOnSale": false
    },
    {
        "id": 17,
        "name": "Bluetooth Speaker",
        "price": 59.99,
        "originalPrice": 79.99,
        "category": "Electronics",
        "rating": 4.3,
        "image": "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=300&fit=crop",
        "description": "Portable Bluetooth speaker with rich sound",
        "inStock": true,
        "isOnSale": true
    },
    {
        "id": 18,
        "name": "Garden Tool Set",
        "price": 89.99,
        "originalPrice": 0,
        "category": "Home & Garden",
        "rating": 4.6,
        "image": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=300&h=300&fit=crop",
        "description": "Complete garden tool set for outdoor work",
        "inStock": true,
        "isOnSale": false
    },
    {
        "id": 19,
        "name": "Winter Jacket",
        "price": 149.99,
        "originalPrice": 0,
        "category": "Clothing",
        "rating": 4.4,
        "image": "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=300&h=300&fit=crop",
        "description": "Warm winter jacket for cold weather",
        "inStock": true,
        "isOnSale": false
    },
    {
        "id": 20,
        "name": "Tennis Racket",
        "price": 79.99,
        "originalPrice": 0,
        "category": "Sports",
        "rating": 4.5,
        "image": "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=300&h=300&fit=crop",
        "description": "Professional tennis racket for competitive play",
        "inStock": true,
        "isOnSale": false
    },
    {
        "id": 21,
        "name": "Art History Book",
        "price": 34.99,
        "originalPrice": 0,
        "category": "Books",
        "rating": 4.6,
        "image": "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=300&fit=crop",
        "description": "Comprehensive guide to art history",
        "inStock": true,
        "isOnSale": false
    },
    {
        "id": 22,
        "name": "USB-C Hub",
        "price": 49.99,
        "originalPrice": 64.99,
        "category": "Electronics",
        "rating": 4.2,
        "image": "https://images.unsplash.com/photo-1527814050087-3793815479db?w=300&h=300&fit=crop",
        "description": "Multi-port USB-C hub for laptops",
        "inStock": true,
        "isOnSale": true
    },
    {
        "id": 23,
        "name": "Scented Candles Set",
        "price": 29.99,
        "originalPrice": 0,
        "category": "Home & Garden",
        "rating": 4.7,
        "image": "https://images.unsplash.com/photo-1602874801007-24c44db2d68d?w=300&h=300&fit=crop",
        "description": "Set of 4 aromatic scented candles",
        "inStock": true,
        "isOnSale": false
    },
    {
        "id": 24,
        "name": "Denim Jeans",
        "price": 69.99,
        "originalPrice": 0,
        "category": "Clothing",
        "rating": 4.3,
        "image": "https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=300&fit=crop",
        "description": "Classic fit denim jeans",
        "inStock": true,
        "isOnSale": false
    },
    {
        "id": 25,
        "name": "Fitness Tracker",
        "price": 119.99,
        "originalPrice": 149.99,
        "category": "Sports",
        "rating": 4.4,
        "image": "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=300&h=300&fit=crop",
        "description": "Advanced fitness tracker with heart rate monitor",
        "inStock": true,
        "isOnSale": true
    }
];

// Application state
let filteredProducts = [...products];
let cart = [];
let currentFilters = {
    category: '',
    maxPrice: 1000,
    minRating: ''
};

// Sale end date
const saleEndDate = new Date('2025-08-12T23:59:59').getTime();

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing app...');
    initializeApp();
});

function initializeApp() {
    loadCartFromStorage();
    renderDeals();
    renderProducts();
    setupEventListeners();
    startCountdown();
    updateCartUI();
    console.log('App initialized successfully');
}

// Event Listeners Setup
function setupEventListeners() {
    // Get DOM elements
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');
    const cartButton = document.getElementById('cartButton');
    const cartModal = document.getElementById('cartModal');
    const modalClose = document.getElementById('modalClose');
    const modalClose2 = document.getElementById('modalClose2');
    const categoryFilter = document.getElementById('categoryFilter');
    const priceRange = document.getElementById('priceRange');
    const priceValue = document.getElementById('priceValue');
    const ratingFilter = document.getElementById('ratingFilter');
    const clearFiltersBtn = document.getElementById('clearFilters');
    const searchInput = document.getElementById('searchInput');

    // Mobile menu toggle
    if (mobileMenuBtn && mobileNav) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileNav.classList.toggle('hidden');
            mobileMenuBtn.classList.toggle('active');
        });
    }
    
    // Cart modal events
    if (cartButton && cartModal) {
        cartButton.addEventListener('click', function(e) {
            e.preventDefault();
            openCartModal();
        });
    }
    
    if (modalClose) {
        modalClose.addEventListener('click', function() {
            closeCartModal();
        });
    }
    
    if (modalClose2) {
        modalClose2.addEventListener('click', function() {
            closeCartModal();
        });
    }
    
    // Filter events
    if (categoryFilter) {
        categoryFilter.addEventListener('change', applyFilters);
    }
    
    if (priceRange && priceValue) {
        priceRange.addEventListener('input', function() {
            priceValue.textContent = priceRange.value;
        });
        priceRange.addEventListener('change', applyFilters);
    }
    
    if (ratingFilter) {
        ratingFilter.addEventListener('change', applyFilters);
    }
    
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', clearFilters);
    }
    
    // Search functionality
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
    
    // Close modal on outside click
    if (cartModal) {
        cartModal.addEventListener('click', function(e) {
            if (e.target === cartModal) {
                closeCartModal();
            }
        });
    }
    
    // Mobile navigation links
    const mobileNavLinks = document.querySelectorAll('.nav-mobile .nav-link');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (mobileNav) mobileNav.classList.add('hidden');
            if (mobileMenuBtn) mobileMenuBtn.classList.remove('active');
        });
    });

    // Navigation smooth scrolling
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Countdown timer functionality
function startCountdown() {
    function updateCountdown() {
        const now = new Date().getTime();
        const timeLeft = saleEndDate - now;
        
        const daysEl = document.getElementById('days');
        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');
        
        if (timeLeft > 0) {
            const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
            const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
            
            if (daysEl) daysEl.textContent = days.toString().padStart(2, '0');
            if (hoursEl) hoursEl.textContent = hours.toString().padStart(2, '0');
            if (minutesEl) minutesEl.textContent = minutes.toString().padStart(2, '0');
            if (secondsEl) secondsEl.textContent = seconds.toString().padStart(2, '0');
        } else {
            if (daysEl) daysEl.textContent = '00';
            if (hoursEl) hoursEl.textContent = '00';
            if (minutesEl) minutesEl.textContent = '00';
            if (secondsEl) secondsEl.textContent = '00';
        }
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Product rendering functions
function renderDeals() {
    const dealProducts = products.filter(product => product.isOnSale);
    const dealsGrid = document.getElementById('dealsGrid');
    
    if (!dealsGrid) return;
    
    dealsGrid.innerHTML = '';
    
    dealProducts.forEach(product => {
        const productCard = createProductCard(product, true);
        dealsGrid.appendChild(productCard);
    });
}

function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';
    
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = '<div class="empty-message" style="text-align: center; padding: 2rem; color: var(--color-text-secondary);"><p>No products found matching your criteria.</p></div>';
        return;
    }
    
    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productCard.classList.add('fade-in');
        productsGrid.appendChild(productCard);
    });
}

function createProductCard(product, isDeal = false) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}" loading="lazy">
            ${isDeal ? '<div class="sale-indicator">SALE</div>' : ''}
        </div>
        <div class="product-content">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-rating">
                <div class="stars">${generateStars(product.rating)}</div>
                <span class="rating-value">(${product.rating})</span>
            </div>
            <div class="product-price">
                <span class="current-price">$${product.price.toFixed(2)}</span>
                ${product.originalPrice > 0 ? 
                    `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
            </div>
            <button class="add-to-cart" onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        </div>
    `;
    
    return card;
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// Cart Management Functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) {
        console.error('Product not found:', productId);
        return;
    }
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    saveCartToStorage();
    updateCartUI();
    showAddToCartNotification(product.name);
    console.log('Product added to cart:', product.name);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    updateCartUI();
    renderCartItems();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCartToStorage();
        updateCartUI();
        renderCartItems();
    }
}

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountEl = document.getElementById('cartCount');
    
    if (cartCountEl) {
        cartCountEl.textContent = totalItems;
        cartCountEl.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

function openCartModal() {
    const cartModal = document.getElementById('cartModal');
    if (!cartModal) return;
    
    renderCartItems();
    cartModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeCartModal() {
    const cartModal = document.getElementById('cartModal');
    if (!cartModal) return;
    
    cartModal.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

function renderCartItems() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartTotalElement = document.getElementById('cartTotal');
    
    if (!cartItemsContainer || !cartTotalElement) return;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart" style="text-align: center; padding: 2rem; color: var(--color-text-secondary);">Your cart is empty</div>';
        cartTotalElement.textContent = '0.00';
        return;
    }
    
    cartItemsContainer.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        total += item.price * item.quantity;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            </div>
            <div class="quantity-controls">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span class="quantity-display">${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
        `;
        
        cartItemsContainer.appendChild(cartItem);
    });
    
    cartTotalElement.textContent = total.toFixed(2);
}

// LocalStorage functions with error handling
function saveCartToStorage() {
    try {
        if (typeof(Storage) !== "undefined") {
            localStorage.setItem('shopSphereCart', JSON.stringify(cart));
        }
    } catch (error) {
        console.warn('Could not save cart to localStorage:', error);
    }
}

function loadCartFromStorage() {
    try {
        if (typeof(Storage) !== "undefined") {
            const savedCart = localStorage.getItem('shopSphereCart');
            if (savedCart) {
                cart = JSON.parse(savedCart);
            }
        }
    } catch (error) {
        console.warn('Could not load cart from localStorage:', error);
        cart = [];
    }
}

// Filter and Search Functions
function applyFilters() {
    const categoryFilter = document.getElementById('categoryFilter');
    const priceRange = document.getElementById('priceRange');
    const ratingFilter = document.getElementById('ratingFilter');
    
    currentFilters.category = categoryFilter ? categoryFilter.value : '';
    currentFilters.maxPrice = priceRange ? parseFloat(priceRange.value) : 1000;
    currentFilters.minRating = ratingFilter ? parseFloat(ratingFilter.value) || 0 : 0;
    
    filteredProducts = products.filter(product => {
        const categoryMatch = !currentFilters.category || product.category === currentFilters.category;
        const priceMatch = product.price <= currentFilters.maxPrice;
        const ratingMatch = product.rating >= currentFilters.minRating;
        
        return categoryMatch && priceMatch && ratingMatch;
    });
    
    renderProducts();
}

function clearFilters() {
    const categoryFilter = document.getElementById('categoryFilter');
    const priceRange = document.getElementById('priceRange');
    const priceValue = document.getElementById('priceValue');
    const ratingFilter = document.getElementById('ratingFilter');
    const searchInput = document.getElementById('searchInput');
    
    if (categoryFilter) categoryFilter.value = '';
    if (priceRange) priceRange.value = '1000';
    if (priceValue) priceValue.textContent = '1000';
    if (ratingFilter) ratingFilter.value = '';
    if (searchInput) searchInput.value = '';
    
    currentFilters = {
        category: '',
        maxPrice: 1000,
        minRating: ''
    };
    
    filteredProducts = [...products];
    renderProducts();
}

function handleSearch() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        applyFilters();
        return;
    }
    
    // Apply existing filters first
    let searchResults = products.filter(product => {
        const categoryMatch = !currentFilters.category || product.category === currentFilters.category;
        const priceMatch = product.price <= currentFilters.maxPrice;
        const ratingMatch = product.rating >= currentFilters.minRating;
        
        return categoryMatch && priceMatch && ratingMatch;
    });
    
    // Then filter by search term
    filteredProducts = searchResults.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
    
    renderProducts();
}

// Notification System
function showAddToCartNotification(productName) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--color-success);
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 3000;
        font-weight: 500;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    notification.textContent = `${productName} added to cart!`;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Global window functions for onclick handlers
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;

// Keyboard and window event handlers
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const cartModal = document.getElementById('cartModal');
        const mobileNav = document.getElementById('mobileNav');
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        
        if (cartModal && !cartModal.classList.contains('hidden')) {
            closeCartModal();
        }
        
        if (mobileNav && !mobileNav.classList.contains('hidden')) {
            mobileNav.classList.add('hidden');
            if (mobileMenuBtn) mobileMenuBtn.classList.remove('active');
        }
    }
});

window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        const mobileNav = document.getElementById('mobileNav');
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        
        if (mobileNav) mobileNav.classList.add('hidden');
        if (mobileMenuBtn) mobileMenuBtn.classList.remove('active');
    }
});

// Error handling for images
document.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG') {
        e.target.style.display = 'none';
        console.warn('Image failed to load:', e.target.src);
    }
}, true);