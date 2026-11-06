const luvut = [1, 2, 3, 4, 5, 6, 7, 8];

console.log(luvut.sort((a, _) => a % 2 === 0 ? -1 : 1));