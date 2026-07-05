<template>
  <div class="container">
    <!-- <img src="./assets/2415504d-f0c6-4954-a44b-c9928fa8b65b.jpg" alt="Logo" class="logo"> -->
    <p class="title">Utiliser vos identifiant pour se connecter</p>

    <input v-model="matricule" placeholder="Matricule" class="input">
    <input v-model="password" type="password" placeholder="Mot de passe" class="input">

    <div v-if="error" class="error-message">{{ error }}</div>

    <button class="btn-primary" @click="login">Se connecter</button>
    <button class="btn-outline" @click="router.push('/register')">S'inscrire</button>

    <p class="help">Mot de passe oublié? <a @click="router.push('/forgot')">Cliquer ici</a>.</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const matricule = ref('')
const password = ref('')
const error = ref('')

const login = () => {
  error.value = ''
  
  const savedUsers = JSON.parse(localStorage.getItem('users') || '[]')
  const user = savedUsers.find(u => u.matricule === matricule.value && u.password === password.value)
    
  if (user) {
    const verificationCode = Math.floor(1000 + Math.random() * 9000).toString()
    localStorage.setItem('currentUser', JSON.stringify(user))
    localStorage.setItem('verificationCode', verificationCode)
    localStorage.setItem('verificationSentAt', new Date().toISOString())

    console.log('Code de vérification envoyé:', verificationCode)
    router.push('/verify')
  } else {
    error.value = 'Matricule ou mot de passe incorrect'
    matricule.value = ''
    password.value = ''
  }
}
</script>

<style scoped>
.container {
  max-width: 400px;
  margin: 0 auto;
  padding: 40px 20px;
  text-align: center;
}

.logo {
  width: 150px;
  height: 150px;
  margin-bottom: 30px;
}

.title {
  color: #1a2b4c;
  font-size: 18px;
  margin-bottom: 30px;
  font-weight: bold;
}

.input {
  width: 100%;
  padding: 14px;
  margin-bottom: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
  box-sizing: border-box;
}

.input:focus {
  outline: none;
  border-color: #1a2b4c;
  box-shadow: 0 0 5px rgba(26, 43, 76, 0.1);
}

.error-message {
  color: #d32f2f;
  background: #ffebee;
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 15px;
  font-size: 14px;
  border-left: 4px solid #d32f2f;
}

.btn-primary, .btn-outline {
  width: 100%;
  padding: 14px;
  border: none;
  border-radius: 25px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  margin-bottom: 12px;
  transition: all 0.3s ease;
}

.btn-primary {
  background: #1a2b4c;
  color: white;
}

.btn-primary:hover {
  background: #0f1a2e;
}

.btn-outline {
  background: white;
  color: #1a2b4c;
  border: 2px solid #1a2b4c;
}

.btn-outline:hover {
  background: #f0f0f0;
}

.help {
  color: #999;
  font-size: 14px;
  margin-top: 20px;
}

.help a {
  color: #1a2b4c;
  text-decoration: underline;
  cursor: pointer;
}
</style>
