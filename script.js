"use strict";

// ---------- Page elements ----------
const billingSwitch = document.getElementById("billing-switch");
const monthlyLabel = document.getElementById("monthly-label");
const yearlyLabel = document.getElementById("yearly-label");
const billingStatus = document.getElementById("billing-status");
const cards = document.querySelectorAll(".card");
const dialog = document.getElementById("plan-dialog");
const dialogTitle = document.getElementById("dialog-title");
const dialogText = document.getElementById("dialog-text");

let isYearly = false;

// Format a number as rupees, for example 9600 becomes ₹9,600
function formatPrice(value) {
  return "₹" + Number(value).toLocaleString("en-IN");
}

// ---------- Billing toggle ----------
function updatePrices() {
  cards.forEach((card) => {
    const monthly = Number(card.dataset.monthly);
    const yearly = Number(card.dataset.yearly);
    const amount = card.querySelector(".amount");

    amount.textContent = formatPrice(isYearly ? yearly : monthly);
    card.querySelector(".period").textContent = isYearly ? "/year" : "/month";
    card.querySelector(".note").textContent = isYearly
      ? `${formatPrice(yearly / 12)}/month equivalent. You save ${formatPrice(monthly * 12 - yearly)} a year.`
      : "Billed monthly";

    // Restart the price animation
    amount.classList.remove("pop");
    void amount.offsetWidth; // makes the browser notice the removal
    amount.classList.add("pop");
  });

  billingSwitch.setAttribute("aria-checked", String(isYearly));
  monthlyLabel.classList.toggle("active", !isYearly);
  yearlyLabel.classList.toggle("active", isYearly);
  billingStatus.textContent = `Showing ${isYearly ? "yearly" : "monthly"} prices`;
}

function setBilling(yearly) {
  isYearly = yearly;
  updatePrices();
}

billingSwitch.addEventListener("click", () => setBilling(!isYearly));
monthlyLabel.addEventListener("click", () => setBilling(false));
yearlyLabel.addEventListener("click", () => setBilling(true));

// ---------- Choosing a plan ----------
cards.forEach((card) => {
  card.querySelector(".choose").addEventListener("click", () => {
    // Highlight only the chosen card
    cards.forEach((other) => other.classList.toggle("selected", other === card));

    const price = card.querySelector(".amount").textContent;
    const period = isYearly ? "per year" : "per month";
    dialogTitle.textContent = `${card.dataset.plan} plan selected`;
    dialogText.textContent = `${price} ${period}.`;
    dialog.showModal();
  });
});

// Clicking the dark area outside the box closes the dialog
dialog.addEventListener("click", (event) => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  const outside =
    event.clientX < box.left || event.clientX > box.right ||
    event.clientY < box.top || event.clientY > box.bottom;
  if (outside) dialog.close();
});
