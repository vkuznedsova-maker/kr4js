// Управление модальным окном быстрой заявки
(function () {
    const dialog = document.getElementById('order-dialog');
    if (!dialog) return;

    const quickProduct = document.getElementById('quick-product');
    const selectedProduct = document.getElementById('selected-product');
    const closeBtn = document.getElementById('close-order-dialog');
    const form = document.getElementById('quick-order-form');

    document.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-product]');
        if (!btn) return;

        const title = btn.dataset.product || '';
        if (quickProduct) quickProduct.value = title;
        if (selectedProduct) selectedProduct.value = title;

        if (typeof dialog.showModal === 'function') {
            dialog.showModal();
        } else {
            dialog.setAttribute('open', '');
        }
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', () => dialog.close());
    }

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const success = document.getElementById('success-message');
            if (success) {
                success.hidden = false;
                setTimeout(() => (success.hidden = true), 3000);
            }
            dialog.close();
        });
    }
})();