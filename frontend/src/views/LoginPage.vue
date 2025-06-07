<template>
  <div class="flex justify-center items-center min-h-[80vh]">
    <div class="max-w-md w-full bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
      <div class="text-center mb-6">
        <h2 class="text-3xl font-bold text-gray-900 dark:text-white">Sign In</h2>
        <p class="mt-2 text-gray-600 dark:text-gray-400">Enter your credentials to access your account</p>
      </div>
      
      <form @submit.prevent="handleSubmit" class="space-y-6">
        <div>
          <label for="email" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email</label>
          <InputText 
            id="email" 
            v-model="email" 
            type="email" 
            placeholder="Enter your email" 
            :class="{'p-invalid': submitted && !email}"
            class="w-full"
            required
          />
          <small v-if="submitted && !email" class="text-red-500 text-xs mt-1 block">Email is required.</small>
        </div>
        
        <div>
          <label for="password" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Password</label>
          <Password 
            id="password" 
            v-model="password" 
            placeholder="Enter your password" 
            :feedback="false" 
            :toggleMask="true"
            :class="{'p-invalid': submitted && !password}"
            class="w-full"
            required
          />
          <small v-if="submitted && !password" class="text-red-500 text-xs mt-1 block">Password is required.</small>
        </div>
        
        <div v-if="authStore.error" class="p-2 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900/30 rounded-md text-red-600 dark:text-red-400 text-sm">
          {{ authStore.error }}
        </div>
        
        <Button 
          type="submit" 
          :label="authStore.loading ? 'Signing In...' : 'Sign In'" 
          :loading="authStore.loading" 
          class="w-full"
        />
        
        <div class="text-center mt-4 text-sm text-gray-600 dark:text-gray-400">
          <p>Don't have an account? <router-link to="/register" class="text-blue-600 dark:text-blue-400 hover:underline">Register</router-link></p>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import InputText from 'primevue/inputtext'
import Password from 'primevue/password'
import Button from 'primevue/button'

const router = useRouter()
const authStore = useAuthStore()

// Form state
const email = ref('')
const password = ref('')
const submitted = ref(false)

// Form submission handler
async function handleSubmit() {
  submitted.value = true
  
  if (!email.value || !password.value) {
    return
  }
  
  const result = await authStore.login(email.value, password.value)
  
  if (result.success) {
    router.push('/home')
  }
}
</script>
