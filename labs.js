const labs = [{"number":"01","repo":"lab1","title":"Обязанности каждого кота","category":"HTML","tags":["HTML","Списки","Ссылки","Изображения"],"description":"HTML-страница о домашних обязанностях котов","details":"Отработка структуры HTML-документа: заголовки, текстовые блоки, списки, ссылки и изображения.","icon":"paw","accent":"coral","url":"https://mkakshinskaya-pixel.github.io/1.2/"},{"number":"02","repo":"lab1.1","title":"Мой город","category":"HTML/CSS","tags":["HTML","CSS","Информационная страница"],"description":"Страница о городе Борисове","details":"Организация содержательного многораздельного сайта с тематическими секциями.","icon":"city","accent":"blue","url":"https://mkakshinskaya-pixel.github.io/1/"},{"number":"03","repo":"lab 2-3","title":"Сравнение автомобилей","category":"HTML/CSS","tags":["HTML","CSS","Таблицы"],"description":"Сравнение Lamborghini, Jaguar и Voyah","details":"Практика создания таблиц и оформления сравнительной информации средствами HTML и CSS.","icon":"car","accent":"violet","url":"https://mkakshinskaya-pixel.github.io/2/"},{"number":"04","repo":"lab2.2","title":"Hyundai","category":"HTML/CSS","tags":["HTML","CSS","Manrope","Сравнение"],"description":"Сравнение моделей Hyundai","details":"Визуальная подача нескольких моделей: отдельные секции, типографика и структурированное сравнение.","icon":"car","accent":"blue","url":"https://mkakshinskaya-pixel.github.io/2.2/"},{"number":"05","repo":"lab.4","title":"Селекторы CSS","category":"CSS","tags":["HTML","CSS","Селекторы","Формы"],"description":"CSS-селекторы, оформление блоков и форм","details":"Использование селекторов элементов, классов и идентификаторов для оформления частей документа.","icon":"palette","accent":"coral","url":"https://mkakshinskaya-pixel.github.io/4/"},{"number":"06","repo":"lab 5","title":"Позиционирование элементов","category":"CSS","tags":["CSS","position","z-index"],"description":"Позиционирование элементов и слои","details":"Изучение положения элементов относительно обычного потока документа и других объектов.","icon":"ruler","accent":"violet","url":"https://mkakshinskaya-pixel.github.io/5.1/"},{"number":"07","repo":"lab 6","title":"Макет на CSS Grid","category":"HTML/CSS","tags":["HTML","CSS Grid","Сетка"],"description":"Макет страницы на CSS Grid","details":"Практика построения двумерной сетки, определения колонок и строк и размещения блоков.","icon":"grid","accent":"blue","url":"https://mkakshinskaya-pixel.github.io/6/"},{"number":"08","repo":"lab 7","title":"Функции JavaScript","category":"JavaScript","tags":["JavaScript","Функции","Массивы","Объекты"],"description":"Функции, массивы и объекты JavaScript","details":"Закрепление базовых конструкций JavaScript и написание функций для обработки разных типов данных.","icon":"code","accent":"coral","url":"https://mkakshinskaya-pixel.github.io/7.2/"},{"number":"09","repo":"lab 8","title":"To-Do List","category":"JavaScript","tags":["JavaScript","DOM","localStorage","Фильтрация"],"description":"Список задач с фильтрацией и сохранением","details":"Страница динамически создаёт элементы списка и обновляет их состояние. Данные сохраняются между перезагрузками благодаря localStorage.","icon":"checklist","accent":"mint","url":"https://mkakshinskaya-pixel.github.io/8/"},{"number":"10","repo":"lab 9","title":"Курсы валют Беларусбанка","category":"JavaScript","tags":["JavaScript","Promise","async/await","Fetch API","Node.js"],"description":"Курсы валют через Fetch API и Node.js","details":"Изучение асинхронного выполнения JavaScript, Promise, async/await, Fetch API и взаимодействия клиента с сервером.","icon":"currency","accent":"blue","url":"https://mkakshinskaya-pixel.github.io/10/"},{"number":"11","repo":"10","title":"Интерактивный список и форма","category":"jQuery","tags":["jQuery","События","DOM","Формы"],"description":"Интерактивный список и форма на jQuery","details":"Практика выбора элементов страницы, обработки действий пользователя и изменения содержимого интерфейса с помощью jQuery.","icon":"sliders","accent":"violet","url":"https://mkakshinskaya-pixel.github.io/10query/"},{"number":"12","repo":"lab 11","title":"Адаптивная сетка Bootstrap","category":"Bootstrap","tags":["Bootstrap 5","Grid","Адаптивность","Компоненты"],"description":"Адаптивная сетка на Bootstrap 5","details":"Использование сеточной системы Bootstrap 5.3.3 для построения структуры, которая подстраивается под ширину экрана.","icon":"layers","accent":"mint","url":"https://mkakshinskaya-pixel.github.io/11/"}];

const viewport = document.getElementById('labViewport');
const dots = document.getElementById('labDots');
const counter = document.getElementById('labCounter');
const cleanSentence = value => String(value || '').replace(/[.!?…]+\s*$/, '');
const makeTags = tags => tags.map(tag => `<span class="work-tag">${tag}</span>`).join('');
const iconSvg = {
  paw: '<circle cx="8" cy="8" r="2.2"/><circle cx="16" cy="6" r="2.2"/><circle cx="24" cy="8" r="2.2"/><circle cx="30" cy="14" r="2"/><path d="M8 23c0-5 5-9 11-9s11 4 11 9c0 4-4 5-7 3-3-2-5-2-8 0-4 2-7 1-7-3Z"/>',
  city: '<path d="M6 29V11l9-5v23M15 14h13v15M10 15h1m-1 5h1m-1 5h1m9-7h2m4 0h1m-7 5h2m4 0h1M4 29h27"/>',
  car: '<path d="m5 21 2-7a3 3 0 0 1 3-2h14a3 3 0 0 1 3 2l2 7v6h-3v-3H8v3H5zM8 20h18M10 24h.1M24 24h.1M11 12l2-5h10l2 5"/>',
  palette: '<path d="M18 4a14 14 0 1 0 0 28h2a3 3 0 0 0 2-5c-1-2 0-4 3-4h2a5 5 0 0 0 5-5C32 10 26 4 18 4Z"/><circle cx="11" cy="15" r="1.5"/><circle cx="17" cy="10" r="1.5"/><circle cx="24" cy="13" r="1.5"/>',
  ruler: '<path d="m7 28 21-21 5 5-21 21zM12 23l3 3m1-8 3 3m1-8 3 3m1-8 3 3"/>',
  grid: '<rect x="5" y="5" width="26" height="26" rx="3"/><path d="M18 5v26M5 18h26"/>',
  code: '<path d="m13 10-8 8 8 8M23 10l8 8-8 8M21 6l-6 24"/>',
  checklist: '<rect x="8" y="5" width="22" height="27" rx="3"/><path d="m12 13 2 2 4-4m3 3h5m-12 8 2 2 4-4m3 3h5"/>',
  currency: '<path d="M7 12a12 12 0 0 1 20-4l3 3M30 11V5m0 6h-6M29 22a12 12 0 0 1-20 4l-3-3m0 0v6m0-6h6M18 11v14m4-10c0-2-2-3-4-3h-3m0 0v6h4c2 0 4 1 4 3s-2 4-5 4h-3"/>',
  sliders: '<path d="M5 10h10m6 0h10M5 24h4m6 0h16M15 6v8M9 20v8M21 6v8"/>',
  layers: '<path d="m18 5 14 8-14 8-14-8zM4 19l14 8 14-8M4 25l14 8 14-8"/>'
};
const renderIcon = key => `<svg class="card-icon-svg" viewBox="0 0 36 36" aria-hidden="true" focusable="false">${iconSvg[key] || iconSvg.grid}</svg>`;
let visibleLabs = [];
let carouselInstance = null;
let activeIndex = 0;

