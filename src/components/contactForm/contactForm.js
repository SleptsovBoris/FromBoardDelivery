import { isValidLength, isEmail, isPhone, validateForm, attachInputListeners } from '../../validation';

const rules = [
  {
    selector: '#contact-name',
    validate: v => isValidLength(v.length, 3, 15),
    errorId: 'contact-name-error',
    message: 'От 3 до 15 символов',
  },
  {
    selector: '#contact-email',
    validate: isEmail,
    errorId: 'contact-email-error',
    message: 'Ваш email (@)',
  },
  {
    selector: '#contact-phone',
    validate: isPhone,
    errorId: 'contact-phone-error',
    message: '11 цифр',
  },
  {
    selector: '#contact-topic',
    validate: v => isValidLength(v.length, 3, 50),
    errorId: 'contact-topic-error',
    message: 'От 3 до 50 символов',
  },
  {
    selector: '#contact-question',
    validate: v => isValidLength(v.length, 3, 500),
    errorId: 'contact-question-error',
    message: 'От 3 до 500 символов',
  },
];

function handleContactSubmit(e) {
  e.preventDefault();
  const form = e.currentTarget;
  validateForm(form, rules, validatedForm => {
    console.log('Форма успешно отправлена:', validatedForm);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    attachInputListeners(contactForm);
    contactForm.addEventListener('submit', handleContactSubmit);
  }
});
