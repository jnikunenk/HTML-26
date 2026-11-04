const taulukko = [6, 7, 2, 4, 3, 8, 1];

let summa = 0;
for (let i = 0; i < taulukko.length; i++) {
    summa += taulukko[i];
}

const keskiarvo = summa / taulukko.length;

console.log("keskiarvo on " + keskiarvo);