import React, { useState } from 'react'
import { X, Plus } from 'lucide-react'

interface AddCurriculumItemProps {
  itemType: 'subject' | 'program'
  grade: string
  onSave: (newItem: { name: string; description: string; icon?: string; color?: string }) => void
  onCancel: () => void
}

const AddCurriculumItem: React.FC<AddCurriculumItemProps> = ({
  itemType,
  grade,
  onSave,
  onCancel
}) => {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [icon, setIcon] = useState('')
  const [color, setColor] = useState('#3B82F6')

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

    // Reset form
    setName('')
    setDescription('')
    setIcon('')
    setColor('#3B82F6')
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

  const commonSubjects = [
    { name: 'Mathematics', icon: '🔢', color: '#3B82F6' },
    { name: 'English', icon: '📚', color: '#10B981' },
    { name: 'Science', icon: '🔬', color: '#8B5CF6' },
    { name: 'Art', icon: '🎨', color: '#F59E0B' },
    { name: 'Physical Education', icon: '⚽', color: '#EF4444' },
    { name: 'Music', icon: '🎵', color: '#06B6D4' },
  ]

  const commonPrograms = [
    { name: 'Creative Play', icon: '🎨', color: '#F59E0B' },
    { name: 'Story Time', icon: '📖', color: '#10B981' },
    { name: 'Music & Movement', icon: '🎵', color: '#06B6D4' },
    { name: 'Outdoor Exploration', icon: '🌳', color: '#84CC16' },
    { name: 'Sensory Play', icon: '👶', color: '#8B5CF6' },
    { name: 'Building & Construction', icon: '🧱', color: '#EF4444' },
  ]

  const suggestions = itemType === 'subject' ? commonSubjects : commonPrograms

  const applySuggestion = (suggestion: { name: string; icon: string; color: string }) => {
    setName(suggestion.name)
    setIcon(suggestion.icon)
    setColor(suggestion.color)
    setDescription(`${suggestion.name} activities and learning for ${grade}`)
  }

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-lg max-w-lg w-full mx-4 max-h-[80vh] overflow-hidden flex flex-col shadow-2xl">
        <div className="flex justify-between items-center p-6 pb-4 border-b border-gray-200 flex-shrink-0">
          <h3 className="text-xl font-bold text-gray-900">
            Add New {itemType} - {grade}
          </h3>
          <button
            onClick={onCancel}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {/* Quick suggestions */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Quick Add (Click to use)
            </label>
            <div className="grid grid-cols-2 gap-2">
              {suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => applySuggestion(suggestion)}
                  className="flex items-center p-2 text-left border border-gray-200 rounded-lg hover:bg-gray-50 text-sm"
                >
                  <span className="mr-2">{suggestion.icon}</span>
                  <span>{suggestion.name}</span>
                </button>
              ))}
            </div>
          </div>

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
            {(name || icon) && (
              <div className="bg-gray-50 p-3 rounded-lg">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preview
                </label>
                <div 
                  className="p-3 rounded-lg text-white font-medium"
                  style={{ backgroundColor: color }}
                >
                  {icon && <span className="mr-2">{icon}</span>}
                  {name || `New ${itemType}`}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex justify-end space-x-3 p-6 pt-4 border-t border-gray-200 flex-shrink-0">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-gray-600 border-0 rounded-lg focus:ring-2 focus:ring-amber-500 hover:bg-gray-50"
          >
            Cancel
          </button>
          
          <button
            onClick={handleSave}
            disabled={!name.trim() || !description.trim()}
            className={`flex items-center px-6 py-2 rounded-lg ${
              name.trim() && description.trim()
                ? 'bg-amber-600 text-white hover:bg-amber-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            <Plus className="w-4 h-4 mr-2" />
            Add {itemType}
          </button>
        </div>
      </div>
    </div>
  )
}

export default AddCurriculumItem
