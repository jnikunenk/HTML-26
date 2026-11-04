let rahamaara = 2186;

let maara500 = 0;
let maara200 = 0;
let maara100 = 0;
let maara50 = 0;
let maara20 = 0;
let maara10 = 0;
let maara5 = 0;
let yli = 0;

while (rahamaara > 0) {
    if (rahamaara - 500 > 0) {
        rahamaara -= 500;
        maara500 += 1;
    } else if (rahamaara - 200 > 0) {
        rahamaara -= 200;
        maara200 += 1;
    } else if (rahamaara - 100 > 0) {
        rahamaara -= 100;
        maara100 += 1;
    } else if (rahamaara - 50 > 0) {
        rahamaara -= 50;
        maara50 += 1;
    } else if (rahamaara - 20 > 0) {
        rahamaara -= 20;
        maara20 += 1;
    } else if (rahamaara - 10 > 0) {
        rahamaara -= 10;
        maara10 += 1;
    } else if (rahamaara - 5 > 0) {
        rahamaara -= 5;
        maara5 += 1;
    } else {
        yli = rahamaara;
        rahamaara = 0;
    }
}

console.log("500 * " + maara500);
console.log("200 * " + maara200);
console.log("100 * " + maara100);
console.log("50 * " + maara50);
console.log("20 * " + maara20);
console.log("10 * " + maara10);
console.log("5 * " + maara5);
console.log("Ylimäärä: " + yli);