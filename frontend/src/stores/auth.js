import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'

// Define the base URL for API requests
const API_URL = 'http://localhost:3000/api'

export const useAuthStore = defineStore('auth', () => {
  // State
  const token = ref(localStorage.getItem('token') || null)
  const user = ref(JSON.parse(localStorage.getItem('user')) || null)
  const loading = ref(false)
  const error = ref(null)

  // Getters
  const isAuthenticated = computed(() => !!token.value)
  
  // Actions
  async function login(email, password) {
    try {
      loading.value = true
      error.value = null
      
      const response = await axios.post(`${API_URL}/auth/login`, { 
        email, 
        password 
      })
      
      token.value = response.data.token
      user.value = response.data.user
      
      // Save to localStorage
      localStorage.setItem('token', token.value)
      localStorage.setItem('user', JSON.stringify(user.value))
      
      // Set the auth header for future requests
      setAuthHeader()
      
      return { success: true }
    } catch (err) {
      error.value = err.response?.data?.message || 'Login failed'
      return { success: false, error: error.value }
    } finally {
      loading.value = false
    }
  }
  
  function logout() {
    token.value = null
    user.value = null
    
    // Clear localStorage
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    
    // Remove the auth header
    axios.defaults.headers.common['Authorization'] = ''
  }
  
  function setAuthHeader() {
    if (token.value) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token.value}`
    }
  }
  
  // Initialize auth header on store creation
  setAuthHeader()
  
  return {
    token,
    user,
    loading,
    error,
    isAuthenticated,
    login,
    logout,
    setAuthHeader
  }
})
