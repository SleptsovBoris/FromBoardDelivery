export const isEmail = value => {
  return value.includes('@') && value !== '';
};

export const isPhone = value => {
  const digits = value.replace(/\D/g, '');
  return digits.length === 11 && /^[78]/.test(digits);
};

export const isNumber = value => {
  const num = parseFloat(value);
  return !isNaN(num) && isFinite(num) && num > 0;
};

export const isValidLength = (str, min, max) => {
  const len = str?.length ?? 0;
  return len >= min && len <= max;
};

export function showError(formElement, errorId, message) {
  const errorElement = formElement.querySelector(`#${errorId}`);
  if (errorElement) {
    errorElement.textContent = message;
    errorElement.classList.add('show');
  }
  const inputId = errorId.replace('-error', '');
  const inputElement = formElement.querySelector(`#${inputId}`);
  if (inputElement) {
    inputElement.classList.add('error');
  }
}

export function validateForm(form, rules, onSuccess) {
  clearErrors(form);
  let isValid = true;

  for (const rule of rules) {
    const input = form.querySelector(rule.selector);
    if (!input) continue;
    const value = input.value.trim();
    if (!rule.validate(value)) {
      showError(form, rule.errorId, rule.message);
      isValid = false;
    }
  }

  if (isValid && onSuccess) onSuccess(form);
}

export function clearErrors(formElement) {
  if (!formElement) return;
  formElement.querySelectorAll('.error-message').forEach(error => {
    error.classList.remove('show');
    error.textContent = '';
  });
  formElement.querySelectorAll('input, textarea, select').forEach(input => {
    input.classList.remove('error');
  });
}

const handleInputError = function () {
  this.classList.remove('error');
  const errorElement = this.closest('form').querySelector(`#${this.id}-error`);
  if (errorElement) {
    errorElement.textContent = '';
    errorElement.classList.remove('show');
  }
};

export function attachInputListeners(formElement) {
  if (!formElement) return;
  const inputs = formElement.querySelectorAll('.form-input');
  inputs.forEach(input => {
    input.addEventListener('input', handleInputError);
  });
}
