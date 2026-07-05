<template>
  <div class="container">
    <!-- <img src="./assets/2415504d-f0c6-4954-a44b-c9928fa8b65b.jpg" alt="Logo" class="logo"> -->
    <h1>Bienvenue</h1>
    <p class="subtitle">Si vous avez inscrit récemment, veuillez consulter votre email pour s’assurer que votre inscription a ete accepté.</p>

    <button class="btn-primary" @click="router.push('/register')">S'inscrire</button>
    <button class="btn-outline" @click="router.push('/login')">Se connecter</button>

    <p class="help">Besion d’aide? Cliquer <a href="#">ici</a>.</p>
  </div>
</template>
<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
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
h1 { font-size: 32px; color: #1a2b4c; margin-bottom: 15px; }
.subtitle { color: #666; font-size: 14px; margin-bottom: 30px; }
.btn-primary {
  width: 100%; padding: 14px; background: #1a2b4c; color: white;
  border: none; border-radius: 25px; font-size: 16px; margin-bottom: 12px;
}
.btn-outline {
  width: 100%; padding: 14px; background: white; color: #1a2b4c;
  border: 2px solid #1a2b4c; border-radius: 25px; font-size: 16px;
}
.help { margin-top: 20px; color: #999; font-size: 14px; }
.help a { text-decoration: underline; color: #1a2b4c; }
</style>