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

// The planner is a read-only preview for guests; the budget breakdown, the AI
// guide and account settings need one. Their destination is kept so it can be
// restored after signing in.
const guestRoutes = new Set(['signup', 'home'])

router.beforeEach(async (to) => {
  await auth.authStateReady()
  const signedIn = Boolean(auth.currentUser)

  if (!signedIn && !guestRoutes.has(to.name)) {
    return {
      name: 'signup',
      query: to.fullPath === '/' ? {} : { next: to.fullPath },
    }
  }

  if (signedIn && to.name === 'signup') {
    return { name: 'home' }
  }

  return true
})

export default router
