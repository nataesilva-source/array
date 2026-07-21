const prompt = require ('prompt-sync')();

let notas = [9, 4, 6.5, 7, 5, 2];


for (let i = 0; i < notas.length; i++) {

    if (notas[i] >= 7) {
        console.log(notas[i] + " -> Aprovado");
    } else if (notas[i] >= 5) {
        console.log(notas[i] + " -> Recuperação");
    } else {
        console.log(notas[i] + " -> Reprovado");
    }

}