function palidromi(sana) {
    let onkoPalidromi = true;

    // TODO: voisi testata vain puolet sanasta
    for (let i = 0; i < sana.length; i++) {
        if (sana[i] != sana[sana.length - 1 - i]) {
            onkoPalidromi = false;
            break;
        }
    }

    if (onkoPalidromi) {
        console.log("Sana " + sana + " on palidromi");
    } else {
        console.log("Sana " + sana + " ei ole palidromi");
    }
}

palidromi("aaroporaa");
palidromi("mattokauppias");
palidromi("saippuakauppias");