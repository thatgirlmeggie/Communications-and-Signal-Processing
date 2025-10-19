<template>
  <div class="row g-4">
    <div class="col-lg-6">
      <div class="card h-100">
        <div class="card-body">
          <h2 class="h5">AI Wellness Companion</h2>
          <div class="mb-2">
            <label for="prompt" class="form-label">Ask a supportive question</label>
            <textarea id="prompt" v-model="prompt" class="form-control" rows="3" placeholder="e.g., I'm feeling overwhelmed with exams..." />
          </div>
          <div class="d-flex gap-2">
            <button class="btn btn-primary" @click="send">Send</button>
            <button class="btn btn-outline-secondary" @click="clearChat">Clear</button>
          </div>
          <div class="mt-3" aria-live="polite">
            <div v-for="(m, i) in messages" :key="i" class="mb-2">
              <strong>{{ m.role === 'user' ? 'You' : 'Companion' }}:</strong> {{ m.content }}
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="col-lg-6">
      <div class="card h-100">
        <div class="card-body">
          <h2 class="h5">Mood Tracker</h2>
          <div class="d-flex gap-2 mb-2">
            <select v-model="mood" class="form-select" aria-label="Select mood">
              <option value="1">Very Low</option>
              <option value="2">Low</option>
              <option value="3">Neutral</option>
              <option value="4">Good</option>
              <option value="5">Very Good</option>
            </select>
            <button class="btn btn-primary" @click="logMood">Log today</button>
            <button class="btn btn-outline-secondary" @click="exportCsv">Export CSV</button>
          </div>
          <line-chart :chart-data="chartData" :chart-options="chartOptions" />
        </div>
      </div>
    </div>
    <div class="col-12">
      <div class="card">
        <div class="card-body">
          <h2 class="h5">Appointments</h2>
          <FullCalendar :options="calendarOptions" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import Papa from 'papaparse'
import { Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
} from 'chart.js'
import FullCalendar from '@fullcalendar/vue3'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'

ChartJS.register(Title, Tooltip, Legend, LineElement, CategoryScale, LinearScale, PointElement)

const LineChart = Line

const prompt = ref('')
const messages = ref<{ role: 'user' | 'assistant'; content: string }[]>([])

async function send() {
  if (!prompt.value.trim()) return
  messages.value.push({ role: 'user', content: prompt.value })
  const res = await fetch('/api/companion', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt: prompt.value }),
  })
  const data = await res.json().catch(() => ({ reply: 'Sorry, something went wrong.' }))
  messages.value.push({ role: 'assistant', content: data.reply || '...' })
  prompt.value = ''
}

function clearChat() {
  messages.value = []
}

const mood = ref('3')
const entries = ref<{ date: string; value: number }[]>(JSON.parse(localStorage.getItem('moodEntries') || '[]'))

function logMood() {
  const today = new Date().toISOString().slice(0, 10)
  if (entries.value.some(e => e.date === today)) return
  entries.value.push({ date: today, value: Number(mood.value) })
  localStorage.setItem('moodEntries', JSON.stringify(entries.value))
}

const chartData = computed(() => ({
  labels: entries.value.map(e => e.date),
  datasets: [{
    label: 'Mood',
    data: entries.value.map(e => e.value),
    borderColor: '#0d6efd',
    backgroundColor: 'rgba(13,110,253,0.2)'
  }]
}))

const chartOptions = { responsive: true, maintainAspectRatio: false }

function exportCsv() {
  const csv = Papa.unparse(entries.value)
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'mood-entries.csv'
  a.click()
  URL.revokeObjectURL(url)
}

const calendarOptions = ref({
  plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
  initialView: 'timeGridWeek',
  selectable: true,
  events: [] as any[],
  select: (info: any) => {
    // Conflict check: no overlapping events
    const overlap = (calendarOptions.value.events as any[]).some(
      (e: any) => !(info.end <= e.start || info.start >= e.end)
    )
    if (overlap) return alert('Time slot already booked')
    const title = promptInput('Appointment title')
    if (!title) return
    ;(calendarOptions.value.events as any[]).push({ title, start: info.start, end: info.end })
  },
})

function promptInput(label: string) {
  // Minimal accessible prompt replacement
  return window.prompt(label) || ''
}
</script>

<script lang="ts">
export default {
  components: { FullCalendar, LineChart },
}
</script>
