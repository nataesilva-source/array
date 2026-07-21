const prompt = require ('prompt-sync')();

let numeros = [10, 7, 4, 9, 12, 15, 8, 3, 20, 11];

let pares = 0;
let impares = 0;

for (let i = 0; i < numeros.length; i++) {

    if (numeros[i] % 2 == 0) {
        pares++;
    } else {
        impares++;
    }

}

console.log("Quantidade de pares:", pares);
console.log("Quantidade de ímpares:", impares);