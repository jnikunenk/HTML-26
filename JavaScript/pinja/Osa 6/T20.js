const luvut = [12, 5, 18, 7, 20, 9];

const yli10 = luvut.filter(luku => luku > 10);

console.log("Yli 10");
console.log("Määrä " + yli10.length);
console.log("Summa " + yli10.reduce((sum, n) => sum + n, 0));
console.log("Keskiarvo " + yli10.reduce((sum, n) => sum + n, 0) / yli10.length);