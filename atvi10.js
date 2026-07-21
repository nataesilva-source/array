const prompt = require ('prompt-sync')();

let dias = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"];


let pratos = ["Frango", "Peixe", "Carne", "Macarrão", "Frango", "Pizza", "Salada"];


for (let i = 0; i < dias.length; i++) {

    switch (dias[i]) {

        case "Segunda":
            console.log(`${dias[i]}: ${pratos[i]} - Boa semana!`);
            break;

        case "Terça":
            console.log(`${dias[i]}: ${pratos[i]}`);
            break;

        case "Quarta":
            console.log(`${dias[i]}: ${pratos[i]}`);
            break;

        case "Quinta":
            console.log(`${dias[i]}: ${pratos[i]}`);
            break;

        case "Sexta":
            console.log(`${dias[i]}: ${pratos[i]} - Sextou!`);
            break;

        case "Sábado":
            console.log(`${dias[i]}: ${pratos[i]}`);
            break;

        case "Domingo":
            console.log(`${dias[i]}: ${pratos[i]} - Bom Domingo!`);
            break;
    }

}