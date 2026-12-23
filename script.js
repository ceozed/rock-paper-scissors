


const results = document.querySelector("#results");
const score = document.querySelector("#score");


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
        if (humanScore === 5 || computerScore === 5) return;

        if (humanChoice === computerChoice) {
           results.textContent = "It's a tie! You both picked " + humanChoice;
        } else if (humanChoice === "rock" && computerChoice === "scissors") {
            humanScore++;
           results.textContent = "You win! Rock beats Scissors";
        } else if (humanChoice === "scissors" && computerChoice === "paper") {
            humanScore++;
           results.textContent = "You win! Scissors beats Paper";
        } else if (humanChoice === "paper" && computerChoice === "rock") {
            humanScore++;
           results.textContent = "You win! Paper beats Rock";
        } else if (humanChoice === "scissors" && computerChoice === "rock") {
            computerScore++;
           results.textContent = "You lose! Rock beats Scissors";
        } else if (humanChoice === "paper" && computerChoice === "scissors") {
            computerScore++;
           results.textContent = "You lose! Scissors beats Paper";
        } else if (humanChoice === "rock" && computerChoice === "paper") {
            computerScore++;
           results.textContent = "You lose! Paper beats Rock";
        }
    
        score.textContent = `You: ${humanScore} - Computer: ${computerScore}`;




if (humanScore === 5) {
    results.textContent = "You won the game!";
}

if (computerScore === 5) {
    results.textContent = "Computer won the game!";
}

}


    const rockBtn = document.querySelector("#rock");

rockBtn.addEventListener("click", () => {
    playRound("rock", getComputerChoice());
});
    
  
// ................................................//


    const paperBtn = document.querySelector("#paper");

paperBtn.addEventListener("click", () => {
    playRound("paper", getComputerChoice());
});


//....................................................//




    const scissorsBtn = document.querySelector("#scissors");

scissorsBtn.addEventListener("click", () => {
    playRound("scissors", getComputerChoice());
});



          