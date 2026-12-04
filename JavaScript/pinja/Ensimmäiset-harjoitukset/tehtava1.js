const form = document.getElementById("sort-numbers");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);

    const numbers = [
        data.get("number-1"),
        data.get("number-2"),
        data.get("number-3"),
    ];

    document.getElementById("result").textContent = numbers.sort((a, b) => a - b).join(", ");
});