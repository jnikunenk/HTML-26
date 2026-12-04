const kielet = ["HTML", "CSS", "JavaScript"];

const lista = document.getElementById("languages");

kielet.forEach(kieli => {
    const li = document.createElement("li");
    li.innerHTML = kieli;
    lista.append(li);
});