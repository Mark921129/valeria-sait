const base = import.meta.env.BASE_URL;

export const careerSince = 2022;
export const careerYears = new Date().getFullYear() - careerSince;

export const studentWorks = [
  { src: `${base}assets/uploads/student-an-valeria-85.jpg`, name: 'Ан Валерия', score: 85 },
  { src: `${base}assets/uploads/student-kondrashin-84.jpg`, name: 'Кондрашин Михаил Андреевич', score: 84 },
  { src: `${base}assets/uploads/student-kopyl-82.jpg`, name: 'Копыл Станислав Сергеевич', score: 82 },
  { src: `${base}assets/uploads/student-khadizha-82.jpg`, name: 'Раимбек кызы Хадиджа', score: 82 },
];

export const publications = [
  {
    title:
      'Эффективные механизмы взаимодействия органов власти и подведомственных образовательных организаций',
    journal: 'Международный научный журнал «Вестник науки»',
    meta: '№ 11 (104), т. 5 · ISSN 2712-8849 · 29.11.2026',
    spravka: `${base}assets/uploads/doc-1.pdf`,
    certificate: `${base}assets/uploads/doc-2.pdf`,
  },
  {
    title:
      'Сравнительный анализ отечественного и зарубежного опыта организации управления государственной службой',
    journal: 'Международный научный журнал «Вестник науки»',
    meta: '№ 1 (94), т. 4 · ISSN 2712-8849 · 25.01.2026',
    spravka: `${base}assets/uploads/doc-1-alt.pdf`,
    certificate: `${base}assets/uploads/doc-2-alt.pdf`,
  },
];

export const infourokMaterials = [
  {
    title: 'Тест Module 6 Spotlight 4',
    url: 'https://infourok.ru/test-module-6-spotlight-4-8195516.html',
    scan: `${base}assets/uploads/cert-infourok-spotlight4-test.jpg`,
    id: 'ПЦ96265696',
    date: '14.04.2026',
  },
  {
    title: 'Презентация «Was/Were» Spotlight 5',
    url: 'https://infourok.ru/prezentaciya-was-were-spotlight-5-8195500.html',
    scan: `${base}assets/uploads/cert-infourok-spotlight5-was-were.jpg`,
    id: 'АЙ81006844',
    date: '14.04.2026',
  },
];

export const galleryItems = [
  {
    title: 'Игропрактика «Pro-функциональность: перезагрузка» (сертификат, 2025)',
    tag: 'Депобразования',
    href: `${base}assets/uploads/dubrovina-portfolio.pdf`,
    thumb: `${base}assets/uploads/dubrovina-cert-thumb.jpg`,
  },
  {
    title: 'Урок с интерактивной панелью и презентацией',
    tag: 'Практика',
    href: `${base}assets/uploads/photo-lesson-presentation.jpg`,
    thumb: `${base}assets/uploads/photo-lesson-presentation.jpg`,
  },
  {
    title: 'Рабочее место учителя · Spotlight 5 · 6А',
    tag: 'Школа № 20',
    href: `${base}assets/uploads/photo-classroom-desk.jpg`,
    thumb: `${base}assets/uploads/photo-classroom-desk.jpg`,
  },
  {
    title: 'Портрет наставника метафорами',
    tag: 'Наставничество',
    href: `${base}assets/uploads/infographic-mentor-metaphors.jpg`,
    thumb: `${base}assets/uploads/infographic-mentor-metaphors.jpg`,
  },
  {
    title: 'Портрет наставляемого метафорами',
    tag: 'Наставничество',
    href: `${base}assets/uploads/infographic-mentee-metaphors.jpg`,
    thumb: `${base}assets/uploads/infographic-mentee-metaphors.jpg`,
  },
];

export const documents = [
  {
    title: 'Сертификат — игропрактика «Pro-функциональность» (Дубровина В.В.)',
    topic: 'ПК · 2025',
    href: `${base}assets/uploads/dubrovina-portfolio.pdf`,
    format: 'PDF',
  },
  { title: 'Справка о публикации — взаимодействие органов власти и школ', topic: 'Вестник науки', href: `${base}assets/uploads/doc-1.pdf`, format: 'PDF' },
  { title: 'Сертификат о публикации — взаимодействие органов власти и школ', topic: 'Вестник науки', href: `${base}assets/uploads/doc-2.pdf`, format: 'PDF' },
  { title: 'Справка о публикации — управление госслужбой', topic: 'Вестник науки', href: `${base}assets/uploads/doc-1-alt.pdf`, format: 'PDF' },
  { title: 'Сертификат о публикации — управление госслужбой', topic: 'Вестник науки', href: `${base}assets/uploads/doc-2-alt.pdf`, format: 'PDF' },
  { title: 'Свидетельство Инфоурок — тест Spotlight 4', topic: 'Методика', href: `${base}assets/uploads/cert-infourok-spotlight4-test.jpg`, format: 'JPG' },
  { title: 'Свидетельство Инфоурок — Was/Were Spotlight 5', topic: 'Методика', href: `${base}assets/uploads/cert-infourok-spotlight5-was-were.jpg`, format: 'JPG' },
  { title: 'Дипломы учеников — I степень', topic: 'Достижения', href: `${base}assets/uploads/diplomas-1.pdf`, format: 'PDF' },
  { title: 'Дипломы учеников — II степень', topic: 'Достижения', href: `${base}assets/uploads/diplomas-2.pdf`, format: 'PDF' },
  { title: 'Сертификаты', topic: 'Конкурсы', href: `${base}assets/uploads/certs-bundle.pdf`, format: 'PDF' },
  { title: 'Благодарственные письма', topic: 'Школа', href: `${base}assets/uploads/letters-thanks.pdf`, format: 'PDF' },
  { title: 'Сертификат СТиЭМ — Дубровина В.В.', topic: 'Проекты', href: `${base}assets/uploads/cert-stiem.pdf`, format: 'PDF' },
  { title: 'Сертификат куратора', topic: 'Проекты', href: `${base}assets/uploads/cert-curator.jpg`, format: 'JPG' },
];

