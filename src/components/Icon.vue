<script setup>
import out from '../assets/icons/out.svg?raw'
import next from '../assets/icons/next.svg?raw'
import prev from '../assets/icons/prev.svg?raw'
import up from '../assets/icons/up.svg?raw'
import close from '../assets/icons/close.svg?raw'
import list from '../assets/icons/list.svg?raw'
import grid from '../assets/icons/grid.svg?raw'
import plane from '../assets/icons/plane.svg?raw'
import letter from '../assets/icons/letter.svg?raw'
import team from '../assets/icons/team.svg?raw'
import windowIcon from '../assets/icons/window.svg?raw'
import phone from '../assets/icons/phone.svg?raw'
const icons = { phone, team, window: windowIcon, letter, out, next, prev, up, close, list, grid, plane }
defineProps({ name: { type: String, required: true } })
</script>
<template><span class="glyph" aria-hidden="true" v-html="icons[name]"></span></template>
