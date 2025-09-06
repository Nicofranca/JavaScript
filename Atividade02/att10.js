const prompt = require("prompt-sync")();

let num = parseFloat(prompt("Insira o numero limite: "));

function limite(num){
    let array = [];
    for(let i = 1; i <= num; i++){
        array.push(i);
    }
    return array;
}

let resultado = limite(num);
console.log(resultado);