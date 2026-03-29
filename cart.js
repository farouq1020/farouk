// ========== PRODUCT DATABASE - ONLY 5 PRODUCTS ==========
const allProducts = {
    1: { id: 1, name: "Massey Ferguson 290 Tractor", price: 18500000, category: "tractor", image: "https://images.unsplash.com/photo-1594772804569-7d6d8e8e4c3a?w=400&h=300&fit=crop" },
    2: { id: 2, name: "Organic Booster Fertilizer", price: 12500, category: "fertilizer", image: "https://images.unsplash.com/photo-1585336261022-680e9ce5f2b1?w=400&h=300&fit=crop" },
    3: { id: 3, name: "Premium Maize & Soybean Seeds", price: 4800, category: "seeds", image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=300&fit=crop" },
    4: { id: 4, name: "Pet Care Combo (Dog/Cat)", price: 7500, category: "pets", image: "https://images.unsplash.com/photo-1544568100-847a948585b9?w=400&h=300&fit=crop" },
    5: { id: 5, name: "VetRX Insect & Parasite Drops", price: 5900, category: "healthcare", image: "https://images.unsplash.com/photo-1584308666744-00d7d3b8dc6e?w=400&h=300&fit=crop" }
};

// ========== CART STATE ==========
let shoppingCart = [];

// ========== LOAD CART FROM STORAGE ==========
function loadShoppingCart() {
    const saved = localStorage.getItem('fakagro_cart');
    if (saved) {
        shoppingCart = JSON.parse(saved);
    } else {
        shoppingCart = [];
    }
    updateCartDisplay();
}

// ========== SAVE CART TO STORAGE ==========
function saveShoppingCart() {
    localStorage.setItem('fakagro_cart', JSON.stringify(shoppingCart));
}

// ========== ADD TO CART FUNCTION ==========
window.addToCart = function(productId) {
    console.log("Adding product ID:", productId);
    
    const product = allProducts[productId];
    if (!product) {
        console.error("Product not found!");
        return;
    }
    
    const existingItem = shoppingCart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        shoppingCart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }
    
    saveShoppingCart();
    updateCartDisplay();
    showNotification(`${product.name} added to cart! 🌾`);
};

// ========== REMOVE FROM CART ==========
window.removeFromCart = function(productId) {
    const index = shoppingCart.findIndex(item => item.id === productId);
    if (index !== -1) {
        if (shoppingCart[index].quantity > 1) {
            shoppingCart[index].quantity -= 1;
        } else {
            shoppingCart.splice(index, 1);
        }
        saveShoppingCart();
        updateCartDisplay();
        showNotification("Item removed from cart");
    }
};

// ========== UPDATE CART UI ==========
function updateCartDisplay() {
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        const totalItems = shoppingCart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountElement.textContent = totalItems;
    }
    
    const cartItemsContainer = document.getElementById('cartItemsList');
    const cartTotalElement = document.getElementById('cartTotalPrice');
    
    if (cartItemsContainer) {
        if (shoppingCart.length === 0) {
            cartItemsContainer.innerHTML = '<p style="color: #9b8e6e; text-align: center;">Your cart is empty.<br>Add some farm essentials!</p>';
        } else {
            cartItemsContainer.innerHTML = shoppingCart.map(item => `
                <div class="cart-item">
                    <div style="flex: 1;">
                        <strong>${item.name}</strong><br>
                        <small>₦${item.price.toLocaleString()} × ${item.quantity}</small>
                    </div>
                    <div style="text-align: right;">
                        <strong>₦${(item.price * item.quantity).toLocaleString()}</strong><br>
                        <button onclick="removeFromCart(${item.id})" style="background: #ff6b6b; color: white; border: none; padding: 4px 10px; border-radius: 20px; cursor: pointer; margin-top: 5px; font-size: 12px;">
                            Remove
                        </button>
                    </div>
                </div>
            `).join('');
        }
    }
    
    if (cartTotalElement) {
        const total = shoppingCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotalElement.innerHTML = `<strong>Total: ₦${total.toLocaleString()}</strong>`;
    }
}

// ========== SHOW NOTIFICATION ==========
function showNotification(message) {
    const toast = document.getElementById('toastMsg');
    if (toast) {
        toast.textContent = message;
        toast.style.opacity = '1';
        toast.style.visibility = 'visible';
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.visibility = 'hidden';
        }, 2000);
    }
}

// ========== CHECKOUT ==========
window.checkout = function() {
    if (shoppingCart.length === 0) {
        showNotification("Your cart is empty!");
        return;
    }
    
    const total = shoppingCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`✅ Order Confirmed!\n\nTotal: ₦${total.toLocaleString()}\n\nThank you for shopping with FAK-Agro World!\nOur team will contact you within 24 hours.`);
    
    shoppingCart = [];
    saveShoppingCart();
    updateCartDisplay();
    
    const sidebar = document.getElementById('cartSidebar');
    if (sidebar) sidebar.classList.remove('open');
    
    showNotification("Order placed successfully! 🎉");
};

// ========== CART SIDEBAR TOGGLE ==========
document.addEventListener('DOMContentLoaded', function() {
    loadShoppingCart();
    
    const cartIcon = document.getElementById('cartIcon');
    const cartSidebar = document.getElementById('cartSidebar');
    const closeCartBtn = document.getElementById('closeCartBtn');
    
    if (cartIcon && cartSidebar) {
        cartIcon.onclick = function(e) {
            e.stopPropagation();
            cartSidebar.classList.add('open');
            updateCartDisplay();
        };
    }
    
    if (closeCartBtn && cartSidebar) {
        closeCartBtn.onclick = function() {
            cartSidebar.classList.remove('open');
        };
    }
    
    document.addEventListener('click', function(e) {
        if (cartSidebar && cartSidebar.classList.contains('open')) {
            if (!cartSidebar.contains(e.target) && !cartIcon.contains(e.target)) {
                cartSidebar.classList.remove('open');
            }
        }
    });
    
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.onclick = window.checkout;
    }
});

console.log("Cart system loaded with 5 products!");