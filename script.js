let hours = 0;
let minutes = 0;
let seconds = 0;
let timer;
let running = false;

const timeDisplay = document.getElementById('time');
const startPauseBtn = document.getElementById('startPauseBtn');
const lapBtn = document.getElementById('lapBtn');
const resetBtn = document.getElementById('resetBtn');
const laps = document.getElementById('laps');

// Function to update the time display
function updateTime() {
  seconds++;
  if (seconds === 60) {
    seconds = 0;
    minutes++;
  }
  if (minutes === 60) {
    minutes = 0;
    hours++;
  }
  timeDisplay.textContent = 
    `${hours.toString().padStart(2,'0')}:` +
    `${minutes.toString().padStart(2,'0')}:` +
    `${seconds.toString().padStart(2,'0')}`;
}

// Start or Pause the stopwatch
startPauseBtn.addEventListener('click', function() {
  if (!running) {
    timer = setInterval(updateTime, 1000);
    running = true;
    startPauseBtn.textContent = 'Pause';
  } else {
    clearInterval(timer);
    running = false;
    startPauseBtn.textContent = 'Start';
  }
});

// Record a lap
lapBtn.addEventListener('click', function() {
  if (running) {
    const li = document.createElement('li');
    li.textContent = timeDisplay.textContent;
    laps.appendChild(li);
  }
});

// Reset stopwatch
resetBtn.addEventListener('click', function() {
  clearInterval(timer);
  running = false;
  hours = 0;
  minutes = 0;
  seconds = 0;
  timeDisplay.textContent = '00:00:00';
  laps.innerHTML = '';
  startPauseBtn.textContent = 'Start';
});
