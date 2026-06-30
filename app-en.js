const form = document.getElementById("calc-form");
const resultSection = document.getElementById("result");
const kwhSavedEl = document.getElementById("kwhSaved");
const yenSavedEl = document.getElementById("yenSaved");
const breakEvenEl = document.getElementById("breakEven");
const resultNoteEl = document.getElementById("resultNote");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const unitPriceInput = document.getElementById("unitPrice");
  const currentKwhInput = document.getElementById("currentKwh");
  const newKwhInput = document.getElementById("newKwh");
  const priceInput = document.getElementById("price");

  const fields = [unitPriceInput, currentKwhInput, newKwhInput, priceInput];
  const missing = fields.filter((f) => f.value.trim() === "");

  if (missing.length > 0) {
    kwhSavedEl.textContent = "-";
    yenSavedEl.textContent = "-";
    breakEvenEl.textContent = "-";
    resultNoteEl.textContent = "Please fill in all required fields.";
    resultSection.classList.remove("hidden");
    missing[0].focus();
    return;
  }

  const unitPrice = Number(unitPriceInput.value);
  const currentKwh = Number(currentKwhInput.value);
  const newKwh = Number(newKwhInput.value);
  const price = Number(priceInput.value);

  const kwhSaved = currentKwh - newKwh;
  const dollarSaved = kwhSaved * unitPrice;

  kwhSavedEl.textContent = `${kwhSaved.toLocaleString()} kWh/year`;
  yenSavedEl.textContent = `$${dollarSaved.toFixed(2)}/year`;

  if (dollarSaved <= 0) {
    breakEvenEl.textContent = "No savings";
    resultNoteEl.textContent = "The new appliance uses more energy, so upgrading won't save on electricity costs.";
  } else {
    const years = price / dollarSaved;
    breakEvenEl.textContent = `~${years.toFixed(1)} years`;
    resultNoteEl.textContent = `At $${dollarSaved.toFixed(2)}/year in savings, you'll recover the $${price.toLocaleString()} purchase price in about ${years.toFixed(1)} years.`;
  }

  resultSection.classList.remove("hidden");
  resultSection.scrollIntoView({ behavior: "smooth", block: "start" });
});
