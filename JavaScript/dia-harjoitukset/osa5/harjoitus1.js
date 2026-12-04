let tuotteet = ["Maito", "Leipä", "Juusto", "Kinkku", "Kurkku"];

tuotteet.push("Tomaatti");

if (tuotteet.includes("Juusto")) {
    console.log("Juusto löytyi!");
}

console.table(tuotteet);

let tyhja = [];
console.log(tyhja.pop());