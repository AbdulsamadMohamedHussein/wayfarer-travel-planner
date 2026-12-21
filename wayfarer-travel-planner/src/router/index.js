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

// The planner, budget and chat screens belong to account holders. Guests are
// sent to the auth screen, keeping their destination so it can be restored.
const guestRoutes = new Set(['signup'])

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
