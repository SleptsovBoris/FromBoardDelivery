import { isValidLength, isEmail, isPhone, validateForm, attachInputListeners } from '../../validation';
import { toast } from '../toast/toast';

const rules = [
  {
    selector: '#contact-name',
    validate: v => isValidLength(v, 3, 15),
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
    validate: v => isValidLength(v, 3, 50),
    errorId: 'contact-topic-error',
    message: 'От 3 до 50 символов',
  },
  {
    selector: '#contact-question',
    validate: v => isValidLength(v, 3, 500),
    errorId: 'contact-question-error',
    message: 'От 3 до 500 символов',
  },
];

const endpoint = 'https://jsonplaceholder.typicode.com/posts';

function handleContactSubmit(e) {
  e.preventDefault();
  const form = e.currentTarget;
  validateForm(form, rules, async validatedForm => {
    const formData = Object.fromEntries(new FormData(validatedForm).entries());
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        toast({ message: 'Заявка отправлена', type: 'success', duration: 3500 });
      } else {
        toast({ message: 'Ошибка отправки', type: 'error', duration: 5000 });
      }
    } catch (err) {
      console.error('Network error:', err);
    }
  });
}

export function listenContactForm() {
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    attachInputListeners(contactForm);
    contactForm.addEventListener('submit', handleContactSubmit);
  }
}
