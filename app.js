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
    resultNoteEl.textContent = "未入力の項目があります。すべての数値を入力してください。";
    resultSection.classList.remove("hidden");
    missing[0].focus();
    return;
  }

  const unitPrice = Number(unitPriceInput.value);
  const currentKwh = Number(currentKwhInput.value);
  const newKwh = Number(newKwhInput.value);
  const price = Number(priceInput.value);

  const kwhSaved = currentKwh - newKwh;
  const yenSaved = kwhSaved * unitPrice;

  kwhSavedEl.textContent = `${kwhSaved.toLocaleString()} kWh/年`;
  yenSavedEl.textContent = `${Math.round(yenSaved).toLocaleString()} 円/年`;

  if (yenSaved <= 0) {
    breakEvenEl.textContent = "元は取れません";
    resultNoteEl.textContent = "新しい家電の方が消費電力量・電気代が高いため、買い替えによる電気代の節約効果はありません。";
  } else {
    const years = price / yenSaved;
    breakEvenEl.textContent = `約 ${years.toFixed(1)} 年`;
    resultNoteEl.textContent = `本体価格 ${price.toLocaleString()} 円を、電気代の節約分(年間 ${Math.round(yenSaved).toLocaleString()} 円)で回収するまでの年数です。`;
  }

  resultSection.classList.remove("hidden");
  resultSection.scrollIntoView({ behavior: "smooth", block: "start" });
});
