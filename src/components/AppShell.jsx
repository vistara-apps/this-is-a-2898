import React from 'react'
import { useApp } from '../context/AppContext'
import BottomNavigation from './BottomNavigation'
import PlayerBar from './PlayerBar'
import Header from './Header'

const AppShell = ({ children, currentPage, onPageChange }) => {
  const { currentTrack } = useApp()

  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto bg-bg relative">
      {/* Header */}
      <Header currentPage={currentPage} onPageChange={onPageChange} />
      
      {/* Main Content */}
      <main className={`flex-1 overflow-y-auto ${currentTrack ? 'pb-32' : 'pb-20'}`}>
        {children}
      </main>
      
      {/* Player Bar (if track is playing) */}
      {currentTrack && (
        <div className="fixed bottom-20 left-1/2 transform -translate-x-1/2 w-full max-w-md z-30">
          <PlayerBar />
        </div>
      )}
      
      {/* Bottom Navigation */}
      <BottomNavigation currentPage={currentPage} onPageChange={onPageChange} />
    </div>
  )
}

export default AppShell