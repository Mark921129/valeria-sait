const base = import.meta.env.BASE_URL;
const u = (name) => `${base}assets/uploads/${name}`;
const DIPLOMA_JPG = 'diploma-bachelor-minin-2022.jpg?v=2';

export const careerSince = 2022;
export const careerYears = new Date().getFullYear() - careerSince;

export const portfolioMeta = {
  portfolioSince: '13.04.2024',
  address: 'Российская Федерация, Сахалинская обл., г. Южно-Сахалинск',
};

export const workDirections = ['Среднее общее образование (5–9 классы)'];

export const educationProfile = [
  {
    level: 'Бакалавриат',
    place: 'Мининский университет (Нижний Новгород)',
    detail:
      '44.03.05 Педагогическое образование (два профиля подготовки) · квалификация «Бакалавр» · 06.07.2022 · Гайдыш В.В.',
    href: u(DIPLOMA_JPG),
    pdf: u('diploma-bachelor-minin-2022.pdf'),
  },
  {
    level: 'Магистратура (в процессе)',
    place: 'Московский международный университет',
    detail: 'Направление «Государственное и муниципальное управление», защита ВКР — начало 2027 г.',
  },
];

/** @type {{ level: string, place: string, detail?: string, href?: string } | null} */
export const bachelorEducation = {
  level: 'Бакалавриат',
  place: 'ФГБОУ ВО «Нижегородский государственный педагогический университет им. К. Минина»',
  detail: 'Педагогическое образование (два профиля) · 06.07.2022',
  href: u(DIPLOMA_JPG),
};

/** @type {{ title: string, assigned: string, href?: string } | null} */
export const qualificationCategory = null;

export const careerTimeline = [
  {
    from: '09.2025',
    to: 'наст. время',
    org: 'МАОУ СОШ № 20, г. Южно-Сахалинск',
    subjects: 'Английский язык · Китайский язык',
  },
  {
    from: '09.2022',
    to: '09.2024',
    org: 'МБОУ «СОШ пгт. Южно-Курильск»',
    subjects: 'Иностранные языки',
  },
];

/** Главы портфолио — отдельные страницы /portfolio/:slug */
export const portfolioChapters = [
  {
    slug: 'overview',
    id: 'portfolio-overview',
    label: 'Общие сведения',
    title: '1. Общие сведения',
    lead: null,
  },
  {
    slug: 'certs',
    id: 'portfolio-certs',
    label: 'Сертификаты',
    title: '2. Мои сертификаты',
    lead: null,
  },
  {
    slug: 'pubs',
    id: 'portfolio-pubs',
    label: 'Публикации',
    title: '3. Публикации',
    lead: null,
  },
  {
    slug: 'pedagogy',
    id: 'portfolio-pedagogy',
    label: 'Педагогическая работа',
    title: '4. Педагогическая деятельность',
    lead: null,
  },
  {
    slug: 'extra',
    id: 'portfolio-extra',
    label: 'Внеурочка',
    title: '5. Внеурочная и воспитательная работа',
    lead: null,
  },
  {
    slug: 'method',
    id: 'portfolio-method',
    label: 'Методика',
    title: '6. Методическая деятельность',
    lead: null,
  },
  {
    slug: 'classroom',
    id: 'portfolio-classroom',
    label: 'Мат. база',
    title: '7. Материальная база',
    lead: null,
  },
  {
    slug: 'dpo',
    id: 'portfolio-dpo',
    label: 'ДПО',
    title: '8. Дополнительное профессиональное образование',
    lead: null,
  },
  {
    slug: 'copies',
    id: 'portfolio-copies',
    label: 'Копии документов',
    title: '9. Копии документов',
    lead: null,
  },
];

/** Что ещё нужно от педагога для полноты, как на Netfolio */
export const contentNeeds = [
  'Дата рождения (общие сведения).',
  'Квалификационная категория (если присвоена) и приказ/удостоверение.',
  'Телефон для связи (в портфолио).',
  'Фото материально-технической базы: кабинет, оборудование, СТЕМ/языковой уголок.',
  'Описание внеурочных кружков: расписание, численность, фото с занятий.',
  'Методическая деятельность: открытые уроки, курсовые, аттестационные листы (сканы).',
];

