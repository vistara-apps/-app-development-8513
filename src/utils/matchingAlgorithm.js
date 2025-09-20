// AI-powered matching algorithm simulation
export const calculateMatchScore = (pet, adopterProfile) => {
  let score = 0
  let maxScore = 0

  // Species compatibility (20 points)
  maxScore += 20
  if (!adopterProfile.preferredSpecies || adopterProfile.preferredSpecies === pet.species) {
    score += 20
  } else {
    score += 0
  }

  // Activity level compatibility (25 points)
  maxScore += 25
  const petActivityLevel = getPetActivityLevel(pet)
  const activityMatch = getActivityLevelMatch(petActivityLevel, adopterProfile.activityLevel)
  score += Math.round(25 * activityMatch)

  // Living situation compatibility (20 points)
  maxScore += 20
  const livingMatch = getLivingSiturationMatch(pet, adopterProfile)
  score += Math.round(20 * livingMatch)

  // Experience level compatibility (15 points)
  maxScore += 15
  const experienceMatch = getExperienceMatch(pet, adopterProfile.experienceLevel)
  score += Math.round(15 * experienceMatch)

  // Family situation compatibility (10 points)
  maxScore += 10
  const familyMatch = getFamilyMatch(pet, adopterProfile)
  score += Math.round(10 * familyMatch)

  // Special needs compatibility (10 points)
  maxScore += 10
  const specialNeedsMatch = getSpecialNeedsMatch(pet, adopterProfile)
  score += Math.round(10 * specialNeedsMatch)

  // Calculate percentage
  const percentage = Math.round((score / maxScore) * 100)
  
  // Add some randomness to simulate AI uncertainty
  const randomFactor = Math.random() * 6 - 3 // -3 to +3
  return Math.min(100, Math.max(0, percentage + randomFactor))
}

const getPetActivityLevel = (pet) => {
  const breed = pet.breed.toLowerCase()
  const temperament = pet.temperament.toLowerCase()
  
  // High energy breeds and temperaments
  if (breed.includes('border collie') || breed.includes('retriever') || 
      temperament.includes('energetic') || temperament.includes('active')) {
    return 'high'
  }
  
  // Low energy indicators
  if (pet.age.includes('senior') || pet.age.includes('6') || pet.age.includes('7') ||
      temperament.includes('calm') || temperament.includes('laid-back')) {
    return 'low'
  }
  
  return 'moderate'
}

const getActivityLevelMatch = (petLevel, adopterLevel) => {
  const levels = { low: 1, moderate: 2, high: 3 }
  const petScore = levels[petLevel] || 2
  const adopterScore = levels[adopterLevel] || 2
  
  const difference = Math.abs(petScore - adopterScore)
  return difference === 0 ? 1.0 : difference === 1 ? 0.7 : 0.3
}

const getLivingSiturationMatch = (pet, adopter) => {
  let match = 1.0
  
  // Large dogs need yards
  if (pet.species === 'dog' && pet.breed.toLowerCase().includes('retriever') && 
      adopter.hasYard === 'no') {
    match *= 0.6
  }
  
  // Cats are fine in apartments
  if (pet.species === 'cat' && adopter.housingType === 'apartment') {
    match *= 1.0
  }
  
  return match
}

const getExperienceMatch = (pet, experienceLevel) => {
  // High-maintenance pets need experienced owners
  if (pet.healthStatus === 'special_needs' || pet.temperament.toLowerCase().includes('intelligent')) {
    return experienceLevel === 'experienced' ? 1.0 : 
           experienceLevel === 'some' ? 0.7 : 0.4
  }
  
  // Easy pets are good for first-time owners
  if (pet.temperament.toLowerCase().includes('calm') || pet.temperament.toLowerCase().includes('gentle')) {
    return experienceLevel === 'first-time' ? 1.0 : 0.9
  }
  
  return 0.8
}

const getFamilyMatch = (pet, adopter) => {
  // Pets good with children
  if (adopter.hasChildren === 'yes') {
    const petFriendly = pet.temperament.toLowerCase().includes('friendly') || 
                       pet.temperament.toLowerCase().includes('gentle')
    return petFriendly ? 1.0 : 0.5
  }
  
  return 1.0
}

const getSpecialNeedsMatch = (pet, adopter) => {
  // Special needs pets need experienced and dedicated owners
  if (pet.healthStatus === 'special_needs' || pet.healthStatus === 'needs_attention') {
    return adopter.experienceLevel === 'experienced' && adopter.workSchedule !== 'full-time' ? 1.0 : 0.6
  }
  
  return 1.0
}

// Risk assessment algorithm
export const calculateRiskAssessment = (pet, adopterProfile) => {
  const factors = []
  
  // First-time owner with high-maintenance pet
  if (adopterProfile.experienceLevel === 'first-time' && 
      (pet.healthStatus === 'special_needs' || pet.temperament.toLowerCase().includes('intelligent'))) {
    factors.push('inexperienced_with_complex_pet')
  }
  
  // Active pet with sedentary lifestyle
  const petActivity = getPetActivityLevel(pet)
  if (petActivity === 'high' && adopterProfile.activityLevel === 'low') {
    factors.push('activity_mismatch')
  }
  
  // Full-time work with needy pet
  if (adopterProfile.workSchedule === 'full-time' && pet.temperament.toLowerCase().includes('social')) {
    factors.push('time_commitment_concern')
  }
  
  // Housing mismatch
  if (pet.species === 'dog' && pet.breed.toLowerCase().includes('large') && 
      adopterProfile.housingType === 'apartment' && adopterProfile.hasYard === 'no') {
    factors.push('space_concern')
  }
  
  if (factors.length >= 2) return 'high'
  if (factors.length === 1) return 'medium'
  return 'low'
}