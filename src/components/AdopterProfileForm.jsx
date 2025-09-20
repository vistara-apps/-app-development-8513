import React, { useState } from 'react'
import { ChevronLeft, ChevronRight, User, Home, Heart, CheckCircle } from 'lucide-react'

const AdopterProfileForm = ({ onClose, onComplete, variant = 'multiStep' }) => {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    // Personal Info
    householdSize: '',
    hasChildren: '',
    ageOfChildren: '',
    
    // Living Situation
    housingType: '',
    ownsRents: '',
    hasYard: '',
    yardSize: '',
    
    // Pet Preferences
    preferredSpecies: '',
    preferredSize: '',
    preferredAge: '',
    activityLevel: '',
    
    // Experience & Lifestyle
    experienceLevel: '',
    workSchedule: '',
    travelFrequency: '',
    hasOtherPets: '',
    
    // Special Requirements
    allergies: '',
    specialNeeds: '',
    training: ''
  })

  const totalSteps = 4

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = () => {
    onComplete(formData)
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <User className="w-12 h-12 text-primary mx-auto mb-3" />
              <h3 className="text-xl font-semibold text-text">About Your Household</h3>
              <p className="text-text/60">Tell us about your living situation</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">Household Size</label>
                <select
                  value={formData.householdSize}
                  onChange={(e) => updateFormData('householdSize', e.target.value)}
                  className="w-full px-3 py-2 border border-primary/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option value="">Select...</option>
                  <option value="1">Just me</option>
                  <option value="2">2 people</option>
                  <option value="3-4">3-4 people</option>
                  <option value="5+">5+ people</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Do you have children?</label>
                <div className="flex space-x-4">
                  {['Yes', 'No'].map((option) => (
                    <label key={option} className="flex items-center">
                      <input
                        type="radio"
                        name="hasChildren"
                        value={option.toLowerCase()}
                        checked={formData.hasChildren === option.toLowerCase()}
                        onChange={(e) => updateFormData('hasChildren', e.target.value)}
                        className="mr-2"
                      />
                      {option}
                    </label>
                  ))}
                </div>
              </div>

              {formData.hasChildren === 'yes' && (
                <div>
                  <label className="block text-sm font-medium text-text mb-2">Ages of Children</label>
                  <select
                    value={formData.ageOfChildren}
                    onChange={(e) => updateFormData('ageOfChildren', e.target.value)}
                    className="w-full px-3 py-2 border border-primary/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                  >
                    <option value="">Select...</option>
                    <option value="0-5">0-5 years</option>
                    <option value="6-12">6-12 years</option>
                    <option value="13+">13+ years</option>
                    <option value="mixed">Mixed ages</option>
                  </select>
                </div>
              )}
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <Home className="w-12 h-12 text-primary mx-auto mb-3" />
              <h3 className="text-xl font-semibold text-text">Your Living Space</h3>
              <p className="text-text/60">Details about your home environment</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">Housing Type</label>
                <select
                  value={formData.housingType}
                  onChange={(e) => updateFormData('housingType', e.target.value)}
                  className="w-full px-3 py-2 border border-primary/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option value="">Select...</option>
                  <option value="apartment">Apartment</option>
                  <option value="house">House</option>
                  <option value="condo">Condo</option>
                  <option value="townhouse">Townhouse</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Do you own or rent?</label>
                <div className="flex space-x-4">
                  {['Own', 'Rent'].map((option) => (
                    <label key={option} className="flex items-center">
                      <input
                        type="radio"
                        name="ownsRents"
                        value={option.toLowerCase()}
                        checked={formData.ownsRents === option.toLowerCase()}
                        onChange={(e) => updateFormData('ownsRents', e.target.value)}
                        className="mr-2"
                      />
                      {option}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Do you have a yard?</label>
                <div className="flex space-x-4">
                  {['Yes', 'No'].map((option) => (
                    <label key={option} className="flex items-center">
                      <input
                        type="radio"
                        name="hasYard"
                        value={option.toLowerCase()}
                        checked={formData.hasYard === option.toLowerCase()}
                        onChange={(e) => updateFormData('hasYard', e.target.value)}
                        className="mr-2"
                      />
                      {option}
                    </label>
                  ))}
                </div>
              </div>

              {formData.hasYard === 'yes' && (
                <div>
                  <label className="block text-sm font-medium text-text mb-2">Yard Size</label>
                  <select
                    value={formData.yardSize}
                    onChange={(e) => updateFormData('yardSize', e.target.value)}
                    className="w-full px-3 py-2 border border-primary/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                  >
                    <option value="">Select...</option>
                    <option value="small">Small</option>
                    <option value="medium">Medium</option>
                    <option value="large">Large</option>
                  </select>
                </div>
              )}
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <Heart className="w-12 h-12 text-primary mx-auto mb-3" />
              <h3 className="text-xl font-semibold text-text">Pet Preferences</h3>
              <p className="text-text/60">What kind of companion are you looking for?</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">Preferred Species</label>
                <select
                  value={formData.preferredSpecies}
                  onChange={(e) => updateFormData('preferredSpecies', e.target.value)}
                  className="w-full px-3 py-2 border border-primary/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option value="">No preference</option>
                  <option value="dog">Dog</option>
                  <option value="cat">Cat</option>
                  <option value="rabbit">Rabbit</option>
                  <option value="bird">Bird</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Preferred Size</label>
                <select
                  value={formData.preferredSize}
                  onChange={(e) => updateFormData('preferredSize', e.target.value)}
                  className="w-full px-3 py-2 border border-primary/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option value="">No preference</option>
                  <option value="small">Small (under 25 lbs)</option>
                  <option value="medium">Medium (25-60 lbs)</option>
                  <option value="large">Large (60+ lbs)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Preferred Age</label>
                <select
                  value={formData.preferredAge}
                  onChange={(e) => updateFormData('preferredAge', e.target.value)}
                  className="w-full px-3 py-2 border border-primary/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option value="">No preference</option>
                  <option value="puppy/kitten">Puppy/Kitten (under 1 year)</option>
                  <option value="young">Young (1-3 years)</option>
                  <option value="adult">Adult (3-7 years)</option>
                  <option value="senior">Senior (7+ years)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Activity Level</label>
                <select
                  value={formData.activityLevel}
                  onChange={(e) => updateFormData('activityLevel', e.target.value)}
                  className="w-full px-3 py-2 border border-primary/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option value="">Select...</option>
                  <option value="low">Low - Prefers calm activities</option>
                  <option value="moderate">Moderate - Daily walks and play</option>
                  <option value="high">High - Lots of exercise and activity</option>
                </select>
              </div>
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <CheckCircle className="w-12 h-12 text-primary mx-auto mb-3" />
              <h3 className="text-xl font-semibold text-text">Experience & Lifestyle</h3>
              <p className="text-text/60">Help us understand your pet experience</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">Pet Experience Level</label>
                <select
                  value={formData.experienceLevel}
                  onChange={(e) => updateFormData('experienceLevel', e.target.value)}
                  className="w-full px-3 py-2 border border-primary/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option value="">Select...</option>
                  <option value="first-time">First-time pet owner</option>
                  <option value="some">Some experience</option>
                  <option value="experienced">Very experienced</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Work Schedule</label>
                <select
                  value={formData.workSchedule}
                  onChange={(e) => updateFormData('workSchedule', e.target.value)}
                  className="w-full px-3 py-2 border border-primary/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option value="">Select...</option>
                  <option value="work-from-home">Work from home</option>
                  <option value="part-time">Part-time (under 6 hours)</option>
                  <option value="full-time">Full-time (8+ hours)</option>
                  <option value="retired">Retired</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Do you have other pets?</label>
                <div className="flex space-x-4">
                  {['Yes', 'No'].map((option) => (
                    <label key={option} className="flex items-center">
                      <input
                        type="radio"
                        name="hasOtherPets"
                        value={option.toLowerCase()}
                        checked={formData.hasOtherPets === option.toLowerCase()}
                        onChange={(e) => updateFormData('hasOtherPets', e.target.value)}
                        className="mr-2"
                      />
                      {option}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">Any special requirements or preferences?</label>
                <textarea
                  value={formData.specialNeeds}
                  onChange={(e) => updateFormData('specialNeeds', e.target.value)}
                  className="w-full px-3 py-2 border border-primary/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                  rows="3"
                  placeholder="e.g., hypoallergenic, good with children, quiet apartment..."
                />
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-xl shadow-modal max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b border-primary/10">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-text">Complete Your Profile</h2>
              <p className="text-text/60">Step {currentStep} of {totalSteps}</p>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 bg-bg rounded-full flex items-center justify-center hover:bg-primary/10 transition-colors"
            >
              ×
            </button>
          </div>

          {/* Progress Bar */}
          <div className="mt-4 w-full bg-bg rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {renderStep()}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-primary/10 flex justify-between">
          <button
            onClick={prevStep}
            disabled={currentStep === 1}
            className="flex items-center space-x-2 px-4 py-2 text-text/60 border border-primary/20 rounded-md hover:bg-bg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          {currentStep === totalSteps ? (
            <button
              onClick={handleSubmit}
              className="flex items-center space-x-2 px-6 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
            >
              <CheckCircle className="w-4 h-4" />
              <span>Complete Profile</span>
            </button>
          ) : (
            <button
              onClick={nextStep}
              className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default AdopterProfileForm