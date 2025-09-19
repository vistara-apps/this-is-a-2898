import React, { useState } from 'react'
import { artists, merchItems } from '../data/mockData'
import ArtistProfileCard from '../components/ArtistProfileCard'
import MerchCard from '../components/MerchCard'
import { Users, ShoppingBag, Crown, Filter } from 'lucide-react'

const ArtistPage = () => {
  const [activeTab, setActiveTab] = useState('all')
  const [showVerifiedOnly, setShowVerifiedOnly] = useState(false)

  const filteredArtists = showVerifiedOnly 
    ? artists.filter(artist => artist.verified)
    : artists

  const exclusiveArtists = artists.filter(artist => artist.hasExclusive)
  const artistMerch = merchItems.slice(0, 3)

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-text-primary flex items-center gap-2">
          <Users className="w-6 h-6 text-accent" />
          Artists
        </h2>
        <p className="text-text-secondary">
          Support your favorite creators directly
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2">
        <button
          onClick={() => setActiveTab('all')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            activeTab === 'all'
              ? 'bg-accent text-white'
              : 'bg-surface text-text-primary hover:bg-surface/80'
          }`}
        >
          All Artists
        </button>
        
        <button
          onClick={() => setActiveTab('exclusive')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
            activeTab === 'exclusive'
              ? 'bg-accent text-white'
              : 'bg-surface text-text-primary hover:bg-surface/80'
          }`}
        >
          <Crown className="w-4 h-4" />
          Exclusive Content
        </button>
        
        <button
          onClick={() => setActiveTab('merch')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
            activeTab === 'merch'
              ? 'bg-accent text-white'
              : 'bg-surface text-text-primary hover:bg-surface/80'
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          Merchandise
        </button>
      </div>

      {/* All Artists Tab */}
      {activeTab === 'all' && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowVerifiedOnly(!showVerifiedOnly)}
              className={`flex items-center gap-2 px-3 py-1 rounded-lg text-sm transition-colors ${
                showVerifiedOnly
                  ? 'bg-accent/20 text-accent'
                  : 'bg-surface/50 text-text-secondary hover:bg-surface'
              }`}
            >
              <Filter className="w-4 h-4" />
              Verified Only
            </button>
          </div>
          
          <div className="grid grid-cols-1 gap-4">
            {filteredArtists.map(artist => (
              <ArtistProfileCard key={artist.id} artist={artist} />
            ))}
          </div>
        </div>
      )}

      {/* Exclusive Content Tab */}
      {activeTab === 'exclusive' && (
        <div className="space-y-4">
          <div className="p-4 rounded-lg bg-gradient-to-r from-primary/20 to-accent/20 border border-accent/30">
            <h3 className="font-semibold text-text-primary mb-2 flex items-center gap-2">
              <Crown className="w-5 h-5 text-accent" />
              Fan Club Exclusive Content
            </h3>
            <p className="text-text-secondary text-sm">
              Get access to unreleased tracks, demos, behind-the-scenes content, and more from your favorite artists.
            </p>
          </div>
          
          <div className="grid grid-cols-1 gap-4">
            {exclusiveArtists.map(artist => (
              <div key={artist.id} className="floating-card p-4">
                <ArtistProfileCard artist={artist} variant="compact" />
                <div className="mt-3 p-3 bg-surface/50 rounded-lg">
                  <h4 className="font-medium text-text-primary mb-2">Available Exclusive Content:</h4>
                  <ul className="text-text-secondary text-sm space-y-1">
                    <li>• Unreleased demos and alternate versions</li>
                    <li>• Behind-the-scenes studio footage</li>
                    <li>• Exclusive Q&A sessions</li>
                    <li>• Early access to new releases</li>
                  </ul>
                  <button className="w-full mt-3 px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors">
                    Access Content - $5/month
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Merchandise Tab */}
      {activeTab === 'merch' && (
        <div className="space-y-4">
          <div className="p-4 rounded-lg bg-gradient-to-r from-surface/50 to-primary/10 border border-primary/30">
            <h3 className="font-semibold text-text-primary mb-2 flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-accent" />
              Artist Marketplace
            </h3>
            <p className="text-text-secondary text-sm">
              Support artists directly by purchasing exclusive merchandise and digital goods.
            </p>
          </div>
          
          <div className="grid grid-cols-1 gap-4">
            {artistMerch.map(item => (
              <MerchCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default ArtistPage