/* ==========================================
   PESQUISA DE PRODUTOS
========================================== */

function iniciarPesquisa() {

    const campoPesquisa = document.getElementById("pesquisa");

    if (!campoPesquisa) return;

    campoPesquisa.addEventListener("input", pesquisarProdutos);

}

function pesquisarProdutos() {

    const campoPesquisa = document.getElementById("pesquisa");

    const texto = campoPesquisa.value
        .trim()
        .toLowerCase();

    const produtos = obterProdutos();

    if (texto === "") {

        renderizarProdutos(produtos);

        return;

    }

    const filtrados = produtos.filter(produto =>
        produto.nome.toLowerCase().includes(texto)
    );

    renderizarProdutos(filtrados);

}