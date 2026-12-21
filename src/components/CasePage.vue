<script setup>
import MotionStack from './MotionStack.vue'
import { ref, onMounted, onUnmounted } from 'vue'
import Showpiece from './Showpiece.vue'
import Icon from './Icon.vue'
import ActionLink from './ActionLink.vue'
import Button from 'primevue/button'
import { caseHref } from '../seo'
const props = defineProps({ p: Object, next: Object })
const emit = defineEmits(['back'])
const viewer = ref(),
  selected = ref(0),
  enlarged = ref(false)
const page = ref(0)
const labels = {
  atelier: ['Галерея', 'Обивка', 'Цены'],
  rotor: ['Смена', 'Вход', 'Сайт', 'На телефоне'],
  legal: ['Вопрос', 'Источники', 'Уточнение'],
  dizi: ['Расписание', 'Площадки'],
  vet: ['Пациент', 'Подготовка', 'Вызов'],
}
function jump(i) {
  if (props.p.id === 'rotor' && i >= 2) page.value = i - 2
  const sections = document.querySelectorAll('.case .brief,.case .embedded,.case .chapter')
  if (props.p.id === 'rotor' && i === 2) return document.querySelector('.desk').scrollIntoView()
  sections[i]?.scrollIntoView({
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  })
}
function zoom(i) {
  selected.value = i
  enlarged.value = false
  viewer.value.showModal()
}
function step(n) {
  selected.value = (selected.value + n + props.p.slides.length) % props.p.slides.length
  enlarged.value = false
}
function esc(e) {
  if (e.key === 'Escape' && !viewer.value.open) emit('back')
}
onMounted(() => window.addEventListener('keydown', esc))
onUnmounted(() => window.removeEventListener('keydown', esc))
</script>
<template>
  <article class="case" :class="'case-' + p.id">
    <header class="caseNav">
      <Button @click="emit('back')"><Icon name="prev" />Портфолио</Button>
      <div class="caseTools">
        <span>{{ p.number }} / 05</span><slot />
      </div>
      <a :href="caseHref(next.id)">Далее <Icon name="next" /></a>
    </header>
    <main>
      <section class="lead">
        <div>
          <p>{{ p.type }}</p>
          <h1 :class="{ latin: p.id === 'dizi' }">{{ p.name }}</h1>
          <span>{{ p.status }}</span>
        </div>
        <div class="exhibit"><Showpiece :p="p" /></div>
      </section>
      <nav class="chapterNav" aria-label="Разделы кейса">
        <Button
          v-for="(label, i) in [
            'Задача',
            'Демо',
            ...(p.id === 'rotor' ? ['Рабочее место'] : labels[p.id]),
          ]"
          :key="label"
          @click="jump(i)"
          ><small aria-hidden="true">0{{ i + 1 }}</small
          >{{ label }}</Button
        >
      </nav>
      <section class="brief" v-reveal>
        <div>
          <h2>{{ p.title }}</h2>
          <p>{{ p.intro }}</p>
          <p>{{ p.first }}</p>
        </div>
        <aside>
          <h3>{{ p.role }}</h3>
          <p>{{ p.roleText }}</p>
          <small v-if="p.note">{{ p.note }}</small>
          <ActionLink v-if="p.url" :href="p.url" :label="p.link || 'Смотреть демо'" />
        </aside>
      </section>
      <MotionStack :project="p.id" />
      <div class="story">
        <nav v-if="p.id === 'rotor'" class="desk" aria-label="Экраны мастерской">
          <Button
            v-for="(label, i) in labels.rotor"
            :key="label"
            :aria-pressed="page === i"
            @click="page = i"
            ><Icon :name="['grid', 'team', 'window', 'phone'][i]" />{{ label }}</Button
          >
        </nav>
        <section
          v-for="([title, text, ids], n) in p.chapters"
          :key="title"
          v-show="p.id !== 'rotor' || page === n"
          class="chapter"
        >
          <div class="chapterCopy" v-reveal>
            <h3>{{ title }}</h3>
            <p>{{ text }}</p>
          </div>
          <div
            class="spread"
            :class="{
              pair: ids.length === 2,
              mobile: p.id === 'dizi',
              mixed: (p.id === 'atelier' && n === 1) || (p.id === 'rotor' && n === 3),
            }"
          >
            <figure v-for="i in ids" :key="i" v-reveal>
              <button :aria-label="'Увеличить — ' + p.slides[i].alt" @click="zoom(i)">
                <img
                  loading="lazy"
                  decoding="async"
                  :style="{ aspectRatio: p.slides[i].ratio }"
                  :src="p.slides[i].src"
                  :alt="p.slides[i].alt"
                /><span>+</span>
              </button>
              <figcaption>{{ p.slides[i].alt }}</figcaption>
            </figure>
          </div>
        </section>
      </div>
      <a class="nextCase" :href="caseHref(next.id)">
        <div class="peek" :class="next.id + '-tile'">
          <template v-if="next.id === 'dizi'"
            ><img
              loading="lazy"
              v-for="i in [1, 0, 2]"
              :key="i"
              :src="next.slides[i].src"
              alt="" /></template
          ><img
            loading="lazy"
            v-else
            :src="next.slides[0].src"
            :srcset="next.slides[0].srcset"
            sizes="300px"
            alt=""
          />
        </div>
        <div class="nextText">
          <span>Следующий проект</span>
          <h2 :class="{ latin: next.id === 'dizi' }">{{ next.name }}</h2>
          <p>{{ next.type }}</p>
        </div>
        <Icon name="out" />
      </a>
    </main>
    <dialog
      ref="viewer"
      @keydown.left.prevent="step(-1)"
      @keydown.right.prevent="step(1)"
      aria-label="Галерея проекта"
    >
      <div class="viewTools">
        <span aria-live="polite"
          >{{ selected + 1 }} / {{ p.slides.length }} · {{ p.slides[selected].alt }}</span
        >
        <Button aria-label="Закрыть" @click="viewer.close()"><Icon name="close" /></Button>
      </div>
      <div class="lightbox" :key="selected">
        <button
          :class="{ enlarged }"
          @click="enlarged = !enlarged"
          :aria-label="enlarged ? 'Уменьшить' : 'Увеличить'"
        >
          <img loading="lazy" :src="p.slides[selected].src" :alt="p.slides[selected].alt" />
        </button>
      </div>
      <div class="pager">
        <Button aria-label="Назад" @click="step(-1)"><Icon name="prev" /></Button>
        <Button aria-label="Дальше" @click="step(1)"><Icon name="next" /></Button>
      </div>
    </dialog>
  </article>
</template>
