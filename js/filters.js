/* =====================================================
   FILTERS.JS
===================================================== */

let filtroAtual = "todos";

/* =====================================================
   INICIAR FILTROS
===================================================== */

function iniciarFiltros() {

    const botoes = document.querySelectorAll(".filtro");

    botoes.forEach(botao => {

        botao.addEventListener("click", () => {

            botoes.forEach(b => b.classList.remove("ativo"));

            botao.classList.add("ativo");

            filtroAtual = botao.dataset.filtro;

            aplicarFiltros();

        });

    });

}

/* =====================================================
   APLICAR FILTROS
===================================================== */

function aplicarFiltros() {

    let produtos = obterProdutos();

    switch (filtroAtual) {

        case "carrinho":

            produtos = produtos.filter(produto => produto.comprado);

            break;

        case "faltam":

            produtos = produtos.filter(produto => !produto.comprado);

            break;

    }

    renderizarProdutos(produtos);

}