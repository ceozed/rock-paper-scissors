let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    const number = Math.random();


        if (number <  0.33) {
    return "rock";
} else if (number < 0.66 ) {
    return "paper";
} else {
    return "scissors";
}  
        
}


function playRound(humanChoice, computerChoice) {
        humanChoice = humanChoice.toLowerCase();

        if (humanChoice === computerChoice) {
            console.log("It's a tie! You both picked " + humanChoice);
        } else if (humanChoice === "rock" && computerChoice === "scissors") {
            humanScore++;
            console.log("You win! Rock beats Scissors");
        } else if (humanChoice === "scissors" && computerChoice === "paper") {
            humanScore++;
            console.log("You win! Scissors beats Paper");
        } else if (humanChoice === "paper" && computerChoice === "rock") {
            humanScore++;
            console.log("You win! Paper beats Rock");
        } else if (humanChoice === "scissors" && computerChoice === "rock") {
            computerScore++;
            console.log("You lose! Rock beats Scissors");
        } else if (humanChoice === "paper" && computerChoice === "scissors") {
            computerScore++;
            console.log("You lose! Scissors beats Paper");
        } else if (humanChoice === "rock" && computerChoice === "paper") {
            computerScore++;
            console.log("You lose! Paper beats Rock");
        }
    }

    

    const rockBtn = document.querySelector("#rock");

rockBtn.addEventListener("click", () => {
    playRound("rock", getComputerChoice());
});
    
    const paperBtn = document.querySelector("#paper");

rockBtn.addEventListener("click", () => {
    playRound("paper", getComputerChoice());
});


const scissorsBtn = document.querySelector("#scissors");

rockBtn.addEventListener("click", () => {
    playRound("scissors", getComputerChoice());
});
