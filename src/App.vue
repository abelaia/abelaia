<script setup>
import { image, sources } from './image'
import Keyring from './components/Keyring.vue'

import logos from './data/logos.json'
import { labels } from './data/tech'
const toolkit = [
  'javascript',
  'vue',
  'nuxt-icon',
  'sass',
  'typescript',
  'pinia',
  'react',
  'vitejs',
  'vueuse',
  'vitest',
  'tailwindcss-icon',
  'go',
  'postgresql',
  'drizzle-orm-icon',
]
import { computed, ref, onUnmounted, nextTick, onMounted } from 'vue'
import { cases } from './data/stories'
import { applySeo, caseHref, homeHref } from './seo'
import { pageById } from './data/seo'
import CasePage from './components/CasePage.vue'
import Showpiece from './components/Showpiece.vue'
import ActionLink from './components/ActionLink.vue'
import Icon from './components/Icon.vue'
import Button from 'primevue/button'
const vPinCover = {
  mounted(el) {
    const observer = new ResizeObserver(([entry]) => {
      el.style.setProperty('--cover-height', entry.borderBoxSize[0].blockSize + 'px')
    })
    observer.observe(el)
    el.stopPin = () => observer.disconnect()
  },
  unmounted(el) {
    el.stopPin()
  },
}
const rows = ref(false)
import ThemeSwitch from './components/ThemeSwitch.vue'
const daylight = ref(false)
try {
  daylight.value = localStorage.getItem('alina:theme') === 'light'
} catch {}
function applyTheme() {
  document.documentElement.dataset.theme = daylight.value ? 'light' : 'dark'
  const icon = document.querySelector('link[rel="icon"]')
  const file = daylight.value ? 'favicon-light.svg' : 'favicon.svg'
  if (icon) icon.href = import.meta.env.MODE === 'single' ? __FAVICONS__[file] : '/' + file
}
function toggleTheme() {
  daylight.value = !daylight.value
  applyTheme()
  try {
    localStorage.setItem('alina:theme', document.documentElement.dataset.theme)
  } catch {}
}
applyTheme()
const menu = ref(false)
const hash = ref(location.hash)
const path = ref(location.pathname)
const find = () => {
  const fromPath = path.value.match(/^\/case\/([^/]+)\/?$/)?.[1]
  const fromHash = hash.value.match(/^#case\/([^/]+)$/)?.[1]
  return cases.findIndex((p) => p.id === (fromPath || fromHash))
}
const position = computed(find)
const current = computed(() => cases[position.value])
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
let last = '',
  offset = 0,
  ready = false,
  lastHit = ''
function remember(id) {
  last = id
  offset = scrollY
}
function caseIdFromLocation() {
  return (
    location.pathname.match(/^\/case\/([^/]+)\/?$/)?.[1] ||
    location.hash.match(/^#case\/([^/]+)$/)?.[1] ||
    ''
  )
}
async function route() {
  const was = current.value
  const legacy = location.hash.match(/^#case\/([^/]+)$/)
  if (legacy && import.meta.env.MODE !== 'single') {
    history.replaceState({}, '', caseHref(legacy[1]))
  }
  const bare = location.pathname.match(/^\/case\/([^/]+)$/)
  if (bare) history.replaceState({}, '', '/case/' + bare[1] + '/')
  hash.value = location.hash
  path.value = location.pathname
  await nextTick()
  applySeo(current.value || pageById())
  const hitUrl = location.pathname + location.search
  if (ready && hitUrl !== lastHit && typeof ym === 'function') ym(115233779, 'hit', location.href)
  lastHit = hitUrl
  ready = true
  if (current.value) {
    window.scrollTo({ top: 0, behavior: 'instant' })
    document.querySelector('.caseNav button')?.focus({ preventScroll: true })
  } else if (was && last && (!hash.value || hash.value === '#work' || hash.value === '#stack')) {
    window.scrollTo({ top: offset, behavior: 'instant' })
    document.getElementById(last)?.focus({ preventScroll: true })
  } else if (hash.value) document.getElementById(hash.value.slice(1))?.scrollIntoView()
}
function windowTop() {
  window.scrollTo({ top: 0, behavior: reduce.matches ? 'instant' : 'smooth' })
}
function go(url) {
  history.pushState({}, '', url)
  route()
}
function back() {
  go(homeHref('work'))
}
function followLink(e) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
  const link = e.target.closest('a[href]')
  if (!link || link.target === '_blank') return
  const url = new URL(link.href, location.origin)
  if (url.origin !== location.origin) return
  if (import.meta.env.MODE === 'single') return
  if (url.pathname !== '/' && !url.pathname.startsWith('/case/')) return
  e.preventDefault()
  go(url.pathname + url.search + url.hash)
}
onMounted(() => {
  window.addEventListener('hashchange', route)
  window.addEventListener('popstate', route)
  document.addEventListener('click', followLink)
  if (!caseIdFromLocation() && location.pathname !== '/' && import.meta.env.MODE !== 'single') {
    history.replaceState({}, '', '/' + location.search + location.hash)
  }
  route()
})
onUnmounted(() => {
  window.removeEventListener('hashchange', route)
  window.removeEventListener('popstate', route)
  document.removeEventListener('click', followLink)
})
function animateDetail(event) {
  if (reduce.matches) return
  const item = event.currentTarget
  item.classList.remove('responding')
  void item.offsetWidth
  item.classList.add('responding')
}
function follow(e) {
  if (reduce.matches || e.pointerType !== 'mouse') return
  const el = e.currentTarget,
    r = el.getBoundingClientRect()
  el.style.setProperty('--x', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
  el.style.setProperty('--y', ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
}
</script>
<template>
  <CasePage
    v-if="current"
    :key="current.id"
    :p="current"
    :next="cases[(position + 1) % cases.length]"
    @back="back"
    ><ThemeSwitch :daylight="daylight" @toggle="toggleTheme"
  /></CasePage>
  <template v-else>
    <div id="top" class="landingFlow">
      <div v-pin-cover class="opening" :class="{ daylight }" @keydown.esc="menu = false">
        <header>
          <a class="brand" :href="homeHref('top')" @click="menu = false">abelaia<span>.</span></a>
          <nav id="sections" :class="{ expanded: menu }" @click="menu = false">
            <a :href="homeHref('about')">Обо мне</a><a :href="homeHref('work')">Портфолио</a
            ><a :href="homeHref('stack')">Стек</a><a :href="homeHref('contact')">Контакты</a>
          </nav>
          <div class="headerTools">
            <ThemeSwitch :daylight="daylight" @toggle="toggleTheme" />
            <Button
              class="menuBtn"
              aria-controls="sections"
              :aria-expanded="menu"
              @click="menu = !menu"
              >{{ menu ? 'Закрыть' : 'Меню' }}</Button
            >
          </div>
        </header>
        <section class="hero" @click="menu = false">
          <div class="intro">
            <h1>Алина</h1>
            <p>Веб-разработчик</p>
            <div class="services">Делаю сайты, личные кабинеты и мини-приложения для Telegram.</div>
            <div class="heroLinks">
              <ActionLink href="https://t.me/alina_belayaa" icon="plane" label="Написать в Telegram" />
              <a class="toWork" :href="homeHref('work')">Работы <Icon name="next" /></a>
            </div>
          </div>
          <Keyring />
        </section>
      </div>
      <main class="home">
        <div class="aboutWrap">
          <section id="about" v-reveal>
            <h2>Обо мне</h2>
            <figure class="photo" @pointerenter="animateDetail">
              <img
                :src="image('profile/alina.png')"
                :srcset="sources('profile/alina.png')"
                sizes="(max-width: 700px) min(46vw, 230px), min(26vw, 340px)"
                decoding="async"
                alt="Алина"
              /><img
                class="sticker"
                :src="image('profile/pointer.png')"
                :srcset="sources('profile/pointer.png')"
                sizes="(max-width: 700px) min(16vw, 80px), min(9vw, 116px)"
                decoding="async"
                alt=""
              />
            </figure>
            <div class="bio">
              <p>
                Я Алина, живу в Ростове-на-Дону. Работаю веб-разработчиком в банке. Делаю сайты,
                личные кабинеты и мини-приложения для Telegram.
              </p>
              <p>
                Вместе с командой выиграла хакатон, а также была ментором и членом жюри. Мой основной
                стек — JavaScript, Vue, Nuxt и SCSS.
              </p>
            </div>
          </section>
        </div>
        <section id="work">
          <div class="bar">
            <h2>Портфолио<sup>05</sup></h2>
            <div class="switch" role="group" aria-label="Вид портфолио">
              <Button
                v-for="mode in [false, true]"
                :key="String(mode)"
                :aria-pressed="rows === mode"
                :aria-label="mode ? 'Списком' : 'Сеткой'"
                @click="rows = mode"
                ><Icon :name="mode ? 'list' : 'grid'"
              /></Button>
            </div>
          </div>
          <div class="collection" :class="{ rows }">
            <a
              v-for="p in cases"
              :key="p.id"
              :id="p.id"
              class="project"
              :class="p.id + '-tile'"
              :href="caseHref(p.id)"
              @click="remember(p.id)"
              @pointermove="follow"
              v-reveal
            >
              <span class="caption"
                ><strong>{{ p.name }}</strong
                ><span>{{ p.type }}</span
                ><span class="caseOpen" aria-hidden="true"
                  ><b>Кейс</b><i><Icon name="out" /></i></span
              ></span>
              <Showpiece :p="p" defer />
            </a>
          </div>
        </section>

        <section id="stack" class="toolkit" aria-labelledby="stack-title">
          <h2 id="stack-title">Стек проектов</h2>
          <ul>
            <li
              v-for="(id, index) in toolkit"
              :key="id"
              v-reveal
              :style="{ '--beat': index % 7 }"
              @pointerenter="animateDetail"
              @pointermove="follow"
            >
              <span class="lens"><img :src="logos[id]" alt="" width="42" height="42" /></span>
              {{ labels[id] }}
            </li>
          </ul>
        </section>
      </main>
    </div>
  </template>
  <footer id="contact">
    <div>
      <div class="post">
        <div>
          <h2>Контакты</h2>
          <p>
            Что хотите сделать и для кого?<br />Можно прислать пару строк, набросок или ссылку на похожий
            сайт.
          </p>
        </div>
        <div class="channels">
          <a href="https://t.me/alina_belayaa"
            ><Icon name="plane" /><span>Telegram<small>@alina_belayaa</small></span
            ><Icon name="out"
          /></a>
          <a href="mailto:abelaia@sfedu.ru"
            ><Icon name="letter" /><span>Почта<small>abelaia@sfedu.ru</small></span
            ><Icon name="out"
          /></a>
        </div>
      </div>
      <div class="sign">
        <span>Алина · Ростов-на-Дону</span
        ><a href="https://github.com/abelaia" target="_blank" rel="noopener"
          >GitHub <Icon name="out" /></a
        ><a :href="current ? caseHref(current.id) : homeHref('top')" @click.prevent="windowTop"
          >Наверх <Icon name="up"
        /></a>
      </div>
    </div>
  </footer>
</template>
