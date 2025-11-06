import { createRouter, createWebHashHistory  } from 'vue-router';
import type { RouteRecordRaw } from 'vue-router';
import Home from '../views/Home.vue'

const routes: Array<RouteRecordRaw> = [
    {
        path: '/',
        name: 'Home',
        component: Home
    },
    // {
    //     path: '/robot/:id',
    //     name: 'RobotDetail',
    //     component: () => import('../views/RobotDetail.vue')
    // }
];

const router = createRouter({
    history: createWebHashHistory(),
    routes
});

export default router;
