import { createApp } from 'vue'
import '@fontsource-variable/golos-text'
import PrimeVue from 'primevue/config'
import App from './App.vue'
import './styles/studio.scss'
import './styles/edition.scss'
const observer = new IntersectionObserver(
  (items) => {
    for (const item of items)
      if (item.isIntersecting) {
        item.target.classList.add('visible')
        observer.unobserve(item.target)
      }
  },
  { rootMargin: '0px 0px 40px' },
)
createApp(App)
  .use(PrimeVue, { unstyled: true })
  .directive('reveal', {
    mounted(el) {
      observer.observe(el)
    },
    unmounted(el) {
      observer.unobserve(el)
    },
  })
  .mount('#app')
import './styles/folio.scss'
