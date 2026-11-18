const countBtn = document.getElementById("countBtn");
const resetBtn = document.getElementById("resetBtn");
const digits = document.querySelectorAll(".digit");

let count = 0;

function showCount() {
  const text = String(count).padStart(4, "0");
  digits.forEach((digit, i) => {
    digit.textContent = text[i];
  });
}

countBtn.addEventListener("click", () => {
  count = (count + 1) % 10000;
  showCount();
});

resetBtn.addEventListener("click", () => {
  count = 0;
  showCount();
});
