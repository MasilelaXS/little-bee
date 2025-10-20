// Data service for loading institution-specific data from live API
const API_BASE_URL = 'https://littlebeedaycare.co.za/api'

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
  institution_id: number
  title: string
  slug: string
  academic_year: string
  status: string
  banking_account_name: string
  banking_bank: string
  banking_account_number: string
  banking_branch_code: string
  is_active: number
  created_at: string
  updated_at: string
  institution_name: string
}

export interface FeeItem {
  id: number
  fee_structure_id: number
  item_type: 'enrollment' | 'monthly' | 'uniform' | 'stationery' | 'toiletries' | ''
  item_category: string
  item_name: string
  amount: string
  payment_frequency: string
  discount_percentage: string
  discounted_amount: string | null
  description: string
  sort_order: number
  is_active: number
  created_at: string
  updated_at: string
  institution_id: number
  institution_name: string
}

export interface StationeryItem {
  id: number
  fee_structure_id: number
  item_type: 'stationery'
  item_category: string
  item_name: string
  amount: string
  payment_frequency: string
  discount_percentage: string
  discounted_amount: string | null
  description: string
  sort_order: number
  is_active: number
  created_at: string
  updated_at: string
  institution_id: number
  institution_name: string
}

export interface CompleteFeeStructure {
  id: number
  title: string
  institution_id?: number
  slug?: string
  data: {
    enrollmentFees: FeeItem[]
    monthlyFees: {
      regular: {
        monthly: number
        quarterly: number
        annual: number
        discounted: number
      }
      withDiaper?: {
        monthly: number
        quarterly: number
        annual: number
        discounted: number
      }
    }
    uniformItems: FeeItem[]
    stationeryItems: FeeItem[]
    toiletryItems: FeeItem[]
    bankingDetails: {
      account_name: string | null
      bank: string | null
      account_number: string | null
      branch_code: string | null
    }
  }
}

export interface GalleryItem {
  id: number
  institution_id: number
  filename: string
  original_filename: string
  title: string
  alt_text: string
  caption: string
  category: string
  file_path: string
  thumbnail_path: string
  file_size: number
  image_width: number
  image_height: number
  thumbnail_width: number
  thumbnail_height: number
  mime_type: string
  sort_order: number
  is_featured: number
  is_active: number
  uploaded_by: string | null
  created_at: string
  updated_at: string
  institution_name: string
  uploaded_by_name: string | null
}

export interface FeatureItem {
  id: number
  institution_id: number
  feature_type: 'hero' | 'about'
  title: string
  description: string
  icon: string
  sort_order: number
  is_active: number
  created_at: string
  updated_at: string
  institution_name: string
}

export interface CurriculumItem {
  id: number
  institution_id: number
  title: string
  slug: string
  description: string
  curriculum_type: string
  status: string
  is_active: number
  created_at: string
  updated_at: string
  institution_name: string
}

export interface SubjectItem {
  name: string
  icon: string
  color: string
  description: string
}

export interface SearchResult {
  type: 'institution' | 'subject' | 'feature'
  grade?: string
  data: InstitutionData | SubjectItem | FeatureItem
}

// API helper function with proper error handling
async function fetchFromApi<T>(endpoint: string): Promise<T | null> {
  try {
    console.log(`🔄 Fetching from API: ${API_BASE_URL}${endpoint}`)
    const response = await fetch(`${API_BASE_URL}${endpoint}`)
    
    if (!response.ok) {
      throw new Error(`API request failed: ${response.status} ${response.statusText}`)
    }
    
    const result = await response.json()
    console.log(`✅ API response for ${endpoint}:`, result)
    
    if (result.success) {
      return result.data
    } else {
      console.warn(`⚠️ API returned unsuccessful response for ${endpoint}:`, result)
      return null
    }
  } catch (error) {
    console.error(`❌ API request failed for ${endpoint}:`, error)
    return null
  }
}

