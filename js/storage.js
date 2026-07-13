/* =====================================================
   STORAGE.JS
   Responsável pelo armazenamento dos produtos.
===================================================== */

/* =====================================================
   CHAVE DO LOCALSTORAGE
===================================================== */

const CHAVE_PRODUTOS = "listaMercadoProdutos";

/* =====================================================
   LISTA DE PRODUTOS
===================================================== */

let produtos = carregarProdutos();

/* =====================================================
   CARREGAR PRODUTOS
===================================================== */

function carregarProdutos() {

    const dados = localStorage.getItem(CHAVE_PRODUTOS);

    if (!dados) {

        return [];

    }

    try {

        return JSON.parse(dados);

    } catch (erro) {

        console.error("Erro ao carregar produtos:", erro);

        return [];

    }

}

/* =====================================================
   SALVAR PRODUTOS
===================================================== */

function salvarProdutos() {

    localStorage.setItem(

        CHAVE_PRODUTOS,

        JSON.stringify(produtos)

    );

}

/* =====================================================
   ADICIONAR PRODUTO
===================================================== */

function adicionarProduto(produto) {

    produtos.push(produto);

    salvarProdutos();

}

/* =====================================================
   RETORNAR PRODUTOS
===================================================== */

function obterProdutos() {

    return produtos;

}

/* =====================================================
   REMOVER PRODUTO
===================================================== */

function removerProduto(id) {

    produtos = produtos.filter(produto => produto.id !== id);

    salvarProdutos();

}

/* =====================================================
   ATUALIZAR PRODUTO
===================================================== */

function atualizarProduto(produtoAtualizado) {

    produtos = produtos.map(produto =>

        produto.id === produtoAtualizado.id

            ? produtoAtualizado

            : produto

    );

    salvarProdutos();

}