import React from 'react'
import { Play, Users } from 'lucide-react'
import { useApp } from '../context/AppContext'

const GenreCard = ({ genre, variant = 'default' }) => {
  const { setCurrentGenre, playTrack } = useApp()
  
  const handlePlay = () => {
    setCurrentGenre(genre)
    // Mock: play first track from genre
    const mockTrack = {
      id: `${genre.id}-1`,
      title: `Random ${genre.name} Track`,
      artist: 'Various Artists',
      album: genre.name,
      duration: '4:23',
      image: genre.image,
      genreTags: [genre.name]
    }
    playTrack(mockTrack)
  }

  if (variant === 'featured') {
    return (
      <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 p-6 animate-fade-in">
        <div className="absolute inset-0 bg-black/20"></div>
        <img 
          src={genre.image} 
          alt={genre.name}
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
        />
        <div className="relative z-10">
          <h3 className="text-xl font-bold text-white mb-2">{genre.name}</h3>
          <p className="text-white/80 text-sm mb-4">{genre.description}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 text-white/70 text-sm">
              <span className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                {genre.listeners?.toLocaleString()}
              </span>
              <span>{genre.tracks} tracks</span>
            </div>
            <button
              onClick={handlePlay}
              className="p-3 rounded-full bg-accent text-white hover:bg-accent/90 transition-all duration-200 hover:scale-105"
            >
              <Play className="w-5 h-5 ml-0.5" />
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="floating-card p-4 group hover:scale-105 transition-all duration-200 animate-fade-in">
      <div className="relative mb-3">
        <img 
          src={genre.image} 
          alt={genre.name}
          className="w-full aspect-square object-cover rounded-lg"
        />
        <button
          onClick={handlePlay}
          className="absolute bottom-2 right-2 p-2 rounded-full bg-accent text-white opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110"
        >
          <Play className="w-4 h-4 ml-0.5" />
        </button>
      </div>
      
      <h3 className="font-semibold text-text-primary mb-1">{genre.name}</h3>
      <p className="text-text-secondary text-sm mb-2 line-clamp-2">{genre.description}</p>
      
      <div className="flex items-center gap-3 text-text-secondary text-xs">
        <span className="flex items-center gap-1">
          <Users className="w-3 h-3" />
          {genre.listeners?.toLocaleString()}
        </span>
        <span>{genre.tracks} tracks</span>
      </div>
    </div>
  )
}

export default GenreCard