import React, { useState } from 'react'
import { genres, tracks, artists } from '../data/mockData'
import GenreCard from '../components/GenreCard'
import TrackCard from '../components/TrackCard'
import ArtistProfileCard from '../components/ArtistProfileCard'
import { Compass, TrendingUp, Zap, Heart, Clock } from 'lucide-react'

const DiscoveryPage = () => {
  const [activeSection, setActiveSection] = useState('personalized')

  const sections = [
    { id: 'personalized', label: 'For You', icon: Heart },
    { id: 'trending', label: 'Trending', icon: TrendingUp },
    { id: 'new', label: 'New Releases', icon: Zap },
    { id: 'recent', label: 'Recently Played', icon: Clock }
  ]

  const renderContent = () => {
    switch (activeSection) {
      case 'personalized':
        return (
          <div className="space-y-6">
            <section>
              <h3 className="text-lg font-semibold text-text-primary mb-3">
                Recommended for You
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {genres.slice(0, 4).map(genre => (
                  <GenreCard key={genre.id} genre={genre} />
                ))}
              </div>
            </section>
            
            <section>
              <h3 className="text-lg font-semibold text-text-primary mb-3">
                Discover Similar Artists
              </h3>
              <div className="space-y-3">
                {artists.slice(0, 2).map(artist => (
                  <ArtistProfileCard key={artist.id} artist={artist} variant="compact" />
                ))}
              </div>
            </section>
          </div>
        )
      
      case 'trending':
        return (
          <div className="space-y-6">
            <section>
              <h3 className="text-lg font-semibold text-text-primary mb-3">
                Trending Tracks
              </h3>
              <div className="space-y-2">
                {tracks.map(track => (
                  <TrackCard key={track.id} track={track} />
                ))}
              </div>
            </section>
            
            <section>
              <h3 className="text-lg font-semibold text-text-primary mb-3">
                Rising Genres
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {genres.slice(2, 6).map(genre => (
                  <GenreCard key={genre.id} genre={genre} />
                ))}
              </div>
            </section>
          </div>
        )
      
      case 'new':
        return (
          <div className="space-y-6">
            <section>
              <h3 className="text-lg font-semibold text-text-primary mb-3">
                Latest Releases
              </h3>
              <div className="space-y-2">
                {tracks.reverse().map(track => (
                  <TrackCard key={track.id} track={track} />
                ))}
              </div>
            </section>
          </div>
        )
      
      case 'recent':
        return (
          <div className="space-y-6">
            <section>
              <h3 className="text-lg font-semibold text-text-primary mb-3">
                Your Recent Activity
              </h3>
              <div className="space-y-2">
                {tracks.slice(0, 2).map(track => (
                  <TrackCard key={track.id} track={track} />
                ))}
              </div>
            </section>
            
            <section>
              <h3 className="text-lg font-semibold text-text-primary mb-3">
                Recently Explored Genres
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {genres.slice(0, 2).map(genre => (
                  <GenreCard key={genre.id} genre={genre} />
                ))}
              </div>
            </section>
          </div>
        )
      
      default:
        return null
    }
  }

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-text-primary flex items-center gap-2">
          <Compass className="w-6 h-6 text-accent" />
          Discovery Feed
        </h2>
        <p className="text-text-secondary">
          Personalized recommendations tailored to your unique taste
        </p>
      </div>

      {/* Section Navigation */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {sections.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveSection(id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
              activeSection === id
                ? 'bg-accent text-white'
                : 'bg-surface text-text-primary hover:bg-surface/80'
            }`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="animate-fade-in">
        {renderContent()}
      </div>

      {/* Discovery Stats */}
      <div className="floating-card p-4">
        <h3 className="font-semibold text-text-primary mb-3">Your Discovery Stats</h3>
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-accent">47</div>
            <div className="text-text-secondary text-sm">Genres Explored</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-accent">23</div>
            <div className="text-text-secondary text-sm">Artists Discovered</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DiscoveryPage