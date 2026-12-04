const asetukset = {
    id: 1,
    teema: "dark",
    kieli: "fi"
};

const { teema, kieli } = asetukset;
const fonttikoko = asetukset?.fonttikoko ?? 16;

const { id, ...rest } = asetukset;

console.log(id);
console.log(rest);

function foo({ teema, kieli }) {
    console.log("Teema: " + teema + " Kieli: " + kieli);
}

foo(asetukset);