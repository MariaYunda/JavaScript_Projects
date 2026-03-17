const cartContainer = document.querySelector('.cart-container');
const emptyCartMessage = document.querySelector('.form-container');
const cartCount = document.querySelector('.nav-links li a[href="cart.html"]');

document.addEventListener('DOMContentLoaded', function() {
    updateCart();
});

function updateCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    updateCartCount(cart.length);

    if (cart.length === 0) {
        cartContainer.style.display = 'none';
        emptyCartMessage.style.display = 'block';
        return;
    }
    
    cartContainer.style.display = 'block';
    emptyCartMessage.style.display = 'none';
    
    const tbody = document.querySelector('.cart-table tbody');
    tbody.innerHTML = '';
    
    let subtotal = 0;

    cart.forEach((item, index) => {
        const total = item.price * item.quantity;
        subtotal += total;
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>
                <div class="cart-item-image">
                    ${item.name.split(' ')[0]}
                </div>
            </td>
            <td>
                <div>
                    <strong>${item.name}</strong>
                    <br>
                    <small style="color: var(--gray-600);">
                        ${item.specs}
                    </small>
                </div>
            </td>
            <td>
                <strong>$${item.price.toFixed(2)}</strong>
            </td>
            <td>
                <div class="quantity-controls">
                    <button class="quantity-btn minus" data-id="${item.id}">-</button>
                    <span style="padding: 0 0.5rem; font-weight: 500;">${item.quantity}</span>
                    <button class="quantity-btn plus" data-id="${item.id}">+</button>
                </div>
            </td>
            <td>
                <strong style="color: var(--primary-color);">$${total.toFixed(2)}</strong>
            </td>
            <td>
                <button class="remove-btn" data-id="${item.id}" style="color: var(--gray-600); background: none; border: none; cursor: pointer; padding: 0.5rem;">
                    ✕ Remove
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
    
    const tax = subtotal * 0.08;
    const total = subtotal + tax;

    document.querySelector('.cart-summary div:nth-child(1) div:nth-child(1) span:last-child').textContent = `$${subtotal.toFixed(2)}`;
    document.querySelector('.cart-summary div:nth-child(1) div:nth-child(3) span:last-child').textContent = `$${tax.toFixed(2)}`;
    document.querySelector('.total-price').textContent = `Total: $${total.toFixed(2)}`;
    document.querySelector('.cart-summary div:nth-child(1) div:nth-child(1) span:first-child').textContent = `Subtotal (${cart.length} items):`;
    addEventListeners();
}

function updateCartCount(count) {
    cartCount.textContent = `Cart (${count})`;
}

function addEventListeners() {


    document.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = this.getAttribute('data-id');
            removeFromCart(productId);
        });
    });
    
    document.querySelectorAll('.quantity-btn.minus').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = this.getAttribute('data-id');
            updateQuantity(productId, -1);
        });
    });
    
    document.querySelectorAll('.quantity-btn.plus').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = this.getAttribute('data-id');
            updateQuantity(productId, 1);
        });
    });
}

function removeFromCart(productId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
}

function updateQuantity(productId, change) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const itemIndex = cart.findIndex(item => item.id === productId);
    
    if (itemIndex !== -1) {
        cart[itemIndex].quantity += change;
        
        if (cart[itemIndex].quantity <= 0) {
            cart.splice(itemIndex, 1);
        }
        
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCart();
    }
}