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

console.log(getComputerChoice());


function getHumanChoice() {
    const choice = prompt("Rock, paper, or scissors?");
    return choice;
}

console.log(getHumanChoice());