// ========== PRODUCT DATABASE - ONLY 5 PRODUCTS ==========
const productList = [
    { 
        id: 1, 
        name: "Massey Ferguson 290 Tractor", 
        category: "tractor", 
        price: 18500000, 
        image: "image-100.jpg",
        description: "85HP diesel engine, perfect for large farms." 
    },
    { 
        id: 2, 
        name: "Organic Booster Fertilizer", 
        category: "fertilizer", 
        price: 12500, 
        image: "image-200.jpg",
        description: "10kg bag, enriches soil NPK + microbes." 
    },
    { 
        id: 3, 
        name: "Premium Maize & Soybean Seeds", 
        category: "seeds", 
        price: 4800, 
        image: "image-300.jpg",
        description: "High germination rate, drought resistant pack." 
    },
    { 
        id: 4, 
        name: "Pet Care Combo (Dog/Cat)", 
        category: "pets", 
        price: 7500, 
        image: "https://images.unsplash.com/photo-1544568100-847a948585b9?w=400&h=300&fit=crop",
        description: "Nutritious treats + vitamin supplements." 
    },
    { 
        id: 5, 
        name: "VetRX Insect & Parasite Drops", 
        category: "healthcare", 
        price: 5900, 
        image: "image-400.jpg",
        description: "Controls ticks, mites in livestock & pets." 
    }
];

// ========== DISPLAY PRODUCTS WITH IMAGES ==========
function displayProducts(containerId, filterCategory = 'all') {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    let filteredProducts = productList;
    if (filterCategory !== 'all') {
        filteredProducts = productList.filter(p => p.category === filterCategory);
    }
    
    container.innerHTML = filteredProducts.map(product => `
        <div class="product-card">
            <div class="product-img">
                <img src="${product.image}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover;">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-category">${product.description}</p>
                <div class="price">₦${product.price.toLocaleString()}</div>
                <button class="add-btn" onclick="addToCart(${product.id})">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// ========== SETUP FILTERS ==========
function setupFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    if (filterBtns.length === 0) return;
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const category = btn.getAttribute('data-category');
            displayProducts('allProducts', category);
        });
    });
}

// ========== SETUP FEATURED PRODUCTS (Homepage) ==========
function setupFeaturedProducts() {
    const featuredContainer = document.getElementById('featuredProducts');
    if (featuredContainer) {
        // Show all 5 products on homepage
        featuredContainer.innerHTML = productList.map(product => `
            <div class="product-card">
                <div class="product-img">
                    <img src="${product.image}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover;">
                </div>
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-category">${product.description}</p>
                    <div class="price">₦${product.price.toLocaleString()}</div>
                    <button class="add-btn" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                </div>
            </div>
        `).join('');
    }
}

// ========== CONTACT FORM ==========
function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }
}

// ========== INITIALIZE PAGE ==========
document.addEventListener('DOMContentLoaded', function() {
    // Shop page
    if (document.getElementById('allProducts')) {
        displayProducts('allProducts', 'all');
        setupFilters();
    }
    
    // Homepage featured products
    setupFeaturedProducts();
    
    // Contact form
    setupContactForm();
    
    console.log("Page loaded with 5 real images!");
});