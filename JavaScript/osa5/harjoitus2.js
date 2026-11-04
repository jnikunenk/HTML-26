const pisteet = [60, 80, 95, 70, 85, 90];

if (pisteet.length == 0)
{
    console.log("Ei pisteitä");
    return;
}

let summa = 0;
for (let i = 0; i < pisteet.length; i++) {
    summa += pisteet[i];
}

const keskiarvo = summa / (pisteet.length > 0 ? pisteet.length : 1);

console.log(summa);
console.log(keskiarvo);

console.log(pisteet.find((value, index, obj) => value > 90));