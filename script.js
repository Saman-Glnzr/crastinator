const screen1 = document.getElementById("screen1");
const screen2 = document.getElementById("screen2");
const screen3 = document.getElementById("screen3");

const timerEl = document.getElementById("timer");
const durationInput = document.getElementById("duration");
const programList = document.getElementById("programList");

let interval;
let iconMode = false;

/* TOGGLE PROGRAM */
function toggleProgram(el) {
  el.classList.toggle("active");
}

/* TOGGLE MODE */
function toggleMode() {
  iconMode = !iconMode;

  if (iconMode) {
    programList.classList.add("icon-mode");
  } else {
    programList.classList.remove("icon-mode");
  }
}

/* START SESSION */
function startSession() {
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
}

/* RESET */
function reset() {
  show(screen1);
}

/* SCREEN SWITCH */
function show(screen) {
  [screen1, screen2, screen3].forEach((s) => s.classList.remove("active"));
  screen.classList.add("active");
}
