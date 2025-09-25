
const timeDisplay = document.getElementById('time');
const startBtn = document.getElementById('start');
const pauseBtn = document.getElementById('pause');
const resetBtn = document.getElementById('reset');

const pomodoroBtn = document.getElementById('pomodoro');
const shortBreakBtn = document.getElementById('shortBreak');
const longBreakBtn = document.getElementById('longBreak');
const loopBtn = document.getElementById('loop');

const pomodoroTime = 25 * 60; 
const shortBreakTime = 5 * 60;
const longBreakTime = 15 * 60;

let time = pomodoroTime;
let timerInterval = null;
let isRunning = false;

function updateDisplay() {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;
  timeDisplay.textContent = 
    `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function setMode(seconds) {
  clearInterval(timerInterval);
  timerInterval = null;
  isRunning = false;
  time = seconds;
  updateDisplay();
}

function startTimer() {
  if (!isRunning) {
    isRunning = true;
    timerInterval = setInterval(() => {
      if (time > 0) {
        time--;
        updateDisplay();
      } else {
        clearInterval(timerInterval);
        timerInterval = null;
        isRunning = false;
        alert("Time's up!");
      }
    }, 1000);
  }
}

function pauseTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  isRunning = false;
}

function resetTimer() {
  pauseTimer();
  time = pomodoroTime;
  updateDisplay();
}

pomodoroBtn.addEventListener('click', () => setMode(pomodoroTime));
shortBreakBtn.addEventListener('click', () => setMode(shortBreakTime));
longBreakBtn.addEventListener('click', () => setMode(longBreakTime));

startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);
updateDisplay();