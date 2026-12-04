const sana = 'autokoulu';

let vokaaliMaara = 0;

for (const c of sana) {
    switch (c) {
        case "a":
        case "e":
        case "i":
        case "o":
        case "u":
            vokaaliMaara += 1;
            break;
        default:
            break;
    }
}

console.log(vokaaliMaara);