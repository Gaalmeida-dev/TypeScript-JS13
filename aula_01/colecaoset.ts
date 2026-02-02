import leia = require("readline-sync");

const cores: Set<string> = new Set<string>();

cores.add("vermelho");
cores.add("azul");
cores.add("verde");
cores.add("azul");
cores.add("vermelho");
cores.add("amarelo");

console.table(cores);


//Verifica o indice de um elemento
console.log("A cor verde existe?: ", cores.has("verde"));


//Deletar elemento
cores.delete("azul")

console.table(cores);