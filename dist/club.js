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
  about: ['Кто мы','About us'],
  membership: ['Клубные карты','Membership'],
  process: ['Как это работает','How it works'],
  terms: ['Условия','Terms'],
  concierge: ['Консьерж','Concierge'],
  choose: ['Выбрать карту','Choose your card'],
  join: ['Вступить в клуб','Become a member'],
  freedom: [
    'Вещами сегодня трудно удивить. Настоящая редкость — свободный вечер, нужная дверь, которая открывается сразу, и поездка, где ни о чём не пришлось думать.',
    'The real luxuries are a free evening, a door that opens at the right moment and a trip where every detail has been handled.'
  ],
  time: [
    'Crazy Rich создан для тех, кто ценит своё время выше любых покупок. Вы решаете, чего хотите. Мы берём на себя всё, что стоит между желанием и результатом.',
    'Crazy Rich is for people who value time above possessions. Tell us what you want. We take care of everything between the idea and the result.'
  ],
  who: [
    'Crazy Rich — независимый консьерж-сервис. Мы организуем поездки, события и повседневные дела. Работаем в ваших интересах и выбираем поставщиков под ваш запрос.',
    'Crazy Rich is an independent private concierge and lifestyle management service. We work for you and select suppliers to fit each request.'
  ],
  eight: ['Все восемь направлений доступны на любом уровне членства.', 'All eight services are available at every membership level.'],
  noFees: ['Мы зарабатываем только на членстве. Не берём комиссий от поставщиков и ничего не прибавляем к их ценам.', 'Membership is our only source of revenue. We take no supplier commissions and add no markups.'],
  turn: ['Нажмите на карту, чтобы перевернуть её и узнать, что входит в членство.', 'Select a card to turn it over and see what’s included.'],
  flip: ['Перевернуть карту','Flip the card'],
  period: ['Период членства','Membership period'],
  month: ['Месяц','Month'],
  year: ['Год','Year'],
  perMonth: ['месяц','month'],
  perYear: ['год','year'],
  deal: ['Годовое членство — 12 месяцев по цене 10.', 'Annual membership gives you 12 months for the price of 10.'],
  compare: ['Сравнить уровни','Compare levels'],
  each: ['Каждый следующий уровень включает всё, что есть в предыдущем.', 'Each level includes everything in the one before it.'],
  yes: ['Включено','Included'],
  no: ['Не включено','Not included'],
  example: ['Пример запроса','Sample request'],
  separate: ['Объём запросов и порядок обслуживания закрепляются в договоре членства. Услуги поставщиков оплачиваются отдельно.', 'Your membership agreement defines the number of requests and service terms. Supplier services are billed separately.'],
  feesNote: ['Услуги поставщиков оплачиваются отдельно.', 'Supplier services are billed separately.'],
  idea: ['Обсудить идею','Discuss an idea'],
  contract: ['Полные условия закрепляются в договоре членства.', 'Your membership agreement sets out the full terms.'],
  personal: ['Личный консьерж','Personal concierge'],
  personalTitle: ['Назовите желание.','Name it.'],
  message: ['Сообщение консьержу','Message to your concierge'],
  draft: ['В Telegram откроется черновик для @CRAZZZY_RICH. Отправку подтверждаете вы.', 'Your draft will open in Telegram for @CRAZZZY_RICH. You choose when to send it.'],
  open: ['Открыть Telegram','Open Telegram'],
  close: ['Закрыть','Close'],
  greeting: ['Здравствуйте! ', 'Hello! '],
  joinDraft: ['Хочу вступить в Crazy Rich. Расскажите об условиях клуба.', 'I’m interested in joining Crazy Rich. Could you share the membership details?'],
  personalDraft: ['Хочу обсудить запрос с консьержем Crazy Rich.', 'I have a request for the Crazy Rich concierge.'],
  ideaDraft: ['Хочу обсудить с вами одну идею.', 'I have a special request in mind.']
};