/** Работы, грамоты и дипломы учеников (не документы педагога). */
export const studentAchievements = [
  { src: `${base}assets/uploads/student-an-valeria-85.jpg`, name: 'Ан Валерия', cardTitle: 'Ан Валерия', score: 85 },
  {
    src: `${base}assets/uploads/student-kondrashin-84.jpg`,
    name: 'Кондрашин Михаил Андреевич',
    cardTitle: 'Кондрашин Михаил',
    score: 84,
  },
  { src: `${base}assets/uploads/student-kopyl-82.jpg`, name: 'Копыл Станислав Сергеевич', cardTitle: 'Копыл Станислав', score: 82 },
  { src: `${base}assets/uploads/student-khadizha-82.jpg`, name: 'Раимбек кызы Хадиджа', cardTitle: 'Раимбек кызы Хадиджа', score: 82 },
  {
    src: u('award-anuka-6a-first-2026.jpg'),
    name: 'Команда 6А',
    cardTitle: 'Команда 6А — «А ну-ка, девочки!»',
  },
  {
    src: u('award-marsh-mira-5g-2026.jpg'),
    name: '5 «Г» класс',
    cardTitle: '5 «Г» — «Марш Мира»',
  },
  {
    src: u('award-blago-yarmarka-5g-2026.jpg'),
    name: '5 «Г» класс',
    cardTitle: '5 «Г» — «Народы России»',
  },
  {
    src: u('student-ten-daniil-juniorjack-diploma-2.jpg'),
    name: 'Тен Даниил Антонович',
    cardTitle: 'Тен Даниил — Junior Jack',
  },
  {
    src: u('student-ponomarev-juniorjack-cert.jpg'),
    name: 'Пономарёв Григорий Петрович',
    cardTitle: 'Пономарёв Григорий — Junior Jack',
  },
  {
    src: u('student-olympiad-danilenko-8a-school-2022.jpg'),
    name: 'Даниленко Татьяна Андреевна',
    cardTitle: 'Даниленко Татьяна — олимпиада (школьный этап)',
  },
  {
    src: u('student-olympiad-shramko-5b-winner-2022.jpg'),
    name: 'Шрамко Георгий Андреевич',
    cardTitle: 'Шрамко Георгий — победитель олимпиады',
  },
  {
    src: u('student-olympiad-urusov-5b-prizer-2022.jpg'),
    name: 'Урусов Артём Андреевич',
    cardTitle: 'Урусов Артём — призёр олимпиады',
  },
  {
    src: u('student-olympiad-danilenko-municipal-2023.jpg'),
    name: 'Даниленко Татьяна Андреевна',
    cardTitle: 'Даниленко Татьяна — муниципальный этап',
  },
  {
    src: u('student-project-china-5b-2023.jpg'),
    name: '5 «Б» класс',
    cardTitle: 'Проект «Путешествие в Китай»',
  },
  {
    src: u('student-uchi-ru-urusov-2023.jpg'),
    name: 'Урусов Артём Андреевич',
    cardTitle: 'Урусов Артём — олимпиада Учи.ру',
  },
];

/** @deprecated use studentAchievements */
export const studentWorks = studentAchievements;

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

/** Мои сертификаты — только грамоты и сертификаты педагога (Netfolio: certificates). */
export const teacherCertGallery = [
  {
    title: '«БлогLishPredlog-2026»',
    href: u('cert-bloglishpredlog-2026.jpg'),
    thumb: u('cert-bloglishpredlog-2026.jpg'),
  },
  {
    title: 'Благодарность — «А ну-ка, девочки!»',
    href: u('blagodarnost-anuka-6a-dubrovina-2026.jpg'),
    thumb: u('blagodarnost-anuka-6a-dubrovina-2026.jpg'),
  },
  {
    title: 'Куратор СТиЭМ',
    href: u('cert-curator.jpg'),
    thumb: u('cert-curator.jpg'),
  },
  {
    title: 'Фестиваль СТиЭМ',
    href: u('cert-stiem.pdf'),
    thumb: u('cert-stiem-preview.jpg'),
  },
  {
    title: '«Рыжий Кот» — олимпиада по английскому (5 класс)',
    href: u('cert-ryzhiy-kot-english-5-2022.jpg'),
    thumb: u('cert-ryzhiy-kot-english-5-2022.jpg'),
  },
  {
    title: '«Рыжий Кот» — «Долго сказка сказывается...»',
    href: u('cert-ryzhiy-kot-skazka-winner-2022.jpg'),
    thumb: u('cert-ryzhiy-kot-skazka-winner-2022.jpg'),
  },
  {
    title: '«Осенняя симфония» — подготовка победителей',
    href: u('cert-ryzhiy-kot-autumn-winner-2022.jpg'),
    thumb: u('cert-ryzhiy-kot-autumn-winner-2022.jpg'),
  },
  {
    title: '«Осенняя симфония» — подготовка участников',
    href: u('cert-ryzhiy-kot-autumn-participant-2022.jpg'),
    thumb: u('cert-ryzhiy-kot-autumn-participant-2022.jpg'),
  },
  {
    title: '«Твори! Участвуй! Побеждай!» — классный руководитель',
    href: u('cert-tvp-urusov-craft-winner-2023.jpg'),
    thumb: u('cert-tvp-urusov-craft-winner-2023.jpg'),
  },
  {
    title: 'Грамота — 8 Марта (2023)',
    href: u('gramota-dubrovina-8march-2023.jpg'),
    thumb: u('gramota-dubrovina-8march-2023.jpg'),
  },
];

/** Фото кабинета и уроков — материальная база. */
export const classroomGallery = [
  {
    title: 'Урок с интерактивной панелью и презентацией',
    tag: 'Практика',
    href: u('photo-lesson-presentation.jpg'),
    thumb: u('photo-lesson-presentation.jpg'),
  },
  {
    title: 'Рабочее место учителя · Spotlight 5 · 6А',
    tag: 'Школа № 20',
    href: u('photo-classroom-desk.jpg'),
    thumb: u('photo-classroom-desk.jpg'),
  },
];

