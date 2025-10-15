import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '@/views/LoginView.vue'
import Home from '@/pages/Home.vue'

import RegisterView from '@/views/RegisterView.vue'
// ...existing code...
const routes = [
  { path: '/login', component: LoginView },
  { path: '/register', component: RegisterView }, // Thêm dòng này
  { path: '/dashboard', component: Home, meta: { requiresAuth: true } },
  { path: '/', redirect: '/dashboard' }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  if (to.meta.requiresAuth && !isLoggedIn) {
    next('/login');
  } else if (to.path === '/login' && isLoggedIn) {
    next('/dashboard');
  } else {
    next();
  }
});

export default router;