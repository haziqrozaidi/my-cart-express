<template>
  <div class="flex justify-center items-center min-h-[80vh]">
    <div class="max-w-md w-full bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
      <div class="text-center mb-6">
        <h2 class="text-3xl font-bold text-gray-900 dark:text-white">Create Account</h2>
        <p class="mt-2 text-gray-600 dark:text-gray-400">Sign up to get started with MyCartExpress</p>
      </div>
      
      <form @submit.prevent="handleSubmit" class="space-y-4">
        <!-- Username field -->
        <div>
          <label for="username" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Username</label>
          <InputText 
            id="username" 
            v-model="username" 
            type="text" 
            placeholder="Choose a username" 
            :class="{'p-invalid': submitted && !username}"
            class="w-full"
            required
          />
          <small v-if="submitted && !username" class="text-red-500 text-xs mt-1 block">Username is required.</small>
        </div>
        
        <!-- Email field -->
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
          <small v-if="submitted && email && !isValidEmail" class="text-red-500 text-xs mt-1 block">
            Please enter a valid email address.
          </small>
        </div>
        
        <!-- Password field -->
        <div>
          <label for="password" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Password</label>
          <Password 
            id="password" 
            v-model="password" 
            placeholder="Create a password" 
            :feedback="true"
            :toggleMask="true"
            :class="{'p-invalid': submitted && !password}"
            class="w-full"
            required
          />
          <small v-if="submitted && !password" class="text-red-500 text-xs mt-1 block">Password is required.</small>
          <small v-if="submitted && password && password.length < 6" class="text-red-500 text-xs mt-1 block">
            Password must be at least 6 characters long.
          </small>
        </div>
        
        <!-- Error message -->
        <div v-if="error" class="p-2 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900/30 rounded-md text-red-600 dark:text-red-400 text-sm">
          {{ error }}
        </div>
        
        <!-- Success message -->
        <div v-if="success" class="p-2 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-900/30 rounded-md text-green-600 dark:text-green-400 text-sm">
          Registration successful! You can now log in.
        </div>
        
        <!-- Submit button -->
        <Button 
          type="submit" 
          :label="loading ? 'Creating Account...' : 'Create Account'" 
          :loading="loading" 
          class="w-full"
        />
        
        <!-- Login link -->
        <div class="text-center mt-4 text-sm text-gray-600 dark:text-gray-400">
          <p>Already have an account? <router-link to="/login" class="text-blue-600 dark:text-blue-400 hover:underline">Sign In</router-link></p>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'
import InputText from 'primevue/inputtext'
import Password from 'primevue/password'
import Button from 'primevue/button'

const router = useRouter()

// Form state
const username = ref('')
const email = ref('')
const password = ref('')
const submitted = ref(false)
const loading = ref(false)
const error = ref('')
const success = ref(false)

// Email validation
const isValidEmail = computed(() => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email.value)
})

// Form submission handler
async function handleSubmit() {
  submitted.value = true
  error.value = ''
  
  // Validate form
  if (!username.value || !email.value || !password.value) {
    return
  }
  
  if (!isValidEmail.value) {
    return
  }
  
  if (password.value.length < 6) {
    return
  }
  
  try {
    loading.value = true
    
    // Make API call to register
    const response = await axios.post('http://localhost:3000/api/auth/register', {
      username: username.value,
      email: email.value,
      password: password.value
    })
    
    // Show success message
    success.value = true
    
    // Reset form
    username.value = ''
    email.value = ''
    password.value = ''
    submitted.value = false
    
    // Redirect to login after 2 seconds
    setTimeout(() => {
      router.push('/login')
    }, 2000)
  } catch (err) {
    // Handle error
    error.value = err.response?.data?.message || 'Registration failed. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>
