import React, { useState } from 'react'
import { AppProvider } from './context/AppContext'
import AppShell from './components/AppShell'
import HomePage from './pages/HomePage'
import RadioPage from './pages/RadioPage'
import ArtistPage from './pages/ArtistPage'
import DiscoveryPage from './pages/DiscoveryPage'
import SubscriptionPage from './pages/SubscriptionPage'

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />
      case 'radio':
        return <RadioPage />
      case 'artists':
        return <ArtistPage />
      case 'discovery':
        return <DiscoveryPage />
      case 'subscription':
        return <SubscriptionPage />
      default:
        return <HomePage />
    }
  }

  return (
    <AppProvider>
      <div className="min-h-screen bg-gradient-to-br from-bg via-surface to-bg">
        <AppShell currentPage={currentPage} onPageChange={setCurrentPage}>
          {renderPage()}
        </AppShell>
      </div>
    </AppProvider>
  )
}

export default App