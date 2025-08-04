let randomNumber = parseInt(Math.random() * 100 + 1);

const submit = document.querySelector("#subt");
const userInput = document.querySelector("#guessField");
const guesslot = document.querySelector(".guesses");
const remainig = document.querySelector(".lastResult");
const low = document.querySelector(".loworHi");
const startOver = document.querySelector(".resultParas");
const p = document.createElement("p");

let PrevGuess = [];
let numGuess = 1;

let playGame = true;
if (playGame) {
  submit.addEventListener("click", function (e) {
    e.preventDefault();
    const guess = parseInt(userInput.value);
    console.log(guess);
    validateGuess(guess);
  });
}

function validateGuess(guess) {
  if (isNaN(guess)) {
    alert("Please Enter a valid number");
  } else if (guess < 1) {
    alert("Please enter a valid number more than 1");
  } else if (guess > 100) {
    alert("please enter a number less than hundred");
  } else {
    PrevGuess.push(guess);
    if (numGuess === 11) {
      displayGuess(guess);
      displayMessage(`Game Over. Random number was ${randomNumber}`);
      endGame();
    } else {
      displayGuess(guess);
      checkGuess(guess);
    }
  }
}

function displayGuess(guess) {
  userInput.value = "";
  guesslot.innerHTML += `${guess}   `;
  numGuess++;
  remainig.innerHTML = `${11 - numGuess}`;
}

function checkGuess(guess) {
  if (guess === randomNumber) {
    displayMessage("You guess the Right number");
    endGame();
  } else if (guess < randomNumber) {
    displayMessage("Your number is too low");
  } else if (guess > randomNumber) {
    displayMessage("Number is TOO High");
  }
}

function displayMessage(message) {
  low.innerHTML = `<h2>${message}</h2>`;
}


function newGame() {
  const buttonGame = document.querySelector('#newGame');
  buttonGame.addEventListener("click", function (e) {
    randomNumber = parseInt(Math.random() * 100 + 1);
    PrevGuess = [];
    numGuess = 1;
    guesslot.innerHTML = "";
    remainig.innerHTML = `${11 - numGuess}`;
    userInput.removeAttribute("disabled");
    userInput.value = "";
    startOver.removeChild(p);
    low.innerHTML = "";
    playGame = true;
  });
}

function endGame() {
  userInput.value = "";
  userInput.setAttribute("disabled", "");
  p.classList.add("button");
  p.innerHTML = '<h2 id="newGame">Start New Game</h2>';
  startOver.appendChild(p);
  playGame = false;
  newGame();
}


   





 