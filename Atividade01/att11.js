let f = "Fizz";
let b = "Buzz";


function FizzBuzz(){
    for(let i = 0; i < 30; i++){
        if(i % 3 == 0 && i % 5 == 0){
            console.log(f+b);
        } else if(i % 3 == 0){
            console.log(f);
        } else if(i % 5 == 0){
            console.log(b);
        } else{
            console.log(i);
        }
    }
}

FizzBuzz();