const tuotteet = [
    { hinta: 5, maara: 3 },
    { hinta: 8, maara: 2 },
    { hinta: 12, maara: 1 }
];

console.log(tuotteet.reduce((sum, t) => sum + t.hinta * t.maara, 0));