/** Наставничество — педагогическая деятельность. */
export const pedagogyGallery = [
  {
    title: 'Портрет наставника метафорами',
    tag: 'СТиЭМ · наставник',
    href: u('infographic-mentor-metaphors.jpg'),
    thumb: u('infographic-mentor-metaphors.jpg'),
  },
  {
    title: 'Портрет наставляемого метафорами',
    tag: 'СТиЭМ · наставляемый',
    href: u('infographic-mentee-metaphors.jpg'),
    thumb: u('infographic-mentee-metaphors.jpg'),
  },
];

/** Назначения по приказам и справкам (текст на сайте). */
export const officialAssignments = [
  {
    id: '230',
    title: 'ГИА-11 (ЕГЭ)',
    order: 'Приказ № 230-ОД · 29.05.2026',
    role: 'Организатор вне аудитории',
    detail: 'МАОУ Гимназия № 2, г. Южно-Сахалинск (пр. Победы, 80).',
    href: u('prikaz-gia11-230-2026.jpg'),
  },
  {
    id: '202',
    title: 'Тренировочная работа по ЕГЭ',
    order: 'Приказ № 202-ОД · 08.05.2026',
    role: 'Организатор вне аудитории',
    detail: 'МАОУ Гимназия № 2 — 14.05.2026.',
    href: u('prikaz-ege-training-202-2026.jpg'),
  },
  {
    id: '199',
    title: 'Фестиваль педагогических практик СТиЭМ',
    order: 'Приказ № 199-ОД',
    role: 'Наставляемый педагог — подготовка презентации',
    href: u('prikaz-stiem-festival-199-2026.jpg'),
  },
  {
    id: '192',
    title: 'Фестиваль СТиЭМ',
    order: 'Приказ № 192-ОД · 13.05.2026',
    role: 'Участие в муниципальном фестивале (МАОУ СОШ № 20)',
    href: u('prikaz-stiem-festival-192-2026.jpg'),
  },
  {
    id: '585',
    title: 'ГМО учителей иностранного языка',
    order: 'Приказ № 585-ОД · 08.12.2025',
    role: 'Участник городского МО',
    detail: 'Гимназия № 1 им. А.С. Пушкина, Южно-Сахалинск.',
    href: u('prikaz-gmo-inostr-585-2025.jpg'),
  },
  {
    id: '127',
    title: 'Марафон «Молодая смена»',
    order: 'Приказ № 127-ОД',
    role: 'Молодой педагог — открытые уроки, самоанализ',
    href: u('prikaz-method-marathon-127-2026.jpg'),
  },
  {
    id: '137',
    title: 'ШМО наставников',
    order: 'Приказ № 137-ОД',
    role: 'Член школьного методического объединения наставников',
    href: u('prikaz-shmo-nastavniki-137-2026.jpg'),
  },
  {
    id: '277',
    title: 'Экскурсия в зооботанический парк',
    order: 'Приказ № 277-ОД',
    role: 'Ответственная за жизнь и здоровье детей (дневной лагерь)',
    href: u('prikaz-excursion-zoo-277-2026.jpg'),
  },
  {
    id: '297',
    title: 'Экскурсия Bi.nom',
    order: 'Приказ № 297-ОД',
    role: 'Ответственная за жизнь и здоровье детей',
    href: u('prikaz-excursion-binom-297-2026.jpg'),
  },
  {
    id: '296',
    title: 'Экскурсия в порт Корсакова',
    order: 'Приказ № 296-ОД',
    role: 'Ответственная за жизнь и здоровье детей',
    href: u('prikaz-excursion-korsakov-296-2026.jpg'),
  },
  {
    id: 'spravka-6a',
    title: 'Классное руководство',
    order: 'Справка МАОУ СОШ № 20',
    role: 'Классный руководитель 6А (32 обучающихся), 2025–2026 уч. г.',
    href: u('spravka-klassny-rukovoditel-6a-2026.jpg'),
  },
  {
    id: '403',
    title: 'Внеурочная деятельность',
    order: 'Выписка из приказа № 403/1-ОД',
    role: '«Разговоры о важном» и «Россия — мои горизонты» (по 1 ч. в неделю)',
    href: u('vypiska-vneurochka-403-2026.jpg'),
  },
];

