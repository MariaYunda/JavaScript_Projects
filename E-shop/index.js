let container = document.getElementById('container')

function fetchData(){
    let d = JSON.parse(localStorage.getItem('products')) || []
    console.log(d)
    listItems(d)

}
if (!localStorage.getItem('products')) {
    const testProducts = [
        {
            "name": "Samsung Galaxy S23 Ultra",
            "year": "2023",
            "image": "samsung-s23.jpg",
            "data": {
                "price": 1199,
                "cpu": "Snapdragon 8 Gen 2",
                "memory": "256GB"
            }
        },
        {
            "name": "iPhone 15 Pro Max",
            "year": "2023",
            "image": "iphone-15.jpg",
            "data": {
                "price": 1299,
                "cpu": "A17 Pro",
                "memory": "512GB"
            }
        }
    ]
    localStorage.setItem('products', JSON.stringify(testProducts))
}
fetchData()

function listItems(data) {
    container.innerHTML = ""

    data.forEach(element => {
        let template = `
        <div class="product-card">
            <div class="product-image">
               ${element.name}
            </div>
            <div class="product-info">
                <h3 class="product-name">${element.name}</h3>
                <p class="product-year">2025</p>
                <div class="product-price">$${element.data.price}</div>
                <div class="product-specs">
                    <div class="spec-item">
                        <span class="spec-label">CPU Model:</span>
                        <span class="spec-value">${element.data.cpu}</span>
                    </div>
                    <div class="spec-item">
                        <span class="spec-label">Storage:</span>
                        <span class="spec-value">${element.data.memory}</span>
                    </div>
                </div>
                <button class="btn btn-primary">Add to Cart</button>
            </div>
            </div>
        `
        container.innerHTML += template
    });
}
function addToCart(product) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Проверяем, есть ли уже такой товар в корзине
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            specs: `${product.data.cpu} • ${product.data.memory}`,
            price: product.data.price,
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Обновляем счетчик в хедере
    const cartCount = document.querySelector('.nav-links li a[href="cart.html"]');
    if (cartCount) {
        cartCount.textContent = `Cart (${cart.length})`;
    }
    
    alert(`${product.name} added to cart!`);
}

// Пример использования при клике на кнопку "Add to Cart":
document.querySelectorAll('.btn-primary').forEach(btn => {
    btn.addEventListener('click', function() {
        // Здесь нужно получить данные о товаре
        // Например, из data-атрибутов или из родительских элементов
        const productCard = this.closest('.product-card');
        const product = {
            id: productCard.dataset.id || Date.now().toString(),
            name: productCard.querySelector('.product-name').textContent,
            data: {
                cpu: productCard.querySelector('.spec-item:nth-child(1) .spec-value').textContent,
                memory: productCard.querySelector('.spec-item:nth-child(2) .spec-value').textContent,
                price: parseFloat(productCard.querySelector('.product-price').textContent.replace('$', ''))
            }
        };
        addToCart(product);
    });
});