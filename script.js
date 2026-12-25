const statusText = document.getElementById("status");

function greet() {
    if (statusText) {
        statusText.textContent = "Hello boss! CIPHER is online.";
    }
}

function getTime() {
    const now = new Date();
    return now.toLocaleTimeString();
}

function showTime() {
    const timeElement = document.getElementById("time");

    if (timeElement) {
        timeElement.textContent = getTime();
    }
}

function startCipher() {
    greet();
    showTime();

    setInterval(showTime, 1000);
}

document.addEventListener("DOMContentLoaded", startCipher);
