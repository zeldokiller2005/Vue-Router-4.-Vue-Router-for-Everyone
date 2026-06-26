import './assets/main.css'
import { createApp } from 'vue'
import App from './App.vue'
import router from './router' // <--- Импортируем наш роутер

const app = createApp(App)

app.use(router) // <--- Регистрируем роутер в приложении
app.mount('#app')