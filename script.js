

const products = [
    {
        id: 1,
        name: "iPhone 16 Pro",
        description: "256 GB · Titanium",
        price: 119990,
        image: "https://telemarket24.ru/upload/resizer2/1/2a4/2a4b6e052c9a9aa254fb231fc9ff64fe.JPG"
    },
    {
        id: 2,
        name: "MacBook Air",
        description: "M3 · 16 GB · 512 GB",
        price: 149990,
        image: "https://ispot.ru/upload/iblock/2c0/u1lrvvz7re92vn3za7comxtwqlpfehrm/apple-macbook-air-15-m3-8c-cpu-10c-gpu-2024-8-gb-256-gb-ssd-serebristyy.jpg"
    },
    {
        id: 3,
        name: "AirPods Pro",
        description: "Беспроводные наушники",
        price: 24990,
        image: "https://avatars.mds.yandex.net/get-mpic/15106342/2a0000019a326017d1eb6ee1bead9d73d41f/orig"
    },
    {
        id: 4,
        name: "Apple Watch",
        description: "Series 10 · GPS",
        price: 39990,
        image: "https://avatars.mds.yandex.net/get-mpic/12016886/2a00000194b25e53c4c9d295718c26cceb98/orig"
    }
];



let cart = JSON.parse(localStorage.getItem("cart")) || [];


function renderProducts() {
    const container = document.getElementById("products-list");

    container.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="price">
                ${product.price.toLocaleString("ru-RU")} ₽
            </div>
            <button class="add-button" onclick="addToCart(${product.id})">
                В корзину
            </button>
        </div>
    `).join("");
}


function addToCart(id) {
    const product = products.find(item => item.id === id);

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
    renderCart();
}


function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}


function renderCart() {
    const container = document.getElementById("cart-items");

    container.innerHTML = "";

    cart.forEach(item => {
        container.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">

                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>${(item.price * item.quantity).toLocaleString("ru-RU")} ₽</p>

                    <div class="quantity">
                        <button onclick="changeQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="changeQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>

                <button class="remove" onclick="removeFromCart(${item.id})">
                    ✕
                </button>
            </div>
        `;
    });

    if (cart.length === 0) {
        container.innerHTML = "<p>Корзина пока пустая 🛒</p>";
    }

    
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);

    
    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    document.getElementById("cart-count").textContent = count;

    document.getElementById("total-price").textContent =
        total.toLocaleString("ru-RU") + " ₽";
}


function changeQuantity(id, amount) {
    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeFromCart(id);
        return;
    }

    saveCart();
    renderCart();
}


function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);

    saveCart();
    renderCart();
}


function toggleCart() {
    document.getElementById("cart").classList.toggle("active");
    document.getElementById("cart-overlay").classList.toggle("active");
}


function closeCart() {
    document.getElementById("cart").classList.remove("active");
    document.getElementById("cart-overlay").classList.remove("active");
}


function checkout() {
    if (cart.length === 0) {
        alert("Ваша корзина пустая!");
        return;
    }

    alert("Спасибо за заказ! Это демонстрационная версия магазина.");

    cart = [];
    saveCart();
    renderCart();
    closeCart();
}


renderProducts();
renderCart();
