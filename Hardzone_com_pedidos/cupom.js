(() => {
    const button = document.getElementById('couponButton');
    const status = document.getElementById('couponStatus');
    function read(key) { try {
        return localStorage.getItem(key) === '1';
    }
    catch {
        return false;
    } }
    function showClaimed() {
        button.textContent = '✓ Cupom resgatado';
        status.hidden = false;
        status.textContent = 'Cupom resgatado por você! Código promocional: (HARDZONE40) Uso unico!.';
    }
    if (read('hardzone_coupon_claimed'))
        showClaimed();
    button.addEventListener('click', event => {
        if (read('hardzone_coupon_claimed')) {
            event.preventDefault();
            showClaimed();
            return;
        }
        if (read('hardzone_demo_login')) {
            event.preventDefault();
            try {
                localStorage.setItem('hardzone_coupon_claimed', '1');
                showClaimed();
            }
            catch {
                status.hidden = false;
                status.textContent = 'Não foi possível salvar o cupom neste navegador.';
            }
        }
        else {
            event.preventDefault();
            if (confirm('Você precisa fazer login para resgatar seu cupom. Deseja continuar?'))
                location.href = button.href;
        }
    });
    if (new URLSearchParams(location.search).get('cupom') === 'resgatado' && read('hardzone_coupon_claimed')) {
        showClaimed();
        button.scrollIntoView({
            block: 'center'
        });
    }
})();
