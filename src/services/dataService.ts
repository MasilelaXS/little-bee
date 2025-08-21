// API Service for connecting to PHP backend
// This service will handle all API calls to your cPanel/PHP backend

const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://your-domain.com/api' 
  : 'http://localhost/api' // For local PHP development

interface ApiResponse<T> {
  success: boolean
  data?: T
  message?: string
  error?: string
}

class DataService {
  private async makeRequest<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        credentials: 'include', // Include cookies for PHP sessions
        ...options,
      })

      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.message || 'Request failed')
      }

      return data
    } catch (error) {
      console.error('API Request failed:', error)
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      }
    }
  }

  // Authentication methods
  async login(username: string, password: string) {
    return this.makeRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password })
    })
  }

  async logout() {
    return this.makeRequest('/auth/logout', {
      method: 'POST'
    })
  }

  async checkSession() {
    return this.makeRequest('/auth/check')
  }

  // Institution methods
  async getInstitutions() {
    return this.makeRequest('/institutions')
  }

  async updateInstitution(id: number, data: unknown) {
    return this.makeRequest(`/institutions/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    })
  }

  // Fee structure methods
  async getFeeStructures() {
    return this.makeRequest('/fee-structures')
  }

  async updateFeeStructure(id: number, data: unknown) {
    return this.makeRequest(`/fee-structures/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    })
  }

  // Stationery list methods
  async getStationeryLists() {
    return this.makeRequest('/stationery-lists')
  }

  async updateStationeryList(id: number, data: unknown) {
    return this.makeRequest(`/stationery-lists/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    })
  }

  // Features methods
  async getFeatures() {
    return this.makeRequest('/features')
  }

  async updateFeature(id: number, data: unknown) {
    return this.makeRequest(`/features/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    })
  }

  // Gallery methods
  async getGalleryImages() {
    return this.makeRequest('/gallery')
  }

  async uploadImage(formData: FormData) {
    return this.makeRequest('/gallery/upload', {
      method: 'POST',
      body: formData,
      headers: {} // Don't set Content-Type for FormData
    })
  }

  async updateGalleryImage(id: number, data: unknown) {
    return this.makeRequest(`/gallery/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    })
  }

  async deleteGalleryImage(id: number) {
    return this.makeRequest(`/gallery/${id}`, {
      method: 'DELETE'
    })
  }

  // Content methods (for general content management)
  async getContent(type: string, institutionId?: number) {
    const params = institutionId ? `?institution_id=${institutionId}` : ''
    return this.makeRequest(`/content/${type}${params}`)
  }

  async updateContent(type: string, id: number, data: unknown) {
    return this.makeRequest(`/content/${type}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    })
  }

  async createContent(type: string, data: unknown) {
    return this.makeRequest(`/content/${type}`, {
      method: 'POST',
      body: JSON.stringify(data)
    })
  }

  async deleteContent(type: string, id: number) {
    return this.makeRequest(`/content/${type}/${id}`, {
      method: 'DELETE'
    })
  }

  // Media methods
  async uploadMedia(formData: FormData) {
    return this.makeRequest('/media/upload', {
      method: 'POST',
      body: formData,
      headers: {} // Don't set Content-Type for FormData
    })
  }

  async getMedia(categoryId?: number) {
    const params = categoryId ? `?category_id=${categoryId}` : ''
    return this.makeRequest(`/media${params}`)
  }

  // System settings methods
  async getSettings() {
    return this.makeRequest('/settings')
  }

  async updateSetting(key: string, value: unknown) {
    return this.makeRequest('/settings', {
      method: 'PUT',
      body: JSON.stringify({ key, value })
    })
  }
}

// Create and export a singleton instance
export const dataService = new DataService()
export default dataService

// Export types for use in components
export type { ApiResponse }
