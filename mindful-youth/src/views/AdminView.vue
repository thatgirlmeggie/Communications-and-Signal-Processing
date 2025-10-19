<template>
  <div>
    <h1 class="h3 mb-3">Admin Dashboard</h1>
    <div class="row g-3">
      <div class="col-md-4">
        <div class="card h-100">
          <div class="card-body">
            <h2 class="h6">Total Users</h2>
            <p class="display-6">{{ metrics.totalUsers }}</p>
          </div>
        </div>
      </div>
      <div class="col-md-4">
        <div class="card h-100">
          <div class="card-body">
            <h2 class="h6">Admin Users</h2>
            <p class="display-6">{{ metrics.adminUsers }}</p>
          </div>
        </div>
      </div>
      <div class="col-md-4">
        <div class="card h-100">
          <div class="card-body">
            <h2 class="h6">Upcoming Appointments</h2>
            <p class="display-6">{{ metrics.appointments }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const metrics = ref({ totalUsers: 0, adminUsers: 0, appointments: 0 })

onMounted(async () => {
  const res = await fetch('/api/admin/metrics')
  if (res.ok) metrics.value = await res.json()
})
</script>
