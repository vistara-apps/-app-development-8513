import React, { useState } from 'react'
import AppHeader from './components/AppHeader'
import ShelterDashboard from './components/ShelterDashboard'
import AdopterView from './components/AdopterView'
import LandingPage from './components/LandingPage'

function App() {
  const [currentView, setCurrentView] = useState('landing')
  const [currentUser, setCurrentUser] = useState(null)

  const handleLogin = (userType, userData) => {
    setCurrentUser({ type: userType, ...userData })
    setCurrentView(userType === 'shelter' ? 'shelter' : 'adopter')
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setCurrentView('landing')
  }

  return (
    <div className="min-h-screen bg-bg">
      <AppHeader 
        currentUser={currentUser} 
        onLogout={handleLogout}
        onNavigate={setCurrentView}
      />
      
      {currentView === 'landing' && (
        <LandingPage onLogin={handleLogin} />
      )}
      
      {currentView === 'shelter' && currentUser?.type === 'shelter' && (
        <ShelterDashboard shelterData={currentUser} />
      )}
      
      {currentView === 'adopter' && currentUser?.type === 'adopter' && (
        <AdopterView adopterData={currentUser} />
      )}
    </div>
  )
}

export default App