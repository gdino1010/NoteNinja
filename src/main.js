import { playSound, setSoundEnabled } from "./sounds.js";
const $ = (id) => document.getElementById(id);
const NS = "http://www.w3.org/2000/svg";
const paths = {
  treble:
    "M314 801Q300 854 291.0 906.0Q282 958 282 1012Q282 1059 288.5 1100.5Q295 1142 307 1177Q320 1217 341.0 1252.5Q362 1288 385.5 1311.0Q409 1334 427 1334Q451 1334 493 1249Q514 1206 524.0 1156.0Q534 1106 534 1049Q534 978 515.0 907.5Q496 837 459.5 775.0Q423 713 372 666L407 498Q422 500 432.0 501.0Q442 502 447 502Q508 502 556.0 467.5Q604 433 632.5 377.0Q661 321 661 254Q661 177 621.5 115.5Q582 54 503 25Q508 8 532 -117Q538 -147 541.0 -164.5Q544 -182 545.0 -195.0Q546 -208 546 -225Q546 -275 521.5 -314.5Q497 -354 455.5 -376.0Q414 -398 363 -398Q311 -398 271.0 -378.5Q231 -359 208.0 -324.5Q185 -290 185 -245Q185 -197 211.5 -165.0Q238 -133 287 -133Q329 -133 355.5 -163.5Q382 -194 382 -236Q382 -272 357.0 -299.0Q332 -326 292 -326H282Q308 -365 364 -365Q433 -365 472.0 -320.0Q511 -275 511 -205Q511 -188 507.0 -159.5Q503 -131 493 -91Q483 -51 477.5 -25.0Q472 1 470 12Q436 2 390 2Q304 2 222 52Q142 102 96.0 184.0Q50 266 50 361Q50 451 91 530Q132 609 192.5 675.0Q253 741 314 801ZM341 826Q364 838 390.0 870.5Q416 903 440.0 945.0Q464 987 479.0 1029.5Q494 1072 494 1106Q494 1142 483.0 1163.0Q472 1184 445 1184Q421 1184 398.5 1162.0Q376 1140 358.5 1103.5Q341 1067 331.0 1022.0Q321 977 321 930Q321 898 327.5 872.0Q334 846 341 826ZM398 379Q371 373 347.0 353.5Q323 334 308.5 306.5Q294 279 294 248Q294 223 307.0 196.5Q320 170 339 154Q352 142 365 136Q380 129 380 123Q380 120 370 117Q332 126 301.5 151.0Q271 176 253.5 211.5Q236 247 236 287Q236 330 253.5 370.0Q271 410 302.5 442.0Q334 474 374 490L345 641Q229 547 174.5 456.5Q120 366 120 277Q120 212 154.0 156.0Q188 100 247.0 65.5Q306 31 380 31Q400 31 420.5 35.0Q441 39 464 45ZM495 55Q593 97 593 227Q593 270 571.0 305.5Q549 341 512.0 362.0Q475 383 429 383Z",
  bass: "M50 123Q216 231 288 301Q336 348 373.0 408.5Q410 469 431.5 536.0Q453 603 453 669Q453 728 435.0 773.5Q417 819 383.0 845.0Q349 871 302 871Q284 871 264.5 867.0Q245 863 224 855Q181 839 158.0 813.5Q135 788 135 765Q135 756 143.0 752.0Q151 748 158 748Q168 748 183 752Q190 754 196.5 755.0Q203 756 210 756Q248 756 272.0 733.5Q296 711 296 674Q296 638 266.0 612.0Q236 586 195 586Q146 586 111.0 617.0Q76 648 76 697Q76 756 109.0 802.0Q142 848 198.5 874.0Q255 900 324 900Q400 900 460.0 867.0Q520 834 555.5 776.5Q591 719 591 646Q591 551 538 464Q511 419 476.5 379.0Q442 339 389.0 297.5Q336 256 256.0 208.0Q176 160 57 101ZM687 809Q710 809 726.0 793.0Q742 777 742 754Q742 731 726.0 715.5Q710 700 687 700Q664 700 648.0 715.5Q632 731 632 754Q632 777 648.0 793.0Q664 809 687 809ZM687 589Q710 589 726.0 573.0Q742 557 742 534Q742 511 726.0 495.5Q710 480 687 480Q664 480 648.0 495.5Q632 511 632 534Q632 557 648.0 573.0Q664 589 687 589Z",
};
const wrongAnswerPenaltyMs = 5000;
const letters = ["C", "D", "E", "F", "G", "A", "B"];
const bounds = { staff: [0, 8], one: [-3, 11], two: [-5, 13] };
const state = {
  mode: "practice",
  running: false,
  finished: false,
  target: 50,
  start: 0,
  elapsed: 0,
  clock: null,
  clef: "treble",
  position: 0,
  letter: "E",
  octave: 4,
  graded: false,
  correct: 0,
  attempted: 0,
  streak: 0,
};
function svg(tag, attrs, parent) {
  const el = document.createElementNS(NS, tag);
  for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
  parent.appendChild(el);
  return el;
}
const bottom = 148,
  step = 10,
  x = 245;
