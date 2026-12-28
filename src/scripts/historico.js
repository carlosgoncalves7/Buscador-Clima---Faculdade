// BOTÃO: MOSTRAR / OCULTAR HISTÓRICO
const btnHistorico = document.getElementById("btn-historico");
const historicoContainer = document.getElementById("historico-container");

if (btnHistorico) {
    btnHistorico.addEventListener("click", () => {
        const isVisible = historicoContainer.style.display === "block";
        historicoContainer.style.display = isVisible ? "none" : "block";
        btnHistorico.textContent = isVisible ? "Mostrar Histórico" : "Ocultar Histórico";
        if (!isVisible) {
            carregarHistoricoServidor();
        }
    });
}