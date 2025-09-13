const prompt = require("prompt-sync")();

function diferencaDias(){
    const hoje = new Date();
    const dataFuncao = new Date('2025-12-25T00:00:00');
    const multiplicador = 1000*60*60*24;

    return Math.floor((dataFuncao-hoje)/multiplicador);

}

console.log(diferencaDias(), "dias!")