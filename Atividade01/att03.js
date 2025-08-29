const prompt = require("prompt-sync")();

function numero30(){
    for(let i = 1; i < 30; i++){
        if(i % 3 == 0 ){
            console.log(i);
        }
    }
}

numero30();