const prompt = require("prompt-sync")();
let numero = parseFloat(prompt("Digite um numero: "));
let resultado = false

function ehPar(numero){
    if(numero%2 == 0){
        resultado = true;
        return resultado;
    }
}   

ehPar(numero);

if(resultado == true){
    console.log(`Numero ${numero} é par`)
} else {
    console.log(`Numero ${numero} é impar`)
}