/** Превью приказов — раздел «Копии документов». */
export const prikazyCopyGallery = [
  {
    title: 'Приказ № 192-ОД — фестиваль СТиЭМ (13.05.2026)',
    tag: 'Приказ',
    href: u('prikaz-stiem-festival-192-2026.jpg'),
    thumb: u('prikaz-stiem-festival-192-2026.jpg'),
  },
  {
    title: 'Приказ № 199-ОД — фестиваль СТиЭМ (наставляемый педагог)',
    tag: 'Приказ',
    href: u('prikaz-stiem-festival-199-2026.jpg'),
    thumb: u('prikaz-stiem-festival-199-2026.jpg'),
  },
  {
    title: 'Приказ № 202-ОД — тренировка по ЕГЭ',
    tag: 'Приказ',
    href: u('prikaz-ege-training-202-2026.jpg'),
    thumb: u('prikaz-ege-training-202-2026.jpg'),
  },
  {
    title: 'Приказ № 230-ОД — организаторы ГИА-11',
    tag: 'Приказ',
    href: u('prikaz-gia11-230-2026.jpg'),
    thumb: u('prikaz-gia11-230-2026.jpg'),
  },
  {
    title: 'Приказ № 127-ОД — марафон «Молодая смена»',
    tag: 'Приказ',
    href: u('prikaz-method-marathon-127-2026.jpg'),
    thumb: u('prikaz-method-marathon-127-2026.jpg'),
  },
  {
    title: 'Приказ № 137-ОД — ШМО наставников',
    tag: 'Приказ',
    href: u('prikaz-shmo-nastavniki-137-2026.jpg'),
    thumb: u('prikaz-shmo-nastavniki-137-2026.jpg'),
  },
  {
    title: 'Приказ № 585-ОД — ГМО учителей иностранного языка',
    tag: 'Приказ',
    href: u('prikaz-gmo-inostr-585-2025.jpg'),
    thumb: u('prikaz-gmo-inostr-585-2025.jpg'),
  },
  {
    title: 'Приказ № 277-ОД — экскурсия (зоопарк)',
    tag: 'Лагерь',
    href: u('prikaz-excursion-zoo-277-2026.jpg'),
    thumb: u('prikaz-excursion-zoo-277-2026.jpg'),
  },
  {
    title: 'Приказ № 297-ОД — экскурсия Bi.nom',
    tag: 'Лагерь',
    href: u('prikaz-excursion-binom-297-2026.jpg'),
    thumb: u('prikaz-excursion-binom-297-2026.jpg'),
  },
  {
    title: 'Приказ № 296-ОД — экскурсия в порт Корсакова',
    tag: 'Лагерь',
    href: u('prikaz-excursion-korsakov-296-2026.jpg'),
    thumb: u('prikaz-excursion-korsakov-296-2026.jpg'),
  },
];

export const spravkiCopyGallery = [
  {
    title: 'Справка — классное руководство 6А',
    tag: 'Справка',
    href: u('spravka-klassny-rukovoditel-6a-2026.jpg'),
    thumb: u('spravka-klassny-rukovoditel-6a-2026.jpg'),
  },
  {
    title: 'Выписка из приказа № 403/1-ОД — внеурочная деятельность',
    tag: 'Внеурочка',
    href: u('vypiska-vneurochka-403-2026.jpg'),
    thumb: u('vypiska-vneurochka-403-2026.jpg'),
  },
];

