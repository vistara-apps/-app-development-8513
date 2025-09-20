import React, { useState } from 'react'
import { Plus, Search, Filter, Users, Heart, AlertTriangle, TrendingUp } from 'lucide-react'
import PetCard from './PetCard'
import AddPetModal from './AddPetModal'
import MatchResultCard from './MatchResultCard'
import { mockPets, mockAdopters, mockMatches } from '../data/mockData'

const ShelterDashboard = ({ shelterData }) => {
  const [activeTab, setActiveTab] = useState('overview')
  const [showAddPet, setShowAddPet] = useState(false)
  const [pets, setPets] = useState(mockPets)
  const [searchTerm, setSearchTerm] = useState('')

  const stats = {
    totalPets: pets.length,
    adoptionsPending: mockMatches.filter(m => m.status === 'pending').length,
    successfulMatches: mockMatches.filter(m => m.status === 'approved').length,
    highRiskCases: mockMatches.filter(m => m.riskAssessment === 'high').length,
  }

  const filteredPets = pets.filter(pet =>
    pet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pet.breed.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const addPet = (petData) => {
    const newPet = {
      id: Date.now(),
      shelterId: shelterData.id || 1,
      ...petData,
      photos: ['/api/placeholder/300/300'], // Mock photo
    }
    setPets([...pets, newPet])
    setShowAddPet(false)
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Dashboard Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-text mb-2">
          Welcome back, {shelterData.name}
        </h1>
        <p className="text-text/60">Manage your pets and track adoption progress</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Total Pets', value: stats.totalPets, icon: Heart, color: 'bg-primary' },
          { label: 'Pending Adoptions', value: stats.adoptionsPending, icon: Users, color: 'bg-accent' },
          { label: 'Successful Matches', value: stats.successfulMatches, icon: TrendingUp, color: 'bg-green-500' },
          { label: 'High Risk Cases', value: stats.highRiskCases, icon: AlertTriangle, color: 'bg-red-500' },
        ].map((stat, index) => (
          <div key={index} className="bg-surface p-6 rounded-lg shadow-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text/60 text-sm">{stat.label}</p>
                <p className="text-2xl font-semibold text-text">{stat.value}</p>
              </div>
              <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Tabs */}
      <div className="flex space-x-1 mb-8 bg-bg p-1 rounded-lg">
        {[
          { id: 'overview', label: 'Overview' },
          { id: 'pets', label: 'My Pets' },
          { id: 'applicants', label: 'Applicants' },
          { id: 'analytics', label: 'Analytics' },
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
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="bg-surface p-6 rounded-lg shadow-card">
            <h3 className="text-lg font-semibold text-text mb-4">Recent Matches</h3>
            <div className="space-y-4">
              {mockMatches.slice(0, 3).map((match) => (
                <MatchResultCard key={match.id} match={match} variant="withScore" />
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'pets' && (
        <div className="space-y-6">
          {/* Pets Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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
                <span>Filter</span>
              </button>
              <button
                onClick={() => setShowAddPet(true)}
                className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Add Pet</span>
              </button>
            </div>
          </div>

          {/* Pets Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPets.map((pet) => (
              <PetCard key={pet.id} pet={pet} variant="default" />
            ))}
          </div>
        </div>
      )}

      {activeTab === 'applicants' && (
        <div className="space-y-6">
          <div className="bg-surface p-6 rounded-lg shadow-card">
            <h3 className="text-lg font-semibold text-text mb-4">Pending Applications</h3>
            <div className="space-y-4">
              {mockMatches.filter(m => m.status === 'pending').map((match) => (
                <MatchResultCard key={match.id} match={match} variant="pending" />
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'analytics' && (
        <div className="space-y-6">
          <div className="bg-surface p-6 rounded-lg shadow-card">
            <h3 className="text-lg font-semibold text-text mb-4">Adoption Analytics</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 bg-bg rounded-lg">
                <h4 className="font-medium text-text mb-2">Match Success Rate</h4>
                <div className="flex items-center space-x-2">
                  <div className="flex-1 bg-primary/20 rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: '87%' }}></div>
                  </div>
                  <span className="text-sm font-medium text-text">87%</span>
                </div>
              </div>
              <div className="p-4 bg-bg rounded-lg">
                <h4 className="font-medium text-text mb-2">Average Days to Adoption</h4>
                <p className="text-2xl font-semibold text-primary">12.5</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Pet Modal */}
      {showAddPet && (
        <AddPetModal onClose={() => setShowAddPet(false)} onAdd={addPet} />
      )}
    </div>
  )
}

export default ShelterDashboard