const prompt = require("prompt-sync")();

let str = prompt("Insira o a palavra: ")

function separarVogal(str){
    let contadorVogal = 0;
    let strSeparado = str.toLowerCase().split("");
    for(let i = 0; i< strSeparado.length; i++){
        if(strSeparado[i] === "a" || strSeparado[i] === "e" || strSeparado[i] === "i" || strSeparado[i] === "o" || strSeparado[i] === "u"){
            contadorVogal++;
        }
    }

    return contadorVogal;
}

let resultado = separarVogal(str);

console.log(resultado);