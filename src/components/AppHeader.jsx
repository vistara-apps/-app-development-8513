import React from 'react'
import { Heart, User, LogOut, Home } from 'lucide-react'

const AppHeader = ({ currentUser, onLogout, onNavigate }) => {
  return (
    <header className="bg-surface shadow-card border-b border-primary/10">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div 
            className="flex items-center space-x-3 cursor-pointer" 
            onClick={() => onNavigate('landing')}
          >
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-text">PawMatch Pro</h1>
              <p className="text-sm text-text/60">AI-Powered Pet Adoption</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {currentUser ? (
              <>
                <div className="flex items-center space-x-2">
                  <User className="w-5 h-5 text-text/60" />
                  <span className="text-sm font-medium text-text">
                    {currentUser.name} ({currentUser.type})
                  </span>
                </div>
                <button
                  onClick={onLogout}
                  className="flex items-center space-x-1 px-3 py-2 text-sm text-text/60 hover:text-text transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <div className="flex items-center space-x-2">
                <Home className="w-5 h-5 text-text/60" />
                <span className="text-sm text-text/60">Welcome</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default AppHeader