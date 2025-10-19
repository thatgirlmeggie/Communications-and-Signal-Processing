<template>
  <div class="row justify-content-center">
    <div class="col-md-6">
      <h1 class="h3 mb-3">Login or Register</h1>
      <form @submit.prevent="submitEmail" aria-label="Email login form">
        <div class="mb-3">
          <label for="email" class="form-label">Email</label>
          <input id="email" v-model="email" type="email" class="form-control" required />
        </div>
        <div class="mb-3">
          <label for="password" class="form-label">Password</label>
          <input id="password" v-model="password" type="password" class="form-control" minlength="6" required />
        </div>
        <div class="d-flex gap-2">
          <button class="btn btn-primary" type="submit">Login</button>
          <button class="btn btn-outline-primary" type="button" @click="register">Register</button>
          <button class="btn btn-danger ms-auto" type="button" @click="google">Login with Google</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const email = ref('')
const password = ref('')
const auth = useAuthStore()
const router = useRouter()
const route = useRoute()

onMounted(() => auth.initWatcher())

async function submitEmail() {
  await auth.loginEmail(email.value, password.value)
  const redirect = (route.query.redirect as string) || '/'
  router.push(redirect)
}

async function register() {
  await auth.registerEmail(email.value, password.value)
  router.push('/')
}

async function google() {
  await auth.loginGoogle()
  router.push('/')
}
</script>
