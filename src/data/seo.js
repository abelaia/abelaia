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
      'Сайт семейного ателье. Как я собрала галерею, каталог материалов и цены на перетяжку салона.',
  },
  {
    path: '/case/rotor/',
    id: 'rotor',
    title: 'Ротор — CRM для мастерской',
    description:
      'Почему я взялась за CRM для папиной мастерской и как устроены карточка автомобиля и календарь в «Роторе».',
  },
  {
    path: '/case/dizi/',
    id: 'dizi',
    title: 'TürkDiziOnline — Telegram Mini App',
    description:
      'Как устроено расписание переводов турецких сериалов в Telegram и как бот напоминает о начале эфира.',
  },
  {
    path: '/case/legal/',
    id: 'legal',
    title: 'Юрассистент — поиск по документам',
    description:
      'Прототип для юристов. Из ответа ассистента можно перейти к нужному пункту документа и проверить редакцию на дату события.',
  },
  {
    path: '/case/vet/',
    id: 'vet',
    title: 'Ветеринар — профориентационная игра',
    description:
      'Игра о работе ветеринара для школьников. Показываю, как мы придумали ночную смену и что я сделала в интерфейсе.',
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
