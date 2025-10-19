<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-light bg-light" aria-label="Main navigation">
    <div class="container">
      <RouterLink class="navbar-brand fw-bold" to="/">MindFul Youth</RouterLink>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item"><RouterLink class="nav-link" to="/resources">Resources</RouterLink></li>
          <li class="nav-item"><RouterLink class="nav-link" to="/support-map">Find Support</RouterLink></li>
          <li class="nav-item"><RouterLink class="nav-link" to="/dashboard">My Dashboard</RouterLink></li>
          <li class="nav-item"><RouterLink class="nav-link" to="/admin">Admin</RouterLink></li>
          <li class="nav-item"><RouterLink class="btn btn-primary ms-2" to="/auth">Login</RouterLink></li>
        </ul>
      </div>
    </div>
  </nav>
  <main class="container my-4">
    <RouterView />
  </main>
  <footer class="bg-light py-4 mt-auto" aria-label="Footer">
    <div class="container d-flex justify-content-between">
      <span class="text-muted">© 2025 MindFul Youth</span>
      <RouterLink class="text-muted" to="/accessibility">Accessibility</RouterLink>
    </div>
  </footer>
</template>

<style scoped>
main {
  min-height: 70vh;
}
</style>
