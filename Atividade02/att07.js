const prompt = require("prompt-sync")();

let array = [1,2,3,4,5,6,7,8,9];
let num = parseFloat(prompt("Insira um numero: "));

let novaArray = array.filter(function(numero){
    return numero > num;
})

console.log(novaArray);