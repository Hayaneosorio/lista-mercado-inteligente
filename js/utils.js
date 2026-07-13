/* =====================================================
   UTILS.JS
   Funções auxiliares do sistema.
===================================================== */

/* =====================================================
   FORMATAR MOEDA
===================================================== */

function formatarMoeda(valor) {

    return Number(valor).toLocaleString("pt-BR", {

        style: "currency",

        currency: "BRL"

    });

}

/* =====================================================
   CONVERTER TEXTO PARA NÚMERO
===================================================== */

function converterNumero(valor) {

    if (valor === "" || valor === null || valor === undefined) {

        return 0;

    }

    return parseFloat(valor);

}

/* =====================================================
   GERAR ID ÚNICO
===================================================== */

function gerarId() {

    return Date.now();

}

/* =====================================================
   LIMPAR CAMPOS DO MODAL
===================================================== */

function limparFormulario() {

    document.getElementById("nomeProduto").value = "";

    document.getElementById("quantidadeProduto").value = 1;

    document.getElementById("valorProduto").value = "";

    document.getElementById("observacaoProduto").value = "";

}

/* =====================================================
   VALIDAR PRODUTO
===================================================== */

/* =====================================================
   VALIDAR PRODUTO
===================================================== */

function validarProduto(nome, quantidade, valor) {

    if (nome.trim() === "") {

        alert("Informe o nome do produto.");

        return false;

    }

    if (quantidade <= 0) {

        alert("Quantidade inválida.");

        return false;

    }

    // Valor agora é opcional.
    // Apenas impede números negativos.

    if (valor < 0) {

        alert("Valor inválido.");

        return false;

    }

    return true;

}
