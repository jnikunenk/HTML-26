const taulukko = ["a", "b", "c", "d", "e", "f"];

let isot = [];

for (let i = 0; i < taulukko.length; i++) {
    isot.push(taulukko[i].toUpperCase());
}

console.log(isot);