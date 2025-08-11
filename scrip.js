// let boxes = document.querySelectorAll(".box");
// let turn0 = true 
// const winpattern = [
//     [0,1,2],
//     [0,3,6],
//     [0,4,8],
//     [1,4,7],
//     [2,5,8],
//     [2,4,6],
//     [3,4,5],
//     [6,7,8],
// ]
// boxes.forEach((box) => {
//   box.addEventListener("click",() => {
//     console.log("box was clicked");
//     box.innerText("abcd")
//     if (turn0){
//         box.innerText = "0";
//         turn0=false
//     } else{
//         box.innerText = "X";
//         turn0=true
//     }
//    box.classList.add("disabled");
//     checkwinner();
//   })
// })




let boxes = document.querySelectorAll(".box");
let playerXScoreEl = document.querySelector(".player-x span");
let playerOScoreEl = document.querySelector(".player-o span");
let restartBtn = document.querySelector(".restart-btn");
let themeBtn = document.querySelector(".theme-btn");

let turnO = true; // true = O's turn, false = X's turn
let playerXScore = 0;
let playerOScore = 0;

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];

// Box click logic
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (box.innerText !== "") return;

        if (turnO) {
            box.innerText = "O";
            turnO = false;
        } else {
            box.innerText = "X";
            turnO = true;
        }

        checkWinner();
    });
});

// Winner check function
function checkWinner() {
    for (let pattern of winPatterns) {
        let [a, b, c] = pattern;
        let val1 = boxes[a].innerText;
        let val2 = boxes[b].innerText;
        let val3 = boxes[c].innerText;

        if (val1 && val1 === val2 && val2 === val3) {
            if (val1 === "X") {
                playerXScore++;
                playerXScoreEl.innerText = playerXScore;
                alert("🎉 Player X Wins!");
            } else {
                playerOScore++;
                playerOScoreEl.innerText = playerOScore;
                alert("🎉 Player O Wins!");
            }
            disableBoard();
            return;
        }
    }

    // Draw check
    if ([...boxes].every(box => box.innerText !== "")) {
        alert("🤝 It's a Draw!");
    }
}

// Disable board after win
function disableBoard() {
    boxes.forEach(box => box.style.pointerEvents = "none");
}

// Enable board
function enableBoard() {
    boxes.forEach(box => {
        box.innerText = "";
        box.style.pointerEvents = "auto";
    });
    turnO = true;
}

// Restart button
restartBtn.addEventListener("click", () => {
    enableBoard();
});

// Theme button
let darkMode = true;
themeBtn.addEventListener("click", () => {
    if (darkMode) {
        document.body.style.backgroundColor = "#ffffff";
        document.body.style.color = "#000000";
        darkMode = false;
    } else {
        document.body.style.backgroundColor = "#0f0f0f";
        document.body.style.color = "#00ffff";
        darkMode = true;
    }
});





