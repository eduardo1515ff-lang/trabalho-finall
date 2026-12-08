(() => {
    const key = 'hardzone_wishlist_v1';
    function read(key) {
        try {
            const data = JSON.parse(localStorage.getItem(key) || '[]');
            return Array.isArray(data) ? data : [];
        } catch { return []; }
    }
    function refresh() {
        const saved = read(key);
        document.querySelectorAll('[data-wish]').forEach(button => {
            const active = saved.some(item => String(item.id) === button.dataset.wish);
            button.textContent = active ? '♥' : '♡';
            button.setAttribute('aria-pressed', String(active));
            button.setAttribute('aria-label', active ? 'Remover dos desejos' : 'Adicionar aos desejos');
        });
    }
    function render() {
        const list = document.getElementById('wishList');
        if (!list) return;
        list.replaceChildren();
        const saved = read(key);
        if (!saved.length) list.textContent = 'Sua lista de desejos está vazia.';
        saved.forEach(item => {
            const card = document.createElement('article');
            const title = document.createElement('h3');
            title.textContent = item.name;
            const button = document.createElement('button');
            button.className = 'info-button';
            button.textContent = 'Remover';
            button.addEventListener('click', () => {
                localStorage.setItem(key, JSON.stringify(read(key).filter(x => x.id !== item.id)));
                render();
            });
            card.append(title, button);
            list.append(card);
        });
    }
    document.addEventListener('click', event => {
        const button = event.target.closest('[data-wish]');
        if (!button || typeof catalog === 'undefined') return;
        const product = catalog.find(item => String(item.id) === button.dataset.wish);
        if (!product) return;
        const saved = read(key);
        const next = saved.some(x => x.id === product.id) ? saved.filter(x => x.id !== product.id) : [...saved, {id: product.id, name: product.n}];
        localStorage.setItem(key, JSON.stringify(next));
        refresh();
    });
    const track = document.getElementById('trackForm');
    if (track) track.addEventListener('submit', event => {
        event.preventDefault();
        const id = document.getElementById('trackId').value.trim().toUpperCase();
        const order = read('hardzone_orders_demo_v1').find(x => String(x.id).toUpperCase() === id);
        document.getElementById('trackResult').textContent = order ? `Pedido ${order.id}: ${order.paymentStatus || 'Aguardando pagamento'}.` : 'Pedido não encontrado neste navegador.';
    });
    refresh();
    render();
    const results = document.getElementById('gridResults');
    if (results) new MutationObserver(refresh).observe(results, {childList:true});
})();
