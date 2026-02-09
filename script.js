
let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll('.choice');
const msg = document.getElementById('msg');

const userScorePara= document.querySelector('#user-score');
const computerScorePara= document.querySelector('#computer-score');

const getComputerChoice = () => {
    const options = ['rock', 'paper', 'scissors'];
    const randomNumber = Math.floor(Math.random() * 3);
    return options[randomNumber];
};

const drawGame = () => {
    msg.innerText = "It's a draw!";
    msg.style.backgroundColor = "#081b31";
};

const showWinner = (userWins, userChoice, computerChoice) => {
    if (userWins) {
        userScore++;
        userScorePara.innerText = userScore; // update user score in DOM
        msg.innerText = `You win! ${userChoice} beats ${computerChoice}`;
        msg.style.backgroundColor = "green";
    } else {
        computerScore++;
        computerScorePara.innerText = computerScore; // update computer score in DOM
        msg.innerText = `You lose! ${computerChoice} beats ${userChoice}`;
        msg.style.backgroundColor = "red";
    }

    console.log(`User Score: ${userScore}, Computer Score: ${computerScore}`);
};

const playGame = (userChoice) => {
    const computerChoice = getComputerChoice();

    if (userChoice === computerChoice) {
        drawGame();
        return;
    }

    const userWins =
        (userChoice === 'rock' && computerChoice === 'scissors') ||
        (userChoice === 'paper' && computerChoice === 'rock') ||
        (userChoice === 'scissors' && computerChoice === 'paper');

    // ✅ pass arguments properly
    showWinner(userWins, userChoice, computerChoice);
};

choices.forEach((choice) => {
    choice.addEventListener('click', () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});
