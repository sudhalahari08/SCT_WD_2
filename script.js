let startTime = 0;
let elapsedTime = 0;
let interval;
let isRunning = false;
const display = document.getElementById('display');
const laps = document.getElementById('laps');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');
startBtn.onclick = () => {
  if (!isRunning) {
    startTime = Date.now() - elapsedTime;
    interval = setInterval(updateDisplay, 10);
    isRunning = true;

    startBtn.disabled = true;
    pauseBtn.disabled = false;
    lapBtn.disabled = false;
    resetBtn.disabled = false;
  }
};
pauseBtn.onclick = () => {
  if (isRunning) {
    clearInterval(interval);
    elapsedTime = Date.now() - startTime;
    isRunning = false;
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    lapBtn.disabled = true;
  }
};
resetBtn.onclick = () => {
  clearInterval(interval);
  startTime = 0;
  elapsedTime = 0;
  isRunning = false;
  display.textContent = "00:00:00.000";
  laps.innerHTML = "";
  startBtn.disabled = false;
  pauseBtn.disabled = true;
  lapBtn.disabled = true;
  resetBtn.disabled = true;
};
lapBtn.onclick = () => {
  if (isRunning) {
    const lapTime = formatTime(Date.now() - startTime);
    const li = document.createElement('li');
    li.textContent = `Lap ${laps.children.length + 1}: ${lapTime}`;
    laps.appendChild(li);
  }
};
function updateDisplay() {
  const time = Date.now() - startTime;
  display.textContent = formatTime(time);
}
function formatTime(ms) {
  const date = new Date(ms);
  const h = String(date.getUTCHours()).padStart(2, '0');
  const m = String(date.getUTCMinutes()).padStart(2, '0');
  const s = String(date.getUTCSeconds()).padStart(2, '0');
  const msStr = String(date.getUTCMilliseconds()).padStart(3, '0');
  return `${h}:${m}:${s}.${msStr}`;
}