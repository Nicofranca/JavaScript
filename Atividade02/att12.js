const prompt = require("prompt-sync")();

function aleatorio(){
    let numeroSorteado = (Math.random(1, 100))*100;
    return Math.floor(numeroSorteado);
}

console.log(aleatorio())