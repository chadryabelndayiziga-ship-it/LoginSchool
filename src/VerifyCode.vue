<template>
  <div class="container">
    <button @click="router.back()" class="back-btn">←</button>
    <div class="icon">📝</div>
    <p>Le code de vérification a été envoyé dans votre email.</p>
    <p class="code-message">Saisis ce code dans les cases ci-dessous :</p>
    <p class="code-value"><strong>{{ savedCode }}</strong></p>

    <div v-if="error" class="error-message">{{ error }}</div>

    <div class="code-inputs">
      <input v-for="i in 4" :key="i" maxlength="1" :ref="el => codeInputs[i-1] = el"
             @input="nextInput(i-1)" class="code-box">
    </div>

    <button class="btn-primary" @click="verifyCode">Continuer ></button>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const error = ref('')
const savedCode = ref('')
const codeInputs = ref([])

const nextInput = (index) => {
  if (codeInputs.value[index]?.value && index < 3) {
    codeInputs.value[index + 1].focus()
  }
}

onMounted(() => {
  savedCode.value = localStorage.getItem('verificationCode') || ''
})

const verifyCode = () => {
  error.value = ''
  const enteredCode = [0,1,2,3].map(i => codeInputs.value[i]?.value || '').join('')
  const savedCodeValue = localStorage.getItem('verificationCode')

  if (enteredCode.length !== 4) {
    error.value = 'Veuillez entrer les 4 chiffres du code.'
    return
  }

  if (enteredCode === savedCodeValue) {
    router.push('/')
  } else {
    error.value = 'Code de vérification incorrect.'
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

.back-btn {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #1a2b4c;
  margin-bottom: 20px;
}

.icon {
  font-size: 48px;
  margin-bottom: 20px;
}

p {
  color: #666;
  font-size: 14px;
  margin-bottom: 15px;
}

.code-message {
  font-size: 14px;
  color: #333;
  margin-top: 0;
  margin-bottom: 5px;
}

.code-value {
  font-size: 20px;
  color: #1a2b4c;
  font-weight: bold;
  margin-bottom: 20px;
}

.code-inputs {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin: 30px 0;
}

.code-box {
  width: 50px;
  height: 50px;
  font-size: 24px;
  text-align: center;
  border: 2px solid #ddd;
  border-radius: 8px;
  font-weight: bold;
}

.code-box:focus {
  outline: none;
  border-color: #1a2b4c;
  box-shadow: 0 0 5px rgba(26, 43, 76, 0.1);
}

.btn-primary {
  width: 100%;
  padding: 14px;
  background: #1a2b4c;
  color: white;
  border: none;
  border-radius: 25px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-primary:hover {
  background: #0f1a2e;
}
</style>