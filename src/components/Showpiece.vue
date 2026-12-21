<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { image, sources } from '../image'
const dashboard = image('rotor/cover.webp')
const props = defineProps({ p: Object, defer: Boolean })
const frame = ref(null)
const ready = ref(!props.defer)
let observer
onMounted(() => {
  if (ready.value) return
  observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return
      ready.value = true
      observer.disconnect()
    },
    { rootMargin: '360px 0px' },
  )
  observer.observe(frame.value)
})
onUnmounted(() => observer?.disconnect())
</script>
<template>
  <span ref="frame" class="art" :class="p.id" aria-hidden="true">
    <template v-if="ready">
      <template v-if="p.id === 'rotor'">
        <img
          decoding="async"
          class="screen"
          :src="dashboard"
          :srcset="sources('rotor/cover.webp')"
          sizes="(max-width:700px) 70vw, min(35vw,640px)"
          alt=""
        />
        <img
          class="car"
          :src="image('rotor/coupe.png')"
          :srcset="sources('rotor/coupe.png')"
          sizes="(max-width: 700px) 54vw, min(29vw, 480px)"
          decoding="async"
          alt=""
        />
      </template>
      <template v-else-if="p.id === 'dizi'">
        <img
          decoding="async"
          v-for="i in [1, 0, 2]"
          :key="i"
          class="device"
          :src="p.slides[i].src"
          alt=""
        />
      </template>
      <template v-else-if="p.id === 'vet'">
        <img
          decoding="async"
          class="game"
          :src="p.slides[0].src"
          :srcset="p.slides[0].srcset"
          sizes="(max-width:700px) 55vw, min(38vw,660px)"
          alt=""
        />
        <picture
          ><source
            media="(max-width: 700px)"
            :srcset="p.slides[1].srcset || p.slides[1].src"
            sizes="58vw" />
          <img
            decoding="async"
            class="shift"
            :src="p.slides[2].src"
            :srcset="p.slides[2].srcset"
            sizes="min(38vw,660px)"
            alt=""
        /></picture>
      </template>
      <template v-else>
        <img
          decoding="async"
          class="screen"
          :src="p.slides[0].src"
          :srcset="p.slides[0].srcset"
          sizes="(max-width:700px) 55vw, min(38vw,660px)"
          alt=""
        />
        <img
          decoding="async"
          v-if="p.id === 'atelier'"
          class="detail device"
          :src="p.slides[4].src"
          alt=""
        />
        <img decoding="async" v-else class="detail" :src="p.slides[1].src" alt="" />
      </template>
    </template>
  </span>
</template>
