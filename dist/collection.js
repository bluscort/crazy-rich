'use strict';

// Russian and English descriptions follow Membership Collection 2027, pp. 3–14.
const principles = [
  ['Access', 'Возможности за пределами стандартных предложений.', 'Options beyond the usual selection.'],
  ['Time', 'Поиск, переписка и согласования больше не занимают ваш день.', 'We take care of the research, correspondence and logistics.'],
  ['Transparency', 'Вы видите настоящую стоимость каждой услуги.', 'You see the original price of every service.'],
  ['Discretion', 'Ваши планы и личные данные остаются между нами.', 'Your plans and personal details stay private.']
];

const services = [
  ['jet', 'Private aviation', 'Рейсы под ваш график', 'Flights on your schedule',
    'Помогите подобрать частный рейс.', 'I’d like to arrange a private flight.'],
  ['yacht', 'Yachts & marine', 'От вечера в море до сезона', 'An evening at sea or a full season',
    'Хочу обсудить аренду яхты.', 'I’d like to charter a yacht.'],
  ['villa', 'Hotels & private residences', 'Сьюты, виллы, резиденции', 'Suites, villas and private residences',
    'Помогите подобрать отель или частную резиденцию.', 'Please help me find a hotel or a private residence.'],
  ['trip', 'Travel & experiences', 'Маршруты, которых нет в каталогах', 'Journeys beyond the guidebooks',
    'Хочу спланировать путешествие по индивидуальному маршруту.', 'I’d like to plan a custom trip.'],
  ['events', 'Events & entertainment', 'Премьеры, ужины, закрытые вечера', 'Premieres, dinners and private events',
    'Хочу обсудить организацию вечера.', 'I’d like help planning an evening.'],
  ['shop', 'Personal shopping', 'Редкие вещи и подарки', 'Rare finds and gifts',
    'Помогите найти особенную вещь.', 'I’m looking for a hard-to-find item.'],
  ['car', 'Ground transportation', 'Автомобили и водители', 'Cars and chauffeurs',
    'Хочу подобрать автомобиль или организовать трансфер.', 'I’d like to arrange a car or a transfer.'],
  ['lifestyle', 'Lifestyle management', 'Дом, семья, повседневные дела', 'Home, family and everyday arrangements',
    'Мне нужна помощь в организации повседневных дел.', 'I’d like help managing everyday arrangements.']
];

const pricing = [
  ['Вы получаете оригинальные предложения поставщиков.', 'You receive original quotes from suppliers.'],
  ['Передаём первичные документы по каждому бронированию.', 'We provide the original paperwork for every booking.'],
  ['Показываем полную стоимость до подтверждения.', 'You see the full cost before you approve.'],
  ['Независимо сравниваем предложения и объясняем разницу.', 'We compare offers independently and explain the differences.']
];

const levels = [
  {
    name: 'Bronze', kind: 'Access', month: 350, year: 3500,
    tagline: 'Smart access to luxury.', role: 'Request-based concierge',
    description: ['Вы пишете консьержу, когда нужна помощь.', 'Contact a concierge whenever you need help.'],
    features: [
      ['Поиск и подбор вариантов по всем восьми направлениям', 'Research across all eight service areas'],
      ['Сравнение предложений разных поставщиков', 'Independent comparison of supplier offers'],
      ['Бронирование и подтверждение', 'Reservations and confirmations'],
      ['Оригинальные цены и документы поставщиков', 'Original supplier prices and documents']
    ],
    example: ['Нужна вилла на Сардинии на десять дней в июле, с поваром и причалом.', 'Find me a villa in Sardinia for ten days in July, with a chef and a private dock.']
  },
  {
    name: 'Silver', kind: 'Convenience', month: 750, year: 7500,
    tagline: 'More access. Less effort.', role: 'Personal concierge',
    description: ['Консьерж, который знает вас и ваши привычки.', 'A concierge who knows you and your preferences.'],
    features: [
      ['Всё, что входит в Bronze', 'Everything in Bronze'],
      ['Закреплённый персональный консьерж', 'A dedicated personal concierge'],
      ['Профиль ваших предпочтений в отелях, кухне и отдыхе', 'A personal profile of your tastes, favourite places and habits'],
      ['Персональные подборки и разработка путешествий', 'Personal recommendations and custom travel itineraries']
    ],
    example: ['Хочу с женой на неделю к морю. Как в прошлый раз, только тише.', 'A week at the seaside with my wife. Somewhere like last time, just quieter.']
  },
  {
    name: 'Gold', kind: 'Freedom', month: 1500, year: 15000,
    tagline: 'Your lifestyle, orchestrated.', role: 'Lifestyle management',
    description: ['Ведём ваши поездки и дела от начала до конца.', 'We manage entire trips and projects from start to finish.'],
    features: [
      ['Всё, что входит в Silver', 'Everything in Silver'],
      ['Комплексная организация путешествий', 'End-to-end travel planning'],
      ['Круглосуточная поддержка в поездках', '24/7 support while travelling'],
      ['Координация всех поставщиков и заблаговременное планирование', 'Supplier coordination and proactive planning'],
      ['Обслуживание членов семьи', 'Concierge services for your family']
    ],
    example: ['Рейс задержали на три часа. Передвиньте трансфер, ужин и заезд в отель.', 'My flight is three hours late. Please reschedule my transfer, dinner and hotel check-in.']
  },
  {
    name: 'Diamond', kind: 'Lifestyle', month: 3500, year: 35000,
    tagline: 'Your life. Seamlessly managed.', role: 'Private lifestyle office', limited: true,
    description: ['Личная команда ведёт ваши планы, поездки и проекты.', 'A private team to coordinate your plans, travel and projects.'],
    features: [
      ['Всё, что входит в Gold', 'Everything in Gold'],
      ['Персональный ассистент', 'A private lifestyle assistant'],
      ['Годовое планирование и полное сопровождение поездок', 'Annual planning and full travel coordination'],
      ['Взаимодействие с вашим офисом', 'Direct coordination with your office'],
      ['Семейная логистика и личные проекты', 'Family logistics and personal projects']
    ],
    example: ['Спланируйте год. Школьные каникулы детей, переезд на лето и юбилей в сентябре.', 'Plan the year around the school holidays, a summer move and an anniversary in September.']
  }
];

