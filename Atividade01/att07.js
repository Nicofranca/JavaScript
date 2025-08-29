const prompt = require("prompt-sync")();

let palavra = prompt("Digite uma palavra: ");

function palindromo(palavra){
    let palavraInvertida = palavra.toLowerCase().split("").reverse().join("");
    if(palavra.toLowerCase()==palavraInvertida){
        console.log(`${palavraInvertida} é um polindromo`)
    } else{
        console.log(`${palavraInvertida} não é um polindromo`)
    }
}

palindromo(palavra);