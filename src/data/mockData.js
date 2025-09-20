export const mockPets = [
  {
    id: 1,
    shelterId: 1,
    name: "Luna",
    species: "dog",
    breed: "Golden Retriever Mix",
    age: "2 years",
    gender: "female",
    temperament: "Friendly, Energetic, Loyal",
    healthStatus: "healthy",
    behavioralNotes: "Luna is a sweet, energetic dog who loves to play fetch and go on long walks. She's great with children and other dogs. She's house-trained and knows basic commands.",
    photos: ["/api/placeholder/300/300"]
  },
  {
    id: 2,
    shelterId: 1,
    name: "Max",
    species: "cat",
    breed: "Domestic Shorthair",
    age: "4 years",
    gender: "male",
    temperament: "Independent, Calm, Affectionate",
    healthStatus: "healthy",
    behavioralNotes: "Max is a laid-back cat who enjoys quiet spaces and gentle petting. He's perfect for someone looking for a calm companion. He's litter-trained and good with other cats.",
    photos: ["/api/placeholder/300/300"]
  },
  {
    id: 3,
    shelterId: 1,
    name: "Bella",
    species: "dog",
    breed: "Border Collie",
    age: "1.5 years",
    gender: "female",
    temperament: "Intelligent, Active, Loyal",
    healthStatus: "healthy",
    behavioralNotes: "Bella is a highly intelligent and active dog who needs lots of mental and physical stimulation. She would be perfect for an active family or individual who enjoys outdoor activities.",
    photos: ["/api/placeholder/300/300"]
  },
  {
    id: 4,
    shelterId: 1,
    name: "Charlie",
    species: "dog",
    breed: "Beagle Mix",
    age: "5 years",
    gender: "male",
    temperament: "Gentle, Patient, Friendly",
    healthStatus: "needs_attention",
    behavioralNotes: "Charlie is a gentle soul who gets along with everyone. He has some minor health issues that are being managed with medication, but he's otherwise happy and healthy.",
    photos: ["/api/placeholder/300/300"]
  },
  {
    id: 5,
    shelterId: 1,
    name: "Whiskers",
    species: "cat",
    breed: "Maine Coon Mix",
    age: "3 years",
    gender: "male",
    temperament: "Playful, Social, Curious",
    healthStatus: "healthy",
    behavioralNotes: "Whiskers is a large, fluffy cat with a playful personality. He loves interactive toys and would do well in a home with other cats or as an only cat with lots of attention.",
    photos: ["/api/placeholder/300/300"]
  },
  {
    id: 6,
    shelterId: 1,
    name: "Ruby",
    species: "dog",
    breed: "Labrador Retriever",
    age: "6 years",
    gender: "female",
    temperament: "Calm, Loving, Patient",
    healthStatus: "healthy",
    behavioralNotes: "Ruby is a senior dog with a heart of gold. She's calm, well-trained, and perfect for someone looking for a gentle companion. She loves short walks and lots of cuddles.",
    photos: ["/api/placeholder/300/300"]
  }
]

export const mockAdopters = [
  {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah@example.com",
    householdSize: "2",
    hasChildren: "no",
    housingType: "house",
    hasYard: "yes",
    experienceLevel: "experienced",
    preferredSpecies: "dog",
    activityLevel: "high"
  },
  {
    id: 2,
    name: "Mike Chen",
    email: "mike@example.com",
    householdSize: "1",
    hasChildren: "no",
    housingType: "apartment",
    hasYard: "no",
    experienceLevel: "some",
    preferredSpecies: "cat",
    activityLevel: "moderate"
  }
]

export const mockMatches = [
  {
    id: 1,
    petId: 1,
    adopterId: 1,
    pet: mockPets[0],
    adopter: mockAdopters[0],
    matchScore: 94,
    riskAssessment: "low",
    status: "pending"
  },
  {
    id: 2,
    petId: 3,
    adopterId: 1,
    pet: mockPets[2],
    adopter: mockAdopters[0],
    matchScore: 91,
    riskAssessment: "low",
    status: "approved"
  },
  {
    id: 3,
    petId: 2,
    adopterId: 2,
    pet: mockPets[1],
    adopter: mockAdopters[1],
    matchScore: 88,
    riskAssessment: "medium",
    status: "pending"
  },
  {
    id: 4,
    petId: 4,
    adopterId: 1,
    pet: mockPets[3],
    adopter: mockAdopters[0],
    matchScore: 76,
    riskAssessment: "high",
    status: "pending"
  }
]