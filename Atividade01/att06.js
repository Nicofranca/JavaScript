const prompt = require("prompt-sync")();

let temperatura = parseFloat(prompt("Digite a temperatura em Celsius: "));

function conversor(temperatura){
    let fahrenheit = (temperatura * 1.8) + 32;
    console.log("A temperatura em Fahrenheit é: "+fahrenheit);
}

conversor(temperatura);