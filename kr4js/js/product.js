// Рендер страницы товара по data-product-id на <body>
(function () {
    const id = Number(document.body.dataset.productId);
    if (!id || !window.PRODUCTS) return;

    const product = window.PRODUCTS.find(p => p.id === id);
    if (!product) return;

    document.title = product.title + ' – Интернет-магазин семян безумного Дэйва';

    const breadcrumb = document.getElementById('breadcrumb-name');
    if (breadcrumb) breadcrumb.textContent = product.title;

    const detail = document.getElementById('product-detail');
    detail.innerHTML = `
        <div class="product-detail">
            <div class="product-detail__gallery">
                <img src="${product.image}" alt="${product.title}" class="product-detail__image">
            </div>
            <div class="product-detail__info">
                <h1>${product.title}</h1>
                <p class="product-detail__price">${product.price.toLocaleString('ru-RU')} руб.</p>
                <p class="product-detail__description">${product.description}</p>
                <div class="product-detail__actions">
                    <button type="button" class="button product-card__button"
                            data-product="${product.title}" data-id="${product.id}">
                        В корзину
                    </button>
                    <a href="order.html" class="button button--secondary">Оформить заявку</a>
                </div>
            </div>
        </div>
    `;

    const specsSection = document.getElementById('specs-section');
    const specsBody = document.getElementById('specs-body');
    const specsCaption = document.getElementById('specs-caption');
    

    if (specsSection && specsBody && product.specs) {
        specsSection.hidden = false;
        specsCaption.textContent = 'Подробные характеристики: ' + product.title;
        specsBody.innerHTML = '';

        Object.entries(product.specs).forEach(([key, value]) => {
            const tr = document.createElement('tr');
            tr.innerHTML = `<th scope="row">${key}</th><td>${value}</td>`;
            specsBody.appendChild(tr);
        });
    }
})();