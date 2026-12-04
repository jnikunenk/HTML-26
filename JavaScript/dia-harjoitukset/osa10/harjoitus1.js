let count = 0;

const minusButton = document.getElementById("minus");
const plusButton = document.getElementById("plus");
const counter = document.getElementById("count");

function updateCounter() {
    if (count === 0) {
        minusButton.setAttribute("disabled", "");
    } else {
        minusButton.removeAttribute("disabled");
    }
    
    counter.textContent = count;
}

updateCounter();

minusButton.addEventListener("click", () => {
    count--;
    updateCounter();
});

plusButton.addEventListener("click", () => {
    count++;
    updateCounter();
});