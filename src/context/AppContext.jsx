import React, { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [currentTrack, setCurrentTrack] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentGenre, setCurrentGenre] = useState(null)
  const [subscription, setSubscription] = useState('free')
  const [likedTracks, setLikedTracks] = useState([])
  const [followedArtists, setFollowedArtists] = useState([])
  const [playlists, setPlaylists] = useState([])

  // Mock user data
  useEffect(() => {
    // Simulate logged in user
    setUser({
      id: '1',
      username: 'musiclover',
      email: 'user@example.com',
      subscriptionTier: 'premium',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face'
    })
  }, [])

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const playTrack = (track) => {
    setCurrentTrack(track)
    setIsPlaying(true)
  }

  const toggleLikeTrack = (trackId) => {
    setLikedTracks(prev => 
      prev.includes(trackId) 
        ? prev.filter(id => id !== trackId)
        : [...prev, trackId]
    )
  }

  const followArtist = (artistId) => {
    setFollowedArtists(prev => 
      prev.includes(artistId) 
        ? prev.filter(id => id !== artistId)
        : [...prev, artistId]
    )
  }

  const value = {
    user,
    setUser,
    currentTrack,
    setCurrentTrack,
    isPlaying,
    setIsPlaying,
    togglePlayPause,
    playTrack,
    currentGenre,
    setCurrentGenre,
    subscription,
    setSubscription,
    likedTracks,
    toggleLikeTrack,
    followedArtists,
    followArtist,
    playlists,
    setPlaylists
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}