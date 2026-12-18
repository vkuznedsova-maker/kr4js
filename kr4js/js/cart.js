// Корзина: localStorage, счётчик, добавление/удаление, итог
(function () {
    const STORAGE_KEY = 'dave-cart';

    function getCart() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        } catch (e) {
            return [];
        }
    }

    function saveCart(cart) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    }

    function updateCounter() {
        const counter = document.getElementById('cart-counter');
        if (!counter) return;
        const total = getCart().reduce((sum, item) => sum + item.qty, 0);
        counter.textContent = total;
    }

    function addToCart(id, title) {
        const cart = getCart();
        const existing = cart.find(item => item.id === id);
        if (existing) existing.qty += 1;
        else cart.push({ id, title, qty: 1 });
        saveCart(cart);
        updateCounter();
        if (typeof window.renderCart === 'function') window.renderCart();
    }

    // Делегирование кликов по кнопкам "В корзину"
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-product]');
        if (!btn) return;
        if (btn.classList.contains('product-card__button')) {
            const id = Number(btn.dataset.id);
            addToCart(id, btn.dataset.product);
            btn.textContent = 'Добавлено';
            setTimeout(() => (btn.textContent = 'В корзину'), 1000);
        }
    });

    // Страница корзины
    const cartList = document.getElementById('cart-list');
    const cartEmpty = document.getElementById('cart-empty');
    const cartContent = document.getElementById('cart-content');
    const cartItemsCount = document.getElementById('cart-items-count');
    const cartTotal = document.getElementById('cart-total');
    const clearBtn = document.getElementById('clear-cart');

    function renderCartPage() {
        if (!cartList) return;

        const cart = getCart();
        const productsMap = window.PRODUCTS ? Object.fromEntries(window.PRODUCTS.map(p => [p.id, p])) : {};

        if (cart.length === 0) {
            cartEmpty.hidden = false;
            cartContent.hidden = true;
            return;
        }

        cartEmpty.hidden = true;
        cartContent.hidden = false;
        cartList.innerHTML = '';

        let total = 0;
        let count = 0;

        cart.forEach(item => {
            const product = productsMap[item.id];
            if (!product) return;
            total += product.price * item.qty;
            count += item.qty;

            const li = document.createElement('li');
            li.className = 'cart-item';
            li.innerHTML = `
                <span>${product.title} × ${item.qty}</span>
                <span>${(product.price * item.qty).toLocaleString('ru-RU')} руб.</span>
                <button type="button" class="button button--secondary" data-remove="${item.id}">Удалить</button>
            `;
            cartList.appendChild(li);
        });

        cartItemsCount.textContent = count;
        cartTotal.textContent = total.toLocaleString('ru-RU') + ' руб.';
    }

    window.renderCart = renderCartPage;

    if (cartList) {
        cartList.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-remove]');
            if (!btn) return;
            const id = Number(btn.dataset.remove);
            const cart = getCart().filter(item => item.id !== id);
            saveCart(cart);
            updateCounter();
            renderCartPage();
        });

        clearBtn.addEventListener('click', () => {
            localStorage.removeItem(STORAGE_KEY);
            updateCounter();
            renderCartPage();
        });

        renderCartPage();
    }

    updateCounter();
})();