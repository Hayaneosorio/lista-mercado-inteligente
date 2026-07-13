/* =====================================================
   UI.JS
   Responsável pela renderização da interface.
===================================================== */

const listaProdutos = document.getElementById("listaProdutos");

/* =====================================================
   RENDERIZAR PRODUTOS
===================================================== */

function renderizarProdutos(produtos = obterProdutos()) {

    if (!listaProdutos) return;

    listaProdutos.innerHTML = "";

    if (produtos.length === 0) {

        listaProdutos.innerHTML = `
            <div class="lista-vazia">
                <h3>🛒 Nenhum produto encontrado</h3>
            </div>
        `;

        return;

    }

    produtos.forEach(produto => {

        listaProdutos.innerHTML += criarCardProduto(produto);

    });

}

/* =====================================================
   CARD DO PRODUTO
===================================================== */

function criarCardProduto(produto) {

    return `

    <article class="produto ${produto.comprado ? "produto-comprado" : ""}">

        <div class="produto-topo">

            <h3 class="nome-produto">
                🛒 ${produto.nome}
            </h3>

            <label class="check-comprado">

                <input
                    type="checkbox"
                    onchange="alternarComprado(${produto.id})"
                    ${produto.comprado ? "checked" : ""}>

                <span>Comprado</span>

            </label>

            <div class="menu-container">

    <button
        class="menu-produto"
        data-id="${produto.id}">

        ⋮

    </button>

    <div
        class="menu-opcoes"
        id="menu-${produto.id}">

        <button
            class="editar-produto"
            data-id="${produto.id}">

            ✏️ Editar

        </button>

        <button
            class="excluir-produto"
            data-id="${produto.id}">

            🗑️ Excluir

        </button>

    </div>

</div>

        </div>

        <div class="produto-rodape">

            <span>
                Qtd:
                <strong>${produto.quantidade}</strong>
            </span>

    <span>

    Unit:

    <strong>

        ${produto.valor > 0
            ? formatarMoeda(produto.valor)
            : "—"}

    </strong>

</span>

<span>

    Total:

    <strong>

        ${produto.valor > 0
            ? formatarMoeda(produto.quantidade * produto.valor)
            : "—"}

    </strong>

</span>

        </div>

        <div class="produto-status">

            <span class="badge ${produto.comprado ? "carrinho" : "faltando"}">

                ${produto.comprado ? "🟢 No Carrinho" : "🟠 Falta Comprar"}

            </span>

        </div>

    </article>

    `;

}

/* =====================================================
   ALTERAR STATUS
===================================================== */

function alternarComprado(id) {

    const produtos = obterProdutos();

    const produto = produtos.find(p => p.id === id);

    if (!produto) return;

    produto.comprado = !produto.comprado;

    salvarProdutos(produtos);

    renderizarProdutos();

    atualizarDashboard();

}

/* =====================================================
   INICIAR UI
===================================================== */

function iniciarUI() {

    renderizarProdutos();

}

/* =====================================================
   EVENTOS DOS PRODUTOS
===================================================== */

document.addEventListener("click", (e) => {

    // Botão dos 3 pontinhos
    if (e.target.classList.contains("menu-produto")) {

        e.stopPropagation();

        document.querySelectorAll(".menu-opcoes").forEach(menu => {

            if (menu.id !== `menu-${e.target.dataset.id}`) {
                menu.classList.remove("ativo");
            }

        });

        document
            .getElementById(`menu-${e.target.dataset.id}`)
            .classList.toggle("ativo");

    }

    // Fecha menus clicando fora
    else {

        document.querySelectorAll(".menu-opcoes").forEach(menu => {

            menu.classList.remove("ativo");

        });

    }

});

/* =====================================================
   BOTÕES EDITAR / EXCLUIR
===================================================== */

document.addEventListener("click", (e) => {

    // EDITAR

    const botaoEditar = e.target.closest(".editar-produto");

if (botaoEditar) {

        const id = Number(botaoEditar.dataset.id);

        editarProduto(id);

        return;

    }

    // EXCLUIR

   const botaoExcluir = e.target.closest(".excluir-produto");

if (botaoExcluir) {

        const id = Number(botaoExcluir.dataset.id);

        if (!confirm("Deseja realmente excluir este produto?")) return;

       removerProduto(id);

renderizarProdutos();

atualizarDashboard();

    }

});

   