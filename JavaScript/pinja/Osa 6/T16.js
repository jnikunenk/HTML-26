const opiskelijat = [
    { nimi: 'Aino', pisteet: 75 },
    { nimi: 'Mika', pisteet: 45 },
    { nimi: 'Sara', pisteet: 88 }
];

console.table(opiskelijat.filter(o => o.pisteet >= 50).map(o => o.nimi));