// API helper function for POST/PUT requests
async function saveToApi<T>(endpoint: string, data: unknown, method: 'POST' | 'PUT' = 'PUT'): Promise<T | null> {
  try {
    console.log(`🔄 Saving to API: ${API_BASE_URL}${endpoint}`, data)
    
    // Get authentication token
    const token = localStorage.getItem('auth_token')
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    }
    
    // Add authorization header if token exists
    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }
    
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method,
      headers,
      body: JSON.stringify(data)
    })
    
    if (!response.ok) {
      throw new Error(`API save failed: ${response.status} ${response.statusText}`)
    }
    
    const result = await response.json()
    console.log(`✅ API save response for ${endpoint}:`, result)
    return result.success ? result.data : null
  } catch (error) {
    console.error(`❌ API save failed for ${endpoint}:`, error)
    throw error
  }
}

class DataService {
  // Get institution data
  async getInstitution(institution: Institution): Promise<InstitutionData> {
    const apiResponse = await fetchFromApi<{ institutions: InstitutionData[] }>('/institutions')
    
    if (apiResponse?.institutions) {
      const institutionCode = institution === 'memis' ? 'memis' : 'daycare'
      const found = apiResponse.institutions.find(inst => inst.code === institutionCode)
      
      if (found) {
        console.log(`✅ Using API data for institution: ${institution}`)
        return found
      }
    }
    
    throw new Error(`Institution data not available for ${institution}`)
  }

  // Get fee structure for institution
  async getFeeStructure(institution: Institution): Promise<FeeStructure | null> {
    const apiResponse = await fetchFromApi<{ fee_structures: FeeStructure[] }>('/fee-structures')
    
    console.log(`🔍 Fee structures API response for ${institution}:`, apiResponse)
    
    if (apiResponse?.fee_structures) {
      const institutionId = institution === 'memis' ? 2 : 1
      console.log(`🔍 Looking for institution_id: ${institutionId}`)
      
      // Filter by institution and get the most recent active one
      const institutionFeeStructures = apiResponse.fee_structures.filter(fs => fs.institution_id === institutionId && fs.is_active === 1)
      console.log(`🔍 Found ${institutionFeeStructures.length} active fee structures for institution ${institutionId}`)
      
      if (institutionFeeStructures.length > 0) {
        // Get the most recent one by sorting by updated_at
        const found = institutionFeeStructures.sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())[0]
        console.log(`✅ Using API data for fee structure: ${institution}`, found)
        return found
      }
    }
    
