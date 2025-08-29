const prompt = require("prompt-sync")();
let a = parseFloat(prompt("Digite o primeiro número: "));
let b = parseFloat(prompt("Digite o segundo número: "));

let produto = (a, b) => {
    let resultado = a * b;
    console.log(`Produto de ${a} * ${b} = ${resultado}`);
}

produto(a, b);