const isRu = () => document.documentElement.lang === 'ru';
const localized = ([ru,en]) => isRu() ? ru : en;
const tr = key => localized(copy[key]);
const club = document.querySelector('#club');
const header = document.querySelector('#masthead');
const menu = document.querySelector('#mobile-menu');
const menuToggle = document.querySelector('#menu-toggle');
const nav = document.querySelector('.main-nav');
const soundControl = document.querySelector('#audio-toggle');
const dialog = document.querySelector('#contact');
const note = document.querySelector('#note');

function renderClub() {
  const list = items => items.map(pair => '<li>'+localized(pair)+'</li>').join('');
  club.querySelector('.principles').innerHTML = principles.map(([label, ...pair]) =>
    `<div><dt lang="en">${label}</dt><dd>${localized(pair)}</dd></div>`).join('');
  club.querySelector('.service-grid').innerHTML = services.map(([id, label, ru, en]) =>
    `<button class="service" data-service="${id}" aria-haspopup="dialog">
       <img src="assets/collection/${id}.svg" alt="">
       <strong lang="en">${label}</strong><span>${localized([ru,en])}</span>
     </button>`).join('');
  club.querySelector('.fees').innerHTML = list(pricing);
  club.querySelector('.steps').innerHTML = processSteps.map(([label,...pair],i) =>
    `<li><span aria-hidden="true">0${i+1}</span><div><h3 lang="en">${label}</h3><p>${localized(pair)}</p></div></li>`).join('');
  club.querySelector('.wishes').innerHTML = list(ideas);
  const termList = club.querySelector('.terms-list');
  const expanded = Array.from(termList.children, row => row.open);
  termList.innerHTML = terms.map(([label,text],i) =>
    `<details ${expanded[i] ? 'open' : ''}><summary>${localized(label)}</summary><p>${localized(text)}</p></details>`).join('');
}

function localize(lang) {
  document.documentElement.lang = lang;
  document.title = tr('title');
  document.querySelectorAll('[data-lang]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
  });
  document.querySelectorAll('[data-i18n]').forEach(item => {
    item.textContent = tr(item.dataset.i18n);
  });
  document.querySelectorAll('.dismiss').forEach(el => el.setAttribute('aria-label', tr('close')));
  menuToggle.setAttribute('aria-label',tr('menu'));
  renderClub();
  window.dispatchEvent(new Event('language'));
}
function setMenu(open) {
  menu.hidden = !open;
  menuToggle.setAttribute('aria-expanded', String(open));
}
function openClub() {
  club.hidden = false;
  header.classList.add('inside');
  header.querySelector('.wordmark').href = '#home';
  soundControl.hidden = true;
  menuToggle.hidden = nav.hidden = false;
  window.scrollTo({top:0,behavior:'instant'});
  club.querySelector('h1').focus({preventScroll:true});
}
function openDraft(title, text) {
  dialog.querySelector('h2').textContent = title;
  note.value = tr('greeting') + text;
  dialog.showModal();
}

document.querySelectorAll('[data-lang]').forEach(button => {
  button.addEventListener('click', () => localize(button.dataset.lang));
});
document.querySelectorAll('[data-logout]').forEach(button => {
  button.addEventListener('click', () => {
    history.replaceState(null, '', location.pathname + location.search);
    club.hidden = menuToggle.hidden = nav.hidden = true;
    header.classList.remove('inside');
    header.querySelector('.wordmark').removeAttribute('href');
    soundControl.hidden = false;
    setMenu(false);
    club.querySelectorAll('details').forEach(item => item.open = false);
    note.value = '';
    window.scrollTo({top:0,behavior:'instant'});
    window.dispatchEvent(new Event('logout'));
  });
});
document.querySelectorAll('[data-contact]').forEach(button => {
  button.addEventListener('click', () => {
    const kind = button.dataset.contact;
    openDraft(tr(kind === 'personal' ? 'personalTitle' : kind), tr(kind+'Draft'));
  });
});
club.querySelector('.service-grid').addEventListener('click', event => {
  const button = event.target.closest('[data-service]');
  if (!button) return;
  const service = services.find(row => row[0] === button.dataset.service);
  openDraft(service[1],localized(service.slice(4)));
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
