let randomNumber = Math.floor(Math.random() * 100) + 1;

const userInput = document.getElementById("userInput");
const checkBtn = document.getElementById("checkBtn");
const message = document.getElementById("message");
const restartBtn = document.getElementById("restartBtn");

checkBtn.addEventListener( "click", () => {
  const userGuess = Number(userInput.value);

  if(!userGuess){
    message.textContent = "Please enter a valid number!";
    message.style.color = "red";
    return;
  }

  else if(userGuess < randomNumber) {
    message.textContent = "Too low! Try again.";
    message.style.color = "orange";
  }

  else if (userGuess > randomNumber) {
    message.textContent = "Too high! Try again.";
    message.style.color = "orange";
  }

  else {
    message.textContent = "Correct!";
    message.style.color = "green";

    checkBtn.disabled = true;
    restartBtn.style.display = "inline-block";
  }
});

restartBtn.addEventListener("click", () => {
  randomNumber = Math.floor(Math.random() * 100) + 1;
  userInput.value = "";
  message.textContent = "";
  checkBtn.disabled = false;
  restartBtn.style.display = "none";
});