const prompt = require("prompt-sync")();

let cadastroDeProdutos = [];

// Função para mostrar menu
function mostrarMenu() {
    console.log("\n=== SISTEMA DE CADASTRO DE PRODUTOS ===");
    console.log("1 - Cadastrar produto");
    console.log("2 - Listar produtos");
    console.log("3 - Atualizar produto");
    console.log("4 - Deletar produto");
    console.log("5 - Sair");
}

// Função para cadastrar produto (CREATE)
function cadastrarProduto() {
    let nome = prompt("Digite o nome do produto: ");
    let preco = parseFloat(prompt("Digite o preço do produto: "));
    let id = cadastroDeProdutos.length + 1; // gera ID automático

    cadastroDeProdutos.push({ id, nome, preco });
    console.log("Produto cadastrado com sucesso!");
}

// Função para listar produtos (READ)
function listarProdutos() {
    console.log("\n--- LISTA DE PRODUTOS ---");
    if (cadastroDeProdutos.length === 0) {
        console.log("Nenhum produto cadastrado.");
    } else {
        cadastroDeProdutos.forEach((p) => {
            console.log(`ID: ${p.id} | Nome: ${p.nome} | Preço: R$${p.preco.toFixed(2)}`);
        });
    }
}

// Função para atualizar produto (UPDATE)
function atualizarProduto() {
    let id = parseInt(prompt("Digite o ID do produto que deseja atualizar: "));
    let produto = cadastroDeProdutos.find(p => p.id === id);

    if (produto) {
        let novoNome = prompt(`Novo nome (${produto.nome}): `);
        let novoPreco = prompt(`Novo preço (${produto.preco}): `);

        if (novoNome.trim() !== "") produto.nome = novoNome;
        if (novoPreco.trim() !== "") produto.preco = parseFloat(novoPreco);

        console.log("Produto atualizado com sucesso!");
    } else {
        console.log("Produto não encontrado.");
    }
}

// Função para deletar produto (DELETE)
function deletarProduto() {
    let id = parseInt(prompt("Digite o ID do produto que deseja deletar: "));
    let index = cadastroDeProdutos.findIndex(p => p.id === id);

    if (index !== -1) {
        cadastroDeProdutos.splice(index, 1);
        console.log("Produto deletado com sucesso!");
    } else {
        console.log("Produto não encontrado.");
    }
}

// Loop principal
while (true) {
    mostrarMenu();
    let opcao = prompt("Escolha uma opção: ");

    switch (opcao) {
        case "1":
            cadastrarProduto();
            break;
        case "2":
            listarProdutos();
            break;
        case "3":
            atualizarProduto();
            break;
        case "4":
            deletarProduto();
            break;
        case "5":
            console.log("Saindo do sistema...");
            process.exit();
        default:
            console.log("Opção inválida. Tente novamente.");
    }
}
