import React, { useState, useRef, useCallback } from 'react'
import ReactCrop from 'react-image-crop'
import type { Crop, PixelCrop } from 'react-image-crop'
import { Upload, Crop as CropIcon, Save, X } from 'lucide-react'
import 'react-image-crop/dist/ReactCrop.css'

interface ImageUploadCropProps {
  onImageSave: (fullImage: File, thumbnail: File, caption: string, category: string) => void
  onCancel: () => void
  categories: string[]
}

const ImageUploadCrop: React.FC<ImageUploadCropProps> = ({ onImageSave, onCancel, categories }) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [imageSrc, setImageSrc] = useState<string>('')
  const [crop, setCrop] = useState<Crop>({
    unit: '%',
    width: 50,
    height: 50,
    x: 25,
    y: 25,
  })
  const [completedCrop, setCompletedCrop] = useState<PixelCrop | null>(null)
  const [caption, setCaption] = useState('')
  const [category, setCategory] = useState(categories[0] || '')
  const [isProcessing, setIsProcessing] = useState(false)
  
  const imgRef = useRef<HTMLImageElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const onFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedFile(file)
      const reader = new FileReader()
      reader.onload = () => {
        setImageSrc(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }, [])

  const generateThumbnail = useCallback((image: HTMLImageElement, crop: PixelCrop): Promise<File> => {
    return new Promise((resolve) => {
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')!
      
      // Set canvas size to square (thumbnail size)
      const thumbnailSize = 300
      canvas.width = thumbnailSize
      canvas.height = thumbnailSize
      
      // Calculate crop dimensions
      const scaleX = image.naturalWidth / image.width
      const scaleY = image.naturalHeight / image.height
      
      // Draw the cropped image to canvas
      ctx.drawImage(
        image,
        crop.x * scaleX,
        crop.y * scaleY,
        crop.width * scaleX,
        crop.height * scaleY,
        0,
        0,
        thumbnailSize,
        thumbnailSize
      )
      
      canvas.toBlob((blob) => {
        if (blob) {
          const thumbnailFile = new File([blob], `thumb_${selectedFile?.name}`, {
            type: 'image/jpeg',
            lastModified: Date.now()
          })
          resolve(thumbnailFile)
        }
      }, 'image/jpeg', 0.8)
    })
  }, [selectedFile])

  const handleSave = useCallback(async () => {
    if (!selectedFile || !completedCrop || !imgRef.current || !caption.trim()) {
      alert('Please select an image, set crop area, and add a caption')
      return
    }

    setIsProcessing(true)
    
    try {
      // Generate thumbnail from crop
      const thumbnail = await generateThumbnail(imgRef.current, completedCrop)
      
      // Call the save handler with the original file and generated thumbnail
      onImageSave(selectedFile, thumbnail, caption.trim(), category)
    } catch (error) {
      console.error('Error processing image:', error)
      alert('Error processing image. Please try again.')
    } finally {
      setIsProcessing(false)
    }
  }, [selectedFile, completedCrop, caption, category, generateThumbnail, onImageSave])

  const onImageLoad = useCallback((e: React.SyntheticEvent<HTMLImageElement>) => {
    const { width, height } = e.currentTarget
    
    // Set initial crop to center square
    const size = Math.min(width, height) * 0.5
    const x = (width - size) / 2
    const y = (height - size) / 2
    
    setCrop({
      unit: 'px',
      width: size,
      height: size,
      x: x,
      y: y,
    })
  }, [])

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-4xl max-h-[90vh] overflow-y-auto w-full mx-4 shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-gray-900">Add New Image</h3>
          <button
            onClick={onCancel}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {!imageSrc ? (
          // File upload section
          <div className="space-y-4">
            <div
              className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-amber-500 transition-colors"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-lg text-gray-600 mb-2">Click to upload an image</p>
              <p className="text-sm text-gray-500">Supports JPG, PNG, WebP files</p>
            </div>
            
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={onFileSelect}
              className="hidden"
            />
          </div>
        ) : (
          // Image crop section
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Crop area */}
              <div>
                <h4 className="text-lg font-semibold mb-3 flex items-center">
                  <CropIcon className="w-5 h-5 mr-2" />
                  Crop Thumbnail (Square)
                </h4>
                <div className="border rounded-lg overflow-hidden">
                  <ReactCrop
                    crop={crop}
                    onChange={(_, percentCrop) => setCrop(percentCrop)}
                    onComplete={(c) => setCompletedCrop(c)}
                    aspect={1} // Force square aspect ratio
                    minWidth={50}
                    minHeight={50}
                  >
                    <img
                      ref={imgRef}
                      src={imageSrc}
                      alt="Crop preview"
                      style={{ maxHeight: '400px', width: '100%', objectFit: 'contain' }}
                      onLoad={onImageLoad}
                    />
                  </ReactCrop>
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  Drag to adjust the crop area for the thumbnail. The thumbnail will be square.
                </p>
              </div>

              {/* Image details form */}
              <div>
                <h4 className="text-lg font-semibold mb-3">Image Details</h4>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Caption *
                    </label>
                    <input
                      type="text"
                      value={caption}
                      onChange={(e) => setCaption(e.target.value)}
                      placeholder="Enter image caption"
                      className="w-full p-3 border-0 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Category
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full p-3 border-0 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      File Name
                    </label>
                    <p className="text-sm text-gray-600 bg-gray-50 p-2 rounded">
                      {selectedFile?.name}
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      File Size
                    </label>
                    <p className="text-sm text-gray-600 bg-gray-50 p-2 rounded">
                      {selectedFile ? (selectedFile.size / 1024 / 1024).toFixed(2) + ' MB' : ''}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Preview of thumbnail */}
            {completedCrop && (
              <div>
                <h4 className="text-lg font-semibold mb-3">Thumbnail Preview</h4>
                <div className="border rounded-lg p-4 bg-gray-50">
                  <canvas
                    ref={canvasRef}
                    style={{
                      width: '150px',
                      height: '150px',
                      border: '1px solid #ccc',
                      borderRadius: '8px'
                    }}
                  />
                </div>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex justify-end space-x-4 pt-4 border-t">
              <button
                onClick={() => {
                  setImageSrc('')
                  setSelectedFile(null)
                  setCrop({ unit: '%', width: 50, height: 50, x: 25, y: 25 })
                  setCompletedCrop(null)
                }}
                className="px-4 py-2 text-gray-600 border-0 rounded-lg focus:ring-2 focus:ring-amber-500 hover:bg-gray-50"
              >
                Change Image
              </button>
              
              <button
                onClick={onCancel}
                className="px-4 py-2 text-gray-600 border-0 rounded-lg focus:ring-2 focus:ring-amber-500 hover:bg-gray-50"
              >
                Cancel
              </button>
              
              <button
                onClick={handleSave}
                disabled={!completedCrop || !caption.trim() || isProcessing}
                className={`flex items-center px-6 py-2 rounded-lg ${
                  completedCrop && caption.trim() && !isProcessing
                    ? 'bg-amber-600 text-white hover:bg-amber-700'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                <Save className="w-4 h-4 mr-2" />
                {isProcessing ? 'Processing...' : 'Save Image'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ImageUploadCrop
