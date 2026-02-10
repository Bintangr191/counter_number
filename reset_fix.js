let counter = 0;

function increment(){
    counter++;
    console.log("counter:", counter);
}

function reset(){
    counter = 0
    console.log("counter/number akan reset")
}

function decreement(){
    if (counter === 0){
        console.log("gak bisa negatif ngap")
        return;
    }
    counter--;
    console.log("counter:", counter)
}

increment()
increment()
decreement()
decreement()
decreement()
