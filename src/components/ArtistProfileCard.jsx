import React from 'react'
import { Users, CheckCircle, Heart } from 'lucide-react'
import { useApp } from '../context/AppContext'

const ArtistProfileCard = ({ artist, variant = 'default' }) => {
  const { followedArtists, followArtist } = useApp()
  
  const isFollowed = followedArtists.includes(artist.id)

  const handleFollow = () => {
    followArtist(artist.id)
  }

  if (variant === 'compact') {
    return (
      <div className="flex items-center gap-3 p-3 rounded-lg floating-card">
        <img 
          src={artist.image} 
          alt={artist.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-medium text-text-primary truncate">{artist.name}</h3>
            {artist.verified && (
              <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
            )}
          </div>
          <p className="text-text-secondary text-sm">{artist.followers?.toLocaleString()} followers</p>
        </div>
        <button
          onClick={handleFollow}
          className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
            isFollowed
              ? 'bg-surface text-text-primary'
              : 'bg-accent text-white hover:bg-accent/90'
          }`}
        >
          {isFollowed ? 'Following' : 'Follow'}
        </button>
      </div>
    )
  }

  return (
    <div className="floating-card p-6 text-center animate-fade-in">
      <div className="relative inline-block mb-4">
        <img 
          src={artist.image} 
          alt={artist.name}
          className="w-20 h-20 rounded-full object-cover mx-auto"
        />
        {artist.verified && (
          <CheckCircle className="w-5 h-5 text-accent absolute -bottom-1 -right-1 bg-bg rounded-full" />
        )}
      </div>
      
      <h3 className="font-semibold text-text-primary mb-2">{artist.name}</h3>
      <p className="text-text-secondary text-sm mb-3 line-clamp-2">{artist.bio}</p>
      
      <div className="flex items-center justify-center gap-4 mb-4 text-text-secondary text-sm">
        <span className="flex items-center gap-1">
          <Users className="w-4 h-4" />
          {artist.followers?.toLocaleString()}
        </span>
        {artist.hasExclusive && (
          <span className="px-2 py-1 bg-primary/20 text-primary rounded-full text-xs">
            Exclusive Content
          </span>
        )}
      </div>
      
      <div className="flex gap-2">
        <button
          onClick={handleFollow}
          className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
            isFollowed
              ? 'bg-surface text-text-primary'
              : 'bg-accent text-white hover:bg-accent/90'
          }`}
        >
          {isFollowed ? 'Following' : 'Follow'}
        </button>
        <button className="p-2 rounded-lg bg-surface/50 hover:bg-surface transition-colors">
          <Heart className="w-5 h-5 text-text-secondary" />
        </button>
      </div>
      
      <div className="flex flex-wrap gap-1 mt-3">
        {artist.genres?.map((genre, index) => (
          <span 
            key={index}
            className="px-2 py-1 bg-surface/50 text-text-secondary text-xs rounded-full"
          >
            {genre}
          </span>
        ))}
      </div>
    </div>
  )
}

export default ArtistProfileCard