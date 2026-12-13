const questions = [
  { country: "Canada", answers: ["Ottawa", "Toronto", "Vancouver", "Montreal"], correct: "Ottawa" },
  { country: "Japan", answers: ["Kyoto", "Tokyo", "Osaka", "Sapporo"], correct: "Tokyo" },
  { country: "Brazil", answers: ["Rio de Janeiro", "São Paulo", "Brasília", "Salvador"], correct: "Brasília" },
  { country: "Kenya", answers: ["Nairobi", "Mombasa", "Kisumu", "Malindi"], correct: "Nairobi" },
  { country: "Australia", answers: ["Sydney", "Melbourne", "Canberra", "Perth"], correct: "Canberra" },
  { country: "Norway", answers: ["Bergen", "Trondheim", "Oslo", "Stavanger"], correct: "Oslo" },
  { country: "Egypt", answers: ["Alexandria", "Giza", "Cairo", "Luxor"], correct: "Cairo" },
  { country: "Mexico", answers: ["Cancún", "Mexico City", "Guadalajara", "Tijuana"], correct: "Mexico City" },
  { country: "Ghana", answers: ["Kumasi", "Accra", "Tamale", "Cape Coast"], correct: "Accra" },
  { country: "New Zealand", answers: ["Auckland", "Christchurch", "Queenstown", "Wellington"], correct: "Wellington" }
];

let current = 0;
let score = 0;
const country = document.querySelector("#country");
const answers = document.querySelector("#answers");
const feedback = document.querySelector("#feedback");
const nextButton = document.querySelector("#next-button");
const results = document.querySelector("#results");

function renderQuestion() {
  const question = questions[current];
  document.querySelector("#question-number").textContent = current + 1;
  document.querySelector("#score").textContent = score;
  document.querySelector("#progress-bar").style.width = `${((current + 1) / questions.length) * 100}%`;
  country.textContent = question.country;
  answers.innerHTML = "";
  feedback.textContent = "";
  feedback.className = "feedback";
  nextButton.hidden = true;
  question.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.className = "answer-button";
    button.textContent = answer;
    button.type = "button";
    button.addEventListener("click", () => chooseAnswer(button, answer, question.correct));
    answers.appendChild(button);
  });
}

function chooseAnswer(button, answer, correct) {
  document.querySelectorAll(".answer-button").forEach((item) => { item.disabled = true; if (item.textContent === correct) item.classList.add("correct"); });
  if (answer === correct) { score += 1; button.classList.add("correct"); feedback.textContent = "Correct! Great work."; feedback.classList.add("good"); }
  else { button.classList.add("wrong"); feedback.textContent = `Not quite — the answer is ${correct}.`; feedback.classList.add("bad"); }
  document.querySelector("#score").textContent = score;
  nextButton.hidden = false;
}

nextButton.addEventListener("click", () => { current += 1; if (current < questions.length) renderQuestion(); else finishGame(); });
document.querySelector("#restart-button").addEventListener("click", () => { current = 0; score = 0; results.hidden = true; document.querySelector("#quiz-area").hidden = false; renderQuestion(); });

function finishGame() { document.querySelector("#quiz-area").hidden = true; nextButton.hidden = true; results.hidden = false; document.querySelector("#final-score").textContent = score; }
renderQuestion();
