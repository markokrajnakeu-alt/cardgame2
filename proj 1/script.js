const countBtn = document.getElementById("countBtn");
const resetBtn = document.getElementById("resetBtn");
const digits = document.querySelectorAll(".digit");

let count = 0;

function showCount() {
  // Turn the number into 4 digits, e.g. 7 -> "0007"
  const text = String(count).padStart(4, "0");
  digits.forEach((digit, i) => {
    digit.textContent = text[i];
  });
}

countBtn.addEventListener("click", () => {
  count = (count + 1) % 10000; // goes back to 0000 after 9999
  showCount();
});

resetBtn.addEventListener("click", () => {
  count = 0;
  showCount();
});
