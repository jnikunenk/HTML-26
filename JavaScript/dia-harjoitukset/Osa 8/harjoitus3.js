const data = " HTML, CSS , JavaScript, React ";

const teknologiat = data.split(",").map(s => s.trim());

console.table(teknologiat);
console.log(data.split(",").map(s => s.trim()).filter(s => s !== "React").join(" | "));