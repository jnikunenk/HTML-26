let secondLast = 0;
let last = 1;
console.log(secondLast);
console.log(last);

let summa = 0;

for (let i = 2; i < 10; i++) {
    let oldLast = last;

    last = last + secondLast;
    
    if (last % 2 != 0) {
        summa += last;
    }

    secondLast = oldLast;

    console.log(last);
}

console.log("Parittomien summa on " + summa);