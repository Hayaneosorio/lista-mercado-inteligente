/* =====================================================
   CALCULATIONS.JS
   Responsável pelos cálculos do sistema.
===================================================== */

/* =====================================================
   ELEMENTOS DO DASHBOARD
===================================================== */

const valorOrcamento = document.getElementById("valorOrcamento");

const valorTotal = document.getElementById("valorTotal");

const tituloSaldo = document.getElementById("tituloSaldo");

const valorSaldo = document.getElementById("valorSaldo");


/* =====================================================
   CALCULAR TOTAL DOS PRODUTOS
===================================================== */

function calcularTotal() {

    const produtos = obterProdutos();

    let total = 0;

    produtos.forEach(produto => {

        // Soma somente produtos comprados
        if (produto.comprado && produto.valor > 0) {

            total += produto.quantidade * produto.valor;

        }

    });

    return total;

}


/* =====================================================
   ATUALIZAR DASHBOARD
===================================================== */

function atualizarDashboard() {

    const total = calcularTotal();

    valorTotal.textContent = formatarMoeda(total);

    const orcamento = Number(localStorage.getItem("orcamento")) || 0;

    if (orcamento > 0) {

        valorOrcamento.textContent = formatarMoeda(orcamento);

        const saldo = orcamento - total;

        valorSaldo.textContent = formatarMoeda(saldo);

        if (saldo >= 0) {

            tituloSaldo.textContent = "🟢 Restam";

        } else {

            tituloSaldo.textContent = "🔴 Excedido";

        }

    } else {

        valorOrcamento.textContent = "Não definido";

        tituloSaldo.textContent = "—";

        valorSaldo.textContent = "—";

    }

}