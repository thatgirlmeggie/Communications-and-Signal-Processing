<template>
  <section class="text-center py-5">
    <h1 class="display-5 fw-bold">MindFul Youth</h1>
    <p class="lead">Support, tools, and resources for youth mental health and wellbeing.</p>
    <RouterLink class="btn btn-primary btn-lg" to="/resources">Explore Resources</RouterLink>
    <RouterLink class="btn btn-outline-primary btn-lg ms-2" to="/support-map">Find Support Near You</RouterLink>
  </section>
  <section class="row g-4 mt-3" aria-label="Highlights">
    <div class="col-md-4">
      <div class="card h-100">
        <div class="card-body">
          <h2 class="h5">Get Help Now</h2>
          <p>If you are in crisis call 000 or Lifeline 13 11 14.</p>
          <a href="tel:131114" class="btn btn-danger">Call Lifeline</a>
        </div>
      </div>
    </div>
    <div class="col-md-4">
      <div class="card h-100">
        <div class="card-body">
          <h2 class="h5">Personalised Tools</h2>
          <p>Track your mood, journal, and get supportive suggestions.</p>
          <RouterLink to="/dashboard" class="btn btn-secondary">Go to Dashboard</RouterLink>
        </div>
      </div>
    </div>
    <div class="col-md-4">
      <div class="card h-100">
        <div class="card-body">
          <h2 class="h5">For Parents & Educators</h2>
          <p>Resources to help you support young people.</p>
          <RouterLink to="/resources" class="btn btn-outline-secondary">View Resources</RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>