function renderCarousel(filter = 'all') {
  visibleLabs = labs.map((lab, index) => ({ ...lab, index })).filter(lab => {
    if (filter === 'all') return true;
    if (filter === 'HTML') return ['HTML/CSS', 'CSS', 'HTML'].includes(lab.category);
    return lab.category === filter;
  });
  activeIndex = 0;
  if (carouselInstance) { carouselInstance.dispose(); carouselInstance = null; }

  if (!visibleLabs.length) {
    viewport.innerHTML = '';
    dots.innerHTML = '';
    counter.textContent = '';
    return;
  }

  viewport.innerHTML = `<div id="labsBootstrapCarousel" class="carousel slide labs-bootstrap-carousel" data-bs-interval="false" data-bs-touch="true">
    <div class="carousel-inner">${visibleLabs.map((lab, i) => `
      <div class="carousel-item${i === 0 ? ' active' : ''}" data-slide-index="${i}">
        <article class="lab-card accent-${lab.accent}" data-slide="${i}" data-lab-card="${lab.index}" role="button" tabindex="0" aria-label="Открыть информацию о работе ${lab.number}: ${lab.title}">
          <div class="lab-card-top"><span class="category-label">${lab.category}</span></div>
          <div class="lab-card-art" aria-hidden="true"><span class="card-icon">${renderIcon(lab.icon)}</span><i class="card-orbit orbit-one"></i><i class="card-orbit orbit-two"></i></div>
          <div class="lab-card-body"><h3>${lab.title}</h3><p>${cleanSentence(lab.description)}</p></div>
          <div class="lab-card-bottom"><button type="button" class="details-link" data-lab-details="${lab.index}">Подробнее <span>↗</span></button><a href="${lab.url}" target="_blank" rel="noopener" aria-label="Открыть сайт ${lab.title}">Открыть сайт ↗</a></div>
        </article>
      </div>`).join('')}</div>
    </div>`;

  dots.innerHTML = visibleLabs.map((lab, i) => `<button class="carousel-dot${i === 0 ? ' active' : ''}" type="button" data-dot="${i}" aria-label="Показать работу ${lab.number}" aria-current="${i === 0 ? 'true' : 'false'}"></button>`).join('');
  const element = document.getElementById('labsBootstrapCarousel');
  carouselInstance = new bootstrap.Carousel(element, { interval: false, ride: false, touch: true, wrap: true });
  element.addEventListener('slid.bs.carousel', event => {
    activeIndex = event.to;
    updateCarousel();
  });
  updateCarousel();
}

function updateCarousel() {
  const total = visibleLabs.length;
  const slides = [...document.querySelectorAll('#labsBootstrapCarousel .carousel-item')];
  slides.forEach((slide, i) => {
    slide.classList.toggle('is-prev', total > 1 && i === (activeIndex - 1 + total) % total);
    slide.classList.toggle('is-next', total > 1 && i === (activeIndex + 1) % total);
    slide.querySelector('.lab-card')?.setAttribute('aria-hidden', i === activeIndex ? 'false' : 'true');
  });
  [...dots.children].forEach((dot, i) => {
    dot.classList.toggle('active', i === activeIndex);
    dot.setAttribute('aria-current', i === activeIndex ? 'true' : 'false');
  });
  counter.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
}

function moveCarousel(direction) {
  if (!carouselInstance || visibleLabs.length < 2) return;
  direction < 0 ? carouselInstance.prev() : carouselInstance.next();
}

function openDetails(index) {
  const lab = labs[index];
  if (!lab) return;
  document.getElementById('labModalTitle').textContent = lab.title;
  document.getElementById('modalDescription').textContent = cleanSentence(lab.description);
  document.getElementById('modalTags').innerHTML = makeTags(lab.tags);
  document.getElementById('modalDetails').textContent = cleanSentence(lab.details);
  document.getElementById('modalGithub').href = lab.url;
  bootstrap.Modal.getOrCreateInstance(document.getElementById('labModal')).show();
}

renderCarousel();
document.addEventListener('click', event => {
  const detailsButton = event.target.closest('[data-lab-details]');
  if (detailsButton) {
    openDetails(Number(detailsButton.dataset.labDetails));
    return;
  }

  const card = event.target.closest('[data-lab-card]');
  if (card && !event.target.closest('a, button')) {
    openDetails(Number(card.dataset.labCard));
    return;
  }

  const filterButton = event.target.closest('[data-filter]');
  if (filterButton) {
    document.querySelectorAll('.filter-btn').forEach(button => button.classList.toggle('active', button === filterButton));
    renderCarousel(filterButton.dataset.filter);
  }
  if (event.target.closest('[data-carousel-prev]')) moveCarousel(-1);
  if (event.target.closest('[data-carousel-next]')) moveCarousel(1);
  const dot = event.target.closest('[data-dot]');
  if (dot && carouselInstance) carouselInstance.to(Number(dot.dataset.dot));
});

document.addEventListener('keydown', event => {
  const card = event.target.closest('[data-lab-card]');
  if (card && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    openDetails(Number(card.dataset.labCard));
  }
});

document.querySelectorAll('#labsNavbar .nav-link[href^="#"]').forEach(link => {
  link.addEventListener('click', () => {
    const menu = document.getElementById('labsNavbar');
    if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  });
});
