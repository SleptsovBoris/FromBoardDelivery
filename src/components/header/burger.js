export function handleBurger() {
  const burger = document.querySelector('[data-burger]');
  const menu = document.querySelector('[data-menu]');
  const menuItems = document.querySelectorAll('[data-menu-item]');
  const overlay = document.querySelector('[data-menu-overlay]');

  if (!burger || !menu || !menuItems || !overlay) return;

  const closeMenu = () => {
    burger.classList.remove('burger--active');
    overlay.classList.remove('overlay--active');
    menu.classList.remove('menu--active');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Открыть меню');
  };

  const openMenu = () => {
    burger.classList.add('burger--active');
    overlay.classList.add('overlay--active');
    menu.classList.add('menu--active');
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'Закрыть меню');
  };

  burger.addEventListener('click', () => {
    if (menu.classList.contains('menu--active')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  overlay?.addEventListener('click', closeMenu);
  menuItems?.forEach(el => el.addEventListener('click', closeMenu));

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('menu--active')) {
      closeMenu();
    }
  });
}
