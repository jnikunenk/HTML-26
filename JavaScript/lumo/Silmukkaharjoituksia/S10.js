for (let i = 1; i <= 100; i++) {
    if (i % 3 == 0 && i % 5 == 0) {
        console.log("viisitoista");
    } else if (i % 3 == 0) {
        console.log("kolme");
    } else if (i % 5 == 0) {
        console.log("viisi");
    }
}