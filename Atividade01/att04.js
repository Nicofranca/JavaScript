const prompt = require("prompt-sync")();

let numero = parseInt(prompt("Digite um numero: "));

function fatorial(){
    let resultFatorial = numero;
    for(let i = numero; i > 1; i--){
        resultFatorial = resultFatorial * (i-1);
        console.log(i+" x "+(i-1));        
    }
    return resultFatorial;
}

const resultadoFinal = fatorial(numero);
console.log("O fatorial de "+numero+" é: "+resultadoFinal);