<template>
  <header class="bg-white dark:bg-gray-800 shadow-sm mb-6">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-16">
        <div class="flex items-center">
          <router-link to="/home" class="text-xl font-bold text-blue-600 dark:text-blue-400">
            MyCartExpress
          </router-link>
        </div>
        
        <div class="flex items-center space-x-6">
          <nav class="hidden md:flex space-x-6">
            <router-link to="/home" class="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">
              Home
            </router-link>
            <router-link 
              v-if="authStore.isAuthenticated" 
              to="/cart"
              class="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
            >
              <span class="flex items-center">
                <i class="pi pi-shopping-cart mr-1"></i> Cart
              </span>
            </router-link>
          </nav>
          
          <div class="flex items-center space-x-3">
            <template v-if="authStore.isAuthenticated">
              <span class="text-sm text-gray-600 dark:text-gray-400 hidden sm:inline-block">
                Hello, {{ authStore.user?.username }}
              </span>
              <Button 
                label="Logout" 
                icon="pi pi-sign-out" 
                @click="handleLogout" 
                severity="secondary"
                size="small"
                text
                class="px-3 py-1"
              />
            </template>
            <template v-else>
              <Button 
                label="Login" 
                icon="pi pi-sign-in" 
                @click="$router.push('/login')" 
                severity="secondary"
                size="small"
                text
                class="px-3 py-1"
              />
              <Button 
                label="Register" 
                icon="pi pi-user-plus" 
                @click="$router.push('/register')" 
                severity="primary"
                size="small"
                class="px-3 py-1"
              />
            </template>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import Button from 'primevue/button'

const router = useRouter()
const authStore = useAuthStore()

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}
</script>
