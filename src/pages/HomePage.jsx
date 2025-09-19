import React from 'react'
import { useApp } from '../context/AppContext'
import { genres, tracks, artists } from '../data/mockData'
import GenreCard from '../components/GenreCard'
import TrackCard from '../components/TrackCard'
import ArtistProfileCard from '../components/ArtistProfileCard'
import { TrendingUp, Clock, Star } from 'lucide-react'

const HomePage = () => {
  const { user } = useApp()

  const featuredGenre = genres[0]
  const recentTracks = tracks.slice(0, 3)
  const trendingArtists = artists.slice(0, 2)

  return (
    <div className="p-4 space-y-6">
      {/* Welcome Section */}
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-text-primary">
          Welcome back, {user?.username || 'Music Lover'}
        </h2>
        <p className="text-text-secondary">
          Discover your next obsession in hyper-niche genres
        </p>
      </div>

      {/* Featured Genre */}
      <section>
        <h3 className="text-lg font-semibold text-text-primary mb-3 flex items-center gap-2">
          <Star className="w-5 h-5 text-accent" />
          Featured Genre
        </h3>
        <GenreCard genre={featuredGenre} variant="featured" />
      </section>

      {/* Recent Tracks */}
      <section>
        <h3 className="text-lg font-semibold text-text-primary mb-3 flex items-center gap-2">
          <Clock className="w-5 h-5 text-accent" />
          Recently Added
        </h3>
        <div className="space-y-2">
          {recentTracks.map(track => (
            <TrackCard key={track.id} track={track} />
          ))}
        </div>
      </section>

      {/* Trending Artists */}
      <section>
        <h3 className="text-lg font-semibold text-text-primary mb-3 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-accent" />
          Trending Artists
        </h3>
        <div className="space-y-3">
          {trendingArtists.map(artist => (
            <ArtistProfileCard key={artist.id} artist={artist} variant="compact" />
          ))}
        </div>
      </section>

      {/* Quick Genres Grid */}
      <section>
        <h3 className="text-lg font-semibold text-text-primary mb-3">
          Explore Genres
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {genres.slice(1, 5).map(genre => (
            <GenreCard key={genre.id} genre={genre} />
          ))}
        </div>
      </section>
    </div>
  )
}

export default HomePage