const labs = [{"number":"01","repo":"lab1","title":"Обязанности каждого кота","category":"HTML","tags":["HTML","Списки","Ссылки","Изображения"],"description":"HTML-страница о домашних обязанностях котов","details":"Отработка структуры HTML-документа: заголовки, текстовые блоки, списки, ссылки и изображения.","icon":"🐈","accent":"coral","url":"https://github.com/mkakshinskaya-pixel/Web-Design/tree/main/lab1"},{"number":"02","repo":"lab1.1","title":"Мой город — Борисов","category":"HTML/CSS","tags":["HTML","CSS","Информационная страница"],"description":"Страница о городе Борисове","details":"Организация содержательного многораздельного сайта с тематическими секциями.","icon":"🏙️","accent":"blue","url":"https://github.com/mkakshinskaya-pixel/Web-Design/tree/main/lab1.1"},{"number":"03","repo":"lab 2-3","title":"Сравнение автомобилей","category":"HTML/CSS","tags":["HTML","CSS","Таблицы"],"description":"Сравнение Lamborghini, Jaguar и Voyah","details":"Практика создания таблиц и оформления сравнительной информации средствами HTML и CSS.","icon":"🚘","accent":"violet","url":"https://github.com/mkakshinskaya-pixel/Web-Design/tree/main/lab%202-3"},{"number":"04","repo":"lab2.2","title":"Hyundai — сравнение моделей","category":"HTML/CSS","tags":["HTML","CSS","Manrope","Сравнение"],"description":"Сравнение моделей Hyundai","details":"Визуальная подача нескольких моделей: отдельные секции, типографика и структурированное сравнение.","icon":"🚙","accent":"blue","url":"https://github.com/mkakshinskaya-pixel/Web-Design/tree/main/lab2.2"},{"number":"05","repo":"lab.4","title":"Селекторы CSS","category":"CSS","tags":["HTML","CSS","Селекторы","Формы"],"description":"CSS-селекторы, оформление блоков и форм","details":"Использование селекторов элементов, классов и идентификаторов для оформления частей документа.","icon":"🎨","accent":"coral","url":"https://github.com/mkakshinskaya-pixel/Web-Design/tree/main/lab.4"},{"number":"06","repo":"lab 5","title":"Позиционирование элементов","category":"CSS","tags":["CSS","position","z-index"],"description":"Позиционирование элементов и слои","details":"Изучение положения элементов относительно обычного потока документа и других объектов.","icon":"📐","accent":"violet","url":"https://github.com/mkakshinskaya-pixel/Web-Design/tree/main/lab%205"},{"number":"07","repo":"lab 6","title":"Макет на CSS Grid","category":"HTML/CSS","tags":["HTML","CSS Grid","Сетка"],"description":"Макет страницы на CSS Grid","details":"Практика построения двумерной сетки, определения колонок и строк и размещения блоков.","icon":"▦","accent":"blue","url":"https://github.com/mkakshinskaya-pixel/Web-Design/tree/main/lab%206"},{"number":"08","repo":"lab 7","title":"Функции JavaScript","category":"JavaScript","tags":["JavaScript","Функции","Массивы","Объекты"],"description":"Функции, массивы и объекты JavaScript","details":"Закрепление базовых конструкций JavaScript и написание функций для обработки разных типов данных.","icon":"⌘","accent":"coral","url":"https://github.com/mkakshinskaya-pixel/Web-Design/tree/main/lab%207"},{"number":"09","repo":"lab 8","title":"To-Do List","category":"JavaScript","tags":["JavaScript","DOM","localStorage","Фильтрация"],"description":"Список задач с фильтрацией и сохранением","details":"Страница динамически создаёт элементы списка и обновляет их состояние. Данные сохраняются между перезагрузками благодаря localStorage.","icon":"✓","accent":"mint","url":"https://github.com/mkakshinskaya-pixel/Web-Design/tree/main/lab%208"},{"number":"10","repo":"lab 9","title":"Курсы валют Беларусбанка","category":"JavaScript","tags":["JavaScript","Promise","async/await","Fetch API","Node.js"],"description":"Курсы валют через Fetch API и Node.js","details":"Изучение асинхронного выполнения JavaScript, Promise, async/await, Fetch API и взаимодействия клиента с сервером.","icon":"↗","accent":"blue","url":"https://github.com/mkakshinskaya-pixel/Web-Design/tree/main/lab%209"},{"number":"11","repo":"10","title":"Интерактивный список и форма","category":"jQuery","tags":["jQuery","События","DOM","Формы"],"description":"Интерактивный список и форма на jQuery","details":"Практика выбора элементов страницы, обработки действий пользователя и изменения содержимого интерфейса с помощью jQuery.","icon":"✳","accent":"violet","url":"https://github.com/mkakshinskaya-pixel/Web-Design/tree/main/10"},{"number":"12","repo":"lab 11","title":"Адаптивная сетка Bootstrap","category":"Bootstrap","tags":["Bootstrap 5","Grid","Адаптивность","Компоненты"],"description":"Адаптивная сетка на Bootstrap 5","details":"Использование сеточной системы Bootstrap 5.3.3 для построения структуры, которая подстраивается под ширину экрана.","icon":"▤","accent":"mint","url":"https://github.com/mkakshinskaya-pixel/Web-Design/tree/main/lab%2011"}];

const viewport = document.getElementById('labViewport');
const dots = document.getElementById('labDots');
const counter = document.getElementById('labCounter');
const cleanSentence = value => String(value || '').replace(/[.!?…]+\s*$/, '');
const makeTags = tags => tags.map(tag => `<span class="work-tag">${tag}</span>`).join('');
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
          <div class="lab-card-art" aria-hidden="true"><span class="card-icon">${lab.icon}</span><i class="card-orbit orbit-one"></i><i class="card-orbit orbit-two"></i></div>
          <div class="lab-card-body"><h3>${lab.title}</h3><p>${cleanSentence(lab.description)}</p></div>
          <div class="lab-card-bottom"><button type="button" class="details-link" data-lab-details="${lab.index}">Подробнее <span>↗</span></button><a href="${lab.url}" target="_blank" rel="noopener" aria-label="Открыть ${lab.title} на GitHub">GitHub ↗</a></div>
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
