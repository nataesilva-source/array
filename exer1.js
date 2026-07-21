const prompt = require('prompt-sync')();


console.log("Digite 5 frutas: ");


const frutas = [];


for (let i = 0; i < 5; i++) {
    // .push para adicionar elementos no array
    frutas.push(prompt(`Digite a fruta ${i + 1}: `));
}
console.log(frutas);
