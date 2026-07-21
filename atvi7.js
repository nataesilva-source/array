const prompt = require ('prompt-sync')();

let numeros = [10, 20, 30, 40, 50, 60, 70, 80];

let soma = 0;


for (let i = 0; i < numeros.length; i++) {
    soma = soma + numeros[i];
}

let media = soma / numeros.length;

console.log("Soma:", soma);
console.log("Média:", media);