const fieldIds = [
  "purchasePrice",
  "shippingCost",
  "packingCost",
  "advertisingCost",
  "storageCost",
  "sellingFee",
  "sellingPrice"
];

const fields = Object.fromEntries(
  fieldIds.map((id) => [id, document.getElementById(id)])
);

const feeDollar = document.getElementById("feeDollar");
const feePercent = document.getElementById("feePercent");
const calculateButton = document.getElementById("calculateButton");
const resetButton = document.getElementById("resetButton");

const revenueResult = document.getElementById("revenueResult");
const totalCostResult = document.getElementById("totalCostResult");
const profitResult = document.getElementById("profitResult");
const marginResult = document.getElementById("marginResult");
const profitRow = document.getElementById("profitRow");

let feeMode = "dollar";

function valueOf(input) {
  const number = Number.parseFloat(input.value);
  return Number.isFinite(number) ? number : 0;
}

function money(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(value);
}

function setFeeMode(mode) {
  feeMode = mode;
  const isDollar = mode === "dollar";

  feeDollar.classList.toggle("active", isDollar);
  feePercent.classList.toggle("active", !isDollar);
  feeDollar.setAttribute("aria-pressed", String(isDollar));
  feePercent.setAttribute("aria-pressed", String(!isDollar));
}

function calculate() {
  const purchasePrice = valueOf(fields.purchasePrice);
  const shippingCost = valueOf(fields.shippingCost);
  const packingCost = valueOf(fields.packingCost);
  const advertisingCost = valueOf(fields.advertisingCost);
  const storageCost = valueOf(fields.storageCost);
  const sellingPrice = valueOf(fields.sellingPrice);
  const feeInput = valueOf(fields.sellingFee);

  const sellingFee =
    feeMode === "percent"
      ? sellingPrice * (feeInput / 100)
      : feeInput;

  const totalCost =
    purchasePrice +
    shippingCost +
    packingCost +
    advertisingCost +
    storageCost +
    sellingFee;

  const realProfit = sellingPrice - totalCost;
  const profitMargin =
    sellingPrice > 0 ? (realProfit / sellingPrice) * 100 : 0;

  revenueResult.textContent = money(sellingPrice);
  totalCostResult.textContent = money(totalCost);
  profitResult.textContent = money(realProfit);
  marginResult.textContent = `${profitMargin.toFixed(2)}%`;

  profitRow.classList.toggle("loss", realProfit < 0);
}

function reset() {
  fieldIds.forEach((id) => {
    fields[id].value = "";
  });

  setFeeMode("dollar");
  calculate();
  fields.purchasePrice.focus();
}

feeDollar.addEventListener("click", () => setFeeMode("dollar"));
feePercent.addEventListener("click", () => setFeeMode("percent"));
calculateButton.addEventListener("click", calculate);
resetButton.addEventListener("click", reset);

fieldIds.forEach((id) => {
  fields[id].addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      calculate();
    }
  });
});
