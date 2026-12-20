<script setup>
import { image } from '../image'
const dashboard = image('rotor/cover.webp')
defineProps({ p: Object })
</script>
<template>
  <span class="art" :class="p.id" aria-hidden="true">
    <template v-if="p.id === 'rotor'">
      <img class="screen" :src="dashboard" alt="" />
      <img class="car" :src="image('rotor/coupe.png')" alt="" />
    </template>
    <template v-else-if="p.id === 'dizi'">
      <img v-for="i in [1, 0, 2]" :key="i" class="device" :src="p.slides[i].src" alt="" />
    </template>
    <template v-else-if="p.id === 'vet'">
      <img class="game" :src="p.slides[0].src" alt="" />
      <picture
        ><source media="(max-width: 700px)" :srcset="p.slides[1].src" />
        <img class="shift" :src="p.slides[2].src" alt=""
      /></picture>
    </template>
    <template v-else>
      <img class="screen" :src="p.slides[0].src" alt="" />
      <img v-if="p.id === 'atelier'" class="detail device" :src="p.slides[4].src" alt="" />
      <img v-else class="detail" :src="p.slides[1].src" alt="" />
    </template>
  </span>
</template>
