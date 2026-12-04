const tiedosto = "raportti.PDF";

const normal = tiedosto.toLowerCase();

if (normal.slice(-4) === ".pdf") {
    console.log("Päättyy pdf");
} else {
    console.log("Ei päätty pdf");
}

console.log(normal.slice(0, normal.length - 4));