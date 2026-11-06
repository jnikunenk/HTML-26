const tuotteet = [
    { nimi: "Hiiri", hinta: 25, saldo: 4 },
    { nimi: "Näyttö", hinta: 240, saldo: 0 },
    { nimi: "Kaapeli", hinta: 12, saldo: 7 }
];

const nimet = tuotteet.filter(tuote => tuote.saldo > 0).map(tuote => tuote.nimi);
const korotetutHinnat = tuotteet.filter(tuote => tuote.saldo > 0).map(tuote => tuote.hinta * 1.255);

console.log(nimet);
console.log(korotetutHinnat);

console.log(tuotteet);