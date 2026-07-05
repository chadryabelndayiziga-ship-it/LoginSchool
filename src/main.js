import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import Layout from './Layout.vue'
import Welcome from './welcome.vue'
import Login from './Login.vue'
import Register from './register.vue'
import VerifyCode from './VerifyCode.vue'

// Initialiser les utilisateurs de test si localStorage est vide
if (!localStorage.getItem('users')) {
  const testUsers = [
    { matricule: 'Chadry', password: 'password123', nom: 'Dupont', prenom: 'Jean', email: 'jean@test.com', telephone: '0123456789' }
  ]
  localStorage.setItem('users', JSON.stringify(testUsers))
}

const routes = [
  { path: '/', component: Welcome },
  { path: '/login', component: Login },
  { path: '/register', component: Register },
  { path: '/verify', component: VerifyCode }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

const app = createApp(Layout)
app.use(router)
app.mount('#app')
