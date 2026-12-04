const message = document.getElementById("message");
const progress = document.getElementById("progress");
const timerLength = 3000;
let messageTimer;
let progressInterval;

document.getElementById("show").addEventListener("click", () => {
    message.hidden = false;

    messageTimer = setTimeout(() => message.hidden = true, timerLength);

    progress.value = 0;
    progress.max = timerLength;
    progressInterval = setInterval(() => progress.value += 100, 100);

    console.log(messageTimer);
    console.log(progressInterval);
});

document.getElementById("close").addEventListener("click", () => {
    message.hidden = true;

    clearTimeout(messageTimer);

    clearInterval(progressInterval);
    progress.value = timerLength;
});