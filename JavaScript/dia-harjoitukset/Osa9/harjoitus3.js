const tuote = {
    nimi: 'Näppäimistö',
    hinta: 79,
    saatavilla: false
};

function luoTuote(tuote) {
    const card = document.createElement("article");
    document.querySelector(".products").appendChild(card);

    const cardHeader = document.createElement("h2");
    cardHeader.textContent = tuote.nimi;
    card.appendChild(cardHeader);

    const cardText = document.createElement("p");
    cardText.textContent = `${tuote.hinta}€`;
    card.appendChild(cardText);

    if (!tuote.saatavilla) {
        card.classList.add("sold-out");
    }
}

luoTuote(tuote);