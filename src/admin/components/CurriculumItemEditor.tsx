import React, { useState } from 'react'
import { Save, X, Trash2 } from 'lucide-react'

interface CurriculumItemEditorProps {
  item: {
    name: string
    description: string
    icon?: string
    color?: string
  }
  itemType: 'subject' | 'program'
  grade: string
  onSave: (updatedItem: { name: string; description: string; icon?: string; color?: string }) => void
  onDelete: () => void
  onCancel: () => void
}

const CurriculumItemEditor: React.FC<CurriculumItemEditorProps> = ({
  item,
  itemType,
  grade,
  onSave,
  onDelete,
  onCancel
}) => {
  const [name, setName] = useState(item.name)
  const [description, setDescription] = useState(item.description)
  const [icon, setIcon] = useState(item.icon || '')
  const [color, setColor] = useState(item.color || '#3B82F6')

  const handleSave = () => {
    if (!name.trim() || !description.trim()) {
      alert('Please fill in all required fields')
      return
    }

    onSave({
      name: name.trim(),
      description: description.trim(),
      icon: icon.trim() || undefined,
      color: color || undefined
    })
  }

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete "${item.name}"?`)) {
      onDelete()
    }
  }

  const predefinedColors = [
    '#3B82F6', // Blue
    '#10B981', // Green
    '#F59E0B', // Amber
    '#EF4444', // Red
    '#8B5CF6', // Purple
    '#06B6D4', // Cyan
    '#F97316', // Orange
    '#84CC16', // Lime
  ]

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-lg max-w-md w-full mx-4 max-h-[80vh] overflow-hidden flex flex-col shadow-2xl">
        <div className="flex justify-between items-center p-6 pb-4 border-b border-gray-200 flex-shrink-0">
          <h3 className="text-xl font-bold text-gray-900">
            Edit {itemType} - {grade}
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
                Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-3 border-0 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                placeholder={`Enter ${itemType} name`}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                className="w-full p-3 border-0 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                placeholder={`Enter ${itemType} description`}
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
                className="w-full p-3 border-0 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                placeholder="e.g., 📚, 🎨, ⚽"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Color
              </label>
              <div className="flex items-center space-x-2 mb-2">
                <input
                  type="color"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="w-12 h-10 border-0 rounded cursor-pointer focus:ring-2 focus:ring-amber-500"
                />
                <input
                  type="text"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="flex-1 p-2 border-0 rounded text-sm focus:ring-2 focus:ring-amber-500"
                  placeholder="#3B82F6"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {predefinedColors.map((presetColor) => (
                  <button
                    key={presetColor}
                    onClick={() => setColor(presetColor)}
                    className={`w-8 h-8 rounded border-2 ${
                      color === presetColor ? 'border-gray-600' : 'border-gray-300'
                    }`}
                    style={{ backgroundColor: presetColor }}
                    title={presetColor}
                  />
                ))}
              </div>
            </div>

            {/* Preview */}
            <div className="bg-gray-50 p-3 rounded-lg">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Preview
              </label>
              <div 
                className="p-3 rounded-lg text-white font-medium"
                style={{ backgroundColor: color }}
              >
                {icon && <span className="mr-2">{icon}</span>}
                {name || `Sample ${itemType}`}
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

export default CurriculumItemEditor
