const billInput = document.getElementById("bill");
const peopleInput = document.getElementById("people");
const customTipInput = document.getElementById("custom-tip");
const tipButtons = document.querySelectorAll(".tip-btn");
const tipPerPersonEl = document.getElementById("tip-per-person");
const totalPerPersonEl = document.getElementById("total-per-person");
const resetBtn = document.getElementById("reset-btn");

let selectedTip = 10;

function calculate() {
  const bill = parseFloat(billInput.value) || 0;
  const people = parseInt(peopleInput.value) || 1;

  if (people <= 0) return;

  const totalTip = bill * (selectedTip / 100);
  const tipPerPerson = totalTip / people;
  const totalPerPerson = (bill + totalTip) / people;

  tipPerPersonEl.textContent = `₹${tipPerPerson.toFixed(2)}`;
  totalPerPersonEl.textContent = `₹${totalPerPerson.toFixed(2)}`;
}

tipButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tipButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    customTipInput.value = "";
    selectedTip = parseFloat(btn.dataset.tip);
    calculate();
  });
});

customTipInput.addEventListener("input", () => {
  tipButtons.forEach((b) => b.classList.remove("active"));
  selectedTip = parseFloat(customTipInput.value) || 0;
  calculate();
});

billInput.addEventListener("input", calculate);
peopleInput.addEventListener("input", calculate);

resetBtn.addEventListener("click", () => {
  billInput.value = "";
  peopleInput.value = "1";
  customTipInput.value = "";
  selectedTip = 10;
  tipButtons.forEach((b) => b.classList.remove("active"));
  tipButtons[1].classList.add("active");
  calculate();
});
