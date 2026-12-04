const lampotilat = [14, 18, 17, 21, 20];

console.log(lampotilat.reduce((sum, n) => sum + n, 0) / lampotilat.length);