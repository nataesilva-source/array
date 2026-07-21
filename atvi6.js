const prompt = require ('prompt-sync')();


let cidades = ["São Paulo", "Rio de Janeiro", "Belo Horizonte", "Curitiba", "Salvador", "Fortaleza"];

for (let i = 0; i < cidades.length; i++)
    console.log(`${i + 1}ª: ${cidades[i]}`);