/*var prompt = require('prompt');

var nome = prompt('Qual é o seu nome? ');
console.log('Olá, ' + nome + '!');*/

let a = 0;

function numeroPar(numero){
    if (numero % 2 === 0){
        console.log('O número ${numero} é par.');
    } else if (numero > 0 ){
        console.log('O numero ${numero} é positivo.');
    } else if (numero < 0){
        console.log('O numero ${numero} é negativo.');
    }
}

numeroPar(a);
