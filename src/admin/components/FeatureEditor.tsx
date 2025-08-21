import React, { useState } from 'react'
import { Save, X, Trash2 } from 'lucide-react'

interface FeatureEditorProps {
  feature: {
    title: string
    description: string
    icon?: string
  }
  featureType: 'hero' | 'about'
  onSave: (updatedFeature: { title: string; description: string; icon?: string }) => void
  onDelete: () => void
  onCancel: () => void
}

const FeatureEditor: React.FC<FeatureEditorProps> = ({
  feature,
  featureType,
  onSave,
  onDelete,
  onCancel
}) => {
  const [title, setTitle] = useState(feature.title)
  const [description, setDescription] = useState(feature.description)
  const [icon, setIcon] = useState(feature.icon || '')

  const handleSave = () => {
    if (!title.trim() || !description.trim()) {
      alert('Please fill in all required fields')
      return
    }

    onSave({
      title: title.trim(),
      description: description.trim(),
      icon: icon.trim() || undefined
    })
  }

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete "${feature.title}"?`)) {
      onDelete()
    }
  }

  const commonIcons = [
    '🎓', '📚', '👨‍🏫', '🎨', '🔬', '⚽', '🎵', '🌟',
    '💡', '🏆', '❤️', '🌱', '🔒', '🤝', '🚀', '✨'
  ]

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-lg max-w-md w-full mx-4 max-h-[80vh] overflow-hidden flex flex-col shadow-2xl">
        <div className="flex justify-between items-center p-6 pb-4 border-b border-gray-200 flex-shrink-0">
          <h3 className="text-xl font-bold text-gray-900">
            Edit {featureType} Feature
          </h3>
          <button
            onClick={onCancel}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Title *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full p-3 border-0 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                placeholder="Enter feature title"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                className="w-full p-3 border-0 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                placeholder="Enter feature description"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Icon (optional)
              </label>
              <input
                type="text"
                value={icon}
                onChange={(e) => setIcon(e.target.value)}
                className="w-full p-3 border-0 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 mb-2"
                placeholder="Enter an emoji or icon"
              />
              
              {/* Quick icon selection */}
              <div>
                <p className="text-sm text-gray-600 mb-2">Quick select:</p>
                <div className="grid grid-cols-8 gap-2">
                  {commonIcons.map((iconOption) => (
                    <button
                      key={iconOption}
                      onClick={() => setIcon(iconOption)}
                      className={`p-2 text-xl border rounded hover:bg-gray-50 ${
                        icon === iconOption ? 'border-amber-500 bg-amber-50' : 'border-gray-200'
                      }`}
                      title={iconOption}
                    >
                      {iconOption}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Preview */}
            <div className="bg-gray-50 p-3 rounded-lg">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Preview
              </label>
              <div className="p-3 bg-white rounded border">
                <div className="flex items-start space-x-3">
                  {icon && (
                    <div className="text-2xl flex-shrink-0">
                      {icon}
                    </div>
                  )}
                  <div>
                    <h4 className="font-medium text-gray-900">
                      {title || 'Feature Title'}
                    </h4>
                    <p className="text-sm text-gray-600 mt-1">
                      {description || 'Feature description will appear here...'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex justify-between p-6 pt-4 border-t border-gray-200 flex-shrink-0">
          <button
            onClick={handleDelete}
            className="flex items-center px-4 py-2 text-red-600 border border-red-300 rounded-lg hover:bg-red-50"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Delete
          </button>

          <div className="flex space-x-3">
            <button
              onClick={onCancel}
              className="px-4 py-2 text-gray-600 border-0 rounded-lg focus:ring-2 focus:ring-amber-500 hover:bg-gray-50"
            >
              Cancel
            </button>
            
            <button
              onClick={handleSave}
              className="flex items-center px-6 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700"
            >
              <Save className="w-4 h-4 mr-2" />
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FeatureEditor
