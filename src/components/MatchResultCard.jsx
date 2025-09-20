import React from 'react'
import { Heart, AlertTriangle, CheckCircle, Clock, User } from 'lucide-react'
import clsx from 'clsx'

const MatchResultCard = ({ match, variant = 'withScore' }) => {
  const { pet, adopter, matchScore, riskAssessment, status } = match

  const getScoreColor = (score) => {
    if (score >= 85) return 'text-green-600 bg-green-100'
    if (score >= 70) return 'text-yellow-600 bg-yellow-100'
    return 'text-red-600 bg-red-100'
  }

  const getRiskColor = (risk) => {
    if (risk === 'low') return 'text-green-600 bg-green-100'
    if (risk === 'medium') return 'text-yellow-600 bg-yellow-100'
    return 'text-red-600 bg-red-100'
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-600" />
      default:
        return <Heart className="w-4 h-4 text-primary" />
    }
  }

  return (
    <div className="bg-surface border border-primary/10 rounded-lg p-4 hover:shadow-card transition-shadow">
      <div className="flex items-center space-x-4">
        {/* Pet Image */}
        <div className="flex-shrink-0">
          <img
            src={pet?.photos?.[0] || '/api/placeholder/80/80'}
            alt={pet?.name || 'Pet'}
            className="w-16 h-16 rounded-lg object-cover"
          />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div>
              <h4 className="font-semibold text-text">{pet?.name || 'Unknown Pet'}</h4>
              <p className="text-sm text-text/60">{pet?.breed || 'Mixed breed'} • {pet?.age || 'Unknown age'}</p>
              {adopter && (
                <div className="flex items-center space-x-1 mt-1">
                  <User className="w-3 h-3 text-text/40" />
                  <span className="text-xs text-text/60">{adopter.name}</span>
                </div>
              )}
            </div>

            <div className="flex items-center space-x-2">
              {variant === 'withScore' && matchScore && (
                <span className={clsx(
                  'px-2 py-1 rounded-full text-xs font-medium',
                  getScoreColor(matchScore)
                )}>
                  {matchScore}% match
                </span>
              )}

              {riskAssessment && (
                <span className={clsx(
                  'px-2 py-1 rounded-full text-xs font-medium',
                  getRiskColor(riskAssessment)
                )}>
                  {riskAssessment} risk
                </span>
              )}

              {getStatusIcon(status)}
            </div>
          </div>

          {/* Risk Factors */}
          {variant === 'withScore' && riskAssessment === 'high' && (
            <div className="mt-2 flex items-center space-x-1 text-xs text-red-600">
              <AlertTriangle className="w-3 h-3" />
              <span>Requires additional screening</span>
            </div>
          )}

          {/* Actions */}
          {variant === 'pending' && (
            <div className="mt-3 flex space-x-2">
              <button className="px-3 py-1 bg-green-500 text-white text-xs rounded hover:bg-green-600 transition-colors">
                Approve
              </button>
              <button className="px-3 py-1 bg-red-500 text-white text-xs rounded hover:bg-red-600 transition-colors">
                Decline
              </button>
              <button className="px-3 py-1 border border-primary/20 text-text/60 text-xs rounded hover:bg-bg transition-colors">
                Schedule Meet
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default MatchResultCard