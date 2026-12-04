document.getElementById("name").addEventListener("input", () =>
    document.getElementById("preview").textContent = event.target.value === "" ? "vieras" : event.target.value.substring(0, 30) + " (" + event.target.value.length + ")"
)