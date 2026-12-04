const kurssit = [
    { nimi: "HTML", taso: "aloittelija", aktiivinen: true },
    { nimi: "CSS", taso: "aloittelija", aktiivinen: true },
    { nimi: "JavaScript", taso: "aloittelija", aktiivinen: true },
    { nimi: "C", taso: "aloittelija", aktiivinen: false },
    { nimi: "C++", taso: "aloittelija", aktiivinen: false },
];

function luoKurssiKortti(kurssi) {
    const kortti = document.createElement("article");
    document.getElementById("kurssit").appendChild(kortti);

    kortti.dataset.courseId = kurssi.nimi;
    console.log(kortti.dataset.courseId);

    const header = document.createElement("h2");
    header.textContent = kurssi.nimi;
    kortti.appendChild(header);

    const content = document.createElement("p");
    content.textContent = kurssi.taso;
    kortti.appendChild(content);

    if (!kurssi.aktiivinen) {
        kortti.classList.add("ei-aktiivinen");
    }
}

kurssit.forEach(kurssi => luoKurssiKortti(kurssi));