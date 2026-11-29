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
  { id: 'students', label: 'Ученики' },
  { id: 'results', label: 'Достижения' },
  { id: 'docs', label: 'Материалы' },
  { id: 'contact', label: 'Контакты' },
];