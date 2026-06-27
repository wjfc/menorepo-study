import { createApp } from 'vue'
import router from './router'
import { createPinia } from 'pinia'
import App from '@/App.vue'
import 'ant-design-vue/dist/reset.css'
import '@/styles/global.css'
import '@/router/permission'

const app = createApp(App)
app.use(createPinia())

app.use(router)
app.mount('#app')
