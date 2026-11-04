const taulukko = [6, 7, 2, 4, 3, 8, 1, 9, 0, 3, 5, 7, 3, 6, 8, 2, 4, 3];

for (let i = 0; i < taulukko.length; i++) {
    if (taulukko[i] === 3) {
        console.log("Luvun 3 ensimmäinen esiintymä löytyi indeksistä " + i);
        break;
    }
}