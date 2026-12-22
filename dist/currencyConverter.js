"use strict";
const rates = { GEL: 1, USD: 2.7, EUR: 2.95, GBP: 3.45 };
const form = document.querySelector("#currencyForm");
const result = document.querySelector("#currencyResult");
form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const amount = Number((document.querySelector("#amount"))?.value);
    const from = (document.querySelector("#from"))?.value;
    const to = (document.querySelector("#to"))?.value;
    if (!amount || amount < 0) {
        if (result)
            result.innerHTML = '<span class="error">შეიყვანეთ სწორი თანხა.</span>';
        return;
    }
    const gel = amount * rates[from];
    const converted = gel / rates[to];
    if (result)
        result.innerHTML = `${amount.toFixed(2)} ${from} = <b>${converted.toFixed(2)} ${to}</b><br><span class="muted">სასწავლო კურსით</span>`;
});
