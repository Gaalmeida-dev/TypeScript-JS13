import * as leia from "readline-sync"; 


// 1. Definimos a Interface para a Fila (Queue)
interface QueueInterface<Type> {
    enqueue(dataItem: Type): void; // Adiciona
    dequeue(): Type | undefined;   // Remove o primeiro
    isEmpty(): boolean;
    count(): number;
    printQueue(): void;
    peek(): Type | undefined;
}

// 2. Implementamos a Classe Queue (Fila: o primeiro que entra é o primeiro que sai)
export class Queue<Type> implements QueueInterface<Type> {
    private queueData: Array<Type> = [];

    isEmpty(): boolean {
        return this.queueData.length <= 0;
    }

    // Na fila, adicionamos ao final
    enqueue(dataItem: Type): void {
        this.queueData.push(dataItem);
    }

    // Na fila, removemos do INÍCIO (shift)
    dequeue(): Type | undefined {
        if (this.isEmpty()) {
            console.log("\nA fila está vazia!");
            return undefined;
        }
        return this.queueData.shift(); 
    }

    count(): number {
        return this.queueData.length;
    }

    printQueue(): void {
        if (this.isEmpty()) {
            console.log("Fila vazia.");
        } else {
            console.log("\n--- Clientes na Fila ---");
            this.queueData.forEach((item, index) => {
                console.log(`${index + 1}. ${item}`);
            });
        }
    }

    peek(): Type | undefined {
        return this.queueData[0];
    }
}

// 3. Instanciamos a Fila
const filaBanco = new Queue<string>();

function mostrarMenu() {
    console.log("\n______________────⋆⋅☆⋅⋆────_____________")
    console.log("               BANCO POPIX               ")
    console.log("______________────⋆⋅☆⋅⋆────-------------\n")
    console.log("1. Cadastrar cliente na fila")
    console.log("2. Consultar fila")
    console.log("3. Atender (remover) cliente")
    console.log("0. Finalizar atendimento")
    console.log("________________________________________")

    let opcao = parseInt(leia.question("Insira a opcao desejada: "));
    processarOpcao(opcao);
}

function processarOpcao(opcao: number) {
    switch (opcao) {
        case 1:
            let nome = leia.question("Digite o nome do cliente: ");
            filaBanco.enqueue(nome);
            console.log(`\nCliente ${nome} adicionado com sucesso!`);
            mostrarMenu();
            break;
        case 2:
            console.log(`\nTotal de Clientes: ${filaBanco.count()}`);
            filaBanco.printQueue();
            mostrarMenu();
            break;
        case 3:
            let clienteAtendido = filaBanco.dequeue();
            if (clienteAtendido) {
                console.log(`\nChamando: ${clienteAtendido}... Atendimento realizado!`);
            }
            mostrarMenu();
            break;
        case 0:
            console.log("\nEncerrando o sistema. Até logo!");
            break;
        default:
            console.log("\nOpção inválida!");
            mostrarMenu();
    }
}

// Iniciar
mostrarMenu();