const form = document.querySelector<HTMLFormElement>("#loanForm");
const result = document.querySelector<HTMLDivElement>("#loanResult");
form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const salary = Number((document.querySelector<HTMLInputElement>("#salary"))?.value);
  const principal = Number((document.querySelector<HTMLInputElement>("#principal"))?.value);
  const months = Number((document.querySelector<HTMLInputElement>("#months"))?.value);
  if (!salary || !principal || !months || salary < 0 || principal < 0 || months < 1) {
    if (result) result.innerHTML = '<span class="error">გთხოვთ, შეიყვანოთ სწორი მონაცემები.</span>';
    return;
  }
  const annualRate = salary > 2000 ? 0.10 : 0.14;
  const total = principal * (1 + annualRate * months / 12);
  const monthly = total / months;
  if (result) result.innerHTML = `წლიური განაკვეთი: <b>${(annualRate*100).toFixed(0)}%</b><br>სულ გადასახდელი: <b>₾ ${total.toFixed(2)}</b><br>თვეში: <b>₾ ${monthly.toFixed(2)}</b>`;
});
