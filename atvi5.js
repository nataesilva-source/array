const prompt = require ('prompt-sync')();

let presenca = [];


let dias = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"];


for (let i = 0; i < dias.length; i++) {
    let resposta = prompt(`O aluno esteve presente na ${dias[i]}? (true/false): `);

    if (resposta == "true") {
        presenca.push(true);
    } else {
        presenca.push(false);
    }
}


console.log("\nResultado:");

for (let i = 0; i < dias.length; i++) {
    if (presenca[i] == true) {
        console.log(`${dias[i]}: Presente`);
    } else {
        console.log(`${dias[i]}: Faltou`);
    }
}