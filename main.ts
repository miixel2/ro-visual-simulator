import { createApp } from 'vue'
import VueLazyload from 'vue3-lazyload'
import App from './app.vue'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap'
import { store } from './store'
import i18n from './plugins/i18n'

createApp(App).use(i18n).use(store).use(VueLazyload, {}).mount('#app')
