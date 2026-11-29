const base = import.meta.env.BASE_URL;

export const studentWorks = [
  { src: `${base}assets/uploads/student-an-valeria-85.jpg`, name: 'Ан Валерия', score: 85 },
  { src: `${base}assets/uploads/student-kondrashin-84.jpg`, name: 'Кондрашин Михаил Андреевич', score: 84 },
  { src: `${base}assets/uploads/student-kopyl-82.jpg`, name: 'Копыл Станислав Сергеевич', score: 82 },
  { src: `${base}assets/uploads/student-khadizha-82.jpg`, name: 'Раимбек кызы Хадиджа', score: 82 },
];

export const documents = [
  { title: 'Дипломы учеников — I степень', topic: 'Достижения', href: `${base}assets/uploads/diplomas-1.pdf`, format: 'PDF' },
  { title: 'Дипломы учеников — II степень', topic: 'Достижения', href: `${base}assets/uploads/diplomas-2.pdf`, format: 'PDF' },
  { title: 'Сертификаты', topic: 'Конкурсы', href: `${base}assets/uploads/certs-bundle.pdf`, format: 'PDF' },
  { title: 'Благодарственные письма', topic: 'Школа', href: `${base}assets/uploads/letters-thanks.pdf`, format: 'PDF' },
  { title: 'Сертификат СТиЭМ — Дубровина В.В.', topic: 'ПК', href: `${base}assets/uploads/cert-stiem.pdf`, format: 'PDF' },
  { title: 'Сертификат куратора', topic: 'Проекты', href: `${base}assets/uploads/cert-curator.jpg`, format: 'JPG' },
];

export const nav = [
  { id: 'portrait', label: 'Обо мне' },
  { id: 'method', label: 'Методика' },
  { id: 'projects', label: 'Проекты' },
  { id: 'students', label: 'Ученики' },
  { id: 'results', label: 'Итоги' },
  { id: 'docs', label: 'Материалы' },
  { id: 'contact', label: 'Контакты' },
];

export const skillChips = ['ФГОС', 'Коммуникативный подход', 'Цифровые ресурсы', 'Zoom · Wordwall · Quizlet'];

export const methodTheme =
  '«Формирование коммуникативной компетенции обучающихся средствами цифровых образовательных ресурсов на уроках английского и китайского языков»';

export const methodTabs = [
  {
    id: 'mo',
    label: 'МО и объединения',
    items: [
      {
        time: '2024–2025',
        title: 'Школьное МО учителей иностранных языков',
        text: 'Участие в заседаниях, обмен практиками по оцениванию устной речи.',
      },
      {
        time: '2023–2024',
        title: 'Районное / городское МО',
        text: 'Работа в творческой группе по цифровым инструментам на уроке языка.',
      },
    ],
  },
  {
    id: 'open',
    label: 'Открытые уроки',
    cards: [
      { meta: 'Открытый урок · English', title: '«Town and travel» — диалогическая речь', text: '5–6 класс. Wordwall + ролевые диалоги.' },
      { meta: 'Открытый урок · 中文', title: 'Тоны и приветствия', text: 'Начальный уровень. Пиньинь, аудирование, парная практика.' },
      { meta: 'Мастер-класс', title: 'Quizlet как домашний тренажёр', text: 'Для коллег: наборы и отслеживание активности класса.' },
    ],
  },
  {
    id: 'talks',
    label: 'Выступления',
    list: [
      'Семинар «Цифровая поддержка урока иностранного языка» — докладчик',
      'Педсовет ОУ — выступление по функциональной грамотности',
      'Вебинар / конференция — добавьте свои',
    ],
  },
  {
    id: 'pubs',
    label: 'Публикации',
    list: [
      'Статья / методическая разработка на сайте ОУ или в сборнике',
      'Публикация сценария внеурочного занятия',
      'Размещение материалов в методическом банке',
    ],
  },
  {
    id: 'expert',
    label: 'Жюри и наставничество',
    list: [
      'Член жюри школьного этапа олимпиады по английскому языку',
      'Рецензент конкурсных работ учащихся',
      'Наставник для молодых педагогов (при наличии)',
    ],
  },
];

export const projects = [
  {
    id: 'language-bridge',
    title: 'Language Bridge',
    text: 'Межклассный проект: видеооткрытки на EN и 中文 для партнёрской школы / класса.',
    featured: true,
  },
  {
    title: 'Неделя иностранных языков',
    text: 'Станционные игры, викторины Wordwall, выставка творческих работ.',
  },
  {
    title: 'Социальная инициатива',
    text: 'Лингвоволонтёрство: помощь младшим в подготовке устных заданий.',
  },
];

export const projectModal = {
  title: 'Проект «Language Bridge»',
  body:
    'Цель — развить навыки устной речи и межкультурной коммуникации через создание коротких видеообращений на двух языках.',
  points: [
    'Этапы: подготовка лексики → запись → взаимооценивание → рефлексия',
    'Результаты: продукты учеников, рост мотивации, метапредметные навыки',
    'Архив: сценарий, отзывы, фото/видео с уроков',
  ],
};

export const upbringingTimeline = [
  { time: 'Класс', title: 'Классное руководство', text: 'Традиции класса, самоуправление, работа с семьями.' },
  { time: 'Внеурочка', title: 'Speaking Club / кружок китайского', text: 'Речь и культура стран изучаемого языка.' },
  { time: 'События', title: 'Тематические дни', text: 'Halloween · 春节 · День переводчика — сценарии и фотоматериалы.' },
];

export const healthCards = [
  { title: 'На уроке', text: 'Физкультминутки, гимнастика для глаз, чередование форм, дозировка экрана.' },
  { title: 'Психологический комфорт', text: 'Право на ошибку, поддерживающая обратная связь, снижение языковой тревожности.' },
  { title: 'Цифровая гигиена', text: 'Безопасные сервисы, правила онлайн-работы, паузы при дистанте.' },
];

export const stats = [
  { value: 92, suffix: '%', label: 'качество обученности (пример)' },
  { value: 100, suffix: '%', label: 'успеваемость (пример)' },
  { value: 18, suffix: '', label: 'призёров олимпиад' },
  { value: 4, suffix: '', label: 'года положительной динамики' },
];