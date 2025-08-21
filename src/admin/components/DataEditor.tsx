import React, { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Save, ArrowLeft, Edit3, Eye, Plus, Trash2 } from 'lucide-react'
import dataService from '../../data/dataService'
import ImageUploadCrop from './ImageUploadCrop'
import CurriculumItemEditor from './CurriculumItemEditor'
import AddCurriculumItem from './AddCurriculumItem'
import FeatureEditor from './FeatureEditor'

interface DataEditorProps {
  onBack: () => void
}

interface InstitutionData {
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

interface FeeStructure {
  id: number
  title: string
  slug: string
  institution_id: number
  data: {
    enrollment: {
      newLearners: number
      reRegistration: number
    }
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
  title: string
  description: string
  icon?: string
}

interface GalleryImage {
  id: number
  filename: string
  title: string
  alt_text: string
  category: string
  institution: string
  file_path: string
  thumbnail_path: string
  caption: string
  sort_order: number
  is_featured: boolean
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
  const [editableFees, setEditableFees] = useState<FeeStructure | null>(null)
  const [editableGallery, setEditableGallery] = useState<GalleryImage[] | null>(null)
  const [hasChanges, setHasChanges] = useState(false)

  const tabs = [
    { key: 'institutions' as const, label: 'Institutions', icon: Edit3 },
    { key: 'curriculum' as const, label: 'Curriculum', icon: Edit3 },
    { key: 'features' as const, label: 'Features', icon: Edit3 },
    { key: 'fees' as const, label: 'Fee Structure', icon: Edit3 },
    { key: 'gallery' as const, label: 'Gallery', icon: Edit3 }
  ]

  // Load data when institution changes
  const loadData = useCallback(() => {
    setEditableInstitution(dataService.getInstitution(selectedInstitution))
    setEditableCurriculum(dataService.getCurriculum(selectedInstitution))
    setEditableFeatures(dataService.getFeatures(selectedInstitution))
    setEditableFees(dataService.getFeeStructure(selectedInstitution) as FeeStructure | null)
    setEditableGallery(dataService.getGalleryImages(selectedInstitution))
    setHasChanges(false)
  }, [selectedInstitution])

  useEffect(() => {
    loadData()
  }, [loadData])

