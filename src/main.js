import { createApp } from 'vue'
import VueLazyload from 'vue3-lazyload'
import App from './App.vue'
import router from './router'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap'
import store from './store'
import i18n from './i18n'

createApp(App).use(i18n).use(store).use(router).use(VueLazyload, {}).mount('#app')
