import leia = require("readline-sync");

let cores: Array<string> = new Array<string>();

console.log("====== Adicionando cores ======");

let i = 0;
while (i < 5) {
    let cor: string = leia.question(`Digite cor ${i + 1}: `);
    cores.push(cor);
    i++;
}

console.log("\n Lista adicionadas:");
for (let cor of cores) {
    console.log(`• ${cor}`);
}

cores.sort((a, b) => a.localeCompare(b, 'pt', { sensitivity: 'base' }));

console.log("\n Lista ordenada alfabeticamente:");
for (let cor of cores) {
    console.log(`• ${cor}`);
}
