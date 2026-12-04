const hinnat = [14, 29, 8, 41];

console.table(hinnat.reduce((prev, cur) => cur > prev ? cur : prev, hinnat[0]));