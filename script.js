let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorep = document.querySelector("#user");
const compScorep = document.querySelector("#comp");


//comp
const getCompChoice = () =>{
  const options = ["rock", "paper", "scissor"];
  const randIdx = Math.floor(Math.random () * 3);
  return options[randIdx];
};

const drawGame = () => {
  console.log("game was draw");
  msg.innerText = "Game is draw, play again";
  msg.style.backgroundColor = "black";
};

const showWin = (userWin, userChoice, compChoice) => {
    if(userWin){
console.log("you won");
userScore++;
userScorep.innerText = userScore;
msg.innerText = `you win! ${userChoice} beats ${compChoice}`;
msg.style.backgroundColor = " green";
} else {
    console.log("you lose");
    compScore++;
    compScorep.innerText = compScore;
    msg.innerText = `you lose! ${compChoice} beats ${userChoice}`;
    msg.style.backgroundColor = "red";
}
    };
    

//both user and comp
const playGame = (userChoice) => {
    console.log("user choice", userChoice);
    const compChoice = getCompChoice ();
    console.log("comp choice:", compChoice);

    if (userChoice === compChoice) {
        drawGame();
    } else {
        let userWin = true;
        if(userChoice === "rock") {
           userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
           userWin = compChoice === "scissor" ? false : true;
        } else {
           userWin = compChoice === "rock" ? false : true;
        }
        showWin(userWin, userChoice, compChoice);
    } 
};


//user
choices.forEach((choice) => {
choice.addEventListener("click", () =>{
   const userChoice = choice.getAttribute("id");
    // console.log("user clicked" , userChoice);
    playGame(userChoice);
} );

});