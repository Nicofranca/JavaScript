

let carro = {
    marca: "Toyota",
    modelo: "Hilux",
    ano: 2022,
    getIdade: function(){
        return 2025 - this.ano;
    }
}

console.log(carro.marca);

carro.ano = 2025;
console.log(carro.ano);