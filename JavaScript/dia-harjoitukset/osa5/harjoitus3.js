let nimet = ["Sara", "Aino", "Mika"];

nimet.push("Oskari");

console.log(nimet.includes("Aino") ? "Aino löytyi" : "Aino ei löytynyt");
console.log("Leevin index " + nimet.indexOf("Leevi"));

let kopio = [...nimet];

kopio.sort();

console.table(nimet);
console.table(kopio);

let tuloste = "";

tuloste += nimet.join() + ",";
tuloste += kopio.join();

console.log(tuloste);