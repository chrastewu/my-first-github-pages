const showTimeButton = document.querySelector("#show-time");
const currentTimeText = document.querySelector("#current-time");

showTimeButton.addEventListener("click", () => {
  const now = new Date();
  currentTimeText.textContent = `Current time: ${now.toLocaleString()}`;
});
