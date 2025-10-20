// API service for communicating with the backend

// Base API configuration
const API_BASE = '/api' // This will be proxied to your backend by Vite

// Type definitions
type Institution = 'daycare' | 'memis'

interface BaseEntity {
  id: number
  [key: string]: unknown
}

interface InstitutionEntity extends BaseEntity {
  code: string
  name: string
  display_name: string
  description: string
}

interface GalleryEntity extends BaseEntity {
  title: string
  filename: string
  institution_id: number
}

interface FeatureEntity extends BaseEntity {
  title: string
  institution_id: number
}

interface FeeStructureEntity extends BaseEntity {
  title: string
  institution_id: number
}

interface CurriculumEntity extends BaseEntity {
  subject: string
  institution_id: number
}

interface StationeryEntity extends BaseEntity {
  item_name: string
  institution_id: number
}

// API response wrapper
interface ApiResponse<T> {
  success: boolean
  message: string
  data: T
  error?: string
}

// Authentication service
class AuthService {
  private token: string | null = null

  constructor() {
    // Load token from localStorage on initialization
    this.token = localStorage.getItem('api_token')
  }

  async login(username: string, password: string): Promise<boolean> {
    try {
      const response = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      })

      const result: ApiResponse<{ token: string }> = await response.json()
      
      if (result.success && result.data.token) {
        this.token = result.data.token
        localStorage.setItem('api_token', this.token)
        return true
      }
      return false
    } catch (error) {
      console.error('Login failed:', error)
      return false
    }
  }

  logout() {
    this.token = null
    localStorage.removeItem('api_token')
  }

  getToken(): string | null {
    return this.token
  }

  isAuthenticated(): boolean {
    return this.token !== null
  }

  getAuthHeaders(): Record<string, string> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    }
    
    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`
    }
    
    return headers
  }
}

// Main API service
class ApiService {
  private auth: AuthService

  constructor() {
    this.auth = new AuthService()
  }

  // Authentication methods
  getAuth() {
    return this.auth
  }

  // Generic API request method
  private async request<T>(
    endpoint: string, 
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${API_BASE}${endpoint}`
    
    const config: RequestInit = {
      ...options,
      headers: {
        ...this.auth.getAuthHeaders(),
        ...options.headers,
      },
    }

    try {
      const response = await fetch(url, config)
      const data = await response.json()
      return data
    } catch (error) {
      console.error(`API request failed for ${endpoint}:`, error)
      throw error
    }
  }

  // Health check
  async healthCheck() {
    return this.request<{ status: string }>('/health')
  }

  // Institution methods
  async getInstitutions() {
    return this.request<{ institutions: InstitutionEntity[] }>('/institutions')
  }

  async getInstitution(id: number) {
    return this.request<InstitutionEntity>(`/institutions/${id}`)
  }

  async createInstitution(data: Partial<InstitutionEntity>) {
    return this.request<{ id: number }>('/institutions', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async updateInstitution(id: number, data: Partial<InstitutionEntity>) {
    return this.request<InstitutionEntity>(`/institutions/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  }

  async deleteInstitution(id: number) {
    return this.request<{ success: boolean }>(`/institutions/${id}`, {
      method: 'DELETE',
    })
  }

  // Gallery methods
  async getGallery(institutionId?: number) {
    const query = institutionId ? `?institution_id=${institutionId}` : ''
    return this.request<{ gallery: GalleryEntity[] }>(`/gallery${query}`)
  }

  async getGalleryImage(id: number) {
    return this.request<GalleryEntity>(`/gallery/${id}`)
  }

  async createGalleryImage(data: Partial<GalleryEntity>) {
    return this.request<{ id: number }>('/gallery', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async updateGalleryImage(id: number, data: Partial<GalleryEntity>) {
    return this.request<GalleryEntity>(`/gallery/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  }

  async deleteGalleryImage(id: number) {
    return this.request<{ success: boolean }>(`/gallery/${id}`, {
      method: 'DELETE',
    })
  }

  // Features methods
  async getFeatures(institutionId?: number) {
    const query = institutionId ? `?institution_id=${institutionId}` : ''
    return this.request<{ features: FeatureEntity[] }>(`/features${query}`)
  }

  // Fee structures methods
  async getFeeStructures(institutionId?: number) {
    const query = institutionId ? `?institution_id=${institutionId}` : ''
    return this.request<{ fee_structures: FeeStructureEntity[] }>(`/fee-structures${query}`)
  }

  // Curriculum methods
  async getCurriculum(institutionId?: number) {
    const query = institutionId ? `?institution_id=${institutionId}` : ''
    return this.request<{ curriculum: CurriculumEntity[] }>(`/curriculum${query}`)
  }

  // Stationery methods
  async getStationery(institutionId?: number) {
    const query = institutionId ? `?institution_id=${institutionId}` : ''
    return this.request<{ stationery_items: StationeryEntity[] }>(`/stationery${query}`)
  }

  // Helper method to get institution ID by code
  async getInstitutionIdByCode(code: Institution): Promise<number> {
    const response = await this.getInstitutions()
    if (response.success) {
      const institution = response.data.institutions.find(
        inst => inst.code === code
      )
      return institution?.id || (code === 'daycare' ? 1 : 2)
    }
    return code === 'daycare' ? 1 : 2 // Fallback
  }

  // Combined data methods for compatibility with existing frontend
  async getInstitutionData(code: Institution) {
    const id = await this.getInstitutionIdByCode(code)
    const response = await this.getInstitution(id)
    return response.success ? response.data : null
  }

  async getInstitutionGallery(code: Institution) {
    const id = await this.getInstitutionIdByCode(code)
    const response = await this.getGallery(id)
    return response.success ? response.data.gallery : []
  }

  async getInstitutionFeatures(code: Institution) {
    const id = await this.getInstitutionIdByCode(code)
    const response = await this.getFeatures(id)
    return response.success ? response.data.features : []
  }

  async getInstitutionFeeStructures(code: Institution) {
    const id = await this.getInstitutionIdByCode(code)
    const response = await this.getFeeStructures(id)
    return response.success ? response.data.fee_structures : []
  }

  async getInstitutionCurriculum(code: Institution) {
    const id = await this.getInstitutionIdByCode(code)
    const response = await this.getCurriculum(id)
    return response.success ? response.data.curriculum : []
  }

  async getInstitutionStationery(code: Institution) {
    const id = await this.getInstitutionIdByCode(code)
    const response = await this.getStationery(id)
    return response.success ? response.data.stationery_items : []
  }
}

// Export singleton instance
export const apiService = new ApiService()
export default apiService
export { AuthService, ApiService }
export type { ApiResponse }
