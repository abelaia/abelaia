<script setup>
import Button from 'primevue/button'
defineProps({ daylight: Boolean })
defineEmits(['toggle'])
</script>
<template>
  <Button
    class="lamp"
    :aria-label="daylight ? 'Включить тёмную тему' : 'Включить светлую тему'"
    @click="$emit('toggle')"
  >
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.6"
      stroke-linecap="round"
    >
      <path v-if="daylight" d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z" />
      <g v-else>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
      </g>
    </svg>
  </Button>
</template>