  const handleSave = () => {
    try {
      // Here you would implement the actual save functionality
      // For now, we'll just show a success message
      alert('Changes saved successfully!')
      setHasChanges(false)
      setIsEditing(false)
      
      // In a real implementation, you would:
      // - Send data to API
      // - Update local storage
      // - Update the dataService with new data
      
    } catch (error) {
      alert('Error saving changes: ' + error)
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
        setEditableCurriculum(prev => {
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
    }
  }

  // Curriculum item management functions
  const updateCurriculumItem = (grade: string, itemIndex: number, updatedItem: Subject | Program) => {
    setHasChanges(true)
    setEditableCurriculum(prev => {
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
    setEditableCurriculum(prev => {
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
    setEditableCurriculum(prev => {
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

  const renderInstitutionEditor = () => {
    const institution = editableInstitution || dataService.getInstitution(selectedInstitution)
    
    return (
      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Institution Data</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Display Name</label>
            <input
              type="text"
              value={institution.display_name}
              onChange={(e) => updateField('institution', 'display_name', e.target.value)}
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
    const curriculum = editableCurriculum || dataService.getCurriculum(selectedInstitution)
    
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
                ).map(([grade, items]: [string, Subject[] | Program[]]) => (
                  <div key={grade} className="bg-gray-50 p-4 rounded-lg">
                    <h5 className="font-medium text-gray-700 mb-2">{grade}</h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {items.map((item: Subject | Program, index: number) => (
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
                ))}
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
    const features = editableFeatures || dataService.getFeatures(selectedInstitution)
    
    return (
      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Features Data</h3>
        
        {features.hero_features && (
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="text-lg font-semibold text-gray-800 mb-3">Hero Features</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {features.hero_features.data.features.map((feature: Feature, index: number) => (
                <div key={index} className="bg-white p-3 rounded border">
                  <div className="font-medium text-sm">{feature.title}</div>
                  <div className="text-xs text-gray-600 mt-1">{feature.description}</div>
                  {isEditing && (
                    <button
                      onClick={() => {
                        setEditingFeature({
                          feature,
                          featureType: 'hero',
                          index
                        })
                      }}
                      className="mt-2 text-amber-600 hover:text-amber-800 text-xs"
                    >
                      Edit
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
        
        {features.about_features && (
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="text-lg font-semibold text-gray-800 mb-3">About Features</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {features.about_features.data.features.map((feature: Feature, index: number) => (
                <div key={index} className="bg-white p-3 rounded border">
                  <div className="font-medium text-sm">{feature.title}</div>
                  <div className="text-xs text-gray-600 mt-1">{feature.description}</div>
                  {isEditing && (
                    <button
                      onClick={() => {
                        setEditingFeature({
                          feature,
                          featureType: 'about',
                          index
                        })
                      }}
                      className="mt-2 text-amber-600 hover:text-amber-800 text-xs"
                    >
                      Edit
                    </button>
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
    const images = editableGallery || dataService.getGalleryImages(selectedInstitution)
    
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
        
        // In a real implementation, you would:
        // 1. Upload files to server/storage
        // 2. Get back the URLs
        // For now, we'll create blob URLs for preview
        const fullImageUrl = URL.createObjectURL(fullImage)
        const thumbnailUrl = URL.createObjectURL(thumbnail)
        
        const newImage: GalleryImage = {
          id: newId,
          filename: `${baseFilename}.${fileExtension}`,
          title: caption,
          alt_text: caption,
          category: category,
          institution: selectedInstitution === 'daycare' ? 'Little Bee Daycare' : 'MEMIS Primary School',
          file_path: fullImageUrl, // In real app, this would be the server URL
          thumbnail_path: thumbnailUrl, // In real app, this would be the server URL
          caption: caption,
          sort_order: images.length + 1,
          is_featured: false
        }
        
        // Add to editable gallery
        setEditableGallery(prev => prev ? [...prev, newImage] : [newImage])
        setShowImageUpload(false)
        
        // Show success message
        alert('Image uploaded successfully! Remember to save changes to persist.')
        
      } catch (error) {
        console.error('Error saving image:', error)
        alert('Error uploading image. Please try again.')
      }
    }

    const handleDeleteImage = (imageId: number) => {
      if (window.confirm('Are you sure you want to delete this image?')) {
        setHasChanges(true)
        setEditableGallery(prev => prev ? prev.filter(img => img.id !== imageId) : prev)
      }
    }

    const handleToggleFeatured = (imageId: number) => {
      setHasChanges(true)
      setEditableGallery(prev => 
        prev ? prev.map(img => 
          img.id === imageId 
            ? { ...img, is_featured: !img.is_featured }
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
                        image.is_featured
                          ? 'bg-yellow-500 text-yellow-900'
                          : 'bg-gray-500 text-white'
                      }`}
                    >
                      {image.is_featured ? 'Unfeature' : 'Feature'}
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
                {image.is_featured && (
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
    const feeStructure = editableFees || dataService.getFeeStructure(selectedInstitution)
    
    if (!feeStructure) {
      return (
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Fee Structure Data</h3>
          <p className="text-gray-500">No fee structure data available for {selectedInstitution}</p>
        </div>
      )
    }

    // Type-safe access to fee data
    const daycareFeesData = selectedInstitution === 'daycare' ? feeStructure.data.monthlyFees as {
      regular: { monthly: number; quarterly: number; annual: number; discounted: number }
      withDiaper: { monthly: number; quarterly: number; annual: number; discounted: number }
    } : null

    const memisFeesData = selectedInstitution === 'memis' ? feeStructure.data.monthlyFees as {
      grades: string
      monthly: number
      annual: number
      discounted: number
    } : null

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
                value={feeStructure.data.enrollment.newLearners}
                onChange={(e) => updateField('fees', 'enrollment', Number(e.target.value), 'newLearners')}
                disabled={!isEditing}
                className="w-full p-3 border-0 rounded-lg disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Re-registration (R)</label>
              <input
                type="number"
                value={feeStructure.data.enrollment.reRegistration}
                onChange={(e) => updateField('fees', 'enrollment', Number(e.target.value), 'reRegistration')}
                disabled={!isEditing}
                className="w-full p-3 border-0 rounded-lg disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              />
            </div>
          </div>
        </div>

        {/* Debug Data Display */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <h4 className="text-lg font-semibold text-gray-800 mb-3">Raw Data (Debug)</h4>
          <pre className="text-xs overflow-auto bg-white p-2 rounded border">
            {JSON.stringify(feeStructure.data, null, 2)}
          </pre>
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
                      disabled={!isEditing}
                      className="w-full p-2 border-0 rounded disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Quarterly (R)</label>
                    <input
                      type="number"
                      value={daycareFeesData?.regular?.quarterly || 0}
                      disabled={!isEditing}
                      className="w-full p-2 border-0 rounded disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Annual (R)</label>
                    <input
                      type="number"
                      value={daycareFeesData?.regular?.annual || 0}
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
                      disabled={!isEditing}
                      className="w-full p-2 border-0 rounded disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Quarterly (R)</label>
                    <input
                      type="number"
                      value={daycareFeesData?.withDiaper?.quarterly || 0}
                      disabled={!isEditing}
                      className="w-full p-2 border-0 rounded disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Annual (R)</label>
                    <input
                      type="number"
                      value={daycareFeesData?.withDiaper?.annual || 0}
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
                  disabled={!isEditing}
                  className="w-full p-2 border-0 rounded disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Monthly (R)</label>
                <input
                  type="number"
                  value={memisFeesData?.monthly || 0}
                  disabled={!isEditing}
                  className="w-full p-2 border-0 rounded disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Annual (R)</label>
                <input
                  type="number"
                  value={memisFeesData?.annual || 0}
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
                value={feeStructure.data.bankingDetails?.accountName || ''}
                disabled={!isEditing}
                className="w-full p-3 border-0 rounded-lg disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Bank</label>
              <input
                type="text"
                value={feeStructure.data.bankingDetails?.bank || ''}
                disabled={!isEditing}
                className="w-full p-3 border-0 rounded-lg disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Account Number</label>
              <input
                type="text"
                value={feeStructure.data.bankingDetails?.accountNumber || ''}
                disabled={!isEditing}
                className="w-full p-3 border-0 rounded-lg disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Branch Code</label>
              <input
                type="text"
                value={feeStructure.data.bankingDetails?.branchCode || ''}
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
            {(feeStructure.data.importantNotes || []).map((note: string, index: number) => (
              <div key={index} className="flex items-start">
                <span className="font-medium text-gray-600 mr-2 mt-1">{index + 1}.</span>
                <textarea
                  value={note}
                  disabled={!isEditing}
                  rows={2}
                  className="flex-1 p-2 border-0 rounded disabled:bg-gray-100 focus:ring-2 focus:ring-amber-500 text-sm"
                />
              </div>
            ))}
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
              onClick={() => setIsEditing(!isEditing)}
              className={`flex items-center px-4 py-2 rounded-lg ${isEditing ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-700'}`}
            >
              <Edit3 className="w-4 h-4 mr-2" />
              {isEditing ? 'Stop Editing' : 'Edit Mode'}
            </button>
            
            {isEditing && (
              <button 
                onClick={handleSave}
                className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
                  hasChanges 
                    ? 'bg-green-600 text-white hover:bg-green-700' 
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
                disabled={!hasChanges}
              >
                <Save className="w-4 h-4 mr-2" />
                Save Changes
                {hasChanges && <span className="ml-2 w-2 h-2 bg-red-500 rounded-full"></span>}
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
    </div>
  )
}

export default DataEditor
