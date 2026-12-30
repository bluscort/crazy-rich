'use strict';
const copy = {
  title: ['CRAZY RICH — Закрытый консьерж-клуб','CRAZY RICH — Private concierge club'],
  access: ['Вход в клуб Crazy Rich','Crazy Rich club access'],
  password: ['Введите пароль','Enter password'],
  enter: ['Войти в клуб','Enter the club'],
  wrong: ['Неверный пароль. Попробуйте ещё раз.','Wrong password. Try again.'],
  empty: ['Введите пароль для входа.','Enter your password to continue.'],
  secure: ['Откройте сайт по HTTPS для входа.','Open the site over HTTPS to enter.'],
  hidePass: ['Скрыть пароль','Hide password'],
  showPass: ['Показать пароль','Show password'],
  spinning: ['Проверяем пароль…','Checking password…'],
  success: ['Добро пожаловать','Welcome to the club'],
  pull: ['Потянуть рычаг','Pull the lever'],
  sound: ['Звук автомата','Slot sounds'],
  exit: ['Выйти','Sign out'],
  contact: ['Связаться с консьержем','Contact concierge'],
  menu: ['Меню','Menu'],
  services: ['Услуги','Services'],
  clubServices: ['Услуги клуба','Club services'],
  about: ['О клубе','The club'],
  concierge: ['Консьерж','Concierge'],
  privateClub: ['Закрытый консьерж-клуб','Private concierge club'],
  devil: ['Дьявол','The devil'],
  works: ['работает','works'],
  forYou: ['на вас.','for you.'],
  join: ['Вступить в клуб','Join the club'],
  jet: ['Частная авиация','Private jets'],
  jetInfo: ['Назовите маршрут, дату и число пассажиров. Подберём борт и согласуем вылет. Организуем встречу у трапа.', 'Where to, when and how many passengers? We’ll find your jet and arrange your airport transfer.'],
  jetCta: ['Обсудить вылет','Plan a flight'],
  casino: ['Казино','Casino'],
  casinoInfo: ['Ужин в Монако, затем стол в казино. Вы выбираете вечер и компанию. Мы уточним условия входа, забронируем ресторан и организуем трансфер.', 'Dinner in Monaco, then a table at the casino. Pick your date and your company. We’ll check entry requirements, book dinner and arrange your ride.'],
  casinoCta: ['Спланировать вечер','Plan a night out'],
  auto: ['Автомобили','Cars'],
  autoInfo: ['Суперкар на выходные или автомобиль с водителем к прилёту. Скажите, где нужны ключи. Подберём машину и согласуем подачу.', 'A supercar for the weekend or a chauffeur at arrivals. Tell us where to meet you with the keys. We’ll source the car and arrange delivery.'],
  autoCta: ['Подобрать автомобиль','Find a car'],
  watch: ['Часы','Watches'],
  watchInfo: ['Пришлите фото часов или номер модели. Найдём предложения, уточним комплектацию и условия покупки. Вы решаете, какие примерить.', 'Send a photo or a reference number. We’ll source options and check what comes with each watch. You choose which one to try on.'],
  watchCta: ['Найти часы','Source a watch'],
  big: ['Клуб тех, кто играет по⁠-⁠крупному.', 'A private club for people who play big.'],
  how: ['В Crazy Rich у вас один личный консьерж. Ему можно доверить весь маршрут, от вылета до последнего бронирования.', 'One personal concierge ties it all together. We handle the whole itinerary, from takeoff to your last reservation.'],
  process: ['Напишите в Telegram, чтобы обсудить вступление. Консьерж расскажет об условиях и разберёт ваш первый запрос.', 'Message us on Telegram about joining. Your concierge will explain membership and discuss your first request.'],
  personal: ['Личный консьерж','Personal concierge'],
  personalTitle: ['Назовите желание.','Name it.'],
  message: ['Сообщение консьержу','Message to your concierge'],
  draft: ['В Telegram откроется черновик для @CRAZZZY_RICH. Отправку подтверждаете вы.', 'Your draft will open in Telegram for @CRAZZZY_RICH. You choose when to send it.'],
  open: ['Открыть Telegram','Open Telegram'],
  close: ['Закрыть','Close'],
  joinDraft: ['Здравствуйте! Хочу вступить в Crazy Rich. Расскажите об условиях клуба.', 'Hello! I’m interested in joining Crazy Rich. Could you share the membership details?'],
  personalDraft: ['Здравствуйте! Хочу обсудить запрос с личным консьержем Crazy Rich.', 'Hello! I have a request for the Crazy Rich concierge.'],
  jetDraft: ['Здравствуйте! Помогите подобрать частный самолёт.','Hello! I’d like to arrange a private flight.'],
  casinoDraft: ['Здравствуйте! Хочу спланировать вечер в казино.','Hello! I’d like to plan a night at the casino.'],
  autoDraft: ['Здравствуйте! Помогите подобрать автомобиль для поездки.','Hello! I’d like to book a car for my trip.'],
  watchDraft: ['Здравствуйте! Помогите найти часы. Могу прислать фото или номер модели.', 'Hello! I’m looking for a watch. I can share a photo or reference number.']
};

