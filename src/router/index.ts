import type { RouteRecordRaw } from 'vue-router'
import Home from '@/pages/Home.vue'
import About from '@/pages/About.vue'
import Gallery from '@/pages/Gallery.vue'
import Contact from '@/pages/Contact.vue'
import Detail from '@/pages/Detail.vue'

const routes: RouteRecordRaw[] = [
  { path: '/', name: 'home', component: Home },
  { path: '/about', name: 'about', component: About },
  { path: '/gallery', name: 'gallery', component: Gallery },
  { path: '/contact', name: 'contact', component: Contact },
  { path: '/detail/:id', name: 'detail', component: Detail, props: true },
]

export default routes