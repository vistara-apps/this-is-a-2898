import React from 'react'
import { Play, Heart, MoreHorizontal } from 'lucide-react'
import { useApp } from '../context/AppContext'

const TrackCard = ({ track }) => {
  const { playTrack, currentTrack, isPlaying, likedTracks, toggleLikeTrack } = useApp()
  
  const isCurrentTrack = currentTrack?.id === track.id
  const isLiked = likedTracks.includes(track.id)

  const handlePlay = () => {
    playTrack(track)
  }

  return (
    <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-surface/50 transition-colors group">
      <div className="relative">
        <img 
          src={track.image} 
          alt={track.title}
          className="w-12 h-12 rounded-lg object-cover"
        />
        <button
          onClick={handlePlay}
          className={`absolute inset-0 flex items-center justify-center rounded-lg transition-all duration-200 ${
            isCurrentTrack 
              ? 'bg-accent/90' 
              : 'bg-black/50 opacity-0 group-hover:opacity-100'
          }`}
        >
          <Play className="w-4 h-4 text-white ml-0.5" />
        </button>
      </div>
      
      <div className="flex-1 min-w-0">
        <h3 className={`font-medium truncate ${
          isCurrentTrack ? 'text-accent' : 'text-text-primary'
        }`}>
          {track.title}
        </h3>
        <p className="text-text-secondary text-sm truncate">{track.artist}</p>
      </div>
      
      <div className="flex items-center gap-2">
        <span className="text-text-secondary text-sm">{track.duration}</span>
        <button
          onClick={() => toggleLikeTrack(track.id)}
          className={`p-1 rounded-full transition-colors ${
            isLiked ? 'text-accent' : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
        </button>
        <button className="p-1 rounded-full text-text-secondary hover:text-text-primary transition-colors">
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

export default TrackCard