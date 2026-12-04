let kirjautunut = true;
let admin = false;
let opettaja = true;

if (kirjautunut) {
    if (admin || opettaja) {
        console.log("muokkaus sallittu");
    } else {
        console.log("ei muokkausoikeutta");
    }
} else {
    console.log("kirjaudu sisään");
}