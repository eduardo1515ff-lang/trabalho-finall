const password = document.getElementById("password");
const toggle = document.getElementById("togglePassword");
toggle.addEventListener("click", () => {
    const showing = password.type === "text";
    password.type = showing ? "password" : "text";
    toggle.textContent = showing ? "Mostrar" : "Ocultar";
    toggle.setAttribute("aria-label", showing ? "Mostrar senha" : "Ocultar senha");
});
const message = document.getElementById("loginMessage");
const couponFlow = new URLSearchParams(location.search).get("cupom") === "1";
if (couponFlow)
    document.getElementById("couponNotice").hidden = false;
document.getElementById("loginForm").addEventListener("submit", event => {
    event.preventDefault();
    if (!document.getElementById("email").value.trim() || !password.value.trim()) {
        message.textContent = "Preencha os dois campos para continuar.";
        message.classList.add("show");
        return;
    }
    try {
        localStorage.setItem("hardzone_demo_login", "1");
        if (couponFlow)
            localStorage.setItem("hardzone_coupon_claimed", "1");
    }
    catch {
        message.textContent = "Não foi possível salvar neste navegador.";
        message.classList.add("show");
        return;
    }
    password.value = "";
    location.href = couponFlow ? "trabalho.html?cupom=resgatado" : "trabalho.html";
});
document.getElementById("forgotPassword").addEventListener("click", event => {
    event.preventDefault();
    message.textContent = "A recuperação de senha ainda precisa ser conectada ao sistema de contas.";
    message.classList.add("show");
});
document.getElementById("createAccount").addEventListener("click", event => {
    event.preventDefault();
    message.textContent = "A página de cadastro ainda não foi implementada. Esta versão inclui a área de entrada.";
    message.classList.add("show");
});
