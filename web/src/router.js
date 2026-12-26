import { reactive } from 'vue';
import { createRouter, createWebHistory } from 'vue-router';
import { hasPermission, isLoggedIn } from './api.js';

export const nav = reactive({ loading: false });

const routes = [
  { path: '/login', component: () => import('./views/Login.vue'), meta: { public: true } },
  { path: '/p/:slug', component: () => import('./views/Pay.vue'), meta: { public: true } },
  { path: '/', component: () => import('./views/Dashboard.vue'), meta: { permission: 'dashboard.view' } },
  { path: '/units', component: () => import('./views/Units.vue'), meta: { permission: 'units.view' } },
  { path: '/tenants', component: () => import('./views/Tenants.vue'), meta: { permission: 'tenants.view' } },
  { path: '/broadcast', component: () => import('./views/Broadcast.vue'), meta: { permission: 'broadcast.view' } },
  { path: '/archives', component: () => import('./views/Archives.vue'), meta: { permission: 'archives.view' } },
  { path: '/logs', component: () => import('./views/Logs.vue'), meta: { permission: 'logs.view' } },
  { path: '/access-denied', component: () => import('./views/AccessDenied.vue') },
  { path: '/:pathMatch(.*)*', redirect: '/' },
];

const router = createRouter({ history: createWebHistory(), routes });

const firstAllowedPath = () => [
  ['dashboard.view', '/'], ['units.view', '/units'], ['tenants.view', '/tenants'],
  ['broadcast.view', '/broadcast'], ['archives.view', '/archives'], ['logs.view', '/logs'],
].find(([permission]) => hasPermission(permission))?.[1] ?? '/access-denied';

router.beforeEach((to) => {
  if (!to.meta.public && !isLoggedIn()) return '/login';
  if (to.path === '/login' && isLoggedIn()) return firstAllowedPath();
  if (to.meta.permission && !hasPermission(to.meta.permission)) return firstAllowedPath();
  nav.loading = true;
});
router.afterEach(() => { nav.loading = false; });
router.onError(() => { nav.loading = false; });

export default router;
