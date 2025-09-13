const prompt = require("prompt-sync")();

let conta = {
    saldo: prompt("Insira o saldo: "),
    titular: prompt("Insira o nome do titular: ")
}

conta.depositar = function(){
        let novoSaldo = parseFloat(prompt("Insira a quantia que será depositada: "));
        this.saldo +=novoSaldo;
        return this.saldo;
    }

conta.sacar = function(){
    let novoSaldo = parseFloat(prompt("Insira a quantidade a ser sacada: "));
    this.saldo -= novoSaldo;
    return this.saldo;
}

conta.verSaldo = function(){
    console.log(this.titular, this.saldo)
}

let opcao;

do{
    console.log("1 - Depositar");
    console.log("2 - Sacar");
    console.log("3 - Ver Saldo");
    console.log("0 - Sair")
    opcao = parseFloat(prompt("Insira sua escolha: "));

    switch(opcao){
        case 1:
            console.log(conta.depositar());
            break;
        case 2:
            console.log(conta.sacar());
            break;
        case 3:
            console.log(conta.verSaldo());
            break;
    }
}while(opcao!=0);

