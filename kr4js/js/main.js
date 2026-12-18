// Общие утилиты. Модалка — в modal.js, валидация — в validation.js.
document.addEventListener('DOMContentLoaded', () => {
    // Скрываем success-message через 4 секунды, если оно показано
    const messages = document.querySelectorAll('.success-message');
    messages.forEach(msg => {
        const observer = new MutationObserver(() => {
            if (!msg.hidden) {
                setTimeout(() => (msg.hidden = true), 4000);
            }
        });
        observer.observe(msg, { attributes: true, attributeFilter: ['hidden'] });
    });
});