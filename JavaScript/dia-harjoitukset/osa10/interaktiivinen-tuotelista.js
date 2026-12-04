const showCreateProductFormButton = document.getElementById("show-create-product");
const createProductForm = document.getElementById("create-product");

const productList = document.getElementById("products");
const productFilter = document.getElementById("product-filter");

const status = document.getElementById("status");
const statusMessage = document.getElementById("status-message");
const statusHideButton = document.getElementById("status-hide");
const statusAutoHideTime = 4;
let statusAutoHideTimer;

function showStatus(message) {
    status.hidden = false;
    statusMessage.textContent = message;
}

function hideStatus() {
    status.hidden = true;
    statusMessage.textContent = "";
}

let products = [
    { name: "Hiiri", price: "20" },
    { name: "Näppäimistö", price: "80" },
];

function updateProducts() {
    productList.innerHTML = "";

    for (const product of products) {
        const item = document.createElement("li");
        item.textContent = `${product.name} ${product.price}€`;
        item.dataset.name = product.name;
        productList.appendChild(item);

        const favoriteButton = document.createElement("button");
        item.appendChild(favoriteButton);
        favoriteButton.textContent = "Suosikki";
        favoriteButton.addEventListener("click", () => event.target.parentElement.classList.toggle("favorite"));
    }
}

updateProducts();

showCreateProductFormButton.addEventListener("click", (event) => {
    showCreateProductFormButton.setAttribute("hidden", "");
    createProductForm.removeAttribute("hidden");
});

createProductForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(createProductForm);

    const name = formData.get("name");

    products.push({ name, price: formData.get("price") });
    showStatus("Luotiin tuote " + name);
    clearTimeout(statusAutoHideTimer);
    setTimeout(hideStatus, statusAutoHideTime * 1000)
    updateProducts();
});

createProductForm.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        createProductForm.reset();
    }
});

productFilter.addEventListener("input", () => {
    for (const item of productList.children) {
        if (productFilter.value.length !== 0) {
            item.hidden = !item.dataset.name.toLowerCase().match(productFilter.value.toLowerCase());
        } else {
            item.hidden = false;
        }
    }
})

statusHideButton.addEventListener("click", hideStatus);