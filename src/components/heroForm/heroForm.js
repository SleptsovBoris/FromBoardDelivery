import { isValidLength, isEmail, isNumber, isPhone, validateForm, attachInputListeners } from '../../validation';

const rules = [
  {
    selector: '#clc-name',
    validate: v => isValidLength(v.length, 3, 15),
    errorId: 'clc-name-error',
    message: 'От 3 до 15 символов',
  },
  {
    selector: '#clc-email',
    validate: isEmail,
    errorId: 'clc-email-error',
    message: 'Ваш email (@)',
  },
  {
    selector: '#clc-phone',
    validate: isPhone,
    errorId: 'clc-phone-error',
    message: '11 цифр',
  },
  {
    selector: '#clc-area',
    validate: isNumber,
    errorId: 'clc-area-error',
    message: 'Размер доставки (> 0)',
  },
  {
    selector: '#clc-weight',
    validate: isNumber,
    errorId: 'clc-weight-error',
    message: 'Вес доставки (> 0)',
  },
  {
    selector: '#clc-country',
    validate: v => isValidLength(v.length, 3, 30),
    errorId: 'clc-country-error',
    message: 'От 3 до 30 символов',
  },
  {
    selector: '#clc-city',
    validate: v => isValidLength(v.length, 3, 30),
    errorId: 'clc-city-error',
    message: 'От 3 до 30 символов',
  },
  {
    selector: '#clc-delivery-region',
    validate: v => isValidLength(v.length, 3, 30),
    errorId: 'clc-delivery-region-error',
    message: 'От 3 до 30 символов',
  },
  {
    selector: '#clc-delivery-city',
    validate: v => isValidLength(v.length, 3, 30),
    errorId: 'clc-delivery-city-error',
    message: 'От 3 до 30 символов',
  },
];

function handleCalculatorSubmit(e) {
  e.preventDefault();
  const form = e.currentTarget;
  validateForm(form, rules, validatedForm => {
    console.log('Ваша заявка была успешно принята, ожидайте ответа на указанную Вами почту!', validatedForm);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const calculatorForm = document.getElementById('calculator-form');
  if (calculatorForm) {
    attachInputListeners(calculatorForm);
    calculatorForm.addEventListener('submit', handleCalculatorSubmit);
  }
});