export const nav = [
  { id: 'portrait', label: 'Обо мне' },
  { id: 'method', label: 'Методика' },
  { id: 'publications', label: 'Публикации' },
  { id: 'projects', label: 'Проекты' },
  { id: 'gallery', label: 'Фото' },
  { id: 'students', label: 'Ученики' },
  { id: 'docs', label: 'Материалы' },
  { id: 'contact', label: 'Контакты' },
];

export const skillChips = ['ФГОС', 'Коммуникативный подход', 'Цифровые ресурсы', 'Инфоурок', 'Spotlight'];

export const methodTheme =
  'Формирование коммуникативной компетенции обучающихся средствами цифровых образовательных ресурсов на уроках английского и китайского языков';

export const methodTabs = [
  {
    id: 'mo',
    label: 'МО и объединения',
    items: [
      {
        time: '2025',
        title: 'Игропрактика «Pro-функциональность: перезагрузка»',
        text: 'Обмен опытом, компетенции педагога — сертификат Департамента образования (г. Южно-Сахалинск).',
      },
      {
        time: '2024–2025',
        title: 'Школьное МО учителей иностранных языков',
        text: 'Заседания, обмен практиками по оцениванию устной речи (МАОУ СОШ № 20).',
      },
      {
        time: '2023–2024',
        title: 'Районное / городское МО',
        text: 'Творческая группа по цифровым инструментам на уроке иностранного языка.',
      },
    ],
  },
  {
    id: 'open',
    label: 'Разработки (Инфоурок)',
    cards: infourokMaterials.map((m) => ({
      meta: `Инфоурок · ${m.date}`,
      title: m.title,
      text: `Свидетельство № ${m.id}. Материал размещён на infourok.ru и прошёл модерацию.`,
      href: m.url,
      scan: m.scan,
    })),
  },
  {
    id: 'pubs',
    label: 'Публикации',
    list: publications.map((p) => `«${p.title}» — ${p.journal}, ${p.meta}`),
  },
  {
    id: 'expert',
    label: 'Конкурсы и кураторство',
    list: [
      'Сертификат игропрактики «Pro-функциональность» — 2025 г.',
      'Сертификат куратора проекта (СТиЭМ) — Дубровина В.В.',
      'Дипломы и сертификаты учеников — см. разделы «Ученики» и «Материалы».',
      'Благодарственные письма — в материалах портфолио.',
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
    title: 'Кураторство (СТиЭМ)',
    text: 'Сопровождение проектной деятельности — сертификат в разделе материалов.',
    href: `${base}assets/uploads/cert-stiem.pdf`,
  },
];

export const projectModal = {
  title: 'Проект «Language Bridge»',
  body:
    'Развитие устной речи и межкультурной коммуникации через короткие видеообращения на английском и китайском.',
  points: [
    'Подготовка лексики → запись → взаимооценивание → рефлексия',
    'Продукты учеников, рост мотивации, метапредметные УУД',
    'Сценарий и материалы — в портфолио',
  ],
};

export const upbringingTimeline = [
  { time: 'Класс', title: 'Классное руководство', text: 'Традиции класса, самоуправление, индивидуальная работа с семьями.' },
  { time: 'Внеурочка', title: 'Speaking Club / кружок китайского', text: 'Развитие речи и знакомство с культурой стран изучаемого языка.' },
  { time: 'События', title: 'Тематические дни', text: 'Halloween · 春节 · День переводчика — сценарии и фотоотчёты.' },
];

export const healthCards = [
  { title: 'На уроке', text: 'Физкультминутки, гимнастика для глаз, чередование устной и письменной работы, дозировка экрана.' },
  { title: 'Психологический комфорт', text: 'Поддерживающая обратная связь, снижение языковой тревожности.' },
  { title: 'Цифровая гигиена', text: 'Инфоурок, Wordwall, Quizlet; правила безопасной работы онлайн.' },
];

export const stats = [
  { value: 2, suffix: '', label: 'статьи в журнале «Вестник науки»' },
  { value: 2, suffix: '', label: 'разработки на Инфоурок (Spotlight)' },
  { value: 4, suffix: '', label: 'работы учеников в галерее (82–85 баллов)' },
  { value: 85, suffix: '', label: 'наивысший балл работы ученика' },
];