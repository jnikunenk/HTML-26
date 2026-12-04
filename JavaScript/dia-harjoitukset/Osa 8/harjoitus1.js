const nimi = "    Aino Virtanen    ";

const muotoiltu = nimi.trim().toLowerCase();

const osat = muotoiltu.split(" ");
const kayttajaTunnus = osat[0] + "." + osat[1];

console.log(muotoiltu.length);
console.log(muotoiltu[0]);
console.log(muotoiltu[muotoiltu.length - 1]);
console.log(kayttajaTunnus);