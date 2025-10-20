// Configuration for API (hardcoded for cPanel compatibility)
export const CONFIG = {
  USE_API: true, // Always use API for production deployment
  API_BASE_URL: '/api', // Same domain API path
}

// API status
export let isApiAvailable = false

// Check API availability on startup
export async function checkApiStatus() {
  if (!CONFIG.USE_API) {
    console.log('🔧 Using static JSON data (API disabled)')
    return false
  }

  try {
    const response = await fetch(`${CONFIG.API_BASE_URL}/health`)
    const data = await response.json()
    isApiAvailable = data.success && data.data.status === 'ok'
    
    if (isApiAvailable) {
      console.log('✅ API connection established')
    } else {
      console.warn('⚠️ API is not responding correctly')
    }
  } catch (error) {
    console.warn('⚠️ API is not available, using static data:', error)
    isApiAvailable = false
  }
  
  return isApiAvailable
}

export default CONFIG