    console.log(`⚠️ No fee structure data found for ${institution}`)
    return null
  }

  // Get fee items for institution (enrollment, monthly, uniform, stationery, toiletries)
  async getFeeItems(institution: Institution, itemType?: string): Promise<FeeItem[]> {
    const institutionId = institution === 'memis' ? 2 : 1
    let endpoint = `/fee-items?institution_id=${institutionId}`
    
    // Add item_type filter if specified
    if (itemType) {
      endpoint += `&item_type=${itemType}`
    }
    
    const apiResponse = await fetchFromApi<{ fee_items: FeeItem[], grouped_by_type: Record<string, FeeItem[]> }>(endpoint)
    
    console.log(`💰 Fee items API response for ${institution} (${itemType || 'all'}):`, apiResponse)
    
    if (apiResponse?.fee_items) {
      console.log(`✅ Found ${apiResponse.fee_items.length} fee items for ${institution}`)
      return apiResponse.fee_items
    }
    
    console.log(`⚠️ No fee items found for ${institution}`)
    return []
  }

  // Get enrollment fees for institution
  async getEnrollmentFees(institution: Institution): Promise<FeeItem[]> {
    return this.getFeeItems(institution, 'enrollment')
  }

  // Get monthly fees for institution
  async getMonthlyFees(institution: Institution): Promise<FeeItem[]> {
    return this.getFeeItems(institution, 'monthly')
  }

  // Get uniform items for institution
  async getUniformItems(institution: Institution): Promise<FeeItem[]> {
    return this.getFeeItems(institution, 'uniform')
  }

  // Get stationery list for institution (using fee-items endpoint with stationery filter)
  async getStationeryList(institution: Institution): Promise<StationeryItem[]> {
    const feeItems = await this.getFeeItems(institution, 'stationery')
    return feeItems as StationeryItem[]
  }

  // Get complete fee structure data (combines fee structure + fee items)
  async getCompleteFeeStructure(institution: Institution) {
    const [feeStructure, feeItems] = await Promise.all([
      this.getFeeStructure(institution),
      this.getFeeItems(institution)
    ])

    if (!feeStructure || !feeItems) {
      console.log(`⚠️ Missing fee structure or fee items for ${institution}`)
      return null
    }

    // Group fee items by type for easier access
    const groupedItems = feeItems.reduce((acc, item) => {
      const type = item.item_type || 'misc'
      if (!acc[type]) acc[type] = []
      acc[type].push(item)
      return acc
    }, {} as Record<string, FeeItem[]>)

    // Create structured monthly fees for DataEditor
    const monthlyItems = groupedItems.monthly || []
    const regularMonthly = monthlyItems.filter(item => !item.item_category?.includes('diaper'))
    const diaperMonthly = monthlyItems.filter(item => item.item_category?.includes('diaper'))

    const monthlyFees = {
      regular: {
        monthly: regularMonthly.find(item => item.payment_frequency === 'monthly')?.amount || 0,
        quarterly: regularMonthly.find(item => item.payment_frequency === 'quarterly')?.amount || 0,
        annual: regularMonthly.find(item => item.payment_frequency === 'annual' && !item.item_name.includes('Discounted'))?.amount || 0,
        discounted: regularMonthly.find(item => item.item_name.includes('Discounted'))?.discounted_amount || 0
      },
      withDiaper: {
        monthly: diaperMonthly.find(item => item.payment_frequency === 'monthly')?.amount || 0,
        quarterly: diaperMonthly.find(item => item.payment_frequency === 'quarterly')?.amount || 0,
        annual: diaperMonthly.find(item => item.payment_frequency === 'annual' && !item.item_name.includes('Discounted'))?.amount || 0,
        discounted: diaperMonthly.find(item => item.item_name.includes('Discounted'))?.discounted_amount || 0
      }
    }

    return {
      ...feeStructure,
      data: {
        enrollmentFees: groupedItems.enrollment || [],
        monthlyFees,
        uniformItems: groupedItems.uniform || [],
        stationeryItems: groupedItems.stationery || [],
        toiletryItems: groupedItems[''] || [], // Items with empty item_type are toiletries/misc
        bankingDetails: {
          account_name: feeStructure.banking_account_name,
          bank: feeStructure.banking_bank,
          account_number: feeStructure.banking_account_number,
          branch_code: feeStructure.banking_branch_code
        }
      }
    }
  }

  // Get curriculum for institution
  async getCurriculum(institution: Institution) {
    const apiResponse = await fetchFromApi<{ curriculum: CurriculumItem[] }>('/curriculum')
    
    if (apiResponse?.curriculum) {
      const institutionId = institution === 'memis' ? 2 : 1
      const found = apiResponse.curriculum.find(item => item.institution_id === institutionId)
      
      if (found) {
        console.log(`✅ Using API data for curriculum: ${institution}`)
        
        // Add structured curriculum data based on institution type
        const structuredCurriculum = this.getStructuredCurriculum(institution)
        return { ...found, ...structuredCurriculum }
      }
    }
    
    console.log(`⚠️ No curriculum found for ${institution}, using fallback`)
    return this.getFallbackCurriculum(institution)
  }

  // Helper method to get structured curriculum content
  private getStructuredCurriculum(institution: Institution) {
    if (institution === 'daycare') {
      return {
        programsByAge: {
          '0-12 months': [
            {
              name: 'Infant Care Program',
              description: 'Specialized care and early sensory development for babies',
              icon: 'baby',
              color: '#FFB6C1'
            }
          ],
          '1-2 years': [
            {
              name: 'Toddler Development',
              description: 'Motor skills development and basic language introduction',
              icon: 'child',
              color: '#87CEEB'
            }
          ],
          '3-4 years': [
            {
              name: 'Pre-School Preparation',
              description: 'Social skills, early literacy, and school readiness',
              icon: 'graduation-cap',
              color: '#98FB98'
            }
          ]
        },
        developmentAreas: [
          {
            title: 'Physical Development',
            description: 'Gross and fine motor skills development through play and activities',
            icon: 'running',
            features: [
              'Gross motor skills development',
              'Fine motor coordination',
              'Balance and spatial awareness',
              'Active outdoor play'
            ]
          },
          {
            title: 'Cognitive Development',
            description: 'Problem-solving and critical thinking skills development',
            icon: 'brain',
            features: [
              'Problem-solving activities',
              'Memory and concentration games',
              'Critical thinking exercises',
              'Creative exploration'
            ]
          },
          {
            title: 'Social & Emotional',
            description: 'Building relationships and emotional intelligence',
            icon: 'heart',
            features: [
              'Social interaction skills',
              'Emotional regulation',
              'Empathy development',
              'Communication skills'
            ],
            accent: true
          }
        ]
      }
    } else {
      return {
        subjectsByGrade: {
          'Grade 1': [
            { name: 'Mathematics', description: 'Number concepts and basic calculations', icon: 'calculator', color: '#FF6B6B' },
            { name: 'English', description: 'Reading, writing, and communication skills', icon: 'book', color: '#4ECDC4' },
            { name: 'Life Skills', description: 'Social awareness and life preparation', icon: 'users', color: '#45B7D1' }
          ],
          'Grade 2': [
            { name: 'Mathematics', description: 'Addition, subtraction, and problem solving', icon: 'calculator', color: '#FF6B6B' },
            { name: 'English', description: 'Comprehension and creative writing', icon: 'book', color: '#4ECDC4' },
            { name: 'Afrikaans', description: 'Second language development', icon: 'globe', color: '#96CEB4' }
          ],
          'Grade 3': [
            { name: 'Mathematics', description: 'Multiplication, division, and fractions', icon: 'calculator', color: '#FF6B6B' },
            { name: 'English', description: 'Advanced reading and literature', icon: 'book', color: '#4ECDC4' },
            { name: 'Natural Sciences', description: 'Introduction to scientific concepts', icon: 'flask', color: '#FECA57' }
          ],
          'Grade 4': [
            { name: 'Mathematics', description: 'Advanced mathematics concepts', icon: 'calculator', color: '#FF6B6B' },
            { name: 'English', description: 'Literature and advanced writing', icon: 'book', color: '#4ECDC4' },
            { name: 'Natural Sciences & Technology', description: 'Science and technology integration', icon: 'flask', color: '#FECA57' },
            { name: 'Social Sciences', description: 'History and geography', icon: 'globe', color: '#96CEB4' }
          ],
          'Grade 5': [
            { name: 'Mathematics', description: 'Pre-intermediate mathematics', icon: 'calculator', color: '#FF6B6B' },
            { name: 'English', description: 'Advanced communication skills', icon: 'book', color: '#4ECDC4' },
            { name: 'Natural Sciences & Technology', description: 'Advanced science concepts', icon: 'flask', color: '#FECA57' },
            { name: 'Social Sciences', description: 'Advanced social studies', icon: 'globe', color: '#96CEB4' }
          ]
        },
        academicFeatures: [
          {
            title: 'CAPS Curriculum',
            description: 'Aligned with South African national curriculum standards',
            icon: 'award',
            features: [
              'Department of Education approved',
              'Grade-appropriate learning outcomes',
              'Continuous assessment methods',
              'Progress tracking and reporting'
            ]
          },
          {
            title: 'Small Classes',
            description: 'Individual attention with optimal teacher-to-student ratios',
            icon: 'users',
            features: [
              'Maximum 25 learners per class',
              'Individual attention',
              'Differentiated learning',
              'Personalized feedback'
            ]
          },
          {
            title: 'Extra-Curricular',
            description: 'Sports, arts, and cultural development programs',
            icon: 'star',
            features: [
              'Sports programs',
              'Arts and crafts',
              'Cultural activities',
              'Leadership development'
            ],
            accent: true
          }
        ]
      }
    }
  }

  // Fallback curriculum when API data is not available
  private getFallbackCurriculum(institution: Institution) {
    const baseData = {
      id: institution === 'memis' ? 2 : 1,
      institution_id: institution === 'memis' ? 2 : 1,
      title: institution === 'daycare' ? 'Early Childhood Programs' : 'Primary School Curriculum',
      slug: institution === 'daycare' ? 'early-childhood-programs' : 'primary-school-curriculum',
      description: institution === 'daycare' 
        ? 'Age-appropriate programs designed for optimal early childhood development'
        : 'Comprehensive academic program aligned with national curriculum standards',
      curriculum_type: institution === 'daycare' ? 'programs_by_age' : 'subjects_by_grade',
      status: 'published',
      is_active: 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      institution_name: institution === 'daycare' ? 'Little Bee Daycare' : 'MEMIS Primary School'
    }

    return { ...baseData, ...this.getStructuredCurriculum(institution) }
  }

  // Get gallery for institution
  async getGallery(institution: Institution): Promise<GalleryItem[]> {
    const apiResponse = await fetchFromApi<{ gallery: GalleryItem[] }>('/gallery')
    
    if (apiResponse?.gallery) {
      const institutionId = institution === 'memis' ? 2 : 1
      const filtered = apiResponse.gallery.filter(item => item.institution_id === institutionId)
      
      if (filtered.length > 0) {
        console.log(`✅ Using API data for gallery: ${institution}`)
        return filtered
      }
    }
    
    console.log(`⚠️ No gallery items found for ${institution}`)
    return []
  }

  // Get features for institution
  async getFeatures(institution: Institution): Promise<{ hero: FeatureItem[], about: FeatureItem[] }> {
    const apiResponse = await fetchFromApi<{ features: FeatureItem[] }>('/features')
    
    if (apiResponse?.features) {
      const institutionId = institution === 'memis' ? 2 : 1
      const filtered = apiResponse.features.filter(item => item.institution_id === institutionId)
      
      if (filtered.length > 0) {
        console.log(`✅ Using API data for features: ${institution}`)
        
        // Group features by type
        return {
          hero: filtered.filter(item => item.feature_type === 'hero'),
          about: filtered.filter(item => item.feature_type === 'about')
        }
      }
    }
    
    console.log(`⚠️ No features found for ${institution}`)
    return { hero: [], about: [] }
  }

  // Get all institutions
  async getInstitutions(): Promise<InstitutionData[]> {
    const apiResponse = await fetchFromApi<{ institutions: InstitutionData[] }>('/institutions')
    
    if (apiResponse?.institutions) {
      console.log('✅ Using API data for all institutions')
      return apiResponse.institutions
    }
    
    console.error('Failed to load institutions from API')
    return []
  }

  // Get all fee structures
  async getFeeStructures(): Promise<FeeStructure[]> {
    const apiResponse = await fetchFromApi<{ fee_structures: FeeStructure[] }>('/fee-structures')
    
    if (apiResponse?.fee_structures) {
      console.log('✅ Using API data for all fee structures')
      return apiResponse.fee_structures
    }
    
    console.error('Failed to load fee structures from API')
    return []
  }

  // Helper methods for feature sections
  async getHeroFeatures(institution: Institution): Promise<FeatureItem[]> {
    const features = await this.getFeatures(institution)
    return features.hero
  }

  async getAboutFeatures(institution: Institution): Promise<FeatureItem[]> {
    const features = await this.getFeatures(institution)
    return features.about
  }

  // Search functionality (simplified for now)
  async search(query: string): Promise<SearchResult[]> {
    const results: SearchResult[] = []
    
    // TODO: Implement API-based search endpoint
    console.warn('Search functionality requires API search endpoint implementation', query)
    
    return results
  }

  // Save methods for admin functionality
  async saveInstitution(institution: InstitutionData): Promise<boolean> {
    try {
      await saveToApi(`/institutions/${institution.id}`, institution, 'PUT')
      console.log('✅ Institution saved successfully')
      return true
    } catch (error) {
      console.error('❌ Failed to save institution:', error)
      return false
    }
  }

  async saveFeeStructure(feeStructure: FeeStructure): Promise<boolean> {
    try {
      await saveToApi(`/fee-structures/${feeStructure.id}`, feeStructure, 'PUT')
      console.log('✅ Fee structure saved successfully')
      return true
    } catch (error) {
      console.error('❌ Failed to save fee structure:', error)
      return false
    }
  }

  async saveFeeItem(feeItem: FeeItem): Promise<boolean> {
    try {
      await saveToApi(`/fee-items/${feeItem.id}`, feeItem, 'PUT')
      console.log('✅ Fee item saved successfully')
      return true
    } catch (error) {
      console.error('❌ Failed to save fee item:', error)
      return false
    }
  }

  async saveCompleteFeeStructure(completeFeeStructure: CompleteFeeStructure): Promise<boolean> {
    try {
      console.log('💾 Saving complete fee structure...')
      
      // Get the existing fee structure to preserve required fields
      const existingStructure = await this.getFeeStructure(completeFeeStructure.id === 2 ? 'memis' : 'daycare')
      if (!existingStructure) {
        console.error('❌ Could not find existing fee structure to update')
        return false
      }
      
      // Save only the banking details (the main editable parts)
      const feeStructure: FeeStructure = {
        ...existingStructure,
        banking_account_name: completeFeeStructure.data.bankingDetails.account_name || existingStructure.banking_account_name,
        banking_bank: completeFeeStructure.data.bankingDetails.bank || existingStructure.banking_bank,
        banking_account_number: completeFeeStructure.data.bankingDetails.account_number || existingStructure.banking_account_number,
        banking_branch_code: completeFeeStructure.data.bankingDetails.branch_code || existingStructure.banking_branch_code,
        updated_at: new Date().toISOString()
      }
      
      console.log('📤 Sending fee structure update:', feeStructure)
      const structureSaved = await this.saveFeeStructure(feeStructure)
      if (!structureSaved) return false
      
      // Save monthly fees as fee items
      const monthlyFees = completeFeeStructure.data.monthlyFees
      const saveResults: boolean[] = []
      
      // Find existing fee items to update amounts
      const existingFeeItems = await this.getFeeItems(completeFeeStructure.id === 2 ? 'memis' : 'daycare')
      
      // Update regular monthly fees
      const regularMonthly = existingFeeItems.find(item => 
        item.item_category === 'regular' && item.payment_frequency === 'monthly'
      )
      if (regularMonthly) {
        regularMonthly.amount = monthlyFees.regular.monthly.toString()
        saveResults.push(await this.saveFeeItem(regularMonthly))
      }
      
      // Update regular quarterly fees  
      const regularQuarterly = existingFeeItems.find(item => 
        item.item_category === 'regular' && item.payment_frequency === 'quarterly'
      )
      if (regularQuarterly) {
        regularQuarterly.amount = monthlyFees.regular.quarterly.toString()
        saveResults.push(await this.saveFeeItem(regularQuarterly))
      }
      
      // Update regular annual fees
      const regularAnnual = existingFeeItems.find(item => 
        item.item_category === 'regular' && item.payment_frequency === 'annual'
      )
      if (regularAnnual) {
        regularAnnual.amount = monthlyFees.regular.annual.toString()
        regularAnnual.discounted_amount = monthlyFees.regular.discounted.toString()
        saveResults.push(await this.saveFeeItem(regularAnnual))
      }
      
      // If this is daycare, also save withDiaper fees
      if (completeFeeStructure.id === 1 && monthlyFees.withDiaper) {
        const diaperMonthly = existingFeeItems.find(item => 
          item.item_category === 'with_diaper' && item.payment_frequency === 'monthly'
        )
        if (diaperMonthly) {
          diaperMonthly.amount = monthlyFees.withDiaper.monthly.toString()
          saveResults.push(await this.saveFeeItem(diaperMonthly))
        }
        
        const diaperQuarterly = existingFeeItems.find(item => 
          item.item_category === 'with_diaper' && item.payment_frequency === 'quarterly'
        )
        if (diaperQuarterly) {
          diaperQuarterly.amount = monthlyFees.withDiaper.quarterly.toString()
          saveResults.push(await this.saveFeeItem(diaperQuarterly))
        }
        
        const diaperAnnual = existingFeeItems.find(item => 
          item.item_category === 'with_diaper' && item.payment_frequency === 'annual'
        )
        if (diaperAnnual) {
          diaperAnnual.amount = monthlyFees.withDiaper.annual.toString()
          diaperAnnual.discounted_amount = monthlyFees.withDiaper.discounted.toString()
          saveResults.push(await this.saveFeeItem(diaperAnnual))
        }
      }
      
      const allItemsSaved = saveResults.every(result => result === true)
      console.log(`✅ Complete fee structure saved: structure=${structureSaved}, items=${allItemsSaved}`)
      return structureSaved && allItemsSaved
      
    } catch (error) {
      console.error('❌ Failed to save complete fee structure:', error)
      return false
    }
  }

  async saveFeature(feature: FeatureItem): Promise<boolean> {
    try {
      await saveToApi(`/features/${feature.id}`, feature, 'PUT')
      console.log('✅ Feature saved successfully')
      return true
    } catch (error) {
      console.error('❌ Failed to save feature:', error)
      return false
    }
  }

  async createFeature(feature: Omit<FeatureItem, 'id' | 'created_at' | 'updated_at'>): Promise<boolean> {
    try {
      await saveToApi('/features', feature, 'POST')
      console.log('✅ Feature created successfully')
      return true
    } catch (error) {
      console.error('❌ Failed to create feature:', error)
      return false
    }
  }

  async deleteFeature(featureId: number): Promise<boolean> {
    try {
      const response = await fetch(`${API_BASE_URL}/features/${featureId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('auth_token')}`,
          'Content-Type': 'application/json',
        }
      })
      
      if (!response.ok) {
        throw new Error(`Delete failed: ${response.status}`)
      }
      
      console.log('✅ Feature deleted successfully')
      return true
    } catch (error) {
      console.error('❌ Failed to delete feature:', error)
      return false
    }
  }

  async saveCurriculumItem(curriculum: CurriculumItem): Promise<boolean> {
    try {
      await saveToApi(`/curriculum/${curriculum.id}`, curriculum, 'PUT')
      console.log('✅ Curriculum saved successfully')
      return true
    } catch (error) {
      console.error('❌ Failed to save curriculum:', error)
      return false
    }
  }

  async saveGalleryItem(galleryItem: GalleryItem): Promise<boolean> {
    try {
      await saveToApi(`/gallery/${galleryItem.id}`, galleryItem, 'PUT')
      console.log('✅ Gallery item saved successfully')
      return true
    } catch (error) {
      console.error('❌ Failed to save gallery item:', error)
      return false
    }
  }

  async createGalleryItem(galleryItem: Omit<GalleryItem, 'id' | 'created_at' | 'updated_at'>): Promise<boolean> {
    try {
      await saveToApi('/gallery', galleryItem, 'POST')
      console.log('✅ Gallery item created successfully')
      return true
    } catch (error) {
      console.error('❌ Failed to create gallery item:', error)
      return false
    }
  }

  async deleteGalleryItem(galleryId: number): Promise<boolean> {
    try {
      const response = await fetch(`${API_BASE_URL}/gallery/${galleryId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('auth_token')}`,
          'Content-Type': 'application/json',
        }
      })
      
      if (!response.ok) {
        throw new Error(`Delete failed: ${response.status}`)
      }
      
      console.log('✅ Gallery item deleted successfully')
      return true
    } catch (error) {
      console.error('❌ Failed to delete gallery item:', error)
      return false
    }
  }

  // Contact form submission
  async submitContactForm(formData: {
    name: string
    email: string
    phone: string
    message: string
    institution_id?: number
  }): Promise<boolean> {
    try {
      const response = await fetch(`${API_BASE_URL}/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })
      
      if (!response.ok) {
        throw new Error(`Contact form submission failed: ${response.status}`)
      }
      
      const result = await response.json()
      console.log('✅ Contact form submitted successfully:', result)
      return result.success
    } catch (error) {
      console.error('❌ Contact form submission failed:', error)
      return false
    }
  }
}

const dataService = new DataService()
export default dataService
