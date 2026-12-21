<script setup>
import { image, sources } from '../image'
import { onMounted, onUnmounted, ref } from 'vue'
const object = ref()
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
let frame,
  angle = 0,
  speed = 0,
  stamp = 0,
  grab = null,
  start = 0,
  base = 0
function paint() {
  object.value.style.setProperty('--tilt', angle + 'deg')
}
function tick(now) {
  const dt = Math.min(0.032, (now - stamp) / 1000)
  stamp = now
  speed += (-angle * 70 - speed * 6.8) * dt
  angle += speed * dt
  paint()
  if (Math.abs(speed) + Math.abs(angle) > 0.07) frame = requestAnimationFrame(tick)
  else {
    angle = 0
    speed = 0
    paint()
  }
}
function swing(impulse) {
  cancelAnimationFrame(frame)
  if (reduce.matches) {
    angle = 0
    paint()
    return
  }
  speed = impulse
  stamp = performance.now()
  frame = requestAnimationFrame(tick)
}
function down(e) {
  if (grab !== null || e.button !== 0 || reduce.matches) return
  cancelAnimationFrame(frame)
  grab = e.pointerId
  object.value.setPointerCapture(grab)
  start = e.clientX
  base = angle
}
function move(e) {
  if (grab !== e.pointerId) return
  angle = Math.max(-17, Math.min(17, base - (e.clientX - start) * 0.16))
  paint()
}
function up(e) {
  if (grab !== e.pointerId) return
  grab = null
  swing(Math.abs(angle - base) < 2 ? -116 : 0)
}
onMounted(() => swing(62))
onUnmounted(() => cancelAnimationFrame(frame))
</script>
<template>
  <button
    class="charm"
    ref="object"
    aria-label="Раскачать брелок"
    @pointerdown="down"
    @pointermove="move"
    @pointerup="up"
    @pointercancel="up"
    @lostpointercapture="up"
    @click="
      (e) => {
        if (!e.detail) swing(-130)
      }
    "
  >
    <img
      :src="image('profile/keyring.png')"
      :srcset="sources('profile/keyring.png')"
      sizes="(max-width: 700px) 44vw, min(41vw, 700px)"
      fetchpriority="high"
      alt=""
      draggable="false"
    />
    <i /><i /><i />
  </button>
</template>
