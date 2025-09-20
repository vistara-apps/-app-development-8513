import React, { useState } from 'react'
import { Heart, Brain, Shield, BookOpen, ChevronRight, Building, User } from 'lucide-react'

const LandingPage = ({ onLogin }) => {
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [loginType, setLoginType] = useState('shelter')

  const handleLogin = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const userData = {
      name: formData.get('name'),
      email: formData.get('email'),
    }
    onLogin(loginType, userData)
    setShowLoginModal(false)
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-bg text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="animate-fade-in">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
                <Heart className="w-10 h-10 text-white" />
              </div>
            </div>
            <h1 className="text-5xl font-bold mb-4">PawMatch Pro</h1>
            <p className="text-xl mb-2 opacity-90">Revolutionizing Pet Adoption with AI</p>
            <p className="text-lg mb-8 opacity-80">Personalized Pet Matchmaking for Lifelong Homes</p>
            
            <div className="flex justify-center mb-12">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <Brain className="w-8 h-8 text-white" />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => {
                  setLoginType('shelter')
                  setShowLoginModal(true)
                }}
                className="bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-white/90 transition-colors flex items-center justify-center space-x-2"
              >
                <Building className="w-5 h-5" />
                <span>For Shelters</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  setLoginType('adopter')
                  setShowLoginModal(true)
                }}
                className="bg-accent text-white px-8 py-4 rounded-lg font-semibold hover:bg-accent/90 transition-colors flex items-center justify-center space-x-2"
              >
                <User className="w-5 h-5" />
                <span>Find Your Pet</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-semibold text-text mb-4">Core Features</h2>
            <p className="text-lg text-text/60">AI-driven solutions for successful pet adoptions</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Brain,
                title: "AI Pet-Adopter Matchmaking",
                description: "Advanced AI analyzes pet and adopter profiles for perfect compatibility matches."
              },
              {
                icon: Shield,
                title: "Adoption Workflow Automation",
                description: "Streamlined digital process from application to finalization."
              },
              {
                icon: Heart,
                title: "Predictive Risk Assessment",
                description: "AI identifies potential adoption challenges before they arise."
              },
              {
                icon: BookOpen,
                title: "Adopter Education Hub",
                description: "Comprehensive resources for successful pet integration."
              }
            ].map((feature, index) => (
              <div key={index} className="bg-bg p-6 rounded-lg shadow-card animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-text mb-2">{feature.title}</h3>
                <p className="text-text/60">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-surface rounded-xl shadow-modal max-w-md w-full p-6 animate-fade-in">
            <h3 className="text-xl font-semibold text-text mb-4">
              {loginType === 'shelter' ? 'Shelter Login' : 'Adopter Login'}
            </h3>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-1">
                  {loginType === 'shelter' ? 'Shelter Name' : 'Your Name'}
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full px-3 py-2 border border-primary/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder={loginType === 'shelter' ? 'Happy Paws Shelter' : 'John Doe'}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full px-3 py-2 border border-primary/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="email@example.com"
                />
              </div>
              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowLoginModal(false)}
                  className="flex-1 px-4 py-2 text-text/60 border border-primary/20 rounded-md hover:bg-bg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
                >
                  Continue
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default LandingPage