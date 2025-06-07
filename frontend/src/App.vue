<template>
  <Toast />
  <div class="min-h-screen bg-gray-100 dark:bg-gray-900">
    <NavBar />
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { useAuthStore } from './stores/auth'
import NavBar from './components/NavBar.vue'
import Toast from 'primevue/toast'

// Initialize auth store
const authStore = useAuthStore()
</script>