export const documents = [
  {
    group: 'bundle',
    title: 'Приказы и справки педагога — сборник PDF',
    topic: 'Архив',
    href: u('gramoty-prikazy-pedagog-dubrovina-vv.pdf'),
    format: 'PDF',
  },
  { group: 'prikazy', title: 'Приказ № 192-ОД — фестиваль СТиЭМ (13.05.2026)', topic: 'Приказ', href: u('prikaz-stiem-festival-192-2026.jpg'), format: 'JPG' },
  { group: 'prikazy', title: 'Приказ № 199-ОД — фестиваль СТиЭМ (наставляемый педагог)', topic: 'Приказ', href: u('prikaz-stiem-festival-199-2026.jpg'), format: 'JPG' },
  { group: 'prikazy', title: 'Приказ № 202-ОД — тренировка по ЕГЭ', topic: 'Приказ', href: u('prikaz-ege-training-202-2026.jpg'), format: 'JPG' },
  { group: 'prikazy', title: 'Приказ № 230-ОД — организаторы ГИА-11', topic: 'Приказ', href: u('prikaz-gia11-230-2026.jpg'), format: 'JPG' },
  { group: 'prikazy', title: 'Приказ № 127-ОД — марафон «Молодая смена»', topic: 'Приказ', href: u('prikaz-method-marathon-127-2026.jpg'), format: 'JPG' },
  { group: 'prikazy', title: 'Приказ № 137-ОД — ШМО наставников', topic: 'Приказ', href: u('prikaz-shmo-nastavniki-137-2026.jpg'), format: 'JPG' },
  { group: 'prikazy', title: 'Приказ № 585-ОД — ГМО учителей иностранного языка', topic: 'Приказ', href: u('prikaz-gmo-inostr-585-2025.jpg'), format: 'JPG' },
  { group: 'prikazy', title: 'Приказ № 277-ОД — экскурсия (зоопарк)', topic: 'Приказ', href: u('prikaz-excursion-zoo-277-2026.jpg'), format: 'JPG' },
  { group: 'prikazy', title: 'Приказ № 297-ОД — экскурсия Bi.nom', topic: 'Приказ', href: u('prikaz-excursion-binom-297-2026.jpg'), format: 'JPG' },
  { group: 'prikazy', title: 'Приказ № 296-ОД — экскурсия в порт Корсакова', topic: 'Приказ', href: u('prikaz-excursion-korsakov-296-2026.jpg'), format: 'JPG' },
  {
    group: 'spravki',
    title: 'Справка — классное руководство 6А (2025–2026 уч. г.)',
    topic: 'Справка',
    href: u('spravka-klassny-rukovoditel-6a-2026.jpg'),
    format: 'JPG',
  },
  {
    group: 'spravki',
    title: 'Выписка из приказа № 403/1-ОД — внеурочная деятельность',
    topic: 'Внеурочка',
    href: u('vypiska-vneurochka-403-2026.jpg'),
    format: 'JPG',
  },
  {
    group: 'education',
    title: 'Диплом бакалавра — скан (JPG)',
    topic: 'Диплом · 2022',
    href: u(DIPLOMA_JPG),
    format: 'JPG',
  },
  {
    group: 'education',
    title: 'Диплом бакалавра — копия (PDF)',
    topic: 'Диплом · 2022',
    href: u('diploma-bachelor-minin-2022.pdf'),
    format: 'PDF',
  },
  {
    group: 'dpo',
    title: 'Удостоверение о ПК — ОВЗ, 36 ч. (ИРО СО)',
    topic: 'ПК · 2026',
    href: u('pk-ovz-udostoverenie-dubrovina-2026-v2.jpg'),
    format: 'JPG',
  },
  {
    group: 'dpo',
    title: 'Удостоверение о ПК — первая помощь педагогам, 36 ч.',
    topic: 'ПК · 2022',
    href: u('pk-first-aid-36h-2022-v2.jpg'),
    format: 'JPG',
  },
  {
    group: 'dpo',
    title: 'Удостоверение о ПК — ФГОС ООО, 72 ч. (ОЦ «Каменный город»)',
    topic: 'ПК · 2023',
    href: u('pk-fgos-72h-kamenniy-gorod-2023-v2.jpg'),
    format: 'JPG',
  },
  {
    group: 'dpo',
    title: 'Удостоверение о ПК — школа и ФОП, 16 ч.',
    topic: 'ПК · 2023',
    href: u('pk-fgos-transition-16h-2023-v2.jpg'),
    format: 'JPG',
  },
  {
    group: 'bundle',
    title: 'Копии документов — сборник PDF (КОПИЯ ВЕРНА)',
    topic: 'Архив · 2023',
    href: u('kopiya-verna-2023.pdf'),
    format: 'PDF',
  },
  {
    group: 'certs',
    title: 'Сертификат — «Рыжий Кот», олимпиада по английскому (5 класс)',
    topic: 'Сертификат · 2022',
    href: u('cert-ryzhiy-kot-english-5-2022.jpg'),
    format: 'JPG',
  },
  {
    group: 'certs',
    title: 'Сертификат — «Долго сказка сказывается...» (подготовка победителей)',
    topic: 'Сертификат · 2022',
    href: u('cert-ryzhiy-kot-skazka-winner-2022.jpg'),
    format: 'JPG',
  },
  {
    group: 'certs',
    title: 'Сертификат — «Осенняя симфония» (подготовка победителей)',
    topic: 'Сертификат · 2022',
    href: u('cert-ryzhiy-kot-autumn-winner-2022.jpg'),
    format: 'JPG',
  },
  {
    group: 'certs',
    title: 'Сертификат — «Осенняя симфония» (подготовка участников)',
    topic: 'Сертификат · 2022',
    href: u('cert-ryzhiy-kot-autumn-participant-2022.jpg'),
    format: 'JPG',
  },
  {
    group: 'certs',
    title: 'Диплом — «Твори! Участвуй! Побеждай!» (классный руководитель)',
    topic: 'Сертификат · 2023',
    href: u('cert-tvp-urusov-craft-winner-2023.jpg'),
    format: 'JPG',
  },
  {
    group: 'certs',
    title: 'Сертификат — «БлогLishPredlog-2026» (PDF)',
    topic: 'Сертификат',
    href: u('cert-bloglishpredlog-2026.pdf'),
    format: 'PDF',
  },
  {
    group: 'certs',
    title: 'Скан — «БлогLishPredlog-2026»',
    topic: 'Сертификат',
    href: u('cert-bloglishpredlog-2026.jpg'),
    format: 'JPG',
  },
  {
    group: 'gramoty',
    title: 'Благодарность — «А ну-ка, девочки!» (классный руководитель)',
    topic: 'Грамота',
    href: u('blagodarnost-anuka-6a-dubrovina-2026.jpg'),
    format: 'JPG',
  },
  {
    group: 'gramoty',
    title: 'Грамота — за профессиональный труд (8 Марта, 2023)',
    topic: 'Грамота · Южно-Курильск',
    href: u('gramota-dubrovina-8march-2023.jpg'),
    format: 'JPG',
  },
  {
    group: 'projects',
    title: 'Сертификат СТиЭМ — участник',
    topic: 'СТиЭМ',
    href: u('cert-stiem.pdf'),
    format: 'PDF',
  },
  { group: 'projects', title: 'Сертификат куратора', topic: 'СТиЭМ', href: u('cert-curator.jpg'), format: 'JPG' },
  {
    group: 'pubs',
    title: 'Справка о публикации — взаимодействие органов власти и школ',
    topic: 'Вестник науки',
    href: u('doc-1.pdf'),
    format: 'PDF',
  },
  {
    group: 'pubs',
    title: 'Сертификат о публикации — взаимодействие органов власти и школ',
    topic: 'Вестник науки',
    href: u('doc-2.pdf'),
    format: 'PDF',
  },
  {
    group: 'pubs',
    title: 'Справка о публикации — управление госслужбой',
    topic: 'Вестник науки',
    href: u('doc-1-alt.pdf'),
    format: 'PDF',
  },
  {
    group: 'pubs',
    title: 'Сертификат о публикации — управление госслужбой',
    topic: 'Вестник науки',
    href: u('doc-2-alt.pdf'),
    format: 'PDF',
  },
  {
    group: 'method',
    title: 'Свидетельство Инфоурок — тест Spotlight 4',
    topic: 'Инфоурок',
    href: u('cert-infourok-spotlight4-test.jpg'),
    format: 'JPG',
  },
  {
    group: 'method',
    title: 'Свидетельство Инфоурок — Was/Were Spotlight 5',
    topic: 'Инфоурок',
    href: u('cert-infourok-spotlight5-was-were.jpg'),
    format: 'JPG',
  },
];

