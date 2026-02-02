import leia = require("readline-sync");

let numero1: number;
let numero2: number;
let mensagem: string;

numero1 = leia.questionFloat("Digite o 1 numero: ");
numero2 = leia.questionFloat("Digite o 2 numero: ");

console.log(`${numero1} + ${numero2} = ${numero1 + numero2}`);
