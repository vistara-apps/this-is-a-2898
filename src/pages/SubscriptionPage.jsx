import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Check, Crown, Music, Heart, Download, Zap } from 'lucide-react'

const SubscriptionPage = () => {
  const { user, subscription, setSubscription } = useApp()
  const [selectedPlan, setSelectedPlan] = useState(subscription)

  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: 0,
      period: 'forever',
      color: 'bg-surface',
      textColor: 'text-text-primary',
      icon: Music,
      features: [
        'Limited genre access (5 stations)',
        'Ads between tracks',
        'Basic discovery feed',
        'Standard audio quality'
      ],
      limitations: [
        'No offline access',
        'No exclusive content',
        'Limited skips (5 per hour)'
      ]
    },
    {
      id: 'premium',
      name: 'Premium',
      price: 7,
      period: 'month',
      color: 'bg-primary',
      textColor: 'text-white',
      icon: Zap,
      popular: true,
      features: [
        'Unlimited genre access',
        'Ad-free listening',
        'Advanced discovery filters',
        'High-quality audio',
        'Offline downloads',
        'Unlimited skips',
        'Mood-based discovery'
      ]
    },
    {
      id: 'supporter',
      name: 'Artist Supporter',
      price: 15,
      period: 'month',
      color: 'bg-gradient-to-r from-accent to-primary',
      textColor: 'text-white',
      icon: Crown,
      premium: true,
      features: [
        'All Premium features',
        'Exclusive artist content access',
        'Behind-the-scenes footage',
        'Early access to new releases',
        'Direct artist support',
        '20% discount on merchandise',
        'Exclusive Q&A sessions',
        'Limited edition content'
      ]
    }
  ]

  const handleUpgrade = (planId) => {
    setSelectedPlan(planId)
    // In a real app, this would integrate with payment processing
    console.log(`Upgrading to ${planId} plan`)
    setSubscription(planId)
  }

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-text-primary">
          Choose Your Plan
        </h2>
        <p className="text-text-secondary">
          Support artists and unlock the full GenreFlow experience
        </p>
      </div>

      {/* Current Plan Status */}
      {user && (
        <div className="floating-card p-4">
          <h3 className="font-semibold text-text-primary mb-2">Current Plan</h3>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium">
              {plans.find(p => p.id === subscription)?.name || 'Free'}
            </span>
            {subscription !== 'free' && (
              <span className="text-text-secondary text-sm">
                Next billing: Dec 15, 2023
              </span>
            )}
          </div>
        </div>
      )}

      {/* Plans */}
      <div className="space-y-4">
        {plans.map((plan) => {
          const Icon = plan.icon
          const isCurrentPlan = subscription === plan.id
          
          return (
            <div
              key={plan.id}
              className={`relative overflow-hidden rounded-lg p-6 border-2 transition-all duration-200 ${
                selectedPlan === plan.id
                  ? 'border-accent scale-105'
                  : 'border-transparent hover:border-accent/50'
              } ${
                plan.color.includes('gradient') 
                  ? plan.color 
                  : `${plan.color} border border-white/10`
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                  <span className="px-3 py-1 bg-accent text-white text-xs rounded-full font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              
              {plan.premium && (
                <div className="absolute -top-2 right-4">
                  <Crown className="w-6 h-6 text-yellow-400" />
                </div>
              )}

              <div className="space-y-4">
                {/* Plan Header */}
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${plan.color.includes('gradient') ? 'bg-white/20' : 'bg-accent/20'}`}>
                    <Icon className={`w-6 h-6 ${plan.color.includes('gradient') ? 'text-white' : 'text-accent'}`} />
                  </div>
                  <div>
                    <h3 className={`text-xl font-bold ${plan.textColor}`}>
                      {plan.name}
                    </h3>
                    <div className={`${plan.textColor} opacity-90`}>
                      {plan.price === 0 ? (
                        <span className="text-lg font-semibold">Free</span>
                      ) : (
                        <span>
                          <span className="text-2xl font-bold">${plan.price}</span>
                          <span className="text-sm">/{plan.period}</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-2">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Check className={`w-4 h-4 ${plan.color.includes('gradient') ? 'text-white' : 'text-accent'} flex-shrink-0`} />
                      <span className={`text-sm ${plan.textColor} opacity-90`}>
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Limitations (for free plan) */}
                {plan.limitations && (
                  <div className="space-y-2 pt-2 border-t border-white/10">
                    {plan.limitations.map((limitation, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-4 h-4 flex-shrink-0">
                          <div className="w-2 h-2 bg-text-secondary rounded-full mx-auto"></div>
                        </div>
                        <span className="text-sm text-text-secondary">
                          {limitation}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Action Button */}
                <button
                  onClick={() => handleUpgrade(plan.id)}
                  disabled={isCurrentPlan}
                  className={`w-full py-3 rounded-lg font-medium transition-all duration-200 ${
                    isCurrentPlan
                      ? 'bg-surface text-text-secondary cursor-not-allowed'
                      : plan.color.includes('gradient')
                      ? 'bg-white text-gray-900 hover:bg-gray-100'
                      : 'bg-accent text-white hover:bg-accent/90 hover:scale-105'
                  }`}
                >
                  {isCurrentPlan ? 'Current Plan' : plan.price === 0 ? 'Current Plan' : 'Upgrade Now'}
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {/* FAQ */}
      <div className="floating-card p-4">
        <h3 className="font-semibold text-text-primary mb-3">Frequently Asked Questions</h3>
        <div className="space-y-3 text-sm">
          <div>
            <h4 className="font-medium text-text-primary">Can I cancel anytime?</h4>
            <p className="text-text-secondary">Yes, you can cancel your subscription at any time. You'll continue to have access until the end of your billing period.</p>
          </div>
          <div>
            <h4 className="font-medium text-text-primary">How does artist support work?</h4>
            <p className="text-text-secondary">With the Artist Supporter plan, a portion of your subscription goes directly to the artists you listen to most.</p>
          </div>
          <div>
            <h4 className="font-medium text-text-primary">What payment methods do you accept?</h4>
            <p className="text-text-secondary">We accept all major credit cards, PayPal, and Apple Pay.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SubscriptionPage