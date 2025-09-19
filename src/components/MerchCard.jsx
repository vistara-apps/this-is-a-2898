import React from 'react'
import { ShoppingCart, Download } from 'lucide-react'

const MerchCard = ({ item }) => {
  const isDigital = item.type === 'digital'

  return (
    <div className="floating-card p-4 animate-fade-in">
      <div className="relative mb-3">
        <img 
          src={item.image} 
          alt={item.name}
          className="w-full aspect-square object-cover rounded-lg"
        />
        {isDigital && (
          <div className="absolute top-2 left-2 px-2 py-1 bg-accent text-white text-xs rounded-full">
            Digital
          </div>
        )}
        {item.stock !== null && item.stock < 10 && (
          <div className="absolute top-2 right-2 px-2 py-1 bg-red-500 text-white text-xs rounded-full">
            {item.stock} left
          </div>
        )}
      </div>
      
      <h3 className="font-semibold text-text-primary mb-2 line-clamp-2">{item.name}</h3>
      <p className="text-text-secondary text-sm mb-3 line-clamp-2">{item.description}</p>
      
      <div className="flex items-center justify-between">
        <span className="text-lg font-bold text-accent">${item.price}</span>
        <button className="flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors">
          {isDigital ? (
            <>
              <Download className="w-4 h-4" />
              <span>Buy</span>
            </>
          ) : (
            <>
              <ShoppingCart className="w-4 h-4" />
              <span>Add to Cart</span>
            </>
          )}
        </button>
      </div>
    </div>
  )
}

export default MerchCard