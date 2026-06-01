import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/Home.vue'),
    meta: { title: '首页 · 神农百草', transition: 'fade' }
  },
  {
    path: '/herbarium',
    name: 'Herbarium',
    component: () => import('@/views/Herbarium.vue'),
    meta: { title: '本草图鉴 · 神农百草', transition: 'slide' }
  },
  {
    path: '/herb/:id',
    name: 'HerbDetail',
    component: () => import('@/views/HerbDetail.vue'),
    meta: { title: '药材详情 · 神农百草', transition: 'slide' }
  },
  {
    path: '/planting',
    name: 'Planting',
    component: () => import('@/views/Planting.vue'),
    meta: { title: '虚拟种植 · 神农百草', transition: 'fade' }
  },
  {
    path: '/food-therapy',
    name: 'FoodTherapy',
    component: () => import('@/views/FoodTherapy.vue'),
    meta: { title: '药食同源 · 神农百草', transition: 'slide' }
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('@/views/About.vue'),
    meta: { title: '关于 · 神农百草', transition: 'fade' }
  },
  {
    path: '/stats',
    name: 'Stats',
    component: () => import('@/views/Stats.vue'),
    meta: { title: '图鉴统计 · 神农百草', transition: 'slide' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

router.afterEach((to) => {
  document.title = to.meta.title || '神农百草 · 数字中药园'
})

export default router
