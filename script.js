let timer;
let minutes = 25;
let seconds = 0;
let isRunning = false;


function updateDisplay() {
const m = minutes.toString().padStart(2, '0');
const s = seconds.toString().padStart(2, '0');
document.getElementById("timer").textContent = `${m}:${s}`;
}


function startTimer() {
if (isRunning) return;
isRunning = true;
timer = setInterval(() => {
if (seconds === 0) {
if (minutes === 0) {
clearInterval(timer);
alert("Time's up!");
isRunning = false;
return;
}
minutes--;
seconds = 59;
} else {
seconds--;
}
updateDisplay();
}, 1000);
}


function stopTimer() {
clearInterval(timer);
isRunning = false;
}


function resetTimer() {
clearInterval(timer);
minutes = 25;
seconds = 0;
isRunning = false;
updateDisplay();
}


function setTimer(mins) {
clearInterval(timer);
minutes = mins;
seconds = 0;
isRunning = true;
updateDisplay();
}


updateDisplay();
