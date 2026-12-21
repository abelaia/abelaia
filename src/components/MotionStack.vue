<script setup>
import { image, sources } from '../image'
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { cases } from '../data/stories'
import logos from '../data/logos.json'
import '../styles/motion.scss'
import Icon from './Icon.vue'
import { caseHref } from '../seo'
defineEmits(['visit'])
const props = defineProps({ project: String })
import { labels } from '../data/tech'
const demos = {
  atelier: ['react typescript sass vitejs', 'Фильтры в галерее ателье', 'Все Авто Мото Лодки'],
  rotor: [
    'nuxt-icon typescript pinia drizzle-orm-icon postgresql',
    'Вход в команду мастерской',
    'Вход Регистрация Приглашение',
  ],
  dizi: [
    'vue javascript pinia go postgresql',
    'Напоминания об эфирах в Telegram',
    'Расписание Напоминание',
  ],
  legal: [
    'vue javascript pinia vitejs vitest',
    'Переход от ответа к документам',
    'Ответ Регламент Договор',
  ],
  vet: [
    'vue javascript vueuse pinia tailwindcss-icon',
    'Начало смены в игре',
    'Сложность Подсказки Смена',
  ],
}
const list = props.project
  ? cases.filter((c) => c.id === props.project)
  : [cases[1], cases[0], cases[2], cases[3], cases[4]]
const slot = ref(0),
  time = ref(0),
  host = ref(),
  width = ref(0)
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const paused = ref(reduced.matches)
const p = computed(() => list[slot.value])
const data = computed(() => demos[p.value.id])
const steps = computed(() => data.value[2].split(' '))
const tech = computed(() => data.value[0].split(' '))
const duration = 3.6
const step = computed(() => Math.min(steps.value.length - 1, Math.floor(time.value / duration)))
const ease = (t) => 1 - (1 - Math.max(0, Math.min(1, t))) ** 3
const local = computed(() => time.value - step.value * duration)
const move = computed(() => ease((local.value - 0.5) / 0.88))
const panel = computed(() => Math.max(0, step.value - (local.value < 1.38 ? 1 : 0)))
const cursor = computed(() => {
  const unit = 1060 / steps.value.length
  const from = step.value ? 70 + unit * (step.value - 0.5) : 990
  const to = 70 + unit * (step.value + 0.5)
  const x = from + (to - from) * move.value
  const y = step.value ? 277 : 604 - 327 * move.value
  return {
    transform:
      'translate(' +
      x +
      'px,' +
      y +
      'px) scale(' +
      (1 - 0.26 * Math.max(0, 1 - Math.abs(local.value - 1.38) * 6)) +
      ')',
    opacity: reduced.matches ? 0 : 1,
  }
})
const info = [
  [
    ['BMW 5 G30', 'Nappa + алькантара', '5 дней'],
    ['Ducati Streetfighter', 'Перфорированная кожа', '2 дня'],
    ['Катер Silver 550', 'Морской винил', '7 дней'],
  ],
  [
    ['Вход в мастерскую', 'Электронная почта', 'Пароль'],
    ['Новая мастерская', 'Ваше имя', 'Мастерская'],
    ['Войти в команду', 'Ваше имя', 'Код приглашения'],
  ],
  [
    ['Сегодня в эфире', '20:00 · Иви', '21:00 · ВКонтакте'],
    ['Напоминание', 'Эфир в 20:00', 'Бот напишет в 19:45'],
  ],
  [
    ['Согласование договора П-17/2024', 'п. 2.3 Регламента', 'п. 2.2 договора'],
    ['Регламент', 'п. 2.3', 'Порядок согласования'],
    ['Договор П-17/2024', 'п. 2.2', 'Цена договора'],
  ],
  [
    ['Выбери сложность', 'Лёгкий', 'Обычный · Сложный'],
    ['Лёгкий', 'Подробные подсказки', 'на каждом шаге'],
    ['Ночной вызов', 'Выезд на ферму', 'Приёмная · Смотровая'],
  ],
]
const lines = computed(() => {
  const rows = info[cases.indexOf(p.value)]
  return p.value.id === 'atelier' ? (panel.value ? [rows[panel.value - 1]] : rows) : [rows[panel.value]]
})
let observer,
  resize,
  raf,
  last = 0,
  visible = false