const tr = key => copy[key][document.documentElement.lang === 'ru' ? 0 : 1];
const club = document.querySelector('#club');
const menu = document.querySelector('#mobile-menu');
const menuToggle = document.querySelector('#menu-toggle');
const nav = document.querySelector('.main-nav');
const soundControl = document.querySelector('#audio-toggle');
const dialog = document.querySelector('#contact');
const note = document.querySelector('#note');
const serviceNames = ['jet','casino','auto','watch'];

function localize(lang) {
  document.documentElement.lang = lang;
  document.title = tr('title');
  document.querySelectorAll('[data-lang]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
  });
  document.querySelectorAll('[data-i18n]').forEach(item => {
    item.textContent = tr(item.dataset.i18n);
  });
  dialog.querySelector('.dismiss').setAttribute('aria-label',tr('close'));
  menuToggle.setAttribute('aria-label',tr('menu'));
  window.dispatchEvent(new Event('language'));
}
function setMenu(open) {
  menu.hidden = !open;
  menuToggle.setAttribute('aria-expanded', String(open));
}
function currentService(name) {
  document.querySelectorAll('.offer').forEach(offer => {
    const active = offer.dataset.offer === name;
    const control = offer.querySelector('h3 button');
    control.setAttribute('aria-expanded', String(active));
    control.setAttribute('aria-disabled',String(active));
    offer.querySelector('.detail').hidden = !active;
  });
  document.querySelectorAll('.photo').forEach(photo => photo.classList.toggle('active',photo.dataset.scene === name));
}
for (const name of serviceNames) {
  const article = document.createElement('article');
  article.className = 'offer';
  article.dataset.offer = name;
  article.innerHTML = `
    <h3><button aria-controls="${name}-info"><span data-i18n="${name}"></span><i aria-hidden="true"></i></button></h3>
    <div id="${name}-info" class="detail">
      <p data-i18n="${name}Info"></p>
      <button data-contact="${name}" data-i18n="${name}Cta"></button>
    </div>`;
  article.querySelector('h3 button').addEventListener('click', () => {
    currentService(name);
    article.scrollIntoView({block:'nearest'});
  });
  club.querySelector('.offers').appendChild(article);
}
currentService(serviceNames[0]);

function openClub() {
  club.hidden = false;
  soundControl.hidden = true;
  menuToggle.hidden = nav.hidden = false;
  window.scrollTo({top:0,behavior:'instant'});
  club.querySelector('h1').focus({preventScroll:true});
}

document.querySelectorAll('[data-lang]').forEach(button => {
  button.addEventListener('click', () => localize(button.dataset.lang));
});
document.querySelectorAll('[data-logout]').forEach(button => {
  button.addEventListener('click', () => {
    history.replaceState(null, '', location.pathname + location.search);
    club.hidden = menuToggle.hidden = nav.hidden = true;
    soundControl.hidden = false;
    setMenu(false);
    currentService(serviceNames[0]);
    window.scrollTo({top:0,behavior:'instant'});
    window.dispatchEvent(new Event('logout'));
  });
});
document.querySelectorAll('[data-contact]').forEach(button => {
  button.addEventListener('click', () => {
    const kind = button.dataset.contact;
    dialog.querySelector('h2').textContent = tr(kind === 'personal' ? 'personalTitle' : kind);
    note.value = tr(kind+'Draft');
    dialog.showModal();
  });
});
dialog.querySelector('.dismiss').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientY < rect.top || event.clientX > rect.right || event.clientY > rect.bottom) dialog.close();
});
menuToggle.addEventListener('click', () => setMenu(menu.hidden));
document.addEventListener('click', event => {
  if (!menu.hidden && !menuToggle.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !menu.hidden) {
    setMenu(false);
    menuToggle.focus();
  }
});
localize('ru');
const heroPhoto = new Image();
heroPhoto.src = 'assets/boulevard.webp';
