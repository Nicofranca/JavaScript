let texto = "Nícollas";

function inverter(texto){
    let textoInvertido = texto.split("").reverse().join("");
    console.log(textoInvertido);
}

inverter(texto);