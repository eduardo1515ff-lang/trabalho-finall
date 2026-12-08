(() => {
    const menu = document.getElementById('hzMenu');
    const toggle = document.getElementById('hzMenuToggle');
    const close = document.getElementById('hzMenuClose');
    if (!menu || !toggle || !close)
        return;
    toggle.addEventListener('click', () => {
        menu.showModal();
        toggle.setAttribute('aria-expanded', 'true');
        close.focus();
    });
    close.addEventListener('click', () => menu.close());
    menu.addEventListener('close', () => {
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus({
            preventScroll: true
        });
    });
    menu.addEventListener('click', event => {
        if (event.target === menu) {
            const rect = menu.getBoundingClientRect();
            if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)
                menu.close();
        }
        if (event.target.closest('a'))
            menu.close();
    });
})();
