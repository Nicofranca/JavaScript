const prompt = require("prompt-sync")();

let array = [1,2,3,4,5,5,5,6,7,8,9];
let num = parseFloat(prompt("Insira um numero: "));


function contador(array, num){
    let contadorNumero = 0;

    for(let i = 0; i < array.length; i++ ){
        if(array[i] == num){
            contadorNumero++;
        }
    }

    return contadorNumero;
}

let resultado = contador(array, num);
console.log(resultado);