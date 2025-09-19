import React, { useState } from 'react'
import { genres, moodFilters } from '../data/mockData'
import GenreCard from '../components/GenreCard'
import { Radio, Filter, Shuffle } from 'lucide-react'

const RadioPage = () => {
  const [activeFilter, setActiveFilter] = useState(null)
  const [showMoodFilters, setShowMoodFilters] = useState(false)

  const filteredGenres = activeFilter 
    ? genres.filter(genre => 
        moodFilters.find(f => f.id === activeFilter)?.genres.includes(genre.name)
      )
    : genres

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-text-primary flex items-center gap-2">
          <Radio className="w-6 h-6 text-accent" />
          Hyper-Niche Radio
        </h2>
        <p className="text-text-secondary">
          Discover curated stations for the most specific genres
        </p>
      </div>

      {/* Controls */}
      <div className="flex gap-2">
        <button
          onClick={() => setShowMoodFilters(!showMoodFilters)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
            showMoodFilters || activeFilter
              ? 'bg-accent text-white'
              : 'bg-surface text-text-primary hover:bg-surface/80'
          }`}
        >
          <Filter className="w-4 h-4" />
          Mood Filters
        </button>
        
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-surface text-text-primary hover:bg-surface/80 transition-colors">
          <Shuffle className="w-4 h-4" />
          Surprise Me
        </button>
      </div>

      {/* Mood Filters */}
      {showMoodFilters && (
        <div className="space-y-3 animate-slide-up">
          <h3 className="font-semibold text-text-primary">Activity-Based Discovery</h3>
          <div className="space-y-2">
            {moodFilters.map(filter => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(activeFilter === filter.id ? null : filter.id)}
                className={`w-full p-3 rounded-lg text-left transition-colors ${
                  activeFilter === filter.id
                    ? 'bg-accent/20 border border-accent'
                    : 'bg-surface/50 hover:bg-surface'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{filter.icon}</span>
                  <div>
                    <h4 className="font-medium text-text-primary">{filter.name}</h4>
                    <p className="text-text-secondary text-sm">{filter.description}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Active Filter Display */}
      {activeFilter && (
        <div className="flex items-center gap-2 text-sm">
          <span className="text-text-secondary">Filtered for:</span>
          <span className="px-2 py-1 bg-accent/20 text-accent rounded-full">
            {moodFilters.find(f => f.id === activeFilter)?.name}
          </span>
          <button
            onClick={() => setActiveFilter(null)}
            className="text-text-secondary hover:text-text-primary"
          >
            Clear
          </button>
        </div>
      )}

      {/* Genre Stations */}
      <section>
        <h3 className="text-lg font-semibold text-text-primary mb-3">
          {activeFilter ? 'Recommended Stations' : 'All Stations'}
        </h3>
        <div className="grid grid-cols-1 gap-4">
          {filteredGenres.map(genre => (
            <GenreCard key={genre.id} genre={genre} variant="featured" />
          ))}
        </div>
      </section>

      {filteredGenres.length === 0 && (
        <div className="text-center py-8">
          <p className="text-text-secondary">No stations match your current filter.</p>
          <button
            onClick={() => setActiveFilter(null)}
            className="mt-2 text-accent hover:underline"
          >
            Show all stations
          </button>
        </div>
      )}
    </div>
  )
}

export default RadioPage