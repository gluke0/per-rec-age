import { createApp } from 'vue'
import './style/icons.css';
import App from './App.vue'
import { initInfoBox } from './js/infoBox.js'
import { initCards } from './js/cards.js'
import { initShare } from './js/share.js'
import { initTheme } from './js/theme.js'

createApp(App).mount('#app')

initInfoBox();
initCards();
initShare();
initTheme();
