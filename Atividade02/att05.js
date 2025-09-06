const prompt = require("prompt-sync")();
let numeros = [1,2,3,4,5,6,7,8,9,10]

let soma = numeros.reduce(function(total, numero){
    return total + numero;
}, 0);

function calcularMedia(){
    let media = soma / (numeros.length)
    console.log(media)
}

calcularMedia();