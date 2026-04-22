// ===== FITZONE GYM CART SYSTEM =====

function getCart() {
    const cart = localStorage.getItem('fitZoneCart');
    return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
    localStorage.setItem('fitZoneCart', JSON.stringify(cart));
}

function addClass(name, price, trainer) {
    const cart = getCart();
    const existingClass = cart.find(item => item.name === name);
    
    if (existingClass) {
        existingClass.sessions += 1;
        showNotification('🔄 ' + name + ' sessions increased!');
    } else {
        cart.push({
            name: name,
            price: price,
            trainer: trainer,
            sessions: 1,
            type: 'class'
        });
        showNotification('✅ ' + name + ' added to cart!');
    }
    
    saveCart(cart);
    updateCartCount();
}

function addMembership(planName, price, duration) {
    const cart = getCart();
    
    // Remove existing membership if any
    const filteredCart = cart.filter(item => item.type !== 'membership');
    
    filteredCart.push({
        name: planName + ' Membership',
        price: price,
        duration: duration,
        type: 'membership',
        sessions: 1
    });
    
    saveCart(filteredCart);
    showNotification('✅ ' + planName + ' membership added!');
    updateCartCount();
}

function updateCartCount() {
    const cart = getCart();
    const totalItems = cart.reduce((total, item) => total + item.sessions, 0);
    const cartCountElements = document.querySelectorAll('.cart-count');
    cartCountElements.forEach(el => {
        el.textContent = totalItems;
    });
}

function showNotification(message) {
    const existing = document.getElementById('gymNotif');
    if (existing) existing.remove();
    
    const notif = document.createElement('div');
    notif.id = 'gymNotif';
    notif.style.cssText = 'position:fixed;bottom:30px;right:30px;background:#ff6b35;color:white;padding:15px 25px;border-radius:10px;font-size:14px;font-weight:600;z-index:9999;box-shadow:0 5px 20px rgba(255,107,53,0.4);';
    notif.textContent = message;
    document.body.appendChild(notif);
    setTimeout(() => { if (notif) notif.remove(); }, 3000);
}

function clearCart() {
    localStorage.removeItem('fitZoneCart');
    updateCartCount();
}

document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
});