const form = document.querySelector('form');

function validateField(field) {
    const errorEl = field.type === "radio" 
        ? field.closest('fieldset').querySelector('.error-message') /* Keep going out until you find a fieldset from the selected input */ 
        : field.parentElement.querySelector('.error-message'); /* Does not distinguish between p or span... */

    if (!field.validity.valid) {
        // Checks on the input - for a dataset
        errorEl.textContent = field.dataset.error || "This field is required";
        return false;
    }

    errorEl.textContent = "";
    return true;
}

form.querySelectorAll('input, textarea').forEach(input => {
    input.addEventListener('blur', () => {
        validateField(input);
    })
})

form.addEventListener("submit", function (e) {
    e.preventDefault(); /* Will stop immediately submitting. */

    let isValid = true;

    const fields = form.querySelectorAll('input, textarea');

    fields.forEach(field => {
        const fieldValid = validateField(field);
        if (!fieldValid) {
            isValid = false;
        }
    })

    if (isValid) {
        // send form data
        form.reset();
    } else {
        form.querySelector(':invalid').focus(); /* Focus on the first element that is incorrect. */
    }

});