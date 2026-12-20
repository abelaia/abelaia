<script setup>
import { image } from './image'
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
const find = () => cases.findIndex((p) => hash.value === '#case/' + p.id)
const position = computed(find)
const current = computed(() => cases[position.value])
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
let last = '',
  offset = 0
function remember(id) {
  last = id
  offset = scrollY
}
async function route() {
  const was = current.value
  hash.value = location.hash
  await nextTick()
  document.title = (current.value?.name || 'Алина') + ' — Frontend-разработчик'
  if (current.value) {
    window.scrollTo({ top: 0, behavior: 'instant' })
    document.querySelector('.caseNav button')?.focus({ preventScroll: true })
  } else if (was && last && (!hash.value || hash.value === '#work' || hash.value === '#stack')) {
    window.scrollTo({ top: offset, behavior: 'instant' })
    document.getElementById(last)?.focus({ preventScroll: true })
  } else document.getElementById(hash.value.slice(1))?.scrollIntoView()
}
function windowTop() {
  window.scrollTo({ top: 0, behavior: reduce.matches ? 'instant' : 'smooth' })
}
function back() {
  location.hash = 'work'
}
onMounted(() => {
  window.addEventListener('hashchange', route)
  route()
})
onUnmounted(() => window.removeEventListener('hashchange', route))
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
          <a class="brand" href="#top" @click="menu = false">abelaia<span>.</span></a>
          <nav id="sections" :class="{ expanded: menu }" @click="menu = false">
            <a href="#about">Обо мне</a><a href="#work">Портфолио</a><a href="#stack">Стек</a
            ><a href="#contact">Контакты</a>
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
            <p>Frontend-разработчик</p>
            <div class="heroLinks">
              <ActionLink href="https://t.me/alina_belayaa" icon="plane" label="Написать в Telegram" />
              <a class="toWork" href="#work">Мои работы <Icon name="next" /></a>
            </div>
          </div>
          <Keyring />
        </section>
      </div>
      <main class="home">
        <div class="aboutWrap">
          <section id="about" v-reveal>
            <h2>Обо мне</h2>
            <figure class="photo">
              <img :src="image('profile/alina.png')" alt="Алина" /><img
                class="sticker"
                :src="image('profile/pointer.png')"
                alt=""
              />
            </figure>
            <div class="bio">
              <p>
                Я Алина, живу в Ростове-на-Дону. Работаю фронтенд-разработчиком в банке. Делаю сайты,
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
              :href="'#case/' + p.id"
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
              <Showpiece :p="p" />
            </a>
          </div>
        </section>

        <section id="stack" class="toolkit" aria-labelledby="stack-title">
          <h2 id="stack-title">Стек проектов</h2>
          <ul>
            <li v-for="id in toolkit" :key="id">
              <img :src="logos[id]" alt="" width="42" height="42" />{{ labels[id] }}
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
          <p>Расскажите, что хотите сделать.<br />Можно начать с пары строк или ссылки на пример.</p>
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
        ><a :href="current ? '#case/' + current.id : '#top'" @click.prevent="windowTop"
          >Наверх <Icon name="up"
        /></a>
      </div>
    </div>
  </footer>
</template>
