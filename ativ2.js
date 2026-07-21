const prompt = require ('prompt-sync')();

let frutas = ["Maçã", "Banana", "Uva", "Laranja"];

console.log("Antes:");
console.log(frutas);

frutas[1] = "Morango";

console.log("Depois:");
console.log(frutas);