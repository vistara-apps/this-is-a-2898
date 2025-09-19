import React from 'react'
import { X } from 'lucide-react'

const Modal = ({ isOpen, onClose, title, children, variant = 'default' }) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      
      <div className="relative w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="glass-effect rounded-lg p-6 shadow-modal animate-slide-up">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-text-primary">{title}</h2>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-surface/50 transition-colors"
            >
              <X className="w-5 h-5 text-text-secondary" />
            </button>
          </div>
          
          {children}
        </div>
      </div>
    </div>
  )
}

export default Modal