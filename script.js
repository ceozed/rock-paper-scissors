console.log("hello world");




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


function getHumanChoice() {
    const choice = prompt("Rock, paper, or scissors?");
    return choice;
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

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

    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());

    console.log("Final score: You " + humanScore + " - Computer " + computerScore);

    if (humanScore > computerScore) {
        console.log("You won the game!");
    } else if (computerScore > humanScore) {
        console.log("You lost the game!");
    } else {
        console.log("The game is a tie!");
    }
}

playGame();