export const copyDocumentGroups = [
  { title: 'Диплом и высшее образование', items: documents.filter((d) => d.group === 'education') },
  { title: 'Приказы', items: documents.filter((d) => d.group === 'prikazy') },
  { title: 'Справки и выписки', items: documents.filter((d) => d.group === 'spravki') },
  { title: 'Грамоты', items: documents.filter((d) => d.group === 'gramoty') },
  { title: 'Сертификаты', items: documents.filter((d) => d.group === 'certs') },
  { title: 'Публикации (подтверждения)', items: documents.filter((d) => d.group === 'pubs') },
  { title: 'СТиЭМ и проекты', items: documents.filter((d) => d.group === 'projects') },
  { title: 'Методические материалы', items: documents.filter((d) => d.group === 'method') },
  { title: 'Сборный архив (PDF)', items: documents.filter((d) => d.group === 'bundle') },
];

export const teacherCertDocuments = documents.filter((d) => d.group === 'certs' || d.group === 'gramoty');

export const dpoDocuments = documents.filter((d) => d.group === 'dpo');

const dpoGalleryCard = {
  layout: 'landscape',
  captionBelow: true,
  fit: 'contain',
  cardClassName: 'mx-auto w-full max-w-[23rem]',
};

export const dpoGallery = [
  {
    title: 'Удостоверение о ПК — ОВЗ (36 ч.)',
    tag: 'ИРО Сахалинской области · 2026',
    href: u('pk-ovz-udostoverenie-dubrovina-2026-v2.jpg'),
    thumb: u('pk-ovz-udostoverenie-dubrovina-2026-v2.jpg'),
    ...dpoGalleryCard,
  },
  {
    title: 'Удостоверение — первая помощь (36 ч.)',
    tag: 'Центр инновационного образования · 2022',
    href: u('pk-first-aid-36h-2022-v2.jpg'),
    thumb: u('pk-first-aid-36h-2022-v2.jpg'),
    ...dpoGalleryCard,
  },
  {
    title: 'Удостоверение — ФГОС ООО (72 ч.)',
    tag: 'ОЦ «Каменный город» · 2023',
    href: u('pk-fgos-72h-kamenniy-gorod-2023-v2.jpg'),
    thumb: u('pk-fgos-72h-kamenniy-gorod-2023-v2.jpg'),
    ...dpoGalleryCard,
  },
  {
    title: 'Удостоверение — переход на ФОП (16 ч.)',
    tag: 'ОЦ «Каменный город» · 2023',
    href: u('pk-fgos-transition-16h-2023-v2.jpg'),
    thumb: u('pk-fgos-transition-16h-2023-v2.jpg'),
    ...dpoGalleryCard,
  },
];

export const educationGallery = [
  {
    title: 'Диплом бакалавра',
    href: u(DIPLOMA_JPG),
    thumb: u(DIPLOMA_JPG),
    layout: 'landscape',
    fit: 'contain',
    cardClassName: 'mx-auto w-full max-w-2xl',
  },
];

/** @deprecated — legacy MediaGallery */
export const galleryItems = [...classroomGallery];

export const nav = [
  { id: 'portrait', label: 'Обо мне', homeSection: 'portrait' },
  { id: 'education', label: 'Образование', homeSection: 'education' },
  { id: 'portfolio', label: 'Портфолио', path: '/portfolio' },
  { id: 'students', label: 'Грамоты учеников', homeSection: 'students' },
  { id: 'contact', label: 'Контакты', homeSection: 'contact' },
];

