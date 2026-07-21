const prompt = require ('prompt-sync')();

let numeros = [];

for (let i = 1; i <= 6; i++) {
    let numero = parseInt(prompt(`Digite o ${i}º número: `));
    numeros.push(numero);
}

console.log("Array:", numeros);
console.log("Primeiro elemento:", numeros[0]);
console.log("Último elemento:", numeros[numeros.length - 1]);
console.log("Quantidade de itens:", numeros.length);