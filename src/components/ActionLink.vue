<script setup>
import Button from 'primevue/button'
import Icon from './Icon.vue'
defineProps({ label: String, icon: { type: String, default: 'out' }, href: String })
</script>
<template>
  <Button as="a" class="action" :href="href" target="_blank" rel="noopener">
    <span>{{ label }}</span>
    <svg aria-hidden="true" class="spark" width="70" height="56" viewBox="0 0 70 56">
      <path d="M7 4Q8 11 14 11Q8 12 7 18Q6 12 0 11Q6 10 7 4" />
      <path d="M30 36Q31 42 36 42Q31 43 30 49Q29 43 24 42Q29 41 30 36" />
      <path d="M59 7Q60 12 64 12Q60 13 59 17Q58 13 54 12Q58 11 59 7" />
    </svg>
    <Icon :name="icon" />
  </Button>
</template>
