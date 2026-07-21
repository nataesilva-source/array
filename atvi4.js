const prompt = require ('prompt-sync')();

let numeros = [];


for (let i = 1; i <= 5; i++) {
    let numero = parseInt(prompt(`Digite o ${i}º número: `));
    numeros.push(numero);
}

let soma1 = numeros[0] + numeros[2];
let soma2 = numeros[1] + numeros[4];

console.log("Array:", numeros);
console.log("Primeiro + Terceiro =", soma1);
console.log("Segundo + Quinto =", soma2);