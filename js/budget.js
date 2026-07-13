/* =====================================================
   BUDGET.JS
   Responsável pelo orçamento da compra.
===================================================== */

function iniciarOrcamento() {

    const card = document.getElementById("cardOrcamento");

    if (!card) return;

    card.addEventListener("click", definirOrcamento);

}

function definirOrcamento() {

    const atual = localStorage.getItem("orcamento") || "";

    const valor = prompt(
        "Informe seu orçamento:",
        atual
    );

    if (valor === null) return;

    const numero = Number(
        valor.replace(",", ".")
    );

    if (isNaN(numero) || numero <= 0) {

        alert("Informe um valor válido.");

        return;

    }

    localStorage.setItem("orcamento", numero);

    atualizarDashboard();

}