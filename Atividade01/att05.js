const prompt = require("prompt-sync")();

let ano = parseInt(prompt("Digite um ano: "));

function anoBissexto(ano){
    if(ano%4 == 0){
        console.log("Ano Bissexto");
    }
}

anoBissexto(ano);
