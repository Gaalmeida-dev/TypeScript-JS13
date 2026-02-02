import leia = require("readline-sync");


//Definir variaveis
const TAM: number = 10;
let numeros: Array<number> = new Array<number>(TAM);
let numP: number;
let numA: boolean = false;

//Estrutura
console.log("");
console.log("======== Preencha abaixo com 10 numeros ========\n");

for(let i = 0; i < TAM; i++) {
    numeros[i] = parseInt(leia.question(`Numero ${i}: `));
    console.log(`Numero ${i} = ${numeros[i]}`);
}

console.log("\nDigite um numero para buscar: ");
numP = parseInt(leia.question("Numero: "));

//Verificacao de pertencimento
for(let i = 0; i < TAM; i++) {
    if(numeros[i] === numP) {
        numA = true;
        break;
    }
}

//final
console.log("");
console.log(" ======== Confira o resultado: ======== ");
console.log("");

if(numA) {
    console.log(`O numero ${numP} foi encontrado!`);
} else { 
    console.log(`O numero ${numP} nao esta na lista.`);
}