export const skillTopics = [
  {
    id: 'fgos',
    borderClass: 'border-l-gold',
    label: 'ФГОС',
    title: 'Соответствие ФГОС по иностранному языку',
    body:
      'Уроки выстраиваются от планируемых результатов: коммуникативные, познавательные и регулятивные УУД. Оценивание сочетается с критерием успеха «смог поговорить / применил язык в ситуации», а не только с контролем орфографии.',
    bullets: [
      'Системно-деятельный подход: цель урока → действие ученика → рефлексия.',
      'Дифференциация: олимпиадный трек и пошаговые опоры в одном классе.',
      'Методическая тема портфолио — цифровые средства формирования коммуникативной компетенции.',
    ],
    links: [{ label: 'Методика в портфолио', href: '/portfolio/method', route: true }],
  },
  {
    id: 'communicative',
    borderClass: 'border-l-coral',
    label: 'Коммуникативный подход',
    title: 'Коммуникативная методика на уроке',
    body:
      'Приоритет — живая устная речь: диалоги, ролевые ситуации, проекты и взаимооценивание. Задача — снизить языковую тревожность и дать каждому ученику ощутимый прогресс.',
    bullets: [
      '5–9 классы: отработка речевых клише, диалогическая речь (в т.ч. тема town & travel).',
      'Speaking Club и внеурочная работа по английскому и китайскому.',
      'Сочетание групповой и парной работы с индивидуальной поддержкой.',
    ],
    links: [
      { label: 'Работы учеников', href: '#students' },
      { label: 'Фото с уроков', href: '/portfolio/classroom', route: true },
    ],
  },
  {
    id: 'digital',
    borderClass: 'border-l-sky',
    label: 'Цифровые ресурсы',
    title: 'Цифровые образовательные ресурсы',
    body:
      'На уроках и во внеурочной деятельности используются проверенные сервисы и школьная инфраструктура: интерактивная панель, презентации, тренажёры и защищённые правила работы онлайн.',
    bullets: [
      'Интерактивная панель и презентации на уроке — см. фото в галерее.',
      'Wordwall, Quizlet — закрепление лексики, станционные игры на неделе языков.',
      'Участие в МО по цифровым инструментам на уроке иностранного языка (2023–2024).',
    ],
    links: [
      { label: 'Галерея', href: '/portfolio/classroom', route: true },
      { label: 'Сертификат Pro-функциональность', href: `${base}assets/uploads/dubrovina-portfolio.pdf`, external: true },
    ],
  },
  {
    id: 'infourok',
    borderClass: 'border-l-jade',
    label: 'Инфоурок',
    title: 'Разработки на платформе Инфоурок',
    body:
      'Опубликованы два проверенных материала по учебнику Spotlight с подтверждающими свидетельствами. Материалы доступны на infourok.ru и в разделе «Материалы» портфолио.',
    bullets: [
      'Тест Module 6 Spotlight 4 — свидетельство № ПЦ96265696 от 14.04.2026.',
      'Презентация «Was/Were» Spotlight 5 — свидетельство № АЙ81006844 от 14.04.2026.',
    ],
    links: [
      { label: 'Тест Spotlight 4', href: infourokMaterials[0].url, external: true },
      { label: 'Презентация Was/Were', href: infourokMaterials[1].url, external: true },
      { label: 'Скан свидетельств', href: '/portfolio/method', route: true },
    ],
  },
  {
    id: 'spotlight',
    borderClass: 'border-l-plum',
    label: 'Spotlight',
    title: 'Учебно-методический комплекс Spotlight',
    body:
      'В работе с английским языком в 5–6 классах используется линейка Spotlight (в портфолио — 4 и 5). Разработаны и выложены на Инфоурок тест по Module 6 (Spotlight 4) и презентация по грамматике Was/Were (Spotlight 5); на фото — рабочее место учителя, класс 6А.',
    bullets: [
      'Тест Module 6 — для закрепления лексики и грамматики модуля.',
      'Презентация Was/Were — наглядное введение прошедшего времени глагола to be.',
      'Уроки с опорой на УМК + цифровые задания и интерактив.',
    ],
    links: [
      { label: 'Свидетельство Spotlight 4', href: `${base}assets/uploads/cert-infourok-spotlight4-test.jpg`, external: true },
      { label: 'Свидетельство Spotlight 5', href: `${base}assets/uploads/cert-infourok-spotlight5-was-were.jpg`, external: true },
      { label: 'Фото: Spotlight 5 · 6А', href: '/portfolio/classroom', route: true },
    ],
  },
];

export const methodTheme =
  'Формирование коммуникативной компетенции обучающихся средствами цифровых образовательных ресурсов на уроках английского и китайского языков';

export const methodTabs = [
  {
    id: 'mo',
    label: 'МО и объединения',
    items: [
      {
        time: '2026',
        title: 'ПК «Особенности организации образовательного процесса для обучающихся с ОВЗ»',
        text: 'ИРО Сахалинской области, 36 ч. (12–25 мая 2026) — удостоверение в материалах.',
      },
      {
        time: '2023',
        title: 'ПК — ФГОС ООО (72 ч.) и школа в условиях ФОП (16 ч.)',
        text: 'АНО ДПО «ОЦ Каменный город» — удостоверения в разделе «ДПО».',
      },
      {
        time: '2022',
        title: 'ПК — первая помощь педагогам (36 ч.)',
        text: 'ООО «Центр инновационного образования и воспитания» (г. Саратов).',
      },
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
      'Удостоверение о ПК «ОВЗ» — 36 ч., ИРО Сахалинской области (май 2026).',
      'Приказ о фестивале СТиЭМ — наставляемый педагог, презентация практики.',
      'Приказы № 127, 137, 585 — марафон открытых уроков, ШМО наставников, ГМО иностранного языка.',
      'Сертификат регионального конкурса «БлогLishPredlog-2026» — галерея и материалы.',
      'Благодарность за работу классного руководителя — в «Материалах»; грамоты классов — в разделе «Ученики».',
    ],
  },
];

