import { createApp } from 'vue'

import { createPinia } from 'pinia'
import './assets/css/main.css'
import './assets/css/reset.css'


import App from './views/App1.vue'
import router from './router'

const app = createApp(App)



app.use(createPinia())
app.use(router)

app.mount('#app')
