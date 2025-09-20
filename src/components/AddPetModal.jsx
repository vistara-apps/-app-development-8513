import React, { useState } from 'react'
import { Upload, X } from 'lucide-react'

const AddPetModal = ({ onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    name: '',
    species: 'dog',
    breed: '',
    age: '',
    gender: 'male',
    temperament: '',
    healthStatus: 'healthy',
    behavioralNotes: '',
  })

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onAdd(formData)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-xl shadow-modal max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-primary/10">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-text">Add New Pet</h2>
            <button
              onClick={onClose}
              className="w-8 h-8 bg-bg rounded-full flex items-center justify-center hover:bg-primary/10 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Photo Upload */}
          <div>
            <label className="block text-sm font-medium text-text mb-2">Pet Photo</label>
            <div className="border-2 border-dashed border-primary/20 rounded-lg p-6 text-center hover:border-primary/40 transition-colors">
              <Upload className="w-8 h-8 text-text/40 mx-auto mb-2" />
              <p className="text-text/60 text-sm">Click to upload or drag and drop</p>
              <p className="text-text/40 text-xs">JPG, PNG up to 10MB</p>
            </div>
          </div>

          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text mb-1">Pet Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => updateFormData('name', e.target.value)}
                className="w-full px-3 py-2 border border-primary/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="e.g., Buddy"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-1">Species</label>
              <select
                value={formData.species}
                onChange={(e) => updateFormData('species', e.target.value)}
                className="w-full px-3 py-2 border border-primary/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="dog">Dog</option>
                <option value="cat">Cat</option>
                <option value="rabbit">Rabbit</option>
                <option value="bird">Bird</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-1">Breed</label>
              <input
                type="text"
                value={formData.breed}
                onChange={(e) => updateFormData('breed', e.target.value)}
                className="w-full px-3 py-2 border border-primary/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="e.g., Golden Retriever"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-1">Age</label>
              <input
                type="text"
                value={formData.age}
                onChange={(e) => updateFormData('age', e.target.value)}
                className="w-full px-3 py-2 border border-primary/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="e.g., 2 years"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-1">Gender</label>
              <select
                value={formData.gender}
                onChange={(e) => updateFormData('gender', e.target.value)}
                className="w-full px-3 py-2 border border-primary/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-1">Health Status</label>
              <select
                value={formData.healthStatus}
                onChange={(e) => updateFormData('healthStatus', e.target.value)}
                className="w-full px-3 py-2 border border-primary/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="healthy">Healthy</option>
                <option value="needs_attention">Needs Attention</option>
                <option value="special_needs">Special Needs</option>
              </select>
            </div>
          </div>

          {/* Temperament */}
          <div>
            <label className="block text-sm font-medium text-text mb-1">Temperament</label>
            <input
              type="text"
              value={formData.temperament}
              onChange={(e) => updateFormData('temperament', e.target.value)}
              className="w-full px-3 py-2 border border-primary/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
              placeholder="e.g., Friendly, Energetic, Calm"
            />
          </div>

          {/* Behavioral Notes */}
          <div>
            <label className="block text-sm font-medium text-text mb-1">Behavioral Notes</label>
            <textarea
              value={formData.behavioralNotes}
              onChange={(e) => updateFormData('behavioralNotes', e.target.value)}
              className="w-full px-3 py-2 border border-primary/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
              rows="4"
              placeholder="Describe the pet's personality, habits, special needs, or any other important information..."
            />
          </div>

          {/* Submit Buttons */}
          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 text-text/60 border border-primary/20 rounded-md hover:bg-bg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
            >
              Add Pet
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddPetModal