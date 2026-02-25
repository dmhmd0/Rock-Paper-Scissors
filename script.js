function getComputerChoice() {
  const randomNumber = Math.random();

  if (randomNumber < 0.33) {
    return "rock";
  } else if (randomNumber < 0.66) {
    return "paper";
  } else {
    return "scissors";
  }
}

    const rockBtn = document.getElementById("rock");
    const paperBtn = document.getElementById("paper");
    const scissorsBtn = document.getElementById("scissors");

    const resultDiv = document.getElementById("result");
    const finalDiv = document.getElementById("final");

    const humanScoreSpan = document.getElementById("humanScore");
    const computerScoreSpan = document.getElementById("computerScore");


    rockBtn.addEventListener("click", () => playRound("rock"));
    paperBtn.addEventListener("click", () => playRound("paper" ));
    scissorsBtn.addEventListener("click", () => playRound("scissors"));

     let humanScore = 0;
     let computerScore = 0;


    function playRound(humanChoice) {

        const computerChoice = getComputerChoice();
        if (humanScore === 5 || computerScore === 5) return;

        if (humanChoice === computerChoice) {
            resultDiv.textContent = "It's a tie!"; 
            return;
        }

        if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
        ) {
        humanScore++;
        resultDiv.textContent=`You win! ${humanChoice} beats ${computerChoice}`;
        } else {
        computerScore++;
        resultDiv.textContent=`You lose! ${computerChoice} beats ${humanChoice}`;
        }
        humanScoreSpan.textContent = humanScore;
        computerScoreSpan.textContent = computerScore;
        playGame();
  }


function playGame() {
  if (humanScore === 5) {
    finalDiv.textContent = ` You won the game! Final: ${humanScore} - ${computerScore}`;
  } else if (computerScore === 5) {
    finalDiv.textContent = ` You lost the game! Final: ${humanScore} - ${computerScore}`;
}}