export const projects = [
  {
    id: 'language-bridge',
    title: 'Language Bridge',
    text: 'Межклассный проект: видеооткрытки на EN и 中文 для партнёрской школы / класса.',
    modalId: 'language-bridge',
  },
  {
    id: 'language-week',
    title: 'Неделя иностранных языков',
    text: 'Станционные игры, викторины Wordwall, выставка творческих работ.',
    modalId: 'language-week',
  },
  {
    id: 'stiem',
    title: 'Кураторство (СТиЭМ)',
    text: 'Сопровождение проектной деятельности — сертификат в разделе материалов.',
    modalId: 'stiem',
    href: `${base}assets/uploads/cert-stiem.pdf`,
  },
];

export const projectModals = {
  'language-bridge': {
    eyebrow: 'Проект',
    title: 'Language Bridge',
    body:
      'Межклассный проект: короткие видеооткрытки на английском и китайском для партнёрского класса или школы. Развивает устную речь и межкультурную коммуникацию.',
    points: [
      'Этапы: подготовка лексики → запись → взаимооценивание → рефлексия.',
      'Рост мотивации, метапредметные УУД, продукты учеников.',
      'Связь с оформлением портфолио и разделом достижений учеников.',
    ],
    secondaryHref: '#students',
    secondaryCta: 'Галерея учеников',
  },
  'language-week': {
    eyebrow: 'Проект',
    title: 'Неделя иностранных языков',
    body:
      'В школе проводятся станционные игры, викторины на Wordwall и выставка творческих работ. Формат сочетает движение, командную работу и практику языка вне урока.',
    points: [
      'Станции: лексика, аудирование, мини-диалоги, творческие задания.',
      'Цифровые викторины (Wordwall, Quizlet) для закрепления материала.',
      'Итог — выставка работ и фотоотчёт (см. галерею портфолио).',
    ],
    secondaryHref: '/portfolio/classroom',
    secondaryRoute: true,
    secondaryCta: 'Фото и материалы',
  },
  stiem: {
    eyebrow: 'Кураторство',
    title: 'Проектная деятельность (СТиЭМ)',
    body:
      'Сопровождение учеников в проектной деятельности: постановка задачи, этапы, презентация результатов. Подтверждение — сертификат куратора и сертификат участника СТиЭМ в материалах портфолио.',
    points: [
      'Сертификат СТиЭМ — Дубровина В.В. (PDF в разделе «Материалы»).',
      'Приказ № 199-ОД о муниципальном фестивале СТиЭМ — скан в материалах.',
      'Связь с наставничеством и проектной подготовкой учеников.',
    ],
    href: `${base}assets/uploads/cert-stiem.pdf`,
    cta: 'Открыть сертификат СТиЭМ',
    external: true,
    secondaryHref: '/portfolio/copies',
    secondaryRoute: true,
    secondaryCta: 'Все документы',
  },
};

export const upbringingTimeline = [
  {
    time: '6А',
    title: 'Классное руководство (2025–2026)',
    text: 'Справка МАОУ СОШ № 20: 32 обучающихся. Благодарность за помощь в конкурсе «А ну-ка, девочки!»; грамота команды класса — в разделе «Ученики».',
  },
  {
    time: '5 «Г»',
    title: 'Классные мероприятия',
    text: 'Грамота за «Марш Мира» и благодарность за ярмарку «Народы России» — см. галерею достижений учеников (5 «Г»).',
  },
  {
    time: 'Лагерь',
    title: 'Летний дневной лагерь — экскурсии',
    text: 'Приказы № 277, 296, 297: сопровождение детей (зоопарк, порт Корсакова, маршрут Bi.nom) — сканы в разделе «Копии документов».',
  },
  {
    time: 'Внеурочка',
    title: '«Разговоры о важном» · «Россия — мои горизонты»',
    text: 'Выписка из приказа № 403/1-ОД о внеурочной деятельности (2025–2026).',
  },
  { time: 'Кружки', title: 'Speaking Club / китайский', text: 'Развитие речи и знакомство с культурой стран изучаемого языка.' },
];

export const healthCards = [
  { title: 'На уроке', text: 'Физкультминутки, гимнастика для глаз, чередование устной и письменной работы, дозировка экрана.' },
  { title: 'Психологический комфорт', text: 'Поддерживающая обратная связь, снижение языковой тревожности.' },
  { title: 'Цифровая гигиена', text: 'Инфоурок, Wordwall, Quizlet; правила безопасной работы онлайн.' },
];

export const stats = [
  { value: 2, suffix: '', label: 'статьи в журнале «Вестник науки»' },
  { value: 2, suffix: '', label: 'разработки на Инфоурок (Spotlight)' },
  { value: studentAchievements.length, suffix: '', label: 'достижений учеников в галерее' },
  { value: documents.length, suffix: '', label: 'файлов в копиях документов' },
];