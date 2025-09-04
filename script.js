var candies = ["Blue", "Orange", "Green", "Yellow", "Red", "Purple"];
var board = [];
var rows = 9;
var columns = 9;
var score = 0;
var currTile;
var otherTile;
let timeLeft = 180;
let timerInterval;
let gameOver = false;
window.onload = function () {
  startGame();
  //1/10th of a second
  startTimer();
  window.setInterval(function () {
    if (!gameOver) {
      crushCandy();
      slideCandy();
      generateCandy();
    }
  }, 100);
};
function startTimer() {
  timerInterval = setInterval(() => {
    if (timeLeft > 0) {
      timeLeft--;
      document.getElementById("timer").innerText = formatTime(timeLeft);
    } else {
      clearInterval(timerInterval);
      gameOver = true;
      document.getElementById("timer").innerText = "Time's Up!";
      alert("Time's Up! Game Over");
    }
  }, 1000);
}
function formatTime(seconds) {
  let minutes = Math.floor(seconds / 60);
  let secs = seconds % 60;
  return `${minutes}:${secs < 10 ? "0" : ""}${secs}`;
}
function randomCandy() {
  return candies[Math.floor(Math.random() * candies.length)]; //0 - 5.99
}
function startGame() {
  for (let r = 0; r < rows; r++) {
    let row = [];
    for (let c = 0; c < columns; c++) {
      let tile = document.createElement("img");
      tile.id = r.toString() + "-" + c.toString();

      let candy = randomCandy();
      // Ensure no three consecutive candies are the same in rows and columns
      while (
        (c > 1 &&
          candy === row[c - 1].src.split("/").pop().split(".")[0] &&
          candy === row[c - 2].src.split("/").pop().split(".")[0]) ||
        (r > 1 &&
          candy === board[r - 1][c].src.split("/").pop().split(".")[0] &&
          candy === board[r - 2][c].src.split("/").pop().split(".")[0])
      ) {
        candy = randomCandy(); // Pick a new candy if it forms a match
      }
      tile.src = "./images/" + candy + ".png";
      // DRAG FUNCTIONALITY
      tile.addEventListener("dragstart", dragStart);
      tile.addEventListener("dragover", dragOver);
      tile.addEventListener("dragenter", dragEnter);
      tile.addEventListener("dragleave", dragLeave);
      tile.addEventListener("drop", dragDrop);
      tile.addEventListener("dragend", dragEnd);
      document.getElementById("board").append(tile);
      row.push(tile);
    }
    board.push(row);
  }
}
function dragStart() {
  //this refers to tile that was clicked on for dragging
  if (gameOver) {
    return;
  }
  currTile = this;
}
function dragOver(e) {
  e.preventDefault();
}
function dragEnter(e) {
  e.preventDefault();
}
function dragLeave() {}
function dragDrop() {
  //this refers to the target tile that was dropped on
  otherTile = this;
}
function dragEnd() {
  if (currTile.src.includes("blank") || otherTile.src.includes("blank")) {
    return;
  }
  let currCoords = currTile.id.split("-"); // id="0-0" -> ["0", "0"]
  let r = parseInt(currCoords[0]);
  let c = parseInt(currCoords[1]);
  let otherCoords = otherTile.id.split("-");
  let r2 = parseInt(otherCoords[0]);
  let c2 = parseInt(otherCoords[1]);
  let moveLeft = c2 == c - 1 && r == r2;
  let moveRight = c2 == c + 1 && r == r2;
  let moveUp = r2 == r - 1 && c == c2;
  let moveDown = r2 == r + 1 && c == c2;
  let isAdjacent = moveLeft || moveRight || moveUp || moveDown;
  if (isAdjacent) {
    let currImg = currTile.src;
    let otherImg = otherTile.src;
    currTile.src = otherImg;
    otherTile.src = currImg;
    let validMove = checkValid();
    if (!validMove) {
      let currImg = currTile.src;
      let otherImg = otherTile.src;
      currTile.src = otherImg;
      otherTile.src = currImg;
    } else {
      playMoveSound();
    }
  }
}
function crushCandy() {
  crushFive();
  crushFour();
  crushThree();
  document.getElementById("score").innerText = score;
}
function crushThree() {
  //check rows
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < columns - 2; c++) {
      let candy1 = board[r][c];
      let candy2 = board[r][c + 1];
      let candy3 = board[r][c + 2];
      if (
        candy1.src == candy2.src &&
        candy2.src == candy3.src &&
        !candy1.src.includes("blank")
      ) {
        candy1.src = "./images/blank.png";
        candy2.src = "./images/blank.png";
        candy3.src = "./images/blank.png";
        score += 30;
      }
    }
  }
  //check columns
  for (let c = 0; c < columns; c++) {
    for (let r = 0; r < rows - 2; r++) {
      let candy1 = board[r][c];
      let candy2 = board[r + 1][c];
      let candy3 = board[r + 2][c];
      if (
        candy1.src == candy2.src &&
        candy2.src == candy3.src &&
        !candy1.src.includes("blank")
      ) {
        candy1.src = "./images/blank.png";
        candy2.src = "./images/blank.png";
        candy3.src = "./images/blank.png";
        score += 30;
      }
    }
  }
}
function crushFour() {
  // Check rows for four-in-a-row
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < columns - 3; c++) {
      let candy1 = board[r][c];
      let candy2 = board[r][c + 1];
      let candy3 = board[r][c + 2];
      let candy4 = board[r][c + 3];
      if (
        candy1.src == candy2.src &&
        candy2.src == candy3.src &&
        candy3.src == candy4.src &&
        !candy1.src.includes("blank")
      ) {
        candy1.src = "./images/blank.png";
        candy2.src = "./images/blank.png";
        candy3.src = "./images/blank.png";
        candy4.src = "./images/blank.png";
        score += 40;
      }
    }
  }
  // Check columns for four-in-a-column
  for (let c = 0; c < columns; c++) {
    for (let r = 0; r < rows - 3; r++) {
      let candy1 = board[r][c];
      let candy2 = board[r + 1][c];
      let candy3 = board[r + 2][c];
      let candy4 = board[r + 3][c];
      if (
        candy1.src == candy2.src &&
        candy2.src == candy3.src &&
        candy3.src == candy4.src &&
        !candy1.src.includes("blank")
      ) {
        candy1.src = "./images/blank.png";
        candy2.src = "./images/blank.png";
        candy3.src = "./images/blank.png";
        candy4.src = "./images/blank.png";
        score += 40;
      }
    }
  }
}
function crushFive() {
  // Check rows for five-in-a-row
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < columns - 4; c++) {
      let candy1 = board[r][c];
      let candy2 = board[r][c + 1];
      let candy3 = board[r][c + 2];
      let candy4 = board[r][c + 3];
      let candy5 = board[r][c + 4];
      if (
        candy1.src == candy2.src &&
        candy2.src == candy3.src &&
        candy3.src == candy4.src &&
        candy4.src == candy5.src &&
        !candy1.src.includes("blank")
      ) {
        candy1.src = "./images/blank.png";
        candy2.src = "./images/blank.png";
        candy3.src = "./images/blank.png";
        candy4.src = "./images/blank.png";
        candy5.src = "./images/blank.png";
        score += 50;
      }
    }
  }
  // Check columns for five-in-a-column
  for (let c = 0; c < columns; c++) {
    for (let r = 0; r < rows - 4; r++) {
      let candy1 = board[r][c];
      let candy2 = board[r + 1][c];
      let candy3 = board[r + 2][c];
      let candy4 = board[r + 3][c];
      let candy5 = board[r + 4][c];
      if (
        candy1.src == candy2.src &&
        candy2.src == candy3.src &&
        candy3.src == candy4.src &&
        candy4.src == candy5.src &&
        !candy1.src.includes("blank")
      ) {
        candy1.src = "./images/blank.png";
        candy2.src = "./images/blank.png";
        candy3.src = "./images/blank.png";
        candy4.src = "./images/blank.png";
        candy5.src = "./images/blank.png";
        score += 50;
      }
    }
  }
}
function checkValid() {
  // Check rows for three, four, or five matches
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < columns - 2; c++) {
      let candy1 = board[r][c];
      let candy2 = board[r][c + 1];
      let candy3 = board[r][c + 2];
      // Check for 3 in a row
      if (
        candy1.src == candy2.src &&
        candy2.src == candy3.src &&
        !candy1.src.includes("blank")
      ) {
        return true;
      }
      // Check for 4 in a row
      if (c < columns - 3) {
        let candy4 = board[r][c + 3];
        if (
          candy1.src == candy2.src &&
          candy2.src == candy3.src &&
          candy3.src == candy4.src &&
          !candy1.src.includes("blank")
        ) {
          return true;
        }
      }
      // Check for 5 in a row
      if (c < columns - 4) {
        let candy4 = board[r][c + 3];
        let candy5 = board[r][c + 4];
        if (
          candy1.src == candy2.src &&
          candy2.src == candy3.src &&
          candy3.src == candy4.src &&
          candy4.src == candy5.src &&
          !candy1.src.includes("blank")
        ) {
          return true;
        }
      }
    }
  }
  // Check columns for three, four, or five matches
  for (let c = 0; c < columns; c++) {
    for (let r = 0; r < rows - 2; r++) {
      let candy1 = board[r][c];
      let candy2 = board[r + 1][c];
      let candy3 = board[r + 2][c];
      // Check for 3 in a column
      if (
        candy1.src == candy2.src &&
        candy2.src == candy3.src &&
        !candy1.src.includes("blank")
      ) {
        return true;
      }
      // Check for 4 in a column
      if (r < rows - 3) {
        let candy4 = board[r + 3][c];
        if (
          candy1.src == candy2.src &&
          candy2.src == candy3.src &&
          candy3.src == candy4.src &&
          !candy1.src.includes("blank")
        ) {
          return true;
        }
      }
      // Check for 5 in a column
      if (r < rows - 4) {
        let candy4 = board[r + 3][c];
        let candy5 = board[r + 4][c];
        if (
          candy1.src == candy2.src &&
          candy2.src == candy3.src &&
          candy3.src == candy4.src &&
          candy4.src == candy5.src &&
          !candy1.src.includes("blank")
        ) {
          return true;
        }
      }
    }
  }
  return false;
}
function slideCandy() {
  for (let c = 0; c < columns; c++) {
    let ind = rows - 1;
    for (let r = columns - 1; r >= 0; r--) {
      if (!board[r][c].src.includes("blank")) {
        board[ind][c].src = board[r][c].src;
        ind -= 1;
      }
    }
    for (let r = ind; r >= 0; r--) {
      board[r][c].src = "./images/blank.png";
    }
  }
}
function generateCandy() {
  for (let c = 0; c < columns; c++) {
    if (board[0][c].src.includes("blank")) {
      board[0][c].src = "./images/" + randomCandy() + ".png";
    }
  }
}
function playMoveSound() {
  let sound = new Audio("move.mp3");
  sound.play();
}
