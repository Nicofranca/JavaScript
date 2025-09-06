const prompt = require("prompt-sync")();

let texto = prompt("Insira o texto: ");

let capslock = (texto) => {
    return texto.toUpperCase();
}

let novoTexto = capslock(texto);
console.log(novoTexto)