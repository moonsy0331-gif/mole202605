const squares = document.querySelectorAll(".square");
const mole = document.querySelector(".mole");
const score = document.querySelector("#score");
const timeleft = document.querySelector("#time-left");


let hitPosition;
let result =0;
let timeId = null; 
let currentTime = 10;

function randomSquare() {
    squares.forEach((square) => {
        square.classList.remove("mole");
    });

    let randomSquare= squares[Math.floor(Math.random()*9)];
    randomSquare.classList.add("mole");
    hitPosition = randomSquare.id;
}

squares.forEach((square) => {
    square.addEventListener("mousedown", () =>{
        if(square.id == hitPosition) {
            result++;
            score.textContent = result;
            hitPosition = null;

        }
    })
})  

function moveMole() {
    timeID = setInterval(randomSquare,500);
}

moveMole();

function countDown() {
    currentTime--;
    timeleft.textContent = currentTime;
    if(currentTime == 0) {
        clearInterval(countDownTimerId);
        clearInterval(timeId);
        alert("Game Over! You final score is" + result);
    }

}

let countDownTimerId = setInterval(countDown, 1000);