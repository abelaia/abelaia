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
      'Кейс «Рулёжка»: сайт семейной мастерской с услугами, ценами, материалами и галереей работ. Дизайн и фронтенд Алины.',
  },
  {
    path: '/case/rotor/',
    id: 'rotor',
    title: 'Ротор — CRM для мастерской',
    description:
      'Кейс «Ротор»: интерфейс CRM для мастерской, календарь заказов и смета. Проектирование и разработка Алины.',
  },
  {
    path: '/case/dizi/',
    id: 'dizi',
    title: 'TürkDiziOnline — Telegram Mini App',
    description:
      'Кейс TürkDiziOnline: мини-приложение с расписанием переводов турецких сериалов и напоминаниями о эфире.',
  },
  {
    path: '/case/legal/',
    id: 'legal',
    title: 'Юрассистент — поиск по документам',
    description:
      'Кейс «Юрассистент»: поиск по юридическим документам с ответом и ссылкой на нужный пункт источника.',
  },
  {
    path: '/case/vet/',
    id: 'vet',
    title: 'Ветеринар — профориентационная игра',
    description:
      'Кейс «Ветеринар»: игра, в которой школьники знакомятся с профессией через историю и задания.',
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
