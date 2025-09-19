export const genres = [
  {
    id: '1',
    name: '90s Shoegaze',
    description: 'Dreamy, wall-of-sound indie rock from the 90s',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
    listeners: 12543,
    tracks: 2847
  },
  {
    id: '2',
    name: 'Dark Jazz',
    description: 'Atmospheric, noir-influenced jazz compositions',
    image: 'https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=400&h=400&fit=crop',
    listeners: 8921,
    tracks: 1532
  },
  {
    id: '3',
    name: 'Experimental Ambient',
    description: 'Boundary-pushing ambient soundscapes',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop',
    listeners: 15672,
    tracks: 3421
  },
  {
    id: '4',
    name: 'Chiptune',
    description: '8-bit inspired electronic music',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=400&fit=crop',
    listeners: 22104,
    tracks: 4589
  },
  {
    id: '5',
    name: 'Post-Rock',
    description: 'Instrumental rock with cinematic buildups',
    image: 'https://images.unsplash.com/photo-1471478331149-c72f17e33c73?w=400&h=400&fit=crop',
    listeners: 18934,
    tracks: 2156
  },
  {
    id: '6',
    name: 'Vaporwave',
    description: 'Nostalgic, slowed-down aesthetic music',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=400&fit=crop',
    listeners: 31245,
    tracks: 5647
  }
]

export const artists = [
  {
    id: '1',
    name: 'Ethereal Waves',
    bio: 'Pioneering the shoegaze revival with dreamy soundscapes',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    followers: 45632,
    genres: ['90s Shoegaze', 'Dream Pop'],
    verified: true,
    hasExclusive: true
  },
  {
    id: '2',
    name: 'Midnight Chamber',
    bio: 'Dark jazz collective from Berlin',
    image: 'https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=300&h=300&fit=crop',
    followers: 28941,
    genres: ['Dark Jazz', 'Noir'],
    verified: true,
    hasExclusive: true
  },
  {
    id: '3',
    name: 'Circuit Dreams',
    bio: 'Chiptune artist pushing 8-bit boundaries',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=300&h=300&fit=crop',
    followers: 67821,
    genres: ['Chiptune', 'Electronic'],
    verified: false,
    hasExclusive: false
  }
]

export const tracks = [
  {
    id: '1',
    title: 'Velvet Haze',
    artist: 'Ethereal Waves',
    artistId: '1',
    album: 'Dreamscapes Vol. 1',
    duration: '4:23',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    genreTags: ['90s Shoegaze'],
    releaseDate: '2023-11-15',
    plays: 124567
  },
  {
    id: '2',
    title: 'Noir Streets',
    artist: 'Midnight Chamber',
    artistId: '2',
    album: 'City Shadows',
    duration: '5:47',
    image: 'https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=300&h=300&fit=crop',
    genreTags: ['Dark Jazz'],
    releaseDate: '2023-10-28',
    plays: 89432
  },
  {
    id: '3',
    title: 'Pixel Journey',
    artist: 'Circuit Dreams',
    artistId: '3',
    album: '8-Bit Adventures',
    duration: '3:12',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=300&h=300&fit=crop',
    genreTags: ['Chiptune'],
    releaseDate: '2023-12-01',
    plays: 156789
  }
]

export const merchItems = [
  {
    id: '1',
    artistId: '1',
    name: 'Limited Edition Vinyl - Dreamscapes Vol. 1',
    description: 'Hand-numbered limited edition pressing on translucent blue vinyl',
    price: 34.99,
    type: 'physical',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    stock: 47
  },
  {
    id: '2',
    artistId: '2',
    name: 'Exclusive Demo Collection',
    description: 'Unreleased demos and alternate versions',
    price: 9.99,
    type: 'digital',
    image: 'https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=300&h=300&fit=crop',
    stock: null
  },
  {
    id: '3',
    artistId: '1',
    name: 'Shoegaze Tour T-Shirt',
    description: 'Soft cotton tee with ethereal wave design',
    price: 24.99,
    type: 'physical',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop',
    stock: 23
  }
]

export const moodFilters = [
  {
    id: 'deep-focus',
    name: 'Deep Focus Coding',
    description: 'Instrumental tracks for intense concentration',
    icon: '🧠',
    genres: ['Experimental Ambient', 'Post-Rock']
  },
  {
    id: 'hiit-workout',
    name: 'Intense HIIT Workout',
    description: 'High-energy beats to push your limits',
    icon: '💪',
    genres: ['Chiptune', 'Electronic']
  },
  {
    id: 'rainy-reading',
    name: 'Relaxing Rainy Day Reading',
    description: 'Gentle melodies for cozy afternoons',
    icon: '🌧️',
    genres: ['90s Shoegaze', 'Dream Pop']
  },
  {
    id: 'creative-brainstorm',
    name: 'Creative Brainstorming Session',
    description: 'Inspiring soundscapes for innovation',
    icon: '💡',
    genres: ['Experimental Ambient', 'Dark Jazz']
  }
]