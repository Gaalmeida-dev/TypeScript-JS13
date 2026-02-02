import leia = require("readline-sync");

const participantes = new Map();

participantes.set(1, "Ana");
participantes.set(2, "Samuel");
participantes.set(3, "Leonardo");
participantes.set(4, "Camila");

let matricula = leia.questionInt("Digite a matricula: ");
let nome = leia.question("Digite o nome: ");
participantes.set(matricula, nome);

for(let [matricula, nome] of participantes){
    console.log(`Matricula: ${matricula} - Nome: ${nome}`);
}

console.log("Existe a matricula 2?", participantes.has(2));
console.log("Existe a participante Ana?", Array.from(participantes.values()).includes("Ana"));

for(let matricula of participantes.keys()){
    console.log(matricula);
}
