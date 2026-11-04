let secondLast = 0;
let last = 1;
console.log(secondLast);
console.log(last);

for (let i = 2; i < 10; i++) {
    let oldLast = last;

    last = last + secondLast;

    secondLast = oldLast;

    console.log(last);
}