function yFor(pos) {
  return bottom - pos * step;
}
for (let p = 0; p <= 8; p += 2)
  svg("line", { x1: 42, x2: 398, y1: yFor(p), y2: yFor(p) }, $("lines"));
function pitch(clef, pos) {
  const n = (clef === "treble" ? 30 : 18) + pos;
  return { letter: letters[((n % 7) + 7) % 7], octave: Math.floor(n / 7) };
}
function draw() {
  const c = $("clefGlyph"),
    g = $("noteGlyph");
  c.replaceChildren();
  g.replaceChildren();
  svg(
    "path",
    {
      d: paths[state.clef],
      transform:
        state.clef === "treble"
          ? "translate(51 149) scale(.082 -.082)"
          : "translate(51 146) scale(.09 -.09)",
    },
    c,
  );
  const y = yFor(state.position);
  for (let p = -2; p >= state.position; p -= 2)
    svg(
      "line",
      { x1: x - 20, x2: x + 20, y1: yFor(p), y2: yFor(p), "stroke-width": 1.6 },
      g,
    );
  for (let p = 10; p <= state.position; p += 2)
    svg(
      "line",
      { x1: x - 20, x2: x + 20, y1: yFor(p), y2: yFor(p), "stroke-width": 1.6 },
      g,
    );
  const down = state.position >= 4;
  svg(
    "ellipse",
    {
      cx: x,
      cy: y,
      rx: 11.7,
      ry: 7.4,
      transform: `rotate(-18 ${x} ${y})`,
      stroke: "none",
    },
    g,
  );
  const sx = x + (down ? -10.5 : 10.5);
  svg(
    "line",
    { x1: sx, x2: sx, y1: y, y2: y + (down ? 57 : -57), "stroke-width": 1.8 },
    g,
  );
  $("clefLabel").textContent =
    state.clef === "treble" ? "Treble clef" : "Bass clef";
  $("staff").setAttribute(
    "aria-label",
    `${$("clefLabel").textContent} staff with one note`,
  );
}
function updateStats() {
  $("correct").textContent = state.correct;
  $("attempted").textContent = state.attempted;
  $("accuracy").textContent = state.attempted
    ? Math.round((100 * state.correct) / state.attempted) + "%"
    : "--";
  $("streak").textContent = state.streak;
}
function feedback(message, kind = "neutral") {
  $("feedback").textContent = message;
  $("feedback").className = "feedback " + kind;
}
function focusAnswer() {
  const answer = $("answer");
  if (document.activeElement !== answer) answer.focus({ preventScroll: true });
}
function next(focus = true, preserveFeedback = false) {
  const mode = $("clef").value;
  const [lo, hi] = bounds[$("range").value];
  const choices = [];
  for (const c of mode === "mixed" ? ["treble", "bass"] : [mode])
    for (let p = lo; p <= hi; p++)
      if (c !== state.clef || p !== state.position) choices.push([c, p]);
  [state.clef, state.position] =
    choices[Math.floor(Math.random() * choices.length)];
  Object.assign(state, pitch(state.clef, state.position));
  state.graded = false;
  draw();
  $("answer").value = "";
  $("answer").readOnly = false;
  $("submit").textContent = state.running ? "Submit" : "Check note";
  $("skip").disabled = false;
  if (!state.running && !preserveFeedback) feedback("");
  if (focus) focusAnswer();
}
function grade(skipped = false) {
  if (state.graded) return;
  const answer = $("answer").value.trim().toUpperCase();
  if (!skipped && !/^[A-G]$/.test(answer)) {
    feedback("Enter one letter from A to G.");
    focusAnswer();
    return;
  }
  state.graded = true;
  state.attempted++;
  const right = !skipped && answer === state.letter;
  if (right) {
    state.correct++;
    state.streak++;
    feedback(
      `Correct! ${state.letter} (${state.letter}${state.octave}).`,
      "good",
    );
  } else {
    state.streak = 0;
    feedback(
      `${skipped ? "Skipped." : "Not quite."} The note is ${state.letter} (${state.letter}${state.octave}).${state.running ? " +5 seconds." : ""}`,
      "bad",
    );
  }
  playSound(right ? "correct" : "wrong");
  updateStats();
  if (state.running) {
    updateTimer();
    if (state.attempted >= state.target) {
      finishTest();
      return;
    }
    next();
    return;
  }
  next(true, true);
}
const storageKey = "sheetMusicPractice.records.v2",
  themeKey = "sheetMusicPractice.theme.v1",
  soundKey = "sheetMusicPractice.sound.v1";
let storageOK = true;
function readStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch (e) {
    storageOK = false;
    return null;
  }
}
function writeStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (e) {
    storageOK = false;
  }
}
let records = {};
let soundEnabled = readStorage(soundKey) !== "off";
function updateSound() {
  setSoundEnabled(soundEnabled);
  $("soundIcon").setAttribute(
    "href",
    soundEnabled ? "#icon-sound" : "#icon-muted",
  );
  $("soundLabel").textContent = soundEnabled ? "Sound on" : "Sound off";
  $("sound").setAttribute("aria-pressed", String(soundEnabled));
}
updateSound();
$("sound").addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  updateSound();
  writeStorage(soundKey, soundEnabled ? "on" : "off");
  if (soundEnabled) playSound("correct");
});
try {
  const savedRecords = readStorage(storageKey);
  records = JSON.parse(savedRecords || readStorage("sheetMusicPractice.records.v1") || "{}") || {};
  if (!savedRecords) {
    for (const data of Object.values(records)) {
      data.top = (data.top || []).map((record) => ({
        ...record,
        ms: record.ms + (record.total - record.correct) * wrongAnswerPenaltyMs,
      })).sort((a, b) => a.ms - b.ms || b.correct - a.correct);
    }
    writeStorage(storageKey, JSON.stringify(records));
  }
} catch (e) {
  records = {};
}
function theme(dark) {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  $("themeIcon").setAttribute("href", dark ? "#icon-sun" : "#icon-moon");
  $("themeLabel").textContent = dark ? "Light mode" : "Dark mode";
  $("theme").setAttribute("aria-pressed", String(dark));
}
const savedTheme = readStorage(themeKey);
theme(
  savedTheme
    ? savedTheme === "dark"
    : matchMedia("(prefers-color-scheme: dark)").matches,
);
$("theme").addEventListener("click", () => {
  const dark = document.documentElement.dataset.theme !== "dark";
  theme(dark);
  writeStorage(themeKey, dark ? "dark" : "light");
});
function timeText(ms) {
  const cs = Math.floor(Math.max(0, ms) / 10);
  return (
    Math.floor(cs / 6000) +
    ":" +
    String(Math.floor(cs / 100) % 60).padStart(2, "0") +
    "." +
    String(cs % 100).padStart(2, "0")
  );
}
function resetStats() {
  state.correct = state.attempted = state.streak = 0;
  state.graded = false;
  updateStats();
}
function category() {
  return [$("clef").value, $("range").value, $("testCount").value].join("|");
}
function selectedText(id) {
  const el = $(id);
  return el.options[el.selectedIndex].textContent;
}
function renderRecords() {
  const data = records[category()] || { top: [], perfect: null };
  const top = Array.isArray(data.top) ? data.top : [];
  $("recordCategory").textContent = [
    selectedText("clef"),
    selectedText("range"),
    selectedText("testCount"),
  ].join(" · ");
  $("bestAny").textContent = top.length ? timeText(top[0].ms) : "--";
  $("bestAnyAccuracy").textContent = top.length
    ? `${Math.round((100 * top[0].correct) / top[0].total)}% accuracy`
    : "";
  $("bestPerfect").textContent = data.perfect
    ? timeText(data.perfect.ms)
    : "--";
  const tbody = $("recordRows");
  tbody.replaceChildren();
  if (!top.length) {
    const row = tbody.insertRow();
    const cell = row.insertCell();
    cell.colSpan = 4;
    cell.textContent = "No completed tests yet.";
    cell.style.textAlign = "left";
  }
  top.forEach((r, i) => {
    const row = tbody.insertRow();
    [
      String(i + 1),
      timeText(r.ms),
      `${r.correct}/${r.total} (${Math.round((100 * r.correct) / r.total)}%)`,
      new Date(r.date).toLocaleDateString(),
    ].forEach((t) => {
      row.insertCell().textContent = t;
    });
  });
  $("recordNote").textContent = storageOK
    ? "Top 5 completed times including 5 seconds per wrong or skipped answer. Records are saved locally in this browser."
    : "Browser storage is unavailable. Records are kept only until this page closes.";
}
function updateTimer() {
  if (state.running)
    state.elapsed = performance.now() - state.start +
      (state.attempted - state.correct) * wrongAnswerPenaltyMs;
  $("timer").textContent = timeText(state.elapsed);
  $("testProgress").textContent = `${state.attempted} / ${state.target}`;
  $("progressFill").style.width = `${(100 * state.attempted) / state.target}%`;
  $("progressBar").setAttribute("aria-valuemax", state.target);
  $("progressBar").setAttribute("aria-valuenow", state.attempted);
}
function stopClock() {
  clearInterval(state.clock);
  state.clock = null;
  state.running = false;
}
function layout() {
  const test = state.mode === "test",
    run = state.running,
    done = state.finished;
  $("practiceMode").setAttribute("aria-pressed", String(!test));
  $("testMode").setAttribute("aria-pressed", String(test));
  $("practiceMode").disabled = run;
  $("clef").disabled = run;
  $("range").disabled = run;
  $("testCount").disabled = run;
  $("testSetup").hidden = !test || run;
  $("startTest").textContent = done ? "Start another test" : "Start test";
  $("testStatus").hidden = !test || (!run && !done);
  $("stats").hidden = test && !run && !done;
  $("exercise").hidden = test && !run;
  $("tools").hidden = test && !run;
  $("sessionPanel").hidden = test && !run && !done;
  $("testMessage").hidden = !test || !done;
  $("bestPanel").hidden = !test;
  $("reference").hidden = run;
  $("reset").textContent = run ? "Cancel test" : "Reset score";
  $("instructions").textContent = run
    ? "Type A–G and press Enter. Each answer advances automatically. Wrong or skipped answers add 5 seconds."
    : "Type A–G, then press Enter.";
  if (test) renderRecords();
}
function ready() {
  state.finished = false;
  state.elapsed = 0;
  resetStats();
  $("resultTitle").textContent = "";
  $("resultText").textContent = "";
  layout();
}
function setMode(mode) {
  if (state.running || state.mode === mode) return;
  state.mode = mode;
  ready();
  if (mode === "practice") next();
}
function startTest() {
  if (state.running || state.mode !== "test") return;
  resetStats();
  state.target = Number($("testCount").value);
  state.finished = false;
  state.elapsed = 0;
  state.running = true;
  layout();
  next(false);
  feedback("");
  state.start = performance.now();
  updateTimer();
  state.clock = setInterval(updateTimer, 30);
  playSound("start");
  $("answer").focus();
}
function finishTest() {
  updateTimer();
  stopClock();
  state.finished = true;
  playSound("finish", 0.18);
  const r = {
    ms: Math.round(state.elapsed),
    correct: state.correct,
    total: state.target,
    date: new Date().toISOString(),
  };
  const key = category(),
    data = records[key] || { top: [], perfect: null };
  const newBest = !data.top.length || r.ms < data.top[0].ms;
  const newPerfect =
    r.correct === r.total && (!data.perfect || r.ms < data.perfect.ms);
  data.top = [...data.top, r]
    .sort((a, b) => a.ms - b.ms || b.correct - a.correct)
    .slice(0, 5);
  if (newPerfect) data.perfect = r;
  records[key] = data;
  writeStorage(storageKey, JSON.stringify(records));
  $("resultTitle").textContent = newPerfect
    ? "New perfect personal best!"
    : newBest
      ? "New fastest time!"
      : "Test complete";
  $("resultText").textContent =
    `${timeText(r.ms)} · ${r.correct} of ${r.total} correct · ${Math.round((100 * r.correct) / r.total)}% accuracy. Includes ${((state.attempted - state.correct) * wrongAnswerPenaltyMs) / 1000}s in penalties.`;
  layout();
  $("startTest").focus();
}
$("practiceMode").addEventListener("click", () => setMode("practice"));
$("testMode").addEventListener("click", () => setMode("test"));
$("startTest").addEventListener("click", startTest);
$("answerForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (state.mode === "test" && !state.running) return;
  grade();
});
$("skip").addEventListener("click", () => grade(true));
$("reset").addEventListener("click", () => {
  if (state.running) {
    if (!confirm("Cancel this test? This attempt will not be saved.")) return;
    stopClock();
    ready();
    return;
  }
  resetStats();
  next();
});
for (const id of ["clef", "range", "testCount"])
  $(id).addEventListener("change", () => {
    if (state.mode === "practice") next();
    else if (!state.running) ready();
  });
$("answer").addEventListener("input", () => {
  const answer = $("answer")
    .value.toUpperCase()
    .replace(/[^A-G]/g, "");
  $("answer").value = answer;
});
next(false);
updateStats();
layout();
