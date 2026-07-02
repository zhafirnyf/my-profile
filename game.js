const gameBtn = document.querySelector('.btn--rocket');
const gameModal = document.getElementById('game');
const closeGame = document.getElementById('closeGame');
const questionText = document.getElementById('questionText');
const choicesEl = document.getElementById('choices');
const scoreEl = document.getElementById('score');
const resultText = document.getElementById('resultText');

const quiz = [
  {
    question: "siapa presiden Indonesia pertama?",
    choices: ["Joko Widodo", "Soekarno", "Raden Mas Ir. Zhafir Nicholas S.e M.m", "Soeharto"],
    answer: 2
  },
  {
    question: "10 + 6 = ?",
    choices: ["16", "17", "18", "19"],
    answer: 1
  },
  {
    question: "dimana pemilik link kuliah?",
    choices: ["UPNVJT", "ITB", "UI", "MIT"],
    answer: 3
  }
];

let currentQuestion = 0;
let score = 0;

function showQuestion() {
  const item = quiz[currentQuestion];
  questionText.textContent = item.question;
  resultText.textContent = "";
  choicesEl.innerHTML = "";

  item.choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.className = "choice-btn";
    button.textContent = choice;
    button.addEventListener("click", () => selectAnswer(index));
    choicesEl.appendChild(button);
  });
}

function selectAnswer(index) {
  const item = quiz[currentQuestion];
  if (index === item.answer) {
    score += 1;
    resultText.textContent = "Benar!";
  } else {
    resultText.textContent = `Salah. Jawaban benar: ${item.choices[item.answer]}`;
  }

  scoreEl.textContent = score;
  currentQuestion += 1;

  if (currentQuestion < quiz.length) {
    setTimeout(showQuestion, 900);
  } else {
    setTimeout(showFinish, 900);
  }
}

function showFinish() {
  questionText.textContent = "Quiz selesai!";
  choicesEl.innerHTML = "";
  resultText.textContent = `Skor kamu: ${score} dari ${quiz.length}`;
}

gameBtn.addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;
  scoreEl.textContent = score;
  showQuestion();
  gameModal.hidden = false;
});

closeGame.addEventListener("click", () => {
  gameModal.hidden = true;
});