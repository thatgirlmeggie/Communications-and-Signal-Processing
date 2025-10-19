<template>
  <div>
    <h1 class="h3 mb-3">Find Support Near You</h1>
    <div class="mb-3 d-flex gap-2">
      <input v-model="query" class="form-control" placeholder="Search places (e.g., clinic, youth center)" aria-label="Search places" />
      <button class="btn btn-primary" @click="searchPlaces">Search</button>
      <button class="btn btn-outline-secondary" @click="locate">Use my location</button>
    </div>
    <div ref="mapContainer" style="height: 450px" class="rounded border" aria-label="Support map"></div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import mapboxgl from 'mapbox-gl'
// @ts-ignore types may not include newer packages
import MapboxGeocoder from '@mapbox/mapbox-gl-geocoder'
// @ts-ignore directions plugin
import MapboxDirections from '@mapbox/mapbox-gl-directions/dist/mapbox-gl-directions'

const query = ref('')
const mapContainer = ref<HTMLDivElement | null>(null)
let map: mapboxgl.Map
let geocoder: any
let directions: any

onMounted(() => {
  mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN as string
  map = new mapboxgl.Map({
    container: mapContainer.value as HTMLDivElement,
    style: 'mapbox://styles/mapbox/streets-v12',
    center: [144.9631, -37.8136],
    zoom: 11,
  })

  geocoder = new MapboxGeocoder({ accessToken: mapboxgl.accessToken, mapboxgl })
  map.addControl(geocoder)

  directions = new MapboxDirections({ accessToken: mapboxgl.accessToken })
  map.addControl(directions, 'top-left')
})

function searchPlaces() {
  geocoder.query(query.value)
}

function locate() {
  if (!navigator.geolocation) return
  navigator.geolocation.getCurrentPosition((pos) => {
    const coords: [number, number] = [pos.coords.longitude, pos.coords.latitude]
    map.flyTo({ center: coords, zoom: 13 })
    new mapboxgl.Marker().setLngLat(coords).addTo(map)
  })
}
</script>

<style>
@import '@mapbox/mapbox-gl-geocoder/dist/mapbox-gl-geocoder.css';
@import '@mapbox/mapbox-gl-directions/dist/mapbox-gl-directions.css';
</style>
