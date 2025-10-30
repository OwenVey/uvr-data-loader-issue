import { createApp } from 'vue';
import { createPinia } from 'pinia';
import { DataLoaderPlugin } from 'unplugin-vue-router/data-loaders';

import App from './App.vue';
import router from './router';

const app = createApp(App);

app.use(createPinia());
app.use(DataLoaderPlugin, { router });
app.use(router);

app.mount('#app');
