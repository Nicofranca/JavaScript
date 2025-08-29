const prompt = require("prompt-sync")();
let a = parseFloat(prompt("Digite o primeiro número: "));
let b = parseFloat(prompt("Digite o segundo número: "));

let subtrair = function(a, b){
    let resultado = a - b;
    console.log(`Subtração de ${a} - ${b} = ${resultado}`);
}

subtrair(a, b);