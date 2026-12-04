const tuotteet = [
    { id: 1, nimi: "Näyttö", hinta: 200, saldo: 4 },
    { id: 2, nimi: "Hiiri", hinta: 40, saldo: 8 },
    { id: 3, nimi: "Näppäimistö", hinta: 100, saldo: 5 },
    { id: 4, nimi: "Kuulokkeet", hinta: 80, saldo: 0 },
];

console.log("id 2:", tuotteet.find(t => t.id === 2) ?? "Ei löydy");
console.log("id 99:", tuotteet.find(t => t.id === 99) ?? "Ei löydy");

const paivitetty = structuredClone(tuotteet);
paivitetty.find(t => t.id === 2).hinta = 19.90;

console.log(tuotteet);
console.log(paivitetty);

console.table(paivitetty.filter(t => t.saldo > 0).map(t => ({ nimi: t.nimi, hinta: t.hinta.toFixed(2), saldo: t.saldo, })));