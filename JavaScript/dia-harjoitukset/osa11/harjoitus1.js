const form = document.getElementById("register");
const username = document.getElementById("username");
const password1 = document.getElementById("password-1");
const password2 = document.getElementById("password-2");
const terms = document.getElementById("terms");

username.setCustomValidity("Käyttäjänimi täytyy olla yli 4 merkkiä pitkä");
password1.setCustomValidity("Salasonejen täytyy olla samat");
password2.setCustomValidity("Salasonejen täytyy olla samat");
terms.setCustomValidity("Ehdot täytyy hyväksyä");

username.addEventListener("input", () => {
    username.setCustomValidity(username.value.length > 4 ? "" : "Käyttäjänimi täytyy olla yli 4 merkkiä pitkä");
});

function passwordValidity() {
    const valid = password1.value.length !== 0 && password2.value.length !== 0 && password1.value === password2.value;
    console.log(valid);

    password1.setCustomValidity(valid ? "" : "Salasonejen täytyy olla samat");
    password2.setCustomValidity(valid ? "" : "Salasonejen täytyy olla samat");
}

password1.addEventListener("input", passwordValidity);
password2.addEventListener("input", passwordValidity);

terms.addEventListener("input", () => {
    terms.setCustomValidity(terms.checked == true ? "" : "Ehdot täytyy hyväksyä");
});

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);

    console.log(Object.fromEntries(data));

    form.reset();
});