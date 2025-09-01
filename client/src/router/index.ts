import { createRouter, createWebHistory } from 'vue-router'
import LandingView from '../views/LandingView.vue'
import VueBasicsView from '../views/VueBasicsView.vue'
import ComponentsPropsView from '../views/ComponentsPropsView.vue'
import PiniaView from '../views/PiniaView.vue'
import RouterViewPage from '../views/RouterView.vue'
import VuetifyView from '../views/VuetifyView.vue'
import TailwindView from '../views/TailwindView.vue'
import ValueVsVModelView from '../views/ValueVsVModelView.vue'
import LifecycleView from '../views/LifecycleView.vue'
import AdvancedView from '../views/AdvancedView.vue'
import AdminDashboardView from '../views/AdminDashboardView.vue'

/**
 * @constant ROUTES
 * @type {RouteRecordRaw[]}
 * @description
 * Array centralizzato di rotte per scalabilità e manutenzione.
 */
export const ROUTES = [
  {
    path: '/',
    redirect: '/landing', // redirect automatico
  },
  {
    path: '/landing',
    name: 'landing',
    component: LandingView,
    // @description: Rotta LandingView, caricamento statico
  },
  {
    path: '/vue-basics',
    name: 'vue-basics',
    // @description: Rotta VueBasicsView, caricamento statico
    component: VueBasicsView,
  },
  {
    path: '/components-props',
    name: 'components-props',
    // @description: Rotta ComponentsPropsView, caricamento statico
    component: ComponentsPropsView,
  },

  {
    path: '/pinia',
    name: 'pinia',
    // @description: Rotta PiniaView, caricamento statico
    component: PiniaView,
  },
  {
    path: '/router',
    name: 'router',
    // @description: Rotta RouterViewPage, caricamento statico
    component: RouterViewPage,
  },
  {
    path: '/vuetify',
    name: 'vuetify',
    // @description: Rotta VuetifyView, caricamento statico
    component: VuetifyView,
  },
  {
    path: '/tailwind',
    name: 'tailwind',
    // @description: Rotta TailwindView, caricamento statico
    component: TailwindView,
  },
  {
    path: '/value-vmodel',
    name: 'value-vmodel',
    // @description: Rotta ValueVsVModelView, caricamento statico
    component: ValueVsVModelView,
  },
  {
    path: '/lifecycle',
    name: 'lifecycle',
    // @description: Rotta LifecycleView, caricamento statico
    component: LifecycleView,
  },
  {
    path: '/advanced',
    name: 'advanced',
    // @description: Rotta AdvancedView, caricamento statico
    component: AdvancedView,
  },
  {
    path: '/lazy',
    name: 'lazy',
    // @description: Esempio di rotta caricata pigramente
    component: () => import('../views/LazyLoadedView.vue'),
  },
  // ...aggiungi altre rotte qui
  {
    path: '/admin-dashboard',
    name: 'admin-dashboard',
    component: AdminDashboardView,
    // @description: Rotta AdminDashboardView, caricamento statico
  },
]

/**
 * @function createAppRouter
 * @returns {Router} Istanza del router Vue configurata
 * @description
 * Crea e restituisce il router dell'applicazione usando la costante ROUTES.
 */
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: ROUTES,
})

export default router