const screen1 = document.getElementById("screen1");
const screen2 = document.getElementById("screen2");
const screen3 = document.getElementById("screen3");

const startBtn = document.getElementById("startBtn");
const durationInput = document.getElementById("durationInput");
const timerEl = document.getElementById("timer");

let interval;

// START
startBtn.addEventListener("click", () => {
  const duration = durationInput.value;

  if (!duration) {
    alert("Fyll i tid");
    return;
  }

  show(screen2);

  let time = duration * 60;

  interval = setInterval(() => {
    time--;

    const m = Math.floor(time / 60);
    const s = time % 60;

    timerEl.textContent = `${m}:${s < 10 ? "0" : ""}${s}`;

    if (time <= 0) {
      clearInterval(interval);
      show(screen3);
    }
  }, 1000);
});

// MODE SWITCH
function setMode(mode) {
  const list = document.getElementById("programList");

  if (mode === "icons") {
    list.classList.add("icons-mode");
  } else {
    list.classList.remove("icons-mode");
  }
}

// RESET
function reset() {
  show(screen1);
}

// SWITCH SCREEN
function show(screen) {
  [screen1, screen2, screen3].forEach((s) => {
    s.classList.remove("active");
  });
  screen.classList.add("active");
}
