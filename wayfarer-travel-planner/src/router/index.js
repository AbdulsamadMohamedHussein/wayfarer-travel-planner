import { createRouter, createWebHistory } from 'vue-router'
import { auth } from '../firebase'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/Home.vue'),
  },
  {
    path: '/budget',
    name: 'budget',
    component: () => import('../views/Budget.vue'),
  },
  {
    path: '/profile',
    name: 'profile',
    component: () => import('../views/Profile.vue'),
  },
  {
    path: '/signup',
    name: 'signup',
    component: () => import('../views/Signup.vue'),
  },
  {
    path: '/chat',
    name: 'chat',
    component: () => import('../views/Chat.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

// Signed-in visitors go straight into the planner instead of the auth screen.
router.beforeEach(async (to) => {
  if (to.name === 'signup') {
    await auth.authStateReady()
    if (auth.currentUser) return { name: 'home' }
  }
  return true
})

export default router
