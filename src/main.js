import { createApp } from 'vue'
import App from './App.vue'
import './style.css'

// Import to initialize dark mode
import './composables/useDarkMode'

createApp(App).mount('#app')

