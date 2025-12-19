import { createApp } from 'vue';
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';
import './assets/base.css';

import App from './App.vue';
import router from './router';
import { useTheme } from './composables/useTheme';

const app = createApp(App);

app.use(router);
app.use(ElementPlus);

app.mount('#app');

// initialize theme early
useTheme();
