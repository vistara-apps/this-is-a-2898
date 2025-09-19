import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Play, Pause, SkipBack, SkipForward, Heart, MoreHorizontal } from 'lucide-react'

const PlayerBar = () => {
  const { currentTrack, isPlaying, togglePlayPause, likedTracks, toggleLikeTrack } = useApp()
  const [progress, setProgress] = useState(42) // Mock progress

  if (!currentTrack) return null

  const isLiked = likedTracks.includes(currentTrack.id)

  return (
    <div className="glass-effect mx-4 rounded-lg p-4 animate-slide-up">
      {/* Track Info */}
      <div className="flex items-center gap-3 mb-3">
        <img 
          src={currentTrack.image} 
          alt={currentTrack.title}
          className="w-12 h-12 rounded-lg object-cover"
        />
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-text-primary truncate">{currentTrack.title}</h3>
          <p className="text-text-secondary text-sm truncate">{currentTrack.artist}</p>
        </div>
        <button
          onClick={() => toggleLikeTrack(currentTrack.id)}
          className={`p-2 rounded-full transition-colors ${
            isLiked ? 'text-accent' : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="mb-3">
        <div className="w-full bg-surface rounded-full h-1">
          <div 
            className="bg-accent h-1 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <div className="flex justify-between text-xs text-text-secondary mt-1">
          <span>1:48</span>
          <span>{currentTrack.duration}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-6">
        <button className="p-2 rounded-full hover:bg-surface/50 transition-colors">
          <SkipBack className="w-5 h-5 text-text-secondary" />
        </button>
        
        <button
          onClick={togglePlayPause}
          className="p-3 rounded-full bg-accent text-white hover:bg-accent/90 transition-colors"
        >
          {isPlaying ? (
            <Pause className="w-6 h-6" />
          ) : (
            <Play className="w-6 h-6 ml-0.5" />
          )}
        </button>
        
        <button className="p-2 rounded-full hover:bg-surface/50 transition-colors">
          <SkipForward className="w-5 h-5 text-text-secondary" />
        </button>
        
        <button className="p-2 rounded-full hover:bg-surface/50 transition-colors">
          <MoreHorizontal className="w-5 h-5 text-text-secondary" />
        </button>
      </div>
    </div>
  )
}

export default PlayerBar