<template>
  <div>
    <h1 class="h3 mb-3">Resource Hub</h1>
    <div class="card mb-4">
      <div class="card-body">
        <h2 class="h5">Articles & Guides</h2>
        <div class="mb-2">
          <label for="articleFilter" class="form-label">Search Title</label>
          <input id="articleFilter" v-model="articleFilter" class="form-control" placeholder="e.g., anxiety" />
        </div>
        <ag-grid-vue 
          class="ag-theme-alpine" 
          style="height: 350px; width: 100%" 
          :rowData="filteredArticles"
          :columnDefs="articleColumns"
          :pagination="true"
          :paginationPageSize="10"
          :domLayout="'autoHeight'"
          :animateRows="true"
          :rowSelection="'single'"
        />
      </div>
    </div>

    <div class="card">
      <div class="card-body">
        <h2 class="h5">Support Services Directory</h2>
        <div class="row g-2">
          <div class="col-md-6">
            <label for="nameFilter" class="form-label">Search by Name</label>
            <input id="nameFilter" v-model="nameFilter" class="form-control" />
          </div>
          <div class="col-md-6">
            <label for="serviceFilter" class="form-label">Search by Service</label>
            <input id="serviceFilter" v-model="serviceFilter" class="form-control" />
          </div>
        </div>
        <ag-grid-vue 
          class="ag-theme-alpine mt-2" 
          style="height: 350px; width: 100%" 
          :rowData="filteredServices"
          :columnDefs="serviceColumns"
          :pagination="true"
          :paginationPageSize="10"
          :domLayout="'autoHeight'"
          :animateRows="true"
          :rowSelection="'single'"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { AgGridVue } from 'ag-grid-vue3'

interface Article { title: string; topic: string; date: string; views: number }
interface Service { name: string; service: string; location: string }

const articleColumns = [
  { field: 'title', sortable: true, filter: true },
  { field: 'topic', sortable: true, filter: true },
  { field: 'date', sortable: true },
  { field: 'views', sortable: true },
]

const serviceColumns = [
  { field: 'name', sortable: true, filter: true },
  { field: 'service', sortable: true, filter: true },
  { field: 'location', sortable: true },
]

const articles = ref<Article[]>([
  { title: 'Understanding Anxiety', topic: 'Anxiety', date: '2025-06-01', views: 123 },
  { title: 'Coping with Stress at School', topic: 'Stress', date: '2025-05-14', views: 89 },
  { title: 'Mindfulness Basics', topic: 'Mindfulness', date: '2025-04-20', views: 210 },
])

const services = ref<Service[]>([
  { name: 'Headspace Melbourne', service: 'Counselling', location: 'Melbourne CBD' },
  { name: 'Youthline', service: 'Helpline', location: 'Online' },
  { name: 'Community Wellness Centre', service: 'Workshops', location: 'Dandenong' },
])

const articleFilter = ref('')
const nameFilter = ref('')
const serviceFilter = ref('')

const filteredArticles = computed(() =>
  articles.value.filter(a => a.title.toLowerCase().includes(articleFilter.value.toLowerCase()))
)

const filteredServices = computed(() =>
  services.value.filter(s =>
    s.name.toLowerCase().includes(nameFilter.value.toLowerCase()) &&
    s.service.toLowerCase().includes(serviceFilter.value.toLowerCase())
  )
)
</script>

<style>
@import 'ag-grid-community/styles/ag-grid.css';
@import 'ag-grid-community/styles/ag-theme-alpine.css';
</style>