const comparison = [
  [['Консьерж и доступ к услугам', 'Concierge & access'], true,true,true,true],
  [['Прозрачные цены','Transparent pricing'], true,true,true,true],
  [['Персональный консьерж','Personal concierge'], false,true,true,true],
  [['Планирование поездок','Travel planning'], false,['Базовое','Basic'],['Полное','Full'],['Полное','Full']],
  [['Поддержка в поездках','Travel assistance'], false,false,true,true],
  [['Заблаговременное планирование','Proactive management'], false,false,true,true],
  [['Персональный ассистент','Private lifestyle assistant'], false,false,false,true]
];

const processSteps = [
  ['Request','Расскажите, что вам нужно. Достаточно одного сообщения.', 'Tell us what you have in mind. One message is enough.'],
  ['Curation','Изучаем рынок, проверяем доступность и подбираем предложения.', 'We research the market, check availability and shortlist the options.'],
  ['Approval','Вы получаете варианты, оригинальные цены и условия. Выбор за вами.', 'Review the options, original prices and terms. The choice is yours.'],
  ['Execution','Организуем всё и координируем исполнение до конца.', 'We make the arrangements and manage every step through completion.']
];

const ideas = [
  ['Остров, арендованный только для вас', 'An island reserved just for you'],
  ['Частный концерт для узкого круга', 'An intimate concert for your guests'],
  ['Исторический дворец, закрытый на один вечер', 'A historic palace to yourselves for the evening'],
  ['Кругосветное путешествие по вашему маршруту', 'A journey around the world on your own itinerary']
];

const terms = [
  [['Оплата и срок','Payment and duration'],
    ['Членство оплачивается вперёд, за месяц или за год. Оно начинает действовать после подтверждения оплаты.', 'Membership is paid in advance, monthly or annually. It starts when payment is confirmed.']],
  [['Запросы','Requests'],
    ['Принимаем запросы в согласованном канале связи. Объём запросов и порядок ответа зависят от уровня и указаны в договоре.', 'Send requests through the agreed communication channel. Request limits and response procedures depend on your level and are defined in your agreement.']],
  [['Услуги третьих сторон','Third-party services'],
    ['Перелёты, проживание, аренда и другие услуги не входят в стоимость членства. Они оплачиваются по цене поставщика и на его условиях, включая правила отмены и возврата.', 'Flights, accommodation, rentals and other supplier services are billed separately. Supplier prices and terms apply, including cancellation and refund policies.']],
  [['Подтверждение','Approval'],
    ['Мы ничего не бронируем без вашего согласия. Цены и доступность действительны на момент предложения и могут измениться до подтверждения.', 'We never book without your approval. Prices and availability are current when quoted and may change before confirmation.']],
  [['Физическое сопровождение','In-person assistance'],
    ['Присутствие сотрудника на месте согласуется отдельно и оплачивается дополнительно.', 'On-site staff assistance is arranged separately at an additional cost.']],
  [['Дополнительные расходы','Additional expenses'],
    ['Проезд, доставку, сборы и другие расходы по запросу согласуем с вами заранее.', 'We agree travel, delivery, fees and other expenses with you in advance.']],
  [['Конфиденциальность','Privacy'],
    ['Передаём поставщикам только те данные и детали запроса, которые нужны для его выполнения.', 'We only share the personal details suppliers need to fulfil your request.']],
  [['Ограничения','Restrictions'],
    ['Мы не выполняем запросы, которые нарушают закон или права других людей.', 'We decline requests that break the law or violate the rights of others.']]
];
