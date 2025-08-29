const prompt = require('prompt-sync')();

let a = parseFloat(prompt("Digite o primeiro número: "));
let b = parseFloat(prompt("Digite o segundo número: "));

function adicionar(a, b){
    let soma = a + b;
    console.log(`Soma de ${a} + ${b} = ${soma}`)
}

adicionar(a, b);