const opiskelijat = [
    { id: 1, nimi: "Aino", pisteet: 82, aktiivinen: true },
    { id: 2, nimi: "Mika", pisteet: 64, aktiivinen: false },
    { id: 3, nimi: "Sara", pisteet: 78, aktiivinen: true },
];

const aktiiviset = opiskelijat.filter(o => o.aktiivinen);

console.log(aktiiviset.map(o => `Nimi ${o.nimi} pisteet ${o.pisteet}`));

const aktiivistenPisteet = aktiiviset.reduce((sum, o) => sum + o.pisteet, 0);

const aktiivistenPisteidenKeskiarvo = aktiivistenPisteet / (aktiiviset.length > 0 ? aktiiviset.length : 1);

console.log(aktiivistenPisteet);
console.log(aktiivistenPisteidenKeskiarvo);

function etsiOpiskelija(id) {
    console.log("Opiskelija id " + id);

    const opiskelija = opiskelijat.find(o => o.id === id);

    console.log(opiskelija !== undefined ? opiskelija : "Ei löytynyt");
}

etsiOpiskelija(2);
etsiOpiskelija(99);