type Currency = "GEL" | "USD" | "EUR" | "GBP";
const rates: Record<Currency, number> = { GEL: 1, USD: 2.7, EUR: 2.95, GBP: 3.45 };
const form = document.querySelector<HTMLFormElement>("#currencyForm");
const result = document.querySelector<HTMLDivElement>("#currencyResult");
form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const amount = Number((document.querySelector<HTMLInputElement>("#amount"))?.value);
  const from = (document.querySelector<HTMLSelectElement>("#from"))?.value as Currency;
  const to = (document.querySelector<HTMLSelectElement>("#to"))?.value as Currency;
  if (!amount || amount < 0) { if (result) result.innerHTML = '<span class="error">შეიყვანეთ სწორი თანხა.</span>'; return; }
  const gel = amount * rates[from];
  const converted = gel / rates[to];
  if (result) result.innerHTML = `${amount.toFixed(2)} ${from} = <b>${converted.toFixed(2)} ${to}</b><br><span class="muted">სასწავლო კურსით</span>`;
});
