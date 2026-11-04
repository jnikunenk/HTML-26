const sana = "Hevonen";

let vaarinpainSana = "";

for (let i = 0; i <= sana.length - 1; i++) {
    vaarinpainSana += sana[sana.length - 1 - i];
}

console.log("Sana " + sana + " on väärinpäin " + vaarinpainSana);