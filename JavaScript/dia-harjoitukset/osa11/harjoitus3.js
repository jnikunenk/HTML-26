const form = document.getElementById("palaute");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);

    console.log(Object.fromEntries(data));

    form.reset();
});