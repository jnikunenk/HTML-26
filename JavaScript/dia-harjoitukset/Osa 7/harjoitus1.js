const opiskelija = {
    nimi: "Aino",
    ika: 20,
    koulutusala: "Ohjelmistokehitys",
    aktiivinen: true,

    yhteystieto: {
        email: "aino@example.com",
    },

    esittele() {
        console.log(`${this.nimi} ${this.ika}v ${this.koulutusala} - Sähköposti: ${this?.yhteystieto?.email ?? "Ei tiedossa"}`);
    }
};

opiskelija.ika = 21;
opiskelija.pisteet = 82;

opiskelija.esittele();