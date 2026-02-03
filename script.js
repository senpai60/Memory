const boxes = document.querySelectorAll(".box");
const gameContainer = document.querySelector(".game-container");
const scoreNum = document.getElementById("score-num");
const scoreDisplay = document.querySelector(".score");
const highScoreNum = document.getElementById("high-score-num");
const highScoreDisplay = document.querySelector(".high-score");
const startBtn = document.querySelector(".start-btn");

let score = 0;
let activeBoxes = [];
let userClickedBoxes = [];
let isGameRunning = false;
let highScore = localStorage.getItem("highScore") || 0;

const getRandomNum = () => Math.floor(Math.random() * boxes.length);

const SoundLibrary = () => {
  return {
    playBackgroundMusic() {
      const audio = new Audio("./sounds/bg.mp3");
      audio.play();
      audio.loop = true;
      audio.volume = 0.1;
    },
    correctClick() {
      const audio = new Audio("./sounds/tap.mp3");
      audio.play();
    },

    playNext() {
      const audio = new Audio("./sounds/next.mp3");
      audio.play();
    },
    gameOver() {
      const audio = new Audio("./sounds/gameOver.mp3");
      audio.play();
    },
  };
};

const sounds = SoundLibrary();

function updateHighScore() {
  if (score > highScore) {
    highScore = score;
    localStorage.setItem("highScore", highScore);
    highScoreNum.textContent = highScore;
  }
}

function generateActiveBoxes() {
  activeBoxes = [];
  while (activeBoxes.length < 4) {
    const box = boxes[getRandomNum()];
    if (!activeBoxes.includes(box)) activeBoxes.push(box);
  }
}

function showActiveBoxes() {
  activeBoxes.forEach((box) => box.classList.add("active"));
  setTimeout(() => {
    activeBoxes.forEach((box) => box.classList.remove("active"));
  }, 1000);
}

function nextRound() {
  generateActiveBoxes();
  showActiveBoxes();
  userClickedBoxes = [];
  updateHighScore();
}

gameContainer.addEventListener("click", (e) => {
  if (!isGameRunning) return;
  if (!e.target.classList.contains("box")) return;

  const id = e.target.id;
  if (userClickedBoxes.includes(id)) return;

  userClickedBoxes.push(id);
  const box = document.getElementById(id);
  const activeIds = activeBoxes.map((b) => b.id);
  const isCorrect = userClickedBoxes.every((id) => activeIds.includes(id));
  box.classList.add(isCorrect ? "correct" : "wrong");

  if (isCorrect) {
    sounds.correctClick();
  }

  if (!isCorrect) {
    scoreDisplay.style.display = "none";
    startBtn.style.display = "block";

    isGameRunning = false;
    showTost();
    sounds.gameOver();
    setTimeout(() => window.location.reload(), 3000);
    return;
  }

  if (userClickedBoxes.length === activeBoxes.length) {
    sounds.playNext();
    score++;
    scoreNum.textContent = score;
    setTimeout(nextRound, 800);
    boxes.forEach((box) =>
      setTimeout(() => box.classList.remove("correct"), 500),
    );
    boxes.forEach((box) =>
      setTimeout(() => box.classList.remove("wrong"), 500),
    );
  }
});

startBtn.addEventListener("click", () => {
  score = 0;
  scoreNum.textContent = score;
  highScoreNum.textContent = score;
  highScoreDisplay.style.display = "block";
  scoreDisplay.style.display = "block";
  startBtn.style.display = "none";
  isGameRunning = true;
  sounds.playBackgroundMusic();
  nextRound();
});

function showTost() {
  const toast = document.querySelector(".toast");
  toast.style.display = "flex";
  toast.style.opacity = "1";
  setTimeout(() => {
    toast.style.opacity = "0";
  }, 3000);
}
