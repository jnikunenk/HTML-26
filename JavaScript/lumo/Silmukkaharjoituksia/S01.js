let alkulaina = 5000;
let laina = alkulaina;
let pituus = 2;
let korkoProsentti = 2;

for (let i = 0; i < pituus; i++) {
    laina *= 1 + korkoProsentti / 100;
}

console.log(`lainaat ${alkulaina}€ ${pituus} vuodeksi ${korkoProsentti}% korolla ja maksat taikaisi ${laina}€`);