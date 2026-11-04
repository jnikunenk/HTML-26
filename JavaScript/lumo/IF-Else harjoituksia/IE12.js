const koe1 = 99;
const koe2 = 85;
const koe3 = 75;
const koe4 = 62;
const koe5 = 40;

function tarkistaKoe(pisteet) {
    if (pisteet > 90) {
        return "K5";
    } else if (pisteet > 80) {
        return "H4";
    } else if (pisteet > 70) {
        return "H3";
    } else if (pisteet > 60) {
        return "T2";
    } else if (pisteet > 50) {
        return "T1";
    } else {
        return "Hylätty";
    }
}

console.log("Ma: " + tarkistaKoe(koe1));
console.log("KeFy: " + tarkistaKoe(koe2));
console.log("Äi: " + tarkistaKoe(koe3));
console.log("Ru: " + tarkistaKoe(koe4));
console.log("En: " + tarkistaKoe(koe5));