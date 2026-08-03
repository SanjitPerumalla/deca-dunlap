import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: HomeView, meta: { title: 'Dunlap DECA | Dunlap High School DECA Chapter' } },
    { path: '/about', component: () => import('../views/AboutView.vue'), meta: { title: 'About | Dunlap DECA' } },
    { path: '/competitive-events', component: () => import('../views/CompetitiveEventsView.vue'), meta: { title: 'Competitive Events | Dunlap DECA' } },
    { path: '/officers', component: () => import('../views/OfficersView.vue'), meta: { title: 'Officers | Dunlap DECA' } },
    { path: '/sponsors', component: () => import('../views/SponsorsView.vue'), meta: { title: 'Sponsors | Dunlap DECA' } },
    { path: '/join', component: () => import('../views/JoinView.vue'), meta: { title: 'Join Us | Dunlap DECA' } },
  ],
  scrollBehavior() {
    return { top: 0 }
  }
})

router.afterEach((to) => {
  document.title = to.meta.title || 'Dunlap DECA'
})

export default router
