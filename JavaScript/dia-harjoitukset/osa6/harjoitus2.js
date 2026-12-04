const pisteet = [60, 80, 95, 70, 85, 90];

if (pisteet.length === 0) {
    console.log("Ei pisteitä");
}

const summa = pisteet.reduce((sum, numero) => sum + numero, 0);

const vahintaan95 = pisteet.some(numero => numero >= 95);

const validointi = pisteet.every(numero => numero >= 0 && numero <= 100);

const keskiarvo = summa / pisteet.length;

console.log(summa);
console.log(vahintaan95);
console.log(validointi);
console.log(keskiarvo);

console.log(pisteet.filter(numero => numero >= 70).length);