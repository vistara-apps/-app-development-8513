import React, { useState } from 'react'
import { Heart, MapPin, Calendar, Info } from 'lucide-react'
import clsx from 'clsx'

const PetCard = ({ pet, variant = 'default', showAdopterActions = false }) => {
  const [isFavorited, setIsFavorited] = useState(false)
  const [showDetails, setShowDetails] = useState(false)

  const isCompact = variant === 'compact'

  return (
    <>
      <div className={clsx(
        'bg-surface rounded-lg shadow-card overflow-hidden hover:shadow-modal transition-all duration-300 group',
        isCompact ? 'max-w-sm' : 'w-full'
      )}>
        {/* Pet Image */}
        <div className="relative aspect-square overflow-hidden">
          <img
            src={pet.photos?.[0] || '/api/placeholder/300/300'}
            alt={pet.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {showAdopterActions && (
            <button
              onClick={() => setIsFavorited(!isFavorited)}
              className={clsx(
                'absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-colors',
                isFavorited ? 'bg-red-500 text-white' : 'bg-white/80 text-text/60 hover:bg-white'
              )}
            >
              <Heart className={clsx('w-4 h-4', isFavorited && 'fill-current')} />
            </button>
          )}
          <div className="absolute bottom-3 left-3 bg-black/70 text-white px-2 py-1 rounded text-xs font-medium">
            {pet.species} • {pet.age}
          </div>
        </div>

        {/* Pet Info */}
        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-lg font-semibold text-text">{pet.name}</h3>
            <span className={clsx(
              'px-2 py-1 rounded-full text-xs font-medium',
              pet.healthStatus === 'healthy' ? 'bg-green-100 text-green-800' :
              pet.healthStatus === 'needs_attention' ? 'bg-yellow-100 text-yellow-800' :
              'bg-red-100 text-red-800'
            )}>
              {pet.healthStatus.replace('_', ' ')}
            </span>
          </div>

          <p className="text-text/60 text-sm mb-3">{pet.breed}</p>

          {!isCompact && (
            <>
              <div className="flex items-center space-x-4 text-xs text-text/60 mb-3">
                <div className="flex items-center space-x-1">
                  <Calendar className="w-3 h-3" />
                  <span>{pet.age}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <MapPin className="w-3 h-3" />
                  <span>{pet.gender}</span>
                </div>
              </div>

              <p className="text-text/60 text-sm mb-4 line-clamp-2">
                {pet.behavioralNotes || 'A wonderful companion looking for a loving home.'}
              </p>
            </>
          )}

          {/* Action Buttons */}
          <div className="flex space-x-2">
            {showAdopterActions ? (
              <>
                <button className="flex-1 bg-primary text-white py-2 px-4 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors">
                  Apply to Adopt
                </button>
                <button
                  onClick={() => setShowDetails(true)}
                  className="px-3 py-2 border border-primary/20 rounded-md hover:bg-bg transition-colors"
                >
                  <Info className="w-4 h-4 text-text/60" />
                </button>
              </>
            ) : (
              <button
                onClick={() => setShowDetails(true)}
                className="w-full bg-primary text-white py-2 px-4 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                View Details
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Pet Details Modal */}
      {showDetails && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-surface rounded-xl shadow-modal max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              <img
                src={pet.photos?.[0] || '/api/placeholder/600/400'}
                alt={pet.name}
                className="w-full h-64 object-cover"
              />
              <button
                onClick={() => setShowDetails(false)}
                className="absolute top-4 right-4 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors"
              >
                ×
              </button>
            </div>

            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-semibold text-text">{pet.name}</h2>
                  <p className="text-text/60">{pet.breed} • {pet.species}</p>
                </div>
                <span className={clsx(
                  'px-3 py-1 rounded-full text-sm font-medium',
                  pet.healthStatus === 'healthy' ? 'bg-green-100 text-green-800' :
                  pet.healthStatus === 'needs_attention' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                )}>
                  {pet.healthStatus.replace('_', ' ')}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <h4 className="font-medium text-text mb-1">Age</h4>
                  <p className="text-text/60">{pet.age}</p>
                </div>
                <div>
                  <h4 className="font-medium text-text mb-1">Gender</h4>
                  <p className="text-text/60">{pet.gender}</p>
                </div>
                <div>
                  <h4 className="font-medium text-text mb-1">Temperament</h4>
                  <p className="text-text/60">{pet.temperament}</p>
                </div>
                <div>
                  <h4 className="font-medium text-text mb-1">Health Status</h4>
                  <p className="text-text/60">{pet.healthStatus.replace('_', ' ')}</p>
                </div>
              </div>

              {pet.behavioralNotes && (
                <div className="mb-6">
                  <h4 className="font-medium text-text mb-2">About {pet.name}</h4>
                  <p className="text-text/60">{pet.behavioralNotes}</p>
                </div>
              )}

              {showAdopterActions && (
                <div className="flex space-x-3">
                  <button className="flex-1 bg-primary text-white py-3 px-6 rounded-md font-medium hover:bg-primary/90 transition-colors">
                    Apply to Adopt {pet.name}
                  </button>
                  <button
                    onClick={() => setIsFavorited(!isFavorited)}
                    className={clsx(
                      'px-6 py-3 rounded-md font-medium transition-colors flex items-center space-x-2',
                      isFavorited 
                        ? 'bg-red-500 text-white hover:bg-red-600' 
                        : 'border border-primary/20 text-text/60 hover:bg-bg'
                    )}
                  >
                    <Heart className={clsx('w-4 h-4', isFavorited && 'fill-current')} />
                    <span>{isFavorited ? 'Favorited' : 'Add to Favorites'}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default PetCard