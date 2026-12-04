const button = document.querySelector("#generate-button");
const result = document.querySelector("#result");

function generateRandomNumber() {
  return Math.floor(Math.random() * 1001);
}

button.addEventListener("click", () => {
  result.textContent = String(generateRandomNumber());
});
