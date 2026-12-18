// Рендер каталога и популярных товаров, поиск/фильтр/сортировка
(function () {
    function formatPrice(n) {
        return n.toLocaleString('ru-RU') + ' руб.';
    }

    function createCard(product) {
        const article = document.createElement('article');
        article.className = 'product-card';
        article.innerHTML = `
            <img class="product-card__image" src="${product.image}" alt="${product.title}">
            <h3>${product.title}</h3>
            <p>${product.short}</p>
            <p class="product-card__price">Цена: ${formatPrice(product.price)}</p>
            <div class="product-card__actions">
                <a class="button" href="product${product.id}.html">Подробнее</a>
                <button class="button product-card__button" type="button" data-product="${product.title}" data-id="${product.id}">
                    В корзину
                </button>
            </div>
        `;
        return article;
    }

    // Главная: популярные
    const popularContainer = document.getElementById('popular-products');
    if (popularContainer) {
        PRODUCTS.forEach(p => popularContainer.appendChild(createCard(p)));
    }

    // Каталог
    const container = document.getElementById('products-container');
    if (!container) return;

    const searchInput = document.getElementById('search-input');
    const categoryFilter = document.getElementById('category-filter');
    const sortSelect = document.getElementById('sort-select');
    const resetBtn = document.getElementById('reset-filters');
    const countEl = document.getElementById('products-count');
    const emptyEl = document.getElementById('empty-state');

    function render() {
        const query = (searchInput.value || '').trim().toLowerCase();
        const category = categoryFilter.value;
        const sort = sortSelect.value;

        let list = PRODUCTS.filter(p => {
            const matchQuery = !query || p.title.toLowerCase().includes(query);
            const matchCategory = category === 'all' || p.category === category;
            return matchQuery && matchCategory;
        });

        if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
        if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
        if (sort === 'title-asc') list.sort((a, b) => a.title.localeCompare(b.title));

        container.innerHTML = '';
        list.forEach(p => container.appendChild(createCard(p)));

        countEl.textContent = 'Найдено: ' + list.length;
        emptyEl.hidden = list.length !== 0;
    }

    searchInput.addEventListener('input', render);
    categoryFilter.addEventListener('change', render);
    sortSelect.addEventListener('change', render);
    resetBtn.addEventListener('click', () => {
        searchInput.value = '';
        categoryFilter.value = 'all';
        sortSelect.value = 'default';
        render();
    });

    render();
})();