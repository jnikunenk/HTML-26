const luku1 = 99;
const luku2 = 85;

if (luku1 % 1 === 0 && luku2 % 1 === 0) {
    if (luku1 === luku2) {
        console.log("Luvut ovat sama");
    } else {
        console.log("Luvut ovat eri");
    }
} else {
    console.log("Molemmat luvut eivät ole kokonaislukuja");
}
