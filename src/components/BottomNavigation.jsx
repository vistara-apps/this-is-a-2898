import React from 'react'
import { Home, Radio, Users, Compass, User } from 'lucide-react'

const BottomNavigation = ({ currentPage, onPageChange }) => {
  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'radio', icon: Radio, label: 'Radio' },
    { id: 'discovery', icon: Compass, label: 'Discover' },
    { id: 'artists', icon: Users, label: 'Artists' },
    { id: 'subscription', icon: User, label: 'Account' }
  ]

  return (
    <nav className="glass-effect fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md z-40">
      <div className="flex justify-around py-2">
        {navItems.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => onPageChange(id)}
            className={`flex flex-col items-center py-2 px-3 rounded-lg transition-all duration-200 ${
              currentPage === id
                ? 'text-accent'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <Icon className={`w-6 h-6 ${currentPage === id ? 'text-accent' : ''}`} />
            <span className={`text-xs mt-1 ${currentPage === id ? 'text-accent font-medium' : ''}`}>
              {label}
            </span>
          </button>
        ))}
      </div>
    </nav>
  )
}

export default BottomNavigation