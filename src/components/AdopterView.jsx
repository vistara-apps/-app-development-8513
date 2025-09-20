import React, { useState } from 'react'
import { Search, Heart, Filter, MapPin } from 'lucide-react'
import PetCard from './PetCard'
import AdopterProfileForm from './AdopterProfileForm'
import MatchResultCard from './MatchResultCard'
import { mockPets, mockMatches } from '../data/mockData'
import { calculateMatchScore } from '../utils/matchingAlgorithm'

const AdopterView = ({ adopterData }) => {
  const [activeTab, setActiveTab] = useState('discover')
  const [showProfile, setShowProfile] = useState(false)
  const [adopterProfile, setAdopterProfile] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  // Generate matches based on adopter profile
  const getMatches = () => {
    if (!adopterProfile) return []
    
    return mockPets.map(pet => ({
      id: Date.now() + Math.random(),
      petId: pet.id,
      adopterId: adopterData.id || 1,
      pet,
      adopter: { ...adopterData, ...adopterProfile },
      matchScore: calculateMatchScore(pet, adopterProfile),
      riskAssessment: Math.random() > 0.8 ? 'high' : Math.random() > 0.5 ? 'medium' : 'low',
      status: 'available'
    })).sort((a, b) => b.matchScore - a.matchScore)
  }

  const matches = getMatches()
  const filteredPets = mockPets.filter(pet =>
    pet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pet.breed.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-text mb-2">
          Welcome, {adopterData.name}
        </h1>
        <p className="text-text/60">Find your perfect companion with AI-powered matching</p>
      </div>

      {/* Profile Setup Banner */}
      {!adopterProfile && (
        <div className="bg-accent/10 border border-accent/20 rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-text mb-1">Complete Your Profile</h3>
              <p className="text-text/60">Help us find the perfect pet match for you</p>
            </div>
            <button
              onClick={() => setShowProfile(true)}
              className="px-4 py-2 bg-accent text-white rounded-md hover:bg-accent/90 transition-colors"
            >
              Get Started
            </button>
          </div>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex space-x-1 mb-8 bg-bg p-1 rounded-lg">
        {[
          { id: 'discover', label: 'Discover Pets' },
          { id: 'matches', label: `AI Matches ${adopterProfile ? `(${matches.length})` : ''}` },
          { id: 'favorites', label: 'Favorites' },
          { id: 'applications', label: 'My Applications' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'bg-surface text-primary shadow-card'
                : 'text-text/60 hover:text-text'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'discover' && (
        <div className="space-y-6">
          {/* Search Header */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text/40" />
                <input
                  type="text"
                  placeholder="Search pets..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-primary/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
            </div>
            <div className="flex space-x-3">
              <button className="flex items-center space-x-2 px-4 py-2 text-text/60 border border-primary/20 rounded-md hover:bg-bg transition-colors">
                <Filter className="w-4 h-4" />
                <span>Filters</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 text-text/60 border border-primary/20 rounded-md hover:bg-bg transition-colors">
                <MapPin className="w-4 h-4" />
                <span>Near Me</span>
              </button>
            </div>
          </div>

          {/* Pets Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPets.map((pet) => (
              <PetCard key={pet.id} pet={pet} variant="default" showAdopterActions />
            ))}
          </div>
        </div>
      )}

      {activeTab === 'matches' && (
        <div className="space-y-6">
          {adopterProfile ? (
            <>
              <div className="bg-surface p-6 rounded-lg shadow-card">
                <h3 className="text-lg font-semibold text-text mb-4">Your AI-Generated Matches</h3>
                <p className="text-text/60 mb-6">Based on your lifestyle, preferences, and living situation</p>
                <div className="space-y-4">
                  {matches.slice(0, 5).map((match) => (
                    <MatchResultCard key={match.id} match={match} variant="withScore" />
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="bg-surface p-12 rounded-lg shadow-card text-center">
              <Heart className="w-16 h-16 text-text/20 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-text mb-2">Complete Your Profile First</h3>
              <p className="text-text/60 mb-6">We need to know more about you to find the perfect matches</p>
              <button
                onClick={() => setShowProfile(true)}
                className="px-6 py-3 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
              >
                Complete Profile
              </button>
            </div>
          )}
        </div>
      )}

      {activeTab === 'favorites' && (
        <div className="bg-surface p-12 rounded-lg shadow-card text-center">
          <Heart className="w-16 h-16 text-text/20 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-text mb-2">No Favorites Yet</h3>
          <p className="text-text/60">Start browsing pets and add them to your favorites</p>
        </div>
      )}

      {activeTab === 'applications' && (
        <div className="space-y-6">
          <div className="bg-surface p-6 rounded-lg shadow-card">
            <h3 className="text-lg font-semibold text-text mb-4">Your Applications</h3>
            <div className="space-y-4">
              {mockMatches.filter(m => m.status === 'pending').slice(0, 2).map((match) => (
                <MatchResultCard key={match.id} match={match} variant="pending" />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Profile Form Modal */}
      {showProfile && (
        <AdopterProfileForm
          onClose={() => setShowProfile(false)}
          onComplete={(profile) => {
            setAdopterProfile(profile)
            setShowProfile(false)
            setActiveTab('matches')
          }}
          variant="multiStep"
        />
      )}
    </div>
  )
}

export default AdopterView