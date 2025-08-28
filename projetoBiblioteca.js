const prompt = require('prompt-sync')();

let titulos = [];
let autores = [];

function menu() {
    console.log("\n===== MENU =====");
    console.log("1 - Cadastrar Livro");
    console.log("2 - Buscar Livro");
    console.log("3 - Listar Livros");
    console.log("4 - Excluir Livro");
    console.log("5 - Sair");
    return prompt("Selecione a opção desejada: ");
}


function cadastrarLivro() {
    const novoTitulo = prompt("Título do livro: ").trim();
    const novoAutor = prompt("Autor do livro: ").trim();

    if (!novoTitulo || !novoAutor) {
        console.log("Título e autor são obrigatórios.");
        return;
    }

    titulos.push(novoTitulo);
    autores.push(novoAutor);
    console.log("Livro cadastrado com sucesso!");
}

function buscarLivros() {
    const busca = prompt("Digite o título: ").trim().toLowerCase();
    let encontrado = false;

    for (let i = 0; i < titulos.length; i++) {
        if (titulos[i].toLowerCase().includes(busca)) {
            console.log(`Encontrado: "${titulos[i]}" - Autor: ${autores[i]}`);
            encontrado = true;
        }
    }

    if (!encontrado) {
        console.log("Livro não encontrado.");
    }
}



function listarLivros() {
    console.log("\n==== Lista de Livros ====");

    if (titulos.length === 0) {
        console.log("Nenhum livro cadastrado.");
    } else {
        for (let i = 0; i < titulos.length; i++) {
            console.log(`${i + 1}. "${titulos[i]}" - Autor: ${autores[i]}`);
        }
    }
}


function excluirLivro() {
    const remover = prompt("Qual título deseja excluir: ").trim().toLowerCase();
    let removido = false;

    for (let i = 0; i < titulos.length; i++) {
        if (titulos[i].toLowerCase() === remover) {
            titulos.splice(i, 1);
            autores.splice(i, 1);
            console.log("Título removido com sucesso!");
            removido = true;
            break;
        }
    }

    if (!removido) {
        console.log("Título não encontrado para remoção.");
    }
}

// ===== Loop principal =====

let opcao;
do {
    opcao = menu();

    switch (opcao) {
        case "1":
            cadastrarLivro();
            break;

        case "2":
            buscarLivros();
            break;

        case "3":
            listarLivros();
            break;

        case "4":
            excluirLivro();
            break;

        case "5":
            console.log("Saindo...");
            break;

        default:
            console.log("Opção inválida.");
    }
} while (opcao !== "5");
