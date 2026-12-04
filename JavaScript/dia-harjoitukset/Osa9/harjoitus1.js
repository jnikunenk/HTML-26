document.getElementById("title").textContent = "DOM toimii!";

for (const status of document.getElementsByClassName("status")) {
    status.textContent = "Valmis";
    status.classList.add("success");
}