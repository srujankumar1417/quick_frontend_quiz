// portal.js — ONLY Math.random() used for random question picking

const PICK = 15;

let bank = [];      // all questions from questions.json
let selected = [];  // randomly chosen questions
let index = 0;
let answers = {};
let student = "";

// Load JSON
fetch("questions.json")
  .then(r => r.json())
  .then(data => bank = data)
  .catch(() => alert("Cannot load questions.json"));

// Function to pick 15 random questions using ONLY Math.random()
function pickRandomQuestions() {
  selected = [];
  let used = [];   // to avoid repeating same question index

  while (selected.length < PICK && selected.length < bank.length) {
    let r = Math.floor(Math.random() * bank.length); // ONLY MATH FUNCTION

    if (!used.includes(r)) {
      used.push(r);
      selected.push(bank[r]);
    }
  }
}

// DOM elements
const reg = document.getElementById("reg");
const quiz = document.getElementById("quiz");
const result = document.getElementById("result");

const nameIn = document.getElementById("name");
const studentEl = document.getElementById("student");
const qnum = document.getElementById("qnum");
const total = document.getElementById("total");
const qtext = document.getElementById("qtext");
const opts = document.getElementById("opts");

// Start
document.getElementById("start").onclick = () => {
  student = nameIn.value.trim();
  if (!student) return alert("Enter your name");

  if (bank.length === 0) return alert("No questions found");

  pickRandomQuestions();     // ⭐ ONLY Math.random used here ⭐
  answers = {};
  index = 0;

  studentEl.textContent = student;
  total.textContent = selected.length;

  reg.style.display = "none";
  quiz.style.display = "block";
  result.style.display = "none";

  renderQuestion();
};

// Show question
function renderQuestion() {
  const q = selected[index];

  qnum.textContent = index + 1;
  qtext.textContent = q.question;

  opts.innerHTML = "";

  q.options.forEach((op, i) => {
    const div = document.createElement("div");
    div.className = "form-check p-2 border rounded mb-2 opt";

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.className = "form-check-input";
    radio.name = "opt";
    radio.id = "o" + i;
    if (answers[q.id] === i) radio.checked = true;

    radio.onchange = () => { answers[q.id] = i; };

    const label = document.createElement("label");
    label.className = "form-check-label ms-2";
    label.textContent = op;

    div.onclick = () => { radio.checked = true; answers[q.id] = i; };

    div.append(radio);
    div.append(label);
    opts.append(div);
  });

  document.getElementById("prev").disabled = index === 0;
  document.getElementById("next").disabled = index === selected.length - 1;
}

document.getElementById("prev").onclick = () => {
  if (index > 0) index--;
  renderQuestion();
};

document.getElementById("next").onclick = () => {
  if (index < selected.length - 1) index++;
  renderQuestion();
};

document.getElementById("submit").onclick = () => {
  let correct = 0;

  selected.forEach(q => {
    if (answers[q.id] === q.answer) correct++;
  });

  quiz.style.display = "none";
  result.style.display = "block";

  document.getElementById("score").textContent =
    `Score: ${correct} / ${selected.length}`;
};

document.getElementById("home").onclick = () => {
  nameIn.value = "";
  reg.style.display = "block";
  quiz.style.display = "none";
  result.style.display = "none";
};
