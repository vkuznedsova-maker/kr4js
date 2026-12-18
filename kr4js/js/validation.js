// Валидация форм (order, contacts)
(function () {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;

    function setError(id, message) {
        const el = document.getElementById(id);
        if (el) el.textContent = message || '';
    }

    function validateOrderForm(e) {
        e.preventDefault();
        const form = e.target;
        let valid = true;

        const name = form.querySelector('#name');
        const email = form.querySelector('#email');
        const phone = form.querySelector('#phone');
        const date = form.querySelector('#date');
        const topic = form.querySelector('#topic');
        const agree = form.querySelector('#agree');

        setError('name-error', '');
        setError('email-error', '');
        setError('phone-error', '');
        setError('date-error', '');
        setError('topic-error', '');
        setError('agree-error', '');

        if (!name.value.trim() || name.value.trim().length < 2) {
            setError('name-error', 'Введите имя (минимум 2 символа)');
            valid = false;
        }
        if (!emailRegex.test(email.value.trim())) {
            setError('email-error', 'Введите корректный e-mail');
            valid = false;
        }
        if (!phoneRegex.test(phone.value.trim())) {
            setError('phone-error', 'Формат: +7 (900) 000-00-00');
            valid = false;
        }
        if (!date.value) {
            setError('date-error', 'Укажите дату связи');
            valid = false;
        }
        if (!topic.value) {
            setError('topic-error', 'Выберите тему');
            valid = false;
        }
        if (!agree.checked) {
            setError('agree-error', 'Необходимо согласие');
            valid = false;
        }

        if (valid) {
            const success = document.getElementById('success-message');
            if (success) success.hidden = false;
            form.reset();
        }
    }

    function validateContactForm(e) {
        e.preventDefault();
        const form = e.target;
        let valid = true;

        const name = form.querySelector('#contact-name');
        const email = form.querySelector('#contact-email');
        const message = form.querySelector('#contact-message');

        setError('contact-name-error', '');
        setError('contact-email-error', '');
        setError('contact-message-error', '');

        if (!name.value.trim()) {
            setError('contact-name-error', 'Введите имя');
            valid = false;
        }
        if (!emailRegex.test(email.value.trim())) {
            setError('contact-email-error', 'Введите корректный e-mail');
            valid = false;
        }
        if (!message.value.trim()) {
            setError('contact-message-error', 'Введите сообщение');
            valid = false;
        }

        if (valid) {
            const success = document.getElementById('contact-success-message');
            if (success) success.hidden = false;
            form.reset();
        }
    }

    const orderForm = document.getElementById('order-form');
    if (orderForm) orderForm.addEventListener('submit', validateOrderForm);

    const contactForm = document.getElementById('contact-form');
    if (contactForm) contactForm.addEventListener('submit', validateContactForm);
})();