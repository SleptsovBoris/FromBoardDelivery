export const toast = (options = {}) => {
  const { message = '', type = 'success', duration = 4000 } = options;
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.textContent = message;
  container.appendChild(t);

  requestAnimationFrame(() => t.classList.add('show'));

  t.addEventListener('click', () => removeToast(t));

  const timeoutId = setTimeout(() => removeToast(t), duration);

  function removeToast(el) {
    clearTimeout(timeoutId);
    el.classList.remove('show');
    el.addEventListener('transitionend', () => el.remove(), { once: true });
  }

  return {
    dismiss: () => removeToast(t),
  };
};
