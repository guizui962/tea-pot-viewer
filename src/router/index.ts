import { createRouter, createWebHistory } from 'vue-router'

import Home from '@/views/Home.vue'
import Culture from '@/views/Culture.vue'
import Patterns from '@/views/Patterns.vue'
import Customizer from '@/views/Customizer.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/culture', component: Culture },
    { path: '/patterns', component: Patterns },
    { path: '/custom', component: Customizer },
  ],
})

export default router
