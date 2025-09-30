let tic = document.querySelector(".container");
let newGameBtn = document.querySelector("#new-btn");
let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector(".reset-btn");
let winner = document.querySelector(".winner");
let msg = document.querySelector("#msg");

let turn0 = true; // playerX, player0
let count = 0;

const winpattern = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

const resetgame = () => {
  turn0 = true;
  enableBoxes();
  winner.classList.add("hide");
  msg.innerText = ""; // reset message
};

const disableBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const enableBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    console.log("box was clicked");
    if (turn0) {
      box.innerText = "0";
      turn0 = false;
    } else {
      box.innerText = "X";
      turn0 = true;
    }
    box.disabled = true;
    count++;
    checkwinner();
  });
});

const showwinner = (player) => {
  msg.innerText = `Player ${player} won the match 🎉🎉🏆`;
  winner.classList.remove("hide");
  disableBoxes();
};

const checkwinner = () => {
  for (let pattern of winpattern) {
    let pos1 = boxes[pattern[0]].innerText;
    let pos2 = boxes[pattern[1]].innerText;
    let pos3 = boxes[pattern[2]].innerText;

    if (pos1 !== "" && pos2 !== "" && pos3 !== "") {
      if (pos1 === pos2 && pos2 === pos3) {
        showwinner(pos1);
        return true;
      }
    }
  }
};
 
if (newGameBtn) newGameBtn.addEventListener("click", resetgame);
if (resetbtn) resetbtn.addEventListener("click", resetgame);