import React, { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Save, ArrowLeft, Edit3, Eye, Plus, Trash2 } from 'lucide-react'
import dataService from '../../data/dataService'
import type { InstitutionData, FeeItem } from '../../data/dataService'

// Complete fee structure with transformed data
interface CompleteFeeStructure {
  id: number
  title: string
  banking_account_name: string | null
  banking_bank: string | null
  banking_account_number: string | null
  banking_branch_code: string | null
  data: {
    enrollmentFees: FeeItem[]
    monthlyFees: {
      regular: {
        monthly: number
        quarterly: number
        annual: number
        discounted: number
      }
      withDiaper: {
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
import ImageUploadCrop from './ImageUploadCrop'
import CurriculumItemEditor from './CurriculumItemEditor'
import AddCurriculumItem from './AddCurriculumItem'
import FeatureEditor from './FeatureEditor'

interface DataEditorProps {
  onBack: () => void
}

interface CurriculumData {
  id: number
  title: string
  slug: string
  institution_id: number
  data: {
    description: string
    subjectsByGrade?: Record<string, Subject[]>
    programsByAge?: Record<string, Program[]>
  }
  status: string
  updated_at: string
}



interface FeaturesData {
  hero_features?: {
    data: {
      features: Feature[]
    }
  }
  about_features?: {
    data: {
      features: Feature[]
    }
  }
}

interface Subject {
  name: string
  description: string
  icon?: string
  color?: string
}

interface Program {
  name: string
  description: string
  icon?: string
  color?: string
}

interface Feature {
  id?: number
  title: string
  description: string
  icon?: string
}

interface GalleryImage {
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

type TabKey = 'institutions' | 'curriculum' | 'features' | 'gallery' | 'fees'

const DataEditor: React.FC<DataEditorProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<TabKey>('institutions')
  const [selectedInstitution, setSelectedInstitution] = useState<'daycare' | 'memis'>('daycare')
  const [isEditing, setIsEditing] = useState(false)
  const [showPreview, setShowPreview] = useState(false)
  const [showImageUpload, setShowImageUpload] = useState(false)
  
  // Modal states for editing
  const [editingCurriculumItem, setEditingCurriculumItem] = useState<{
    item: Subject | Program
    grade: string
    index: number
  } | null>(null)
  const [showAddCurriculumItem, setShowAddCurriculumItem] = useState<{
    grade: string
    itemType: 'subject' | 'program'
  } | null>(null)
  const [editingFeature, setEditingFeature] = useState<{
    feature: Feature
    featureType: 'hero' | 'about'
    index: number
  } | null>(null)
  
  // Editable data states
  const [editableInstitution, setEditableInstitution] = useState<InstitutionData | null>(null)
  const [editableCurriculum, setEditableCurriculum] = useState<CurriculumData | null>(null)
  const [editableFeatures, setEditableFeatures] = useState<FeaturesData | null>(null)
  const [editableFees, setEditableFees] = useState<CompleteFeeStructure | null>(null)
  const [editableGallery, setEditableGallery] = useState<GalleryImage[] | null>(null)
  const [hasChanges, setHasChanges] = useState(false)
  const [loading, setLoading] = useState(true)

  const tabs = [
    { key: 'institutions' as const, label: 'Institutions', icon: Edit3 },
    { key: 'curriculum' as const, label: 'Curriculum', icon: Edit3 },
    { key: 'features' as const, label: 'Features', icon: Edit3 },
    { key: 'fees' as const, label: 'Fee Structure', icon: Edit3 },
    { key: 'gallery' as const, label: 'Gallery', icon: Edit3 }
  ]

  // Load data when institution changes
  const loadData = useCallback(async () => {
    setLoading(true)
    try {
      console.log(`🔄 Loading data for ${selectedInstitution}...`)
      
      const [institution, curriculum, features, completeFeeStructure, gallery] = await Promise.all([
        dataService.getInstitution(selectedInstitution),
        dataService.getCurriculum(selectedInstitution),
        dataService.getFeatures(selectedInstitution),
        dataService.getCompleteFeeStructure(selectedInstitution),
        dataService.getGallery(selectedInstitution)
      ])
      
      console.log('📊 Loaded data:', {
        institution,
        curriculum,
        features,
        completeFeeStructure,
        gallery
      })
      
      setEditableInstitution(institution)
      
      // Transform curriculum to match editor structure
      const transformedCurriculum = curriculum ? {
        id: curriculum.id,
        title: curriculum.title,
        slug: curriculum.slug,
        institution_id: curriculum.institution_id,
        status: curriculum.status,
        data: {
          description: curriculum.description || '',
          ...(curriculum.programsByAge && { programsByAge: curriculum.programsByAge }),
          ...(curriculum.subjectsByGrade && { subjectsByGrade: curriculum.subjectsByGrade })
        }
      } : null
      
      setEditableCurriculum(transformedCurriculum as CurriculumData | null)
      // Transform features to match editor structure
      const transformedFeatures = features ? {
        hero_features: {
          data: {
            features: features.hero.map(item => ({
              id: item.id,
              title: item.title,
              description: item.description,
              icon: item.icon
            }))
          }
        },
        about_features: {
          data: {
            features: features.about.map(item => ({
              id: item.id,
              title: item.title,
              description: item.description,
              icon: item.icon
            }))
          }
        }
      } : null
      setEditableFeatures(transformedFeatures)
      setEditableFees(completeFeeStructure as CompleteFeeStructure | null)
      setEditableGallery(gallery as GalleryImage[] | null)
      setHasChanges(false)
    } catch (error) {
      console.error('❌ Failed to load data:', error)
    } finally {
      setLoading(false)
    }
  }, [selectedInstitution])

  useEffect(() => {
    loadData()
  }, [loadData])

  const handleSave = async () => {
    try {
      setLoading(true)
      console.log('💾 Starting save process...')
      
      // Save each modified data type
      const saveResults: boolean[] = []
      
      if (editableInstitution && hasChanges) {
        console.log('Saving institution...')
        const result = await dataService.saveInstitution(editableInstitution)
        saveResults.push(result)
      }
      
      if (editableFees && hasChanges) {
        console.log('Saving fee structure...')
        const result = await dataService.saveCompleteFeeStructure(editableFees)
        saveResults.push(result)
      }
      
      if (editableFeatures && hasChanges) {
        console.log('Saving features...')
        // Save individual features using the new API methods
        const featureResults: boolean[] = []
        
        // Save hero features
        if (editableFeatures.hero_features?.data?.features) {
          for (const feature of editableFeatures.hero_features.data.features) {
            if (feature.id) {
              // Convert Feature to FeatureItem for API
              const featureItem = {
                id: feature.id,
                institution_id: selectedInstitution === 'memis' ? 2 : 1,
                feature_type: 'hero' as const,
                title: feature.title,
                description: feature.description,
                icon: feature.icon || 'star',
                sort_order: 1,
                is_active: 1,
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString(),
                institution_name: selectedInstitution === 'memis' ? 'MEMIS' : 'Little Bee'
              }
              const result = await dataService.saveFeature(featureItem)
              featureResults.push(result)
            }
          }
        }
        
        // Save about features  
        if (editableFeatures.about_features?.data?.features) {
          for (const feature of editableFeatures.about_features.data.features) {
            if (feature.id) {
              // Convert Feature to FeatureItem for API
              const featureItem = {
                id: feature.id,
                institution_id: selectedInstitution === 'memis' ? 2 : 1,
                feature_type: 'about' as const,
                title: feature.title,
                description: feature.description,
                icon: feature.icon || 'star',
                sort_order: 1,
                is_active: 1,
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString(),
                institution_name: selectedInstitution === 'memis' ? 'MEMIS' : 'Little Bee'
              }
              const result = await dataService.saveFeature(featureItem)
              featureResults.push(result)
            }
          }
        }
        
        saveResults.push(featureResults.length === 0 || featureResults.every(r => r))
      }
      
      if (editableCurriculum && hasChanges) {
        console.log('Saving curriculum...')
        // Transform CurriculumData back to CurriculumItem format for API
        const curriculumItem = {
          id: editableCurriculum.id,
          institution_id: editableCurriculum.institution_id,
          title: editableCurriculum.title,
          slug: editableCurriculum.slug,
          description: editableCurriculum.data?.description || '',
          curriculum_type: selectedInstitution === 'daycare' ? 'daycare' : 'primary',
          status: editableCurriculum.status,
          is_active: 1,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          institution_name: selectedInstitution === 'daycare' ? 'Little Bee' : 'MEMIS'
        }
        const result = await dataService.saveCurriculumItem(curriculumItem)
        saveResults.push(result)
      }
      
      if (editableGallery && hasChanges) {
        console.log('Saving gallery items...')
        // Save individual gallery items
        const galleryResults: boolean[] = []
        
        for (const galleryItem of editableGallery) {
          if (galleryItem.id) {
            const result = await dataService.saveGalleryItem(galleryItem)
            galleryResults.push(result)
          }
        }
        
        saveResults.push(galleryResults.length === 0 || galleryResults.every(r => r))
      }
      
      // Check results
      const allSaved = saveResults.length === 0 || saveResults.every(result => result === true)
      
      if (allSaved) {
        console.log('✅ All changes saved successfully!')
        setHasChanges(false)
        setIsEditing(false)
        // Reload data to reflect any server-side changes
        await loadData()
      } else {
        console.error('❌ Some changes failed to save. Please check the console for details.')
      }
      
    } catch (error) {
      console.error('❌ Error saving changes:', error)
    } finally {
      setLoading(false)
    }
  }

  const updateField = (section: string, field: string, value: string | number, subField?: string) => {
    setHasChanges(true)
    
    switch (section) {
      case 'institution':
        setEditableInstitution(prev => {
          if (!prev) return prev
          return { ...prev, [field]: value }
        })
        break
      case 'curriculum':
        setEditableCurriculum((prev: CurriculumData | null) => {
          if (!prev) return prev
          if (subField) {
            return {
              ...prev,
              data: {
                ...prev.data,
                [field]: {
                  ...(prev.data[field as keyof typeof prev.data] as Record<string, unknown>),
                  [subField]: value
                }
              }
            }
          } else {
            return {
              ...prev,
              data: { ...prev.data, [field]: value }
            }
          }
        })
        break
      case 'fees':
        setEditableFees(prev => {
          if (!prev) return prev
          
          if (subField) {
            // Handle nested updates like regular.monthly, withDiaper.quarterly, etc.
            if (field === 'bankingDetails') {
              return {
                ...prev,
                data: {
                  ...prev.data,
                  bankingDetails: {
                    ...prev.data.bankingDetails,
                    [subField]: value
                  }
                }
              }
            } else if (field === 'regular' || field === 'withDiaper') {
              return {
                ...prev,
                data: {
                  ...prev.data,
                  monthlyFees: {
                    ...prev.data.monthlyFees,
                    [field]: {
                      ...prev.data.monthlyFees[field as keyof typeof prev.data.monthlyFees],
                      [subField]: value
                    }
                  }
                }
              }
            } else if (field === 'memis') {
              // MEMIS uses the regular fee structure 
              return {
                ...prev,
                data: {
                  ...prev.data,
                  monthlyFees: {
                    ...prev.data.monthlyFees,
                    regular: {
                      ...prev.data.monthlyFees.regular,
                      [subField]: value
                    }
                  }
                }
              }
            }
          }
          
          return {
            ...prev,
            [field]: value
          }
        })
        break
    }
  }

  // Curriculum item management functions
  const updateCurriculumItem = (grade: string, itemIndex: number, updatedItem: Subject | Program) => {
    setHasChanges(true)
    setEditableCurriculum((prev: CurriculumData | null) => {
      if (!prev) return prev
      
      const curriculumKey = selectedInstitution === 'daycare' ? 'programsByAge' : 'subjectsByGrade'
      const currentData = prev.data[curriculumKey] as Record<string, (Subject | Program)[]>
      
      if (!currentData || !currentData[grade]) return prev
      
      const updatedItems = [...currentData[grade]]
      updatedItems[itemIndex] = updatedItem
      
      return {
        ...prev,
        data: {
          ...prev.data,
          [curriculumKey]: {
            ...currentData,
            [grade]: updatedItems
          }
        }
      }
    })
  }

  const deleteCurriculumItem = (grade: string, itemIndex: number) => {
    setHasChanges(true)
    setEditableCurriculum((prev: CurriculumData | null) => {
      if (!prev) return prev
      
      const curriculumKey = selectedInstitution === 'daycare' ? 'programsByAge' : 'subjectsByGrade'
      const currentData = prev.data[curriculumKey] as Record<string, (Subject | Program)[]>
      
      if (!currentData || !currentData[grade]) return prev
      
      const updatedItems = currentData[grade].filter((_, index) => index !== itemIndex)
      
      return {
        ...prev,
        data: {
          ...prev.data,
          [curriculumKey]: {
            ...currentData,
            [grade]: updatedItems
          }
        }
      }
    })
  }

  const addCurriculumItem = (grade: string, newItem: Subject | Program) => {
    setHasChanges(true)
    setEditableCurriculum((prev: CurriculumData | null) => {
      if (!prev) return prev
      
      const curriculumKey = selectedInstitution === 'daycare' ? 'programsByAge' : 'subjectsByGrade'
      const currentData = prev.data[curriculumKey] as Record<string, (Subject | Program)[]>
      
      const updatedItems = currentData && currentData[grade] ? [...currentData[grade], newItem] : [newItem]
      
      return {
        ...prev,
        data: {
          ...prev.data,
          [curriculumKey]: {
            ...currentData,
            [grade]: updatedItems
          }
        }
      }
    })
  }

  // Feature management functions
  const updateFeature = (featureType: 'hero' | 'about', featureIndex: number, updatedFeature: Feature) => {
    setHasChanges(true)
    setEditableFeatures(prev => {
      if (!prev) return prev
      
      const featureKey = featureType === 'hero' ? 'hero_features' : 'about_features'
      const currentFeatures = prev[featureKey]
      
      if (!currentFeatures) return prev
      
      const updatedFeatures = [...currentFeatures.data.features]
      updatedFeatures[featureIndex] = updatedFeature
      
      return {
        ...prev,
        [featureKey]: {
          ...currentFeatures,
          data: {
            ...currentFeatures.data,
            features: updatedFeatures
          }
        }
      }
    })
  }

  const deleteFeature = (featureType: 'hero' | 'about', featureIndex: number) => {
    setHasChanges(true)
    setEditableFeatures(prev => {
      if (!prev) return prev
      
      const featureKey = featureType === 'hero' ? 'hero_features' : 'about_features'
      const currentFeatures = prev[featureKey]
      
      if (!currentFeatures) return prev
      
      const updatedFeatures = currentFeatures.data.features.filter((_, index) => index !== featureIndex)
      
      return {
        ...prev,
        [featureKey]: {
          ...currentFeatures,
          data: {
            ...currentFeatures.data,
            features: updatedFeatures
          }
        }
      }
    })
  }

  const addFeature = async (featureType: 'hero' | 'about') => {
    const newFeature = {
      institution_id: selectedInstitution === 'memis' ? 2 : 1,
      feature_type: featureType,
      title: 'New Feature',
      description: 'Enter feature description',
      icon: 'star',
      sort_order: 1,
      is_active: 1,
      institution_name: selectedInstitution === 'memis' ? 'MEMIS' : 'Little Bee'
    }
    
    const success = await dataService.createFeature(newFeature)
    
    if (success) {
      // Reload features to get the proper ID from server
      const updatedFeatures = await dataService.getFeatures(selectedInstitution)
      setEditableFeatures(updatedFeatures as FeaturesData | null)
      console.log('✅ New feature created successfully!')
    } else {
      console.error('❌ Failed to create new feature')
    }
  }

  const renderInstitutionEditor = () => {
    const institution = editableInstitution
    
    if (!institution) {
      return (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mb-2"></div>
            <p className="text-gray-600">Loading institution data...</p>
          </div>
        </div>
      )
    }
    
    return (
      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Institution Data</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Display Name</label>
            <input
              type="text"
              value={institution.display_name}
              onChange={(e) => {
                console.log('Trying to update display_name, isEditing:', isEditing)
                updateField('institution', 'display_name', e.target.value)
              }}
              disabled={!isEditing}
              className="w-full p-3 border-0 rounded-lg disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <input
              type="text"
              value={institution.description}
              onChange={(e) => updateField('institution', 'description', e.target.value)}
              disabled={!isEditing}
              className="w-full p-3 border-0 rounded-lg disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
          </div>
          
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Hero Title</label>
            <input
              type="text"
              value={institution.hero_title}
              onChange={(e) => updateField('institution', 'hero_title', e.target.value)}
              disabled={!isEditing}
              className="w-full p-3 border-0 rounded-lg disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
          </div>
          
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Hero Subtitle</label>
            <textarea
              value={institution.hero_subtitle}
              onChange={(e) => updateField('institution', 'hero_subtitle', e.target.value)}
              disabled={!isEditing}
              rows={3}
              className="w-full p-3 border-0 rounded-lg disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
          </div>
          
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">About Description</label>
            <textarea
              value={institution.about_description}
              onChange={(e) => updateField('institution', 'about_description', e.target.value)}
              disabled={!isEditing}
              rows={4}
              className="w-full p-3 border-0 rounded-lg disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Contact Phone</label>
            <input
              type="text"
              value={institution.contact_phone}
              onChange={(e) => updateField('institution', 'contact_phone', e.target.value)}
              disabled={!isEditing}
              className="w-full p-3 border-0 rounded-lg disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Contact Email</label>
            <input
              type="email"
              value={institution.contact_email}
              onChange={(e) => updateField('institution', 'contact_email', e.target.value)}
              disabled={!isEditing}
              className="w-full p-3 border-0 rounded-lg disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
          </div>
          
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Contact Address</label>
            <textarea
              value={institution.contact_address}
              onChange={(e) => updateField('institution', 'contact_address', e.target.value)}
              disabled={!isEditing}
              rows={2}
              className="w-full p-3 border-0 rounded-lg disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
          </div>
        </div>
      </div>
    )
  }

  const renderCurriculumEditor = () => {
    const curriculum = editableCurriculum
    console.log('📚 Curriculum Data:', curriculum)
    
    if (!curriculum) {
      return (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="text-gray-400 text-6xl mb-4">📚</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No curriculum data available</h3>
            <p className="text-gray-500">This might be because the API returned empty data or there was an error loading the curriculum.</p>
          </div>
        </div>
      )
    }
    
    return (
      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Curriculum Data</h3>
        
        {curriculum ? (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                value={curriculum.data.description}
                onChange={(e) => updateField('curriculum', 'description', e.target.value)}
                disabled={!isEditing}
                rows={3}
                className="w-full p-3 border-0 rounded-lg disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              />
            </div>
            
            <div>
              <h4 className="text-lg font-semibold text-gray-800 mb-3">
                {selectedInstitution === 'daycare' ? 'Programs by Age' : 'Subjects by Grade'}
              </h4>
              <div className="space-y-4">
                {Object.entries(
                  ('subjectsByGrade' in curriculum.data && curriculum.data.subjectsByGrade) ? curriculum.data.subjectsByGrade : 
                  ('programsByAge' in curriculum.data && curriculum.data.programsByAge) ? curriculum.data.programsByAge : {}
                ).map(([grade, items]) => {
                  const typedItems = items as Subject[] | Program[]
                  return (
                  <div key={grade} className="bg-gray-50 p-4 rounded-lg">
                    <h5 className="font-medium text-gray-700 mb-2">{grade}</h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {typedItems.map((item: Subject | Program, index: number) => (
                        <div key={index} className="text-sm text-gray-600 flex items-center justify-between">
                          <span>• {item.name}</span>
                          {isEditing && (
                            <button
                              onClick={() => {
                                setEditingCurriculumItem({
                                  item,
                                  grade,
                                  index
                                })
                              }}
                              className="text-amber-600 hover:text-amber-800 text-xs"
                            >
                              Edit
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                    {isEditing && (
                      <button
                        onClick={() => {
                          setShowAddCurriculumItem({
                            grade,
                            itemType: selectedInstitution === 'daycare' ? 'program' : 'subject'
                          })
                        }}
                        className="mt-2 text-amber-600 hover:text-amber-800 text-sm"
                      >
                        + Add {selectedInstitution === 'daycare' ? 'Program' : 'Subject'}
                      </button>
                    )}
                  </div>
                )})}
              </div>
            </div>
          </div>
        ) : (
          <p className="text-gray-500">No curriculum data available</p>
        )}
      </div>
    )
  }

  const renderFeaturesEditor = () => {
    const features = editableFeatures
    console.log('✨ Features Data:', features)
    
    if (!features) {
      return (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="text-gray-400 text-6xl mb-4">✨</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No features data available</h3>
            <p className="text-gray-500">This might be because the API returned empty data or there was an error loading the features.</p>
          </div>
        </div>
      )
    }
    
    return (
      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Features Data</h3>
        
        {features.hero_features && (
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex justify-between items-center mb-3">
              <h4 className="text-lg font-semibold text-gray-800">Hero Features</h4>
              {isEditing && (
                <button
                  onClick={() => addFeature('hero')}
                  className="px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm"
                >
                  Add Feature
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {features.hero_features.data.features.map((feature: Feature, index: number) => (
                <div key={index} className="bg-white p-3 rounded border">
                  <div className="font-medium text-sm">{feature.title}</div>
                  <div className="text-xs text-gray-600 mt-1">{feature.description}</div>
                  {isEditing && (
                    <div className="mt-2 flex gap-2">
                      <button
                        onClick={() => {
                          setEditingFeature({
                            feature,
                            featureType: 'hero',
                            index
                          })
                        }}
                        className="text-amber-600 hover:text-amber-800 text-xs"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteFeature('hero', index)}
                        className="text-red-600 hover:text-red-800 text-xs"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
        
        {features.about_features && (
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex justify-between items-center mb-3">
              <h4 className="text-lg font-semibold text-gray-800">About Features</h4>
              {isEditing && (
                <button
                  onClick={() => addFeature('about')}
                  className="px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm"
                >
                  Add Feature
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {features.about_features.data.features.map((feature: Feature, index: number) => (
                <div key={index} className="bg-white p-3 rounded border">
                  <div className="font-medium text-sm">{feature.title}</div>
                  <div className="text-xs text-gray-600 mt-1">{feature.description}</div>
                  {isEditing && (
                    <div className="mt-2 flex gap-2">
                      <button
                        onClick={() => {
                          setEditingFeature({
                            feature,
                            featureType: 'about',
                            index
                          })
                        }}
                        className="text-amber-600 hover:text-amber-800 text-xs"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteFeature('about', index)}
                        className="text-red-600 hover:text-red-800 text-xs"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    )
  }

  const renderGalleryEditor = () => {
    const images = editableGallery
    console.log('🖼️ Gallery Data:', images)
    
    if (!images) {
      return (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="text-gray-400 text-6xl mb-4">🖼️</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No gallery data available</h3>
            <p className="text-gray-500">This might be because the API returned empty data or there was an error loading the gallery.</p>
          </div>
        </div>
      )
    }
    
    // Available categories for new images
    const categories = [
      'Learning Activities',
      'Outdoor Activities', 
      'Arts & Crafts',
      'Special Events',
      'Daily Routines',
      'Playground',
      'Classroom',
      'General'
    ]

    const handleImageSave = async (fullImage: File, thumbnail: File, caption: string, category: string) => {
      try {
        setHasChanges(true)
        
        // Generate unique ID and filename
        const newId = Math.max(...images.map(img => img.id), 0) + 1
        const timestamp = Date.now()
        const fileExtension = fullImage.name.split('.').pop()
        const baseFilename = `gallery-${newId}-${timestamp}`
        
        // Create blob URLs for preview
        const fullImageUrl = URL.createObjectURL(fullImage)
        const thumbnailUrl = URL.createObjectURL(thumbnail)
        
        const newImage: GalleryImage = {
          id: newId,
          institution_id: selectedInstitution === 'memis' ? 2 : 1,
          filename: `${baseFilename}.${fileExtension}`,
          original_filename: fullImage.name,
          title: caption,
          alt_text: caption,
          caption: caption,
          category: category,
          file_path: fullImageUrl, // In real app, this would be the server URL
          thumbnail_path: thumbnailUrl, // In real app, this would be the server URL
          file_size: fullImage.size,
          image_width: 1200,
          image_height: 800,
          thumbnail_width: 300,
          thumbnail_height: 300,
          mime_type: fullImage.type,
          sort_order: images.length + 1,
          is_featured: 0,
          is_active: 1,
          uploaded_by: null,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          institution_name: selectedInstitution === 'daycare' ? 'Little Bee Daycare' : 'MEMIS Primary School',
          uploaded_by_name: null
        }
        
        // Create the gallery item via API
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { id, created_at, updated_at, ...newImageData } = newImage
        const success = await dataService.createGalleryItem(newImageData)
        
        if (success) {
          // Reload gallery data to get the proper ID from server
          const updatedGallery = await dataService.getGallery(selectedInstitution)
          setEditableGallery(updatedGallery)
          setShowImageUpload(false)
          console.log('✅ Image uploaded and saved successfully!')
        } else {
          console.error('❌ Failed to save image to server')
        }
        
      } catch (error) {
        console.error('❌ Error saving image:', error)
        console.error('Please try again.')
      }
    }

    const handleDeleteImage = async (imageId: number) => {
      if (window.confirm('Are you sure you want to delete this image? This action cannot be undone.')) {
        try {
          // If it's a new image (negative ID), just remove from local state
          if (imageId < 0) {
            setEditableGallery(prev => prev ? prev.filter(img => img.id !== imageId) : prev)
            setHasChanges(true)
            return
          }
          
          // For existing images, delete from API
          const success = await dataService.deleteGalleryItem(imageId)
          if (success) {
            setEditableGallery(prev => prev ? prev.filter(img => img.id !== imageId) : prev)
            console.log('✅ Image deleted successfully!')
          } else {
            console.error('❌ Failed to delete image')
          }
        } catch (error) {
          console.error('❌ Error deleting image:', error)
        }
      }
    }

    const handleToggleFeatured = (imageId: number) => {
      setHasChanges(true)
      setEditableGallery(prev => 
        prev ? prev.map(img => 
          img.id === imageId 
            ? { ...img, is_featured: img.is_featured === 1 ? 0 : 1 }
            : img
        ) : prev
      )
    }

    const handleUpdateCaption = (imageId: number, newCaption: string) => {
      setHasChanges(true)
      setEditableGallery(prev => 
        prev ? prev.map(img => 
          img.id === imageId 
            ? { ...img, caption: newCaption, title: newCaption, alt_text: newCaption }
            : img
        ) : prev
      )
    }

    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="text-2xl font-bold text-gray-900">Gallery Management</h3>
          {isEditing && (
            <button
              onClick={() => setShowImageUpload(true)}
              className="flex items-center px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Image
            </button>
          )}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image: GalleryImage) => (
            <div key={image.id} className="bg-white border rounded-lg overflow-hidden shadow-sm">
              {/* Image Display */}
              <div className="relative group">
                <img
                  src={image.file_path}
                  alt={image.alt_text}
                  className="w-full h-48 object-cover"
                  onError={(e) => {
                    // Fallback for missing images
                    (e.target as HTMLImageElement).src = `data:image/svg+xml;base64,${btoa(
                      '<svg width="100" height="100" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#f3f4f6"/><text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="#9ca3af">No Image</text></svg>'
                    )}`
                  }}
                />
                
                {/* Overlay with actions */}
                {isEditing && (
                  <div className="absolute inset-0 bg-white/20 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
                    <button
                      onClick={() => handleToggleFeatured(image.id)}
                      className={`px-3 py-1 rounded text-xs font-medium ${
                        image.is_featured === 1
                          ? 'bg-yellow-500 text-yellow-900'
                          : 'bg-gray-500 text-white'
                      }`}
                    >
                      {image.is_featured === 1 ? 'Unfeature' : 'Feature'}
                    </button>
                    
                    <button
                      onClick={() => handleDeleteImage(image.id)}
                      className="px-3 py-1 bg-red-500 text-white rounded text-xs font-medium hover:bg-red-600"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                )}

                {/* Featured badge */}
                {image.is_featured === 1 && (
                  <div className="absolute top-2 right-2">
                    <span className="bg-yellow-500 text-yellow-900 text-xs px-2 py-1 rounded-full font-medium">
                      Featured
                    </span>
                  </div>
                )}
              </div>

              {/* Image Details */}
              <div className="p-4">
                <div className="mb-2">
                  <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                    {image.category}
                  </span>
                </div>
                
                {isEditing ? (
                  <input
                    type="text"
                    value={image.caption}
                    onChange={(e) => handleUpdateCaption(image.id, e.target.value)}
                    className="w-full text-sm font-medium text-gray-900 bg-transparent border-b-2 border-amber-500 outline-none pb-1"
                    placeholder="Image caption"
                  />
                ) : (
                  <h5 className="text-sm font-medium text-gray-900 mb-1">{image.title}</h5>
                )}
                
                <div className="text-xs text-gray-500 mt-2 space-y-1">
                  <p>ID: {image.id}</p>
                  <p>Filename: {image.filename}</p>
                  <p>Order: {image.sort_order}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {images.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">📷</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No images yet</h3>
            <p className="text-gray-500 mb-4">Add your first image to get started</p>
            {isEditing && (
              <button
                onClick={() => setShowImageUpload(true)}
                className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
              >
                Add First Image
              </button>
            )}
          </div>
        )}

        {/* Image Upload Modal */}
        {showImageUpload && (
          <ImageUploadCrop
            onImageSave={handleImageSave}
            onCancel={() => setShowImageUpload(false)}
            categories={categories}
          />
        )}
      </div>
    )
  }

  const renderFeesEditor = () => {
    const feeStructure = editableFees
    console.log('💰 Fee Structure Data:', feeStructure)
    console.log('💰 Fee Structure Data Structure:', JSON.stringify(feeStructure, null, 2))
    
    if (!feeStructure) {
      return (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="text-gray-400 text-6xl mb-4">💰</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No fee structure data available</h3>
            <p className="text-gray-500">This might be because the API returned empty data or there was an error loading the fee structure.</p>
          </div>
        </div>
      )
    }

    // Type-safe access to fee data with safety checks
    const feeData = feeStructure?.data || {
      enrollmentFees: [],
      monthlyFees: {
        regular: { monthly: 0, quarterly: 0, annual: 0, discounted: 0 },
        withDiaper: { monthly: 0, quarterly: 0, annual: 0, discounted: 0 }
      },
      uniformItems: [],
      stationeryItems: [],
      toiletryItems: [],
      bankingDetails: {
        account_name: null,
        bank: null,
        account_number: null,
        branch_code: null
      }
    }
    console.log('💰 Fee Data Object:', feeData)
    console.log('💰 Complete Fee Structure:', feeStructure)
    
    // For Little Bee (daycare), use the structured monthly fees
    const daycareFeesData = selectedInstitution === 'daycare' ? feeData.monthlyFees : null

    // For MEMIS, we need to extract from the fee items differently since they don't have regular/diaper structure
    const memisFeesData = selectedInstitution === 'memis' ? {
      grades: 'Grades 1-5',
      monthly: feeData.monthlyFees.regular.monthly,
      annual: feeData.monthlyFees.regular.annual,
      discounted: feeData.monthlyFees.regular.discounted
    } : null

    // Extract enrollment fees from the fee items
    const enrollmentFees = feeData.enrollmentFees
    const newLearnersFee = enrollmentFees.find(fee => fee.item_category === 'new_learners')
    const reRegistrationFee = enrollmentFees.find(fee => fee.item_category === 're_registration')

    return (
      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Fee Structure Data</h3>
        
        {/* Enrollment Fees */}
        <div className="bg-blue-50 p-4 rounded-lg">
          <h4 className="text-lg font-semibold text-gray-800 mb-3">Enrollment Fees</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">New Learners (R)</label>
              <input
                type="number"
                value={newLearnersFee ? Number(newLearnersFee.amount) : 0}
                onChange={(e) => updateField('fees', 'enrollment', Number(e.target.value), 'newLearners')}
                disabled={!isEditing}
                className="w-full p-3 border-0 rounded-lg disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Re-registration (R)</label>
              <input
                type="number"
                value={reRegistrationFee ? Number(reRegistrationFee.amount) : 0}
                onChange={(e) => updateField('fees', 'enrollment', Number(e.target.value), 'reRegistration')}
                disabled={!isEditing}
                className="w-full p-3 border-0 rounded-lg disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              />
            </div>
          </div>
        </div>

        {/* School Fees 2026 Section */}
        <div className="bg-amber-50 p-4 rounded-lg">
          <h4 className="text-lg font-semibold text-gray-800 mb-3">
            School Fees 2026
          </h4>
          
          {selectedInstitution === 'daycare' && daycareFeesData ? (
            <div className="space-y-6">
              {/* Grade RRR-R (Regular) */}
              <div>
                <h5 className="font-medium text-gray-700 mb-2 flex items-center">
                  Grade RRR-R (Regular)
                </h5>
                <div className="bg-white p-4 rounded-lg">
                  <p className="text-lg font-bold text-gray-700 mb-4">
                    R{daycareFeesData.regular.monthly}/month
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="bg-gray-50 p-3 rounded">
                      <h6 className="font-semibold text-gray-800">Monthly Payment</h6>
                      <p className="text-xl font-bold text-blue-600">R{daycareFeesData.regular.monthly}</p>
                      <p className="text-sm text-gray-600">Per month</p>
                      {isEditing && (
                        <input
                          type="number"
                          value={daycareFeesData.regular.monthly}
                          onChange={(e) => updateField('fees', 'regular', Number(e.target.value), 'monthly')}
                          className="w-full mt-2 p-1 border rounded text-sm"
                        />
                      )}
                    </div>
                    <div className="bg-gray-50 p-3 rounded">
                      <h6 className="font-semibold text-gray-800">Quarterly Payment</h6>
                      <p className="text-xl font-bold text-orange-600">R{daycareFeesData.regular.quarterly}</p>
                      <p className="text-sm text-gray-600">Per quarter</p>
                      {isEditing && (
                        <input
                          type="number"
                          value={daycareFeesData.regular.quarterly}
                          onChange={(e) => updateField('fees', 'regular', Number(e.target.value), 'quarterly')}
                          className="w-full mt-2 p-1 border rounded text-sm"
                        />
                      )}
                    </div>
                    <div className="bg-gray-50 p-3 rounded">
                      <h6 className="font-semibold text-gray-800">Annual Payment</h6>
                      <p className="text-xl font-bold text-orange-600">R{daycareFeesData.regular.annual}</p>
                      <p className="text-sm text-gray-600">Full year</p>
                      {isEditing && (
                        <input
                          type="number"
                          value={daycareFeesData.regular.annual}
                          onChange={(e) => updateField('fees', 'regular', Number(e.target.value), 'annual')}
                          className="w-full mt-2 p-1 border rounded text-sm"
                        />
                      )}
                    </div>
                    <div className="bg-gray-50 p-3 rounded">
                      <h6 className="font-semibold text-gray-800">Annual Discounted</h6>
                      <p className="text-xl font-bold text-green-600">R{daycareFeesData.regular.discounted}</p>
                      <p className="text-sm text-green-600">Save 5%</p>
                      {isEditing && (
                        <input
                          type="number"
                          step="0.01"
                          value={daycareFeesData.regular.discounted}
                          onChange={(e) => updateField('fees', 'regular', Number(e.target.value), 'discounted')}
                          className="w-full mt-2 p-1 border rounded text-sm"
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Grade RRR-R (With Diaper Service) */}
              <div>
                <h5 className="font-medium text-gray-700 mb-2 flex items-center">
                  Grade RRR-R (With Diaper Service)
                </h5>
                <div className="bg-white p-4 rounded-lg">
                  <p className="text-lg font-bold text-gray-700 mb-4">
                    R{daycareFeesData.withDiaper.monthly}/month
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="bg-gray-50 p-3 rounded">
                      <h6 className="font-semibold text-gray-800">Monthly Payment</h6>
                      <p className="text-xl font-bold text-blue-600">R{daycareFeesData.withDiaper.monthly}</p>
                      <p className="text-sm text-gray-600">Per month</p>
                      {isEditing && (
                        <input
                          type="number"
                          value={daycareFeesData.withDiaper.monthly}
                          onChange={(e) => updateField('fees', 'withDiaper', Number(e.target.value), 'monthly')}
                          className="w-full mt-2 p-1 border rounded text-sm"
                        />
                      )}
                    </div>
                    <div className="bg-gray-50 p-3 rounded">
                      <h6 className="font-semibold text-gray-800">Quarterly Payment</h6>
                      <p className="text-xl font-bold text-orange-600">R{daycareFeesData.withDiaper.quarterly}</p>
                      <p className="text-sm text-gray-600">Per quarter</p>
                      {isEditing && (
                        <input
                          type="number"
                          value={daycareFeesData.withDiaper.quarterly}
                          onChange={(e) => updateField('fees', 'withDiaper', Number(e.target.value), 'quarterly')}
                          className="w-full mt-2 p-1 border rounded text-sm"
                        />
                      )}
                    </div>
                    <div className="bg-gray-50 p-3 rounded">
                      <h6 className="font-semibold text-gray-800">Annual Payment</h6>
                      <p className="text-xl font-bold text-orange-600">R{daycareFeesData.withDiaper.annual}</p>
                      <p className="text-sm text-gray-600">Full year</p>
                      {isEditing && (
                        <input
                          type="number"
                          value={daycareFeesData.withDiaper.annual}
                          onChange={(e) => updateField('fees', 'withDiaper', Number(e.target.value), 'annual')}
                          className="w-full mt-2 p-1 border rounded text-sm"
                        />
                      )}
                    </div>
                    <div className="bg-gray-50 p-3 rounded">
                      <h6 className="font-semibold text-gray-800">Annual Discounted</h6>
                      <p className="text-xl font-bold text-green-600">R{daycareFeesData.withDiaper.discounted}</p>
                      <p className="text-sm text-green-600">Save 5%</p>
                      {isEditing && (
                        <input
                          type="number"
                          step="0.01"
                          value={daycareFeesData.withDiaper.discounted}
                          onChange={(e) => updateField('fees', 'withDiaper', Number(e.target.value), 'discounted')}
                          className="w-full mt-2 p-1 border rounded text-sm"
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : memisFeesData ? (
            /* MEMIS School Fees 2026 */
            <div>
              <h5 className="font-medium text-gray-700 mb-2">
                {memisFeesData.grades}
              </h5>
              <div className="bg-white p-4 rounded-lg">
                <p className="text-lg font-bold text-gray-700 mb-4">
                  R{memisFeesData.monthly}/month
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-gray-50 p-3 rounded">
                    <h6 className="font-semibold text-gray-800">Monthly Payment</h6>
                    <p className="text-xl font-bold text-blue-600">R{memisFeesData.monthly}</p>
                    <p className="text-sm text-gray-600">Per month</p>
                    {isEditing && (
                      <input
                        type="number"
                        value={memisFeesData.monthly}
                        className="w-full mt-2 p-1 border rounded text-sm"
                      />
                    )}
                  </div>
                  <div className="bg-gray-50 p-3 rounded">
                    <h6 className="font-semibold text-gray-800">Annual Payment</h6>
                    <p className="text-xl font-bold text-orange-600">R{memisFeesData.annual}</p>
                    <p className="text-sm text-gray-600">Full year</p>
                    {isEditing && (
                      <input
                        type="number"
                        value={memisFeesData.annual}
                        className="w-full mt-2 p-1 border rounded text-sm"
                      />
                    )}
                  </div>
                  <div className="bg-gray-50 p-3 rounded">
                    <h6 className="font-semibold text-gray-800">Annual Discounted</h6>
                    <p className="text-xl font-bold text-green-600">R{memisFeesData.discounted}</p>
                    <p className="text-sm text-green-600">Save 5%</p>
                    {isEditing && (
                      <input
                        type="number"
                        step="0.01"
                        value={memisFeesData.discounted}
                        className="w-full mt-2 p-1 border rounded text-sm"
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>

        {/* Monthly Fees Section */}
        <div className="bg-green-50 p-4 rounded-lg">
          <h4 className="text-lg font-semibold text-gray-800 mb-3">Monthly Fees</h4>
          
          {selectedInstitution === 'daycare' ? (
            <div className="space-y-4">
              {/* Regular Fees */}
              <div>
                <h5 className="font-medium text-gray-700 mb-2">Regular Fees</h5>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Monthly (R)</label>
                    <input
                      type="number"
                      value={daycareFeesData?.regular?.monthly || 0}
                      onChange={(e) => updateField('fees', 'regular', Number(e.target.value), 'monthly')}
                      disabled={!isEditing}
                      className="w-full p-2 border-0 rounded disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Quarterly (R)</label>
                    <input
                      type="number"
                      value={daycareFeesData?.regular?.quarterly || 0}
                      onChange={(e) => updateField('fees', 'regular', Number(e.target.value), 'quarterly')}
                      disabled={!isEditing}
                      className="w-full p-2 border-0 rounded disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Annual (R)</label>
                    <input
                      type="number"
                      value={daycareFeesData?.regular?.annual || 0}
                      onChange={(e) => updateField('fees', 'regular', Number(e.target.value), 'annual')}
                      disabled={!isEditing}
                      className="w-full p-2 border-0 rounded disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Discounted (R)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={daycareFeesData?.regular?.discounted || 0}
                      onChange={(e) => updateField('fees', 'regular', Number(e.target.value), 'discounted')}
                      disabled={!isEditing}
                      className="w-full p-2 border-0 rounded disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                </div>
              </div>

              {/* With Diaper Fees */}
              <div>
                <h5 className="font-medium text-gray-700 mb-2">With Diaper Service</h5>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Monthly (R)</label>
                    <input
                      type="number"
                      value={daycareFeesData?.withDiaper?.monthly || 0}
                      onChange={(e) => updateField('fees', 'withDiaper', Number(e.target.value), 'monthly')}
                      disabled={!isEditing}
                      className="w-full p-2 border-0 rounded disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Quarterly (R)</label>
                    <input
                      type="number"
                      value={daycareFeesData?.withDiaper?.quarterly || 0}
                      onChange={(e) => updateField('fees', 'withDiaper', Number(e.target.value), 'quarterly')}
                      disabled={!isEditing}
                      className="w-full p-2 border-0 rounded disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Annual (R)</label>
                    <input
                      type="number"
                      value={daycareFeesData?.withDiaper?.annual || 0}
                      onChange={(e) => updateField('fees', 'withDiaper', Number(e.target.value), 'annual')}
                      disabled={!isEditing}
                      className="w-full p-2 border-0 rounded disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Discounted (R)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={daycareFeesData?.withDiaper?.discounted || 0}
                      onChange={(e) => updateField('fees', 'withDiaper', Number(e.target.value), 'discounted')}
                      disabled={!isEditing}
                      className="w-full p-2 border-0 rounded disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          ) : memisFeesData ? (
            /* MEMIS Fees */
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Grades</label>
                <input
                  type="text"
                  value={memisFeesData?.grades || ''}
                  onChange={(e) => updateField('fees', 'memis', e.target.value, 'grades')}
                  disabled={!isEditing}
                  className="w-full p-2 border-0 rounded disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Monthly (R)</label>
                <input
                  type="number"
                  value={memisFeesData?.monthly || 0}
                  onChange={(e) => updateField('fees', 'memis', Number(e.target.value), 'monthly')}
                  disabled={!isEditing}
                  className="w-full p-2 border-0 rounded disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Annual (R)</label>
                <input
                  type="number"
                  value={memisFeesData?.annual || 0}
                  onChange={(e) => updateField('fees', 'memis', Number(e.target.value), 'annual')}
                  disabled={!isEditing}
                  className="w-full p-2 border-0 rounded disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Discounted (R)</label>
                <input
                  type="number"
                  step="0.01"
                  value={memisFeesData?.discounted || 0}
                  onChange={(e) => updateField('fees', 'memis', Number(e.target.value), 'discounted')}
                  disabled={!isEditing}
                  className="w-full p-2 border-0 rounded disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>
          ) : null}
        </div>

        {/* Banking Details */}
        <div className="bg-purple-50 p-4 rounded-lg">
          <h4 className="text-lg font-semibold text-gray-800 mb-3">Banking Details</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Account Name</label>
              <input
                type="text"
                value={feeData?.bankingDetails?.account_name || ''}
                onChange={(e) => updateField('fees', 'bankingDetails', e.target.value, 'account_name')}
                disabled={!isEditing}
                className="w-full p-3 border-0 rounded-lg disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Bank</label>
              <input
                type="text"
                value={feeData?.bankingDetails?.bank || ''}
                onChange={(e) => updateField('fees', 'bankingDetails', e.target.value, 'bank')}
                disabled={!isEditing}
                className="w-full p-3 border-0 rounded-lg disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Account Number</label>
              <input
                type="text"
                value={feeData?.bankingDetails?.account_number || ''}
                onChange={(e) => updateField('fees', 'bankingDetails', e.target.value, 'account_number')}
                disabled={!isEditing}
                className="w-full p-3 border-0 rounded-lg disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Branch Code</label>
              <input
                type="text"
                value={feeData?.bankingDetails?.branch_code || ''}
                onChange={(e) => updateField('fees', 'bankingDetails', e.target.value, 'branch_code')}
                disabled={!isEditing}
                className="w-full p-3 border-0 rounded-lg disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>
        </div>

        {/* Important Notes */}
        <div className="bg-red-50 p-4 rounded-lg">
          <h4 className="text-lg font-semibold text-gray-800 mb-3">Important Notes</h4>
          <div className="space-y-2">
            <div className="text-gray-600 text-sm">
              <p>No notes configured</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'institutions':
        return renderInstitutionEditor()
      case 'curriculum':
        return renderCurriculumEditor()
      case 'features':
        return renderFeaturesEditor()
      case 'fees':
        return renderFeesEditor()
      case 'gallery':
        return renderGalleryEditor()
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {loading ? (
        <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-gray-600">Loading data...</p>
          </div>
        </div>
      ) : (
        <>
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={onBack}
              className="flex items-center text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Dashboard
            </button>
            <h1 className="text-2xl font-bold text-gray-900">Data Editor</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setShowPreview(!showPreview)}
              className={`flex items-center px-4 py-2 rounded-lg ${showPreview ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview
            </button>
            
            <button
              onClick={() => {
                console.log('Toggle edit mode, current isEditing:', isEditing)
                setIsEditing(!isEditing)
              }}
              className={`flex items-center px-4 py-2 rounded-lg ${isEditing ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-700'}`}
            >
              <Edit3 className="w-4 h-4 mr-2" />
              {isEditing ? 'Stop Editing' : 'Edit Mode'}
            </button>
            
            {isEditing && (
              <button 
                onClick={handleSave}
                className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
                  hasChanges && !loading
                    ? 'bg-green-600 text-white hover:bg-green-700' 
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
                disabled={!hasChanges || loading}
              >
                {loading ? (
                  <>
                    <div className="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                    {hasChanges && <span className="ml-2 w-2 h-2 bg-red-500 rounded-full"></span>}
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-white border-r border-gray-200 min-h-screen">
          <div className="p-4">
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Institution</label>
              <select
                value={selectedInstitution}
                onChange={(e) => setSelectedInstitution(e.target.value as 'daycare' | 'memis')}
                className="w-full p-2 border-0 rounded-lg focus:ring-2 focus:ring-amber-500"
              >
                <option value="daycare">Little Bee Daycare</option>
                <option value="memis">MEMIS Primary School</option>
              </select>
            </div>
            
            <nav className="space-y-2">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`w-full flex items-center px-3 py-2 text-left rounded-lg transition-colors ${
                    activeTab === tab.key
                      ? 'bg-amber-100 text-amber-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <tab.icon className="w-4 h-4 mr-3" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          <motion.div
            key={`${activeTab}-${selectedInstitution}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {renderContent()}
          </motion.div>
        </div>
      </div>

      {/* Modals */}
      {editingCurriculumItem && (
        <CurriculumItemEditor
          item={editingCurriculumItem.item}
          itemType={selectedInstitution === 'daycare' ? 'program' : 'subject'}
          grade={editingCurriculumItem.grade}
          onSave={(updatedItem: Subject | Program) => {
            updateCurriculumItem(editingCurriculumItem.grade, editingCurriculumItem.index, updatedItem)
            setEditingCurriculumItem(null)
          }}
          onDelete={() => {
            deleteCurriculumItem(editingCurriculumItem.grade, editingCurriculumItem.index)
            setEditingCurriculumItem(null)
          }}
          onCancel={() => setEditingCurriculumItem(null)}
        />
      )}

      {showAddCurriculumItem && (
        <AddCurriculumItem
          itemType={showAddCurriculumItem.itemType}
          grade={showAddCurriculumItem.grade}
          onSave={(newItem: Subject | Program) => {
            addCurriculumItem(showAddCurriculumItem.grade, newItem)
            setShowAddCurriculumItem(null)
          }}
          onCancel={() => setShowAddCurriculumItem(null)}
        />
      )}

      {editingFeature && (
        <FeatureEditor
          feature={editingFeature.feature}
          featureType={editingFeature.featureType}
          onSave={(updatedFeature: Feature) => {
            updateFeature(editingFeature.featureType, editingFeature.index, updatedFeature)
            setEditingFeature(null)
          }}
          onDelete={() => {
            deleteFeature(editingFeature.featureType, editingFeature.index)
            setEditingFeature(null)
          }}
          onCancel={() => setEditingFeature(null)}
        />
      )}
        </>
      )}
    </div>
  )
}

export default DataEditor
