const taulukko = [6, 7, 2, 4, 3, 8, 1];

let max = taulukko[0];

for (let i = 0; i < taulukko.length; i++) {
    if (taulukko[i] > max) {
        max = taulukko[i];
    }
}

console.log("Maksimi on " + max);