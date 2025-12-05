const playBoard = document.querySelector(".play-board");
const scoreElement = document.querySelector(".score");
const highScoreElement = document.querySelector(".high-score");

let foodX, foodY;
let gameOver = false;
let snakeX = 5,
  snakeY = 10;
let snakebody = [];
let velocityX = 0,
  velocityY = 0;
let score = 0;
let highScore = localStorage.getItem("high-score") || 0;
const changeFoodPosition = () => {
  foodX = Math.floor(Math.random() * 30) + 1;
  foodY = Math.floor(Math.random() * 30) + 1;
};
const handleGameOver = () => {
  alert("Game over press OK to replay :/");
  location.reload();
};
const changeDirection = (e) => {
  if (e.key === "ArrowUp" && velocityY != 1) {
    velocityX = 0;
    velocityY = -1;
  } else if (e.key === "ArrowDown" && velocityY != -1) {
    velocityX = 0;
    velocityY = 1;
  } else if (e.key === "ArrowLeft" && velocityX != 1) {
    velocityX = -1;
    velocityY = 0;
  } else if (e.key === "ArrowRight" && velocityX != -1) {
    velocityX = 1;
    velocityY = 0;
  }
};
const initGame = () => {
  if (gameOver) return handleGameOver();
  let htmlMarkup = `<div class="food" style="grid-area: ${foodY} / ${foodX}" ></div>`;
  if (snakeX === foodX && snakeY === foodY) {
    changeFoodPosition();
    snakebody.push(foodX, foodY);
    score++;
    highScore = score >= highScore ? score : highScore;
    localStorage.setItem("high-score", highScore);
    scoreElement.innerText = `score: ${score}`;
    highScoreElement.innerText = `high-score: ${highScore}`;
  }
  for (let i = snakebody.length - 1; i > 0; i--) {
    snakebody[i] = snakebody[i - 1];
  }
  snakebody[0] = [snakeX, snakeY];
  snakeX += velocityX;
  snakeY += velocityY;
  if (snakeX <= 0 || snakeX > 30 || snakeY <= 0 || snakeY > 30) {
    gameOver = true;
  }
  for (let i = 0; i < snakebody.length; i++) {
    htmlMarkup += `<div class="${
      i === 0 ? "head" : "body-segment"
    }" style="grid-area: ${snakebody[i][1]} / ${snakebody[i][0]}" ></div>`;
    if (
      i !== 0 &&
      snakebody[0][1] === snakebody[i][1] &&
      snakebody[0][0] === snakebody[i][0]
    ) {
      gameOver = true;
    }
  }

  playBoard.innerHTML = htmlMarkup;
};
changeFoodPosition();
setInterval(initGame, 125);
document.addEventListener("keydown", changeDirection);
