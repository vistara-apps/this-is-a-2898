import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Search, Bell, User, Settings } from 'lucide-react'
import Modal from './Modal'
import SubscriptionPage from '../pages/SubscriptionPage'

const Header = ({ currentPage, onPageChange }) => {
  const { user } = useApp()
  const [showProfile, setShowProfile] = useState(false)
  const [showUpgrade, setShowUpgrade] = useState(false)

  const getPageTitle = () => {
    switch (currentPage) {
      case 'home':
        return 'GenreFlow'
      case 'radio':
        return 'Radio'
      case 'artists':
        return 'Artists'
      case 'discovery':
        return 'Discovery'
      case 'subscription':
        return 'Subscription'
      default:
        return 'GenreFlow'
    }
  }

  return (
    <>
      <header className="glass-effect sticky top-0 z-40 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold gradient-text">{getPageTitle()}</h1>
            {user?.subscriptionTier === 'free' && (
              <button
                onClick={() => setShowUpgrade(true)}
                className="px-2 py-1 text-xs bg-primary text-white rounded-full font-medium"
              >
                Upgrade
              </button>
            )}
          </div>
          
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-full bg-surface/50 hover:bg-surface transition-colors">
              <Search className="w-5 h-5 text-text-secondary" />
            </button>
            
            <button className="p-2 rounded-full bg-surface/50 hover:bg-surface transition-colors relative">
              <Bell className="w-5 h-5 text-text-secondary" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full"></div>
            </button>
            
            <button
              onClick={() => setShowProfile(true)}
              className="p-2 rounded-full bg-surface/50 hover:bg-surface transition-colors"
            >
              {user?.avatar ? (
                <img 
                  src={user.avatar} 
                  alt="Profile" 
                  className="w-6 h-6 rounded-full object-cover"
                />
              ) : (
                <User className="w-5 h-5 text-text-secondary" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Profile Modal */}
      <Modal isOpen={showProfile} onClose={() => setShowProfile(false)} title="Profile">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            {user?.avatar ? (
              <img 
                src={user.avatar} 
                alt="Profile" 
                className="w-16 h-16 rounded-full object-cover"
              />
            ) : (
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center">
                <User className="w-8 h-8 text-white" />
              </div>
            )}
            <div>
              <h3 className="font-semibold text-text-primary">{user?.username}</h3>
              <p className="text-text-secondary text-sm">{user?.email}</p>
              <span className="inline-block px-2 py-1 text-xs bg-primary text-white rounded-full mt-1">
                {user?.subscriptionTier || 'Free'} Plan
              </span>
            </div>
          </div>
          
          <div className="space-y-2">
            <button 
              onClick={() => {
                setShowProfile(false)
                onPageChange('subscription')
              }}
              className="w-full flex items-center gap-3 p-3 rounded-lg bg-surface/50 hover:bg-surface transition-colors"
            >
              <Settings className="w-5 h-5 text-text-secondary" />
              <span className="text-text-primary">Manage Subscription</span>
            </button>
          </div>
        </div>
      </Modal>

      {/* Upgrade Modal */}
      <Modal isOpen={showUpgrade} onClose={() => setShowUpgrade(false)} title="Upgrade Your Experience">
        <SubscriptionPage />
      </Modal>
    </>
  )
}

export default Header