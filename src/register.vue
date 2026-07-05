<template>
  <div class="container">
    <div class="header">
      <button @click="goBack" class="back-btn">←</button>
      <h2>Inscription</h2>
    </div>

    <StepIndicator :current="step" :total="4" />
    <div v-if="stepError" class="step-error">{{ stepError }}</div>

    <!-- Étape 1: Infos perso -->
    <div v-if="step === 1">
      <h3>Informations personnelles</h3>
      <input v-model="form.matricule" placeholder="Matricule" class="input">
      <input v-model="form.password" type="password" placeholder="Mot de passe" class="input">
      <input v-model="form.nom" placeholder="Nom" class="input">
      <input v-model="form.prenom" placeholder="Prenom" class="input">
      <select v-model="form.genre" class="input"><option>Genre</option><option>Homme</option><option>Femme</option></select>
      <input v-model="form.dateNaissance" type="date" class="input">
      <input v-model="form.nationalite" placeholder="Nationalite" class="input">
      <input v-model="form.etablissement" placeholder="Etablissement secondaire" class="input">
      <div class="button-group">
        <button class="btn-primary" @click="nextStep">Suivant ></button>
      </div>
    </div>

    <!-- Étape 2: Contact + Parents -->
    <div v-if="step === 2">
      <input v-model="form.note" placeholder="Note obtenue à l'exetat" class="input">
      <input v-model="form.telephone" placeholder="Telephone" class="input">
      <input v-model="form.email" type="email" placeholder="Email" class="input">
      <h3>Parents</h3>
      <input v-model="form.nomMere" placeholder="Nom du mère" class="input">
      <input v-model="form.nomPere" placeholder="Nom du père" class="input">
      <div class="button-group">
        <button class="btn-outline" @click="step--">< Précédent</button>
        <button class="btn-primary" @click="nextStep">Suivant ></button>
      </div>
    </div>

    <!-- Étape 3: Origines -->
    <div v-if="step === 3">
      <h3>Origines</h3>
      <input v-model="form.province" placeholder="Province" class="input">
      <input v-model="form.commune" placeholder="Commune" class="input">
      <select v-model="form.colline" class="input"><option>Colline</option></select>
      <h3>Adresse actuelle</h3>
      <input v-model="form.provinceActuelle" placeholder="Province" class="input">
      <input v-model="form.emailActuel" placeholder="Email" class="input">
      <div class="button-group">
        <button class="btn-outline" @click="step--">< Précédent</button>
        <button class="btn-primary" @click="nextStep">Suivant ></button>
      </div>
    </div>

    <!-- Étape 4: Fichiers -->
    <div v-if="step === 4">
      <h3>Fichiers</h3>
      <div class="upload-box" @click="$refs.idInput.click()">
        <span>📤 Carte national ID</span>
        <input ref="idInput" type="file" hidden @change="uploadID">
      </div>
      <div class="upload-box" @click="$refs.photoInput.click()">
        <span>🖼️ Photo passport</span>
        <button class="btn-small">Choisir un photo</button>
        <input ref="photoInput" type="file" hidden @change="uploadPhoto">
      </div>
      <div class="button-group">
        <button class="btn-outline" @click="step--">< Précédent</button>
        <button class="btn-primary" @click="submit">S'inscrire ✓</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import StepIndicator from './components/StepIndicator.vue'

const router = useRouter()
const step = ref(1)
const stepError = ref('')
const form = reactive({
  matricule:'', password:'', nom:'', prenom:'', genre:'', dateNaissance:'', nationalite:'', etablissement:'',
  note:'', telephone:'', email:'', nomMere:'', nomPere:'',
  province:'', commune:'', colline:'', provinceActuelle:'', emailActuel:'',
  carteID: null, photo: null
})

const requiredFields = {
  1: ['matricule', 'password', 'nom', 'prenom', 'genre', 'dateNaissance', 'nationalite', 'etablissement'],
  2: ['note', 'telephone', 'email', 'nomMere', 'nomPere'],
  3: ['province', 'commune', 'colline', 'provinceActuelle', 'emailActuel'],
  4: ['carteID', 'photo']
}

const validateStep = (currentStep) => {
  stepError.value = ''
  const fields = requiredFields[currentStep] || []
  const missing = fields.filter(key => {
    const value = form[key]
    return value === '' || value === null || value === undefined
  })

  if (missing.length > 0) {
    stepError.value = 'Veuillez remplir tous les champs obligatoires de cette étape.'
    return false
  }
  return true
}

const nextStep = () => {
  if (validateStep(step.value)) {
    step.value++
  }
}

const uploadID = (event) => { form.carteID = event.target.files[0] }
const uploadPhoto = (event) => { form.photo = event.target.files[0] }
const goBack = () => step.value > 1? step.value-- : router.push('/')
const submit = () => {
  if (!validateStep(4)) {
    return
  }
  // Sauvegarder l'utilisateur dans localStorage
  const users = JSON.parse(localStorage.getItem('users') || '[]')
  const newUser = {
    matricule: form.matricule,
    password: form.password,
    nom: form.nom,
    prenom: form.prenom,
    email: form.email,
    telephone: form.telephone
  }
  users.push(newUser)
  localStorage.setItem('users', JSON.stringify(users))
  
  console.log('Utilisateur inscrit:', newUser)
  router.push('/verify')
}
</script>

<style scoped>
.container {
  max-width: 600px;
  margin: 0 auto;
  padding: 40px 20px;
}

.header {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 30px;
}

.back-btn {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #1a2b4c;
}

.header h2 {
  color: #1a2b4c;
  margin: 0;
}

h3 {
  color: #1a2b4c;
  margin-top: 20px;
  margin-bottom: 15px;
}

.input, select {
  width: 100%;
  padding: 12px;
  margin-bottom: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
  box-sizing: border-box;
}

.input:focus, select:focus {
  outline: none;
  border-color: #1a2b4c;
  box-shadow: 0 0 5px rgba(26, 43, 76, 0.1);
}

.button-group {
  display: flex;
  gap: 12px;
  margin-top: 20px;
}

.btn-primary, .btn-outline {
  flex: 1;
  padding: 14px;
  border: none;
  border-radius: 25px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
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

.upload-box {
  border: 2px dashed #1a2b4c;
  padding: 30px;
  border-radius: 8px;
  text-align: center;
  cursor: pointer;
  margin-bottom: 12px;
  transition: all 0.3s ease;
}

.upload-box:hover {
  background: #f0f0f0;
}

.upload-box span {
  font-size: 24px;
  display: block;
  margin-bottom: 10px;
}
</style>