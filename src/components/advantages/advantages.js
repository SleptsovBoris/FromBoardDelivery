const advantagesData = [
  {
    title: 'Растоможка груза',
    icon: '/images/board.svg',
    text: 'Мы берём на себя все формальности и бумажную волокиту, связанную с растаможкой груза',
  },
  {
    title: 'Надёжная упаковка',
    icon: '/images/package.svg',
    text: 'Все товары упаковываются нашими специалистами с особым вниманием к деталям, гарантируя, что они дойдут в безопасности и в отличном состоянии',
  },
  {
    title: 'Быстро и выгодно',
    icon: '/images/delivery.svg',
    text: 'Мы предлагаем быструю и выгодную доставку, чтобы вы могли насладиться покупками как можно скорее.',
  },
  {
    title: 'Удобный сервис',
    icon: '/images/best-support.svg',
    text: 'Стремимся сделать процесс доставки максимально удобным для вас, чтобы опыт остался приятным и беззаботным',
  },
  {
    title: 'Прозрачность работы',
    icon: '/images/clear-info.svg',
    text: 'Мы предоставляем полный контроль над каждым этапом доставки, от момента заказа до момента прибытия заказа',
  },
  {
    title: 'Страхование груза',
    icon: '/images/guarantee.svg',
    text: 'Наше страхование обеспечивает полную защиту и покрытие почти все неприятные и неожиданные ситуации',
  },
];

export function renderAdvantages() {
  const container = document.getElementById('advantages-grid');
  if (!container) return;

  // prettier-ignore
  container.innerHTML = advantagesData.map(item => 
    `<li class="advantage-card">
      <img src=${item.icon} alt=${item.title} loading="lazy">
      <div class="advantage-card-text">
        <h2 class="advantage-card-text-title">${item.title}</h2>
        <p>${item.text}</p>
      </div>
    </li>`
  ).join('');
}