function tick(now) {
  if (last) time.value += Math.min(0.1, (now - last) / 1000)
  last = now
  if (time.value >= duration * steps.value.length) {
    if (props.project) {
      time.value = duration * steps.value.length - 0.01
      paused.value = true
      return
    }
    slot.value = (slot.value + 1) % list.length
    time.value = 0
  }
  raf = requestAnimationFrame(tick)
}
function sync() {
  cancelAnimationFrame(raf)
  last = 0
  if (visible && !paused.value && !document.hidden) raf = requestAnimationFrame(tick)
}
function toggle() {
  if (time.value >= steps.value.length * duration - 0.02) time.value = 0
  paused.value = !paused.value
  sync()
}
function select(i) {
  if (props.project) time.value = i * duration + 2.6
  else {
    slot.value = i
    time.value = reduced.matches ? 2.6 : 0
  }
  paused.value = !!props.project || reduced.matches
  sync()
}
function pref() {
  paused.value = reduced.matches
  if (paused.value) time.value = 2.6
  sync()
}
onMounted(() => {
  resize = new ResizeObserver(([e]) => (width.value = e.contentRect.width))
  resize.observe(host.value)
  observer = new IntersectionObserver(
    ([e]) => {
      visible = e.isIntersecting
      sync()
    },
    { threshold: 0.2 },
  )
  observer.observe(host.value)
  document.addEventListener('visibilitychange', sync)
  reduced.addEventListener('change', pref)
  pref()
})
onUnmounted(() => {
  cancelAnimationFrame(raf)
  resize.disconnect()
  observer.disconnect()
  document.removeEventListener('visibilitychange', sync)
  reduced.removeEventListener('change', pref)
})
</script>
<template>
  <section id="stack" tabindex="-1" class="stack" :class="{ embedded: project }">
    <h2>{{ project ? 'Как это работает' : 'Стек проектов' }}</h2>
    <div class="stackLayout">
      <div class="context" :key="p.id">
        <h3>{{ project ? 'Технологии проекта' : p.name }}</h3>
        <p>{{ data[1] }}</p>
        <div class="tech">
          <span v-for="(id, i) in tech" :key="id" :style="{ '--n': i }"
            ><img :src="logos[id]" alt="" />{{ labels[id] }}</span
          >
        </div>
        <a v-if="!project" @click="$emit('visit')" :href="caseHref(p.id)"
          >Смотреть кейс <Icon name="out"
        /></a>
      </div>
      <div
        class="monitor"
        ref="host"
        :class="'demo-' + p.id"
        role="img"
        :aria-label="data[1] + ' — ' + steps[panel]"
      >
        <div class="stage" :style="{ transform: 'scale(' + width / 1200 + ')' }">
          <div class="chrome">
            <i></i><i></i><i></i><span>{{ p.name }}</span>
          </div>
          <div class="scene">
            <b>{{
              ['Портфолио', 'Ротор', 'Türk Dizi Online', 'Юрассистент', 'Смена 1. Ночной вызов'][
                cases.indexOf(p)
              ]
            }}</b>
            <div class="choices">
              <span v-for="(s, i) in steps" :key="s" :class="{ chosen: panel === i }">{{ s }}</span>
            </div>
            <div
              class="pane"
              :style="{
                transform:
                  'translateY(' +
                  (1 - ease((local - 1.38) / 0.55)) * (step && local >= 1.38 ? 32 : 0) +
                  'px)',
              }"
            >
              <div v-for="line in lines" :key="line[0]" class="snippet">
                <strong>{{ line[0] }}</strong
                ><span>{{ line[1] }}</span
                ><span>{{ line[2] }}</span>
              </div>
              <img
                v-if="p.id === 'rotor'"
                :src="image('rotor/coupe.png')"
                :srcset="sources('rotor/coupe.png')"
                sizes="(max-width: 700px) 54vw, min(29vw, 480px)"
                decoding="async"
                alt=""
              />
            </div>
          </div>
          <svg class="pointer" :style="cursor" viewBox="0 0 50 56">
            <path
              fill="#191b28"
              stroke="white"
              stroke-width="3"
              stroke-linejoin="round"
              d="M3 3L44 31 25 33 14 51Z"
            />
          </svg>
        </div>
      </div>
    </div>
    <div class="rail">
      <button class="play" @click="toggle" :aria-label="paused ? 'Воспроизвести' : 'Пауза'">
        <svg class="dial" viewBox="0 0 40 40">
          <circle
            cx="20"
            cy="20"
            r="18"
            stroke="currentColor"
            stroke-width="2"
            fill="none"
            pathLength="1"
            :stroke-dasharray="(project ? local / duration : time / (steps.length * duration)) + ' 1'"
          /></svg
        ><svg viewBox="0 0 24 24" fill="currentColor">
          <path :d="paused ? 'M6 3L21 12L6 21Z' : 'M5 4H10V20H5ZM14 4H19V20H14Z'" />
        </svg>
      </button>
      <button
        v-for="(name, i) in project ? steps : list.map((c) => c.name)"
        :key="name"
        @click="select(i)"
        :aria-pressed="i === (project ? step : slot)"
      >
        <span>{{ name }}</span>
      </button>
    </div>
  </section>
</template>
