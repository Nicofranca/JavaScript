const prompt = require("prompt-sync")();

let nota1 = parseFloat(prompt("Digite a primeira nota: "));
let nota2 = parseFloat(prompt("Digite a segunda nota: "));
let nota3 = parseFloat(prompt("Digite a terceira nota: "));

function calcularMedia(nota1, nota2, nota3){
    const media = (nota1 + nota2 + nota3) / 3;
    return media;
}

calcularMedia(nota1, nota2, nota3);

function verificarAprovacao(media){
    console.log("Media Aluno: "+media);
    if(media >=7 ){
        console.log("Aluno Aprovado");
    }
    else if(media < 7 && media >=5){
        console.log("Aluno exame");
    }
    else if(media<5){
        console.log("Aluno Reprovado");
    }

}

let mediaFilnal = calcularMedia(nota1, nota2, nota3);
verificarAprovacao(mediaFilnal);