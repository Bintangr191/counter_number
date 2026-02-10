let counter = 0;

function show(){
    console.log("counter:", counter)
}
function increment(){
    counter++;
    show()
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
    show()
}

increment()
increment()
decreement()
decreement()
decreement()
