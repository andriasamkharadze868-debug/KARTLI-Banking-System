"use strict";
const form = document.querySelector("#atmForm");
const result = document.querySelector("#atmResult");
const demoCard = "4000000000000001";
const demoPin = "1234";
let attempts = 0;
form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const card = (document.querySelector("#card"))?.value.trim() ?? "";
    const pin = (document.querySelector("#pin"))?.value.trim() ?? "";
    if (attempts >= 3) {
        if (result)
            result.innerHTML = '<span class="error">ბარათი დროებით დაბლოკილია.</span>';
        return;
    }
    if (card === demoCard && pin === demoPin) {
        if (result)
            result.innerHTML = '<span class="success">ავტორიზაცია წარმატებულია! კეთილი იყოს თქვენი მობრძანება.</span>';
    }
    else {
        attempts++;
        if (result)
            result.innerHTML = `<span class="error">ბარათის ნომერი ან PIN არასწორია. დარჩენილია ${3 - attempts} მცდელობა.</span>`;
        if (attempts >= 3 && result)
            result.innerHTML += '<br><b class="error">ბარათი დაბლოკილია.</b>';
    }
});
