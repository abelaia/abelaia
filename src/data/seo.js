export const site = {
  url: 'https://abelaia.ru',
  name: 'Алина',
  title: 'Алина — веб-разработчик',
  description:
    'Портфолио Алины, веб-разработчика из Ростова-на-Дону. Сайты, личные кабинеты и Telegram Mini App на Vue, Nuxt и JavaScript.',
  image: 'https://abelaia.ru/images/profile/alina.png',
}

export const pages = [
  {
    path: '/',
    title: site.title,
    description: site.description,
  },
  {
    path: '/case/atelier/',
    id: 'atelier',
    title: 'Рулёжка — сайт тюнинг-ателье',
    description:
      'Сайт тюнинг-ателье «Рулёжка». Галерея работ с фильтрами по типу транспорта, каталог материалов для обивки и цены на услуги.',
  },
  {
    path: '/case/rotor/',
    id: 'rotor',
    title: 'Ротор — CRM для мастерской',
    description:
      '«Ротор» — CRM для автомастерской. Карточка автомобиля, статус заказа, смета, календарь визитов и планирование смен.',
  },
  {
    path: '/case/dizi/',
    id: 'dizi',
    title: 'TürkDiziOnline — Telegram Mini App',
    description:
      'Расписание трансляций турецких сериалов в Telegram с указанием переводчика, ссылками на площадки и уведомлениями за 15 минут до эфира.',
  },
  {
    path: '/case/legal/',
    id: 'legal',
    title: 'Юрассистент — поиск по документам',
    description:
      'Прототип поиска по юридическим документам. Чат с уточняющими вопросами, ссылки на пункты документов и просмотр редакций на выбранную дату.',
  },
  {
    path: '/case/vet/',
    id: 'vet',
    title: 'Ветеринар — профориентационная игра',
    description:
      'Профориентационная игра «Ветеринар» для школьников. Выбор сложности, осмотр пациентов и назначение исследований в рамках времени и бюджета смены.',
  },
]

export function pageById(id) {
  return pages.find((page) => page.id === id) || pages[0]
}

export function caseHref(id) {
  return import.meta.env.MODE === 'single' ? '#case/' + id : '/case/' + id + '/'
}

export function homeHref(hash = '') {
  if (import.meta.env.MODE === 'single') return hash ? '#' + hash : '#top'
  return hash ? '/#' + hash : '/'
}
