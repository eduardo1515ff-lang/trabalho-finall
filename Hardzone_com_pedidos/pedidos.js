/* HARDZONE — integração de pedidos. O status permanece pendente até a confirmação por um meio de pagamento real. */
(() => {
    "use strict";
    const CART_KEY = "hardzone_cart_v1";
    const ORDERS_KEY = "hardzone_orders_demo_v1";
    function readJSON(key, fallback) {
        try {
            const value = JSON.parse(localStorage.getItem(key));
            return value ?? fallback;
        }
        catch {
            return fallback;
        }
    }
    function getCatalog() {
        // catalog é declarado no script.js, carregado imediatamente antes deste arquivo.
        try {
            return typeof catalog !== "undefined" && Array.isArray(catalog) ? catalog : [];
        }
        catch {
            return [];
        }
    }
    function createOrderFromCart() {
        const cart = readJSON(CART_KEY, {});
        const products = getCatalog();
        const items = Object.entries(cart)
            .map(([id, rawQuantity]) => {
            const product = products.find(item => Number(item.id) === Number(id));
            const quantity = Math.max(0, Number.parseInt(rawQuantity, 10) || 0);
            if (!product || quantity < 1)
                return null;
            return {
                productId: product.id,
                name: product.n,
                quantity,
                unitPrice: Number(product.p),
                subtotal: Number(product.p) * quantity,
                image: product.i || "",
                emoji: product.e || "📦"
            };
        })
            .filter(Boolean);
        if (!items.length)
            return null;
        const total = items.reduce((sum, item) => sum + item.subtotal, 0);
        const now = new Date();
        const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
        return {
            id: `HZ-${now.getTime().toString().slice(-8)}-${suffix}`,
            createdAt: now.toISOString(),
            items,
            total,
            pixTotal: total * 0.9,
            paymentStatus: "AGUARDANDO PAGAMENTO",
            paymentMethod: "Aguardando pagamento",
            notice: "Pedido recebido. A confirmação depende da conclusão do pagamento."
        };
    }
    function createOrderForProduct(productId) {
        const product = getCatalog().find(item => Number(item.id) === Number(productId));
        if (!product)
            return null;
        const total = Number(product.p);
        const now = new Date();
        const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
        return {
            id: `HZ-${now.getTime().toString().slice(-8)}-${suffix}`,
            createdAt: now.toISOString(),
            items: [{
                    productId: product.id,
                    name: product.n,
                    quantity: 1,
                    unitPrice: total,
                    subtotal: total,
                    image: product.i || "",
                    emoji: product.e || "📦"
                }],
            total,
            pixTotal: total * 0.9,
            paymentStatus: "AGUARDANDO PAGAMENTO",
            paymentMethod: "Aguardando pagamento",
            notice: "Pedido recebido. A confirmação depende da conclusão do pagamento."
        };
    }
    function saveOrder(order) {
        const orders = readJSON(ORDERS_KEY, []);
        const safeOrders = Array.isArray(orders) ? orders : [];
        safeOrders.unshift(order);
        localStorage.setItem(ORDERS_KEY, JSON.stringify(safeOrders));
    }
    function showOrderNotice(order) {
        let toast = document.getElementById("hzOrderNotice");
        if (!toast) {
            toast = document.createElement("div");
            toast.id = "hzOrderNotice";
            toast.setAttribute("role", "status");
            toast.setAttribute("aria-live", "polite");
            toast.innerHTML = `
        <div class="hz-demo-icon" aria-hidden="true">✓</div>
        <div class="hz-demo-content">
          <strong>Pedido recebido!</strong>
          <span class="hz-demo-number"></span>
          <small>Aguardando confirmação do pagamento.</small>
          <a class="hz-demo-link" href="pedidos.html">Ver meus pedidos</a>
        </div>
        <button type="button" aria-label="Fechar aviso">×</button>
      `;
            document.body.appendChild(toast);
            toast.querySelector("button").addEventListener("click", () => toast.remove());
        }
        toast.querySelector(".hz-demo-number").textContent = `Pedido ${order.id}`;
        toast.querySelector(".hz-demo-link").href = `pedidos.html?pedido=${encodeURIComponent(order.id)}`;
        toast.classList.add("hz-order-visible");
        window.clearTimeout(toast.hideTimer);
        toast.hideTimer = window.setTimeout(() => toast.classList.remove("hz-order-visible"), 10000);
    }
    // Compra direta: cria um pedido com apenas o produto escolhido e abre a página de pedidos.
    // O pedido é registrado como pendente; a aprovação depende de um gateway de pagamento real.
    document.addEventListener("click", event => {
        const target = event.target;
        if (!(target instanceof Element))
            return;
        const buyNowButton = target.closest("[data-buy-now]");
        if (buyNowButton) {
            event.preventDefault();
            event.stopImmediatePropagation();
            const order = createOrderForProduct(buyNowButton.dataset.buyNow);
            if (!order)
                return;
            try {
                saveOrder(order);
                window.location.href = `pedidos.html?pedido=${encodeURIComponent(order.id)}`;
            }
            catch (error) {
                window.alert("Não foi possível registrar o pedido neste navegador. Libere espaço no armazenamento e tente novamente.");
            }
            return;
        }
        // Captura o checkout do carrinho antes do script.js limpar os itens.
        const checkoutButton = target.closest("#checkoutBtn");
        if (!checkoutButton)
            return;
        const order = createOrderFromCart();
        if (!order)
            return;
        try {
            saveOrder(order);
        }
        catch (error) {
            event.preventDefault();
            event.stopImmediatePropagation();
            window.alert("Não foi possível registrar o pedido neste navegador. Libere espaço no armazenamento e tente novamente.");
            return;
        }
        window.setTimeout(() => showOrderNotice(order), 80);
    }, true);
    const style = document.createElement("style");
    style.textContent = `
    #hzOrderNotice {
      position: fixed; z-index: 99999; right: 22px; bottom: 22px;
      width: min(390px, calc(100vw - 28px)); display: flex; gap: 13px;
      align-items: flex-start; padding: 17px; border-radius: 12px;
      color: #fff; background: #17171c; border: 1px solid #e5322d;
      box-shadow: 0 12px 40px #0008; font: 14px/1.45 Arial, sans-serif;
      opacity: 0; transform: translateY(12px); pointer-events: none;
      transition: .22s ease;
    }
    #hzOrderNotice.hz-order-visible { opacity: 1; transform: none; pointer-events: auto; }
    #hzOrderNotice .hz-demo-icon {
      flex: 0 0 32px; height: 32px; display: grid; place-items: center;
      border-radius: 50%; background: #159653; font-weight: 900;
    }
    #hzOrderNotice .hz-demo-content { flex: 1; min-width: 0; }
    #hzOrderNotice strong, #hzOrderNotice span, #hzOrderNotice small { display: block; }
    #hzOrderNotice .hz-demo-number { margin-top: 4px; color: #b7f0ce; }
    #hzOrderNotice small { margin-top: 5px; color: #c4c4cc; }
    #hzOrderNotice .hz-demo-link { display: inline-block; margin-top: 9px; color: #ff9995; font-weight: 700; text-decoration: none; }
    #hzOrderNotice .hz-demo-link:hover { text-decoration: underline; }
    #hzOrderNotice button { margin-left: auto; color: #fff; background: none; border: 0; font-size: 22px; cursor: pointer; line-height: 1; }
    @media(max-width:520px) { #hzOrderNotice { right: 14px; bottom: 14px; } }
  `;
    document.head.appendChild(style);
})();
