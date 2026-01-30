import * as leia from "readline-sync";

const numeros: Array<number> = new Array<number>();

numeros.push(5);
numeros.push(1,5,7,9);

//console.table(numeros);

for(let numero of numeros){
    console.log(numero)
}

console.log("O numero 5 existe? ", numeros.includes(5));

//Verifica o indice de um elemento
console.log("O indice do numero 7: ", numeros.indexOf(7));

//Deletar elemento
numeros.splice(numeros.indexOf(7), 2
);

console.table(numeros);