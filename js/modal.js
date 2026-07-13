/* =====================================================
   MODAL.JS
   Controle do modal e cadastro de produtos.
===================================================== */

/* =====================================================
   ELEMENTOS
===================================================== */

const modal = document.getElementById("modalProduto");

const btnNovoProduto = document.getElementById("btnNovoProduto");
const btnCancelar = document.getElementById("btnCancelar");
const btnSalvar = document.getElementById("btnSalvar");

const nomeProduto = document.getElementById("nomeProduto");
const quantidadeProduto = document.getElementById("quantidadeProduto");
const valorProduto = document.getElementById("valorProduto");
const observacaoProduto = document.getElementById("observacaoProduto");

/* =====================================================
   CONTROLE DE EDIÇÃO
===================================================== */

let produtoEditando = null;


/* =====================================================
   ABRIR MODAL
===================================================== */

function abrirModal() {

    modal.style.display = "flex";

    document.body.style.overflow = "hidden";

}


/* =====================================================
   FECHAR MODAL
===================================================== */

function fecharModal() {

    modal.style.display = "none";

    document.body.style.overflow = "auto";

}


/* =====================================================
   SALVAR PRODUTO
===================================================== */

function salvarProduto() {

    const nome = nomeProduto.value.trim();

    const quantidade = converterNumero(quantidadeProduto.value);

    const valor = converterNumero(valorProduto.value);

    const observacao = observacaoProduto.value.trim();


    if (!validarProduto(nome, quantidade, valor)) {

        return;

    }


    if (produtoEditando) {

    produtoEditando.nome = nome;
    produtoEditando.quantidade = quantidade;
    produtoEditando.valor = valor;
    produtoEditando.observacao = observacao;

    atualizarProduto(produtoEditando);

    produtoEditando = null;

} else {

    const produto = {

        id: gerarId(),

        nome,

        quantidade,

        valor,

        observacao,

        comprado: false

    };

    adicionarProduto(produto);

}

renderizarProdutos();

atualizarDashboard();

limparFormulario();

fecharModal();

}


/* =====================================================
   EDITAR PRODUTO
===================================================== */

function editarProduto(id) {

    const produtos = obterProdutos();

    const produto = produtos.find(p => p.id === id);

    if (!produto) return;

    produtoEditando = produto;

    nomeProduto.value = produto.nome;
    quantidadeProduto.value = produto.quantidade;
    valorProduto.value = produto.valor || "";
    observacaoProduto.value = produto.observacao || "";

    btnSalvar.textContent = "Atualizar Produto";

    abrirModal();

}

/* =====================================================
   EVENTOS
===================================================== */

function iniciarModal() {

    btnNovoProduto.addEventListener("click", abrirModal);

    btnCancelar.addEventListener("click", fecharModal);

    btnSalvar.addEventListener("click", salvarProduto);


    modal.addEventListener("click", function (event) {

        if (event.target === modal) {

            fecharModal();

        }

    });


    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            fecharModal();

        }

    });

}