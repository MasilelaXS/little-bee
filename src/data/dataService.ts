// Data service for loading institution-specific data
import institutionsData from './institutions.json'
import feeStructuresData from './feeStructures.json'
import stationeryData from './stationeryComplete.json'
import curriculumData from './curriculum.json'
import galleryData from './galleryComplete.json'
import featuresData from './featuresComplete.json'

export type Institution = 'daycare' | 'memis'

export interface InstitutionData {
  id: number
  code: string
  name: string
  display_name: string
  description: string
  hero_title: string
  hero_subtitle: string
  about_description: string
  contact_phone: string
  contact_email: string
  contact_address: string
  logo_url: string
  application_form_url: string
  is_active: boolean
}

export interface FeeStructure {
  id: number
  title: string
  slug: string
  institution_id: number
  data: {
    enrollment: Record<string, number>
    monthlyFees: Record<string, unknown>
    bankingDetails: Record<string, string>
    uniform?: Record<string, number>
    uniformBanking?: Record<string, string>
    toiletries?: string[]
    importantNotes: string[]
  }
  status: string
  updated_at?: string
}

export interface SubjectItem {
  name: string
  icon: string
  color: string
  description: string
}

export interface FeatureItem {
  title: string
  description: string
  icon: string
  features: string[]
  accent?: boolean
}

export interface SearchResult {
  type: 'institution' | 'subject' | 'feature'
  grade?: string
  data: InstitutionData | SubjectItem | FeatureItem
}

class DataService {
  // Get institution data
  getInstitution(institution: Institution): InstitutionData {
    return institutionsData[institution] as InstitutionData
  }

  // Get fee structure for institution
  getFeeStructure(institution: Institution): FeeStructure | null {
    const key = institution === 'memis' ? 'memis_fees' : 'daycare_fees'
    return (feeStructuresData as Record<string, FeeStructure>)[key] || null
  }

  // Get stationery list for institution
  getStationeryList(institution: Institution) {
    return stationeryData[institution] || null
  }

  // Get curriculum data for institution
  getCurriculum(institution: Institution) {
    return curriculumData[institution] || null
  }

  // Get gallery images for institution
  getGalleryImages(institution: Institution) {
    const images = institution === 'daycare' ? galleryData.daycare_images : galleryData.memis_images
    return images || []
  }

  // Get featured gallery images for institution
  getFeaturedGalleryImages(institution: Institution) {
    return this.getGalleryImages(institution).filter(img => img.is_featured)
  }

  // Get features for institution
  getFeatures(institution: Institution) {
    return featuresData[institution] || {}
  }

  // Get hero features for institution
  getHeroFeatures(institution: Institution) {
    const features = this.getFeatures(institution)
    return features.hero_features?.data || { features: [], highlight_words: [] }
  }

  // Get about features for institution
  getAboutFeatures(institution: Institution) {
    const features = this.getFeatures(institution)
    return features.about_features?.data?.features || []
  }

  // Search functionality
  searchContent(institution: Institution, query: string): SearchResult[] {
    const results: SearchResult[] = []
    const lowerQuery = query.toLowerCase()

    // Search in institution data
    const instData = this.getInstitution(institution)
    if (instData.display_name.toLowerCase().includes(lowerQuery) ||
        instData.description.toLowerCase().includes(lowerQuery)) {
      results.push({ type: 'institution', data: instData })
    }

    return results
  }

  // Image management utilities
  addGalleryImage(institution: Institution, imageData: Record<string, unknown>) {
    // In a real implementation, this would save to a backend
    // For now, we'll just return the image with proper paths
    const institutionId = institution === 'daycare' ? 1 : 2
    return {
      ...imageData,
      institution_id: institutionId,
      id: Date.now(), // Generate unique ID
    }
  }

  updateGalleryImage(institution: Institution, imageId: number, updates: Partial<Record<string, unknown>>) {
    // In a real implementation, this would update the backend
    console.log(`Updating image ${imageId} for ${institution}:`, updates)
  }

  deleteGalleryImage(institution: Institution, imageId: number) {
    // In a real implementation, this would delete from backend
    console.log(`Deleting image ${imageId} for ${institution}`)
  }
}

// Export singleton instance
export const dataService = new DataService()
export default dataService
