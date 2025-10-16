let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset");
let newbtn = document.querySelector("#new");
let msgCon = document.querySelector(".con");
let msgText = document.querySelector(".con p");

let turno = true;

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [3, 4, 5],
  [6, 7, 8],
  [2, 4, 6], // missing diagonal, added ✅
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turno) {
      box.innerText = "O";
      turno = false;
    } else {
      box.innerText = "X";
      turno = true;
    }
    box.disabled = true;
    checkwin();
  });
});

// Reset button
resetbtn.addEventListener("click", () => {
  resetGame();
});

// New Game button
newbtn.addEventListener("click", () => {
  resetGame();
  msgCon.classList.add("hide");
});

// Function to reset game
function resetGame() {
  boxes.forEach((box) => {
    box.innerText = "";
    box.disabled = false;
  });
  turno = true;
}

// Show winner
function showWin(winner) {
  msgText.innerText = `🎉 Congratulations! Winner is ${winner}`;
  msgCon.classList.remove("hide");
  disableBoxes();
}

// Disable all boxes after win
function disableBoxes() {
  boxes.forEach((box) => (box.disabled = true));
}

// Check winner
function checkwin() {
  for (let pattern of winPatterns) {
    let pos1val = boxes[pattern[0]].innerText;
    let pos2val = boxes[pattern[1]].innerText;
    let pos3val = boxes[pattern[2]].innerText;

    if (pos1val !== "" && pos1val === pos2val && pos2val === pos3val) {
      showWin(pos1val);
      return;
    }
  }
}
