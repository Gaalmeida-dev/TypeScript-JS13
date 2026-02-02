import leia = require("readline-sync"); // Corrected import spelling

interface stackInterface<Type> {
    push(dataItem: Type): void;
    pop(): Type | undefined;
    isEmpty(): boolean;
    count(): number;
    printStack(): void;
    peek(): Type | undefined;
    contains(dataItem: Type): boolean;
    clear(): void;
}

export class Stack<Type> implements stackInterface<Type> {
    private StackData: Array<Type> = [];

    constructor() { }

    isEmpty(): boolean {
        return this.StackData.length <= 0;
    }

    push(dataItem: Type): void {
        this.StackData.push(dataItem);
    }

    pop(): Type | undefined {
        if (this.isEmpty()) {
            console.log("A pilha está vazia");
            return;
        } else {
            return this.StackData.pop();
        }
    }

    count(): number {
        return this.StackData.length;
    }

    printStack(): void {
        for (let i = this.StackData.length - 1; i >= 0; i--) {
            console.log(this.StackData[i]);
        }
    }

    peek(): Type | undefined {
        if (this.isEmpty()) {
            console.log("A pilha está vazia");
            return;
        } else {
            return this.StackData[this.StackData.length - 1];
        }
    }

    contains(dataItem: Type): boolean {
        return this.StackData.includes(dataItem);
    }

    clear(): void {
        this.StackData.length = 0;
    }
}

// Variables & Menu System
const pilhaLivros = new Stack<string>();

function mostrarMenu() {
    console.log("\n______________────⋆⋅☆⋅⋆────_____________")
    console.log("              MINHAS LEITURAS ")
    console.log("______________────⋆⋅☆⋅⋆────______________\n")
    console.log("1. Adicionar livro na pilha")
    console.log("2. Remover livro da pilha")
    console.log("3. Ver o último livro adicionado")
    console.log("4. Ver todos os livros na pilha")
    console.log("5. Verificar se um livro está na pilha")
    console.log("0. Sair")
    console.log("________________________________________")
    
    let opcao = parseInt(leia.question("Insira a opcao desejada: "));
    processarOpcao(opcao);
}

function processarOpcao(opcao: number) {
    switch (opcao) {
        case 1:
            let livro = leia.question("Digite o nome do livro: ");
            pilhaLivros.push(livro);
            console.log(`Livro "${livro}" adicionado à pilha.`);
            mostrarMenu();
            break;
        case 2:
            let removido = pilhaLivros.pop();
            if (removido) {
                console.log(`Livro "${removido}" removido da pilha.`);
            }
            mostrarMenu();
            break;
        case 3:
            let topo = pilhaLivros.peek();
            if (topo) {
                console.log(`Último livro adicionado: "${topo}".`);
            }
            mostrarMenu();
            break;
        case 4:
            console.log(`Total de livros: ${pilhaLivros.count()}`);
            pilhaLivros.printStack();
            mostrarMenu();
            break;
        case 5:
            let livroBusca = leia.question("Digite o nome do livro para verificar: ");
            console.log(`\nLivro "${livroBusca}" está na pilha? ${pilhaLivros.contains(livroBusca)}`);
            mostrarMenu();
            break;
        case 0:
            console.log("Saindo...");
            return;
        default:
            console.log("Opção inválida. Tente novamente.");
            mostrarMenu();
    }
}

mostrarMenu();
