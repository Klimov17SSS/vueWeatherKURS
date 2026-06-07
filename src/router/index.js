import { createRouter, createWebHistory } from 'vue-router'

// Импортируем страницы
import Home from '@/views/Home.vue'
import favorites from '@/views/favorites.vue'
import fiveday from '@/views/fiveday.vue'

const routes = [

    {
        path: '/favorites',
        name: 'favorites',
        component: favorites
    },
    {
        path: '/',
        name: 'home',
        component: Home
    },
    {
        path: '/fiveday',
        name: 'fiveday',
        component: fiveday
    },
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router