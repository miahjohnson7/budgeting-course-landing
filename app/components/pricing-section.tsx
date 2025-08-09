
'use client'

import { Check, CreditCard, Shield, Download, Bot } from 'lucide-react'

export default function PricingSection() {
  const handlePurchase = (product: string) => {
    // TODO: Replace with actual Gumroad checkout URLs when available
    if (product === 'course') {
      // Course only - $9.99
      alert('Checkout coming soon! Get ready to transform your finances.')
    } else if (product === 'bundle') {
      // Complete bundle - $12.99  
      alert('Checkout coming soon! Get ready to transform your finances.')
    }
  }

  const courseFeatures = [
    "8 comprehensive video modules",
    "Downloadable worksheets & templates",
    "Budget tracking sheets",
    "Goal-setting exercises",
    "Lifetime access to all content",
    "All future updates included",
    "Instant download after purchase"
  ]

  const bundleFeatures = [
    "Everything in the course above",
    "Budget Buddy AI assistant",
    "24/7 instant answers",
    "Personalized expense tracking",
    "Smart saving suggestions",
    "Accountability reminders",
    "Instant download after purchase"
  ]

  return (
    <section id="pricing" className="bg-gradient-to-b from-white to-orange-50">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">
            Simple, Honest Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            No monthly fees, no hidden costs. Pay once and get lifetime access to everything you need to transform your finances.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Course Only */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                Budgeting Basics Course
              </h3>
              <p className="text-gray-600 mb-6">
                Perfect for getting started with budgeting
              </p>
              <div className="text-5xl font-bold text-orange-500 mb-2">$9.99</div>
              <div className="text-sm text-gray-500">One-time payment</div>
            </div>

            <ul className="space-y-4 mb-8">
              {courseFeatures?.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>

            <button 
              onClick={() => handlePurchase('course')}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium py-4 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
            >
              <CreditCard className="w-5 h-5" />
              Get the Course - $9.99
            </button>

            <div className="flex items-center justify-center gap-2 mt-4 text-sm text-gray-500">
              <Shield className="w-4 h-4" />
              <span>Instant access, lifetime use</span>
            </div>
          </div>

          {/* Bundle - Recommended */}
          <div className="bg-gradient-to-br from-green-500 to-blue-600 text-white rounded-2xl shadow-xl p-8 relative border-4 border-yellow-400">
            {/* Popular Badge */}
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <div className="bg-yellow-400 text-gray-800 px-6 py-2 rounded-full text-sm font-bold">
                MOST POPULAR - BEST VALUE
              </div>
            </div>

            <div className="text-center mb-8 mt-4">
              <h3 className="text-2xl font-bold mb-2">
                Complete Bundle
              </h3>
              <p className="text-green-100 mb-6">
                Course + Budget Buddy AI Assistant
              </p>
              <div className="text-5xl font-bold text-white mb-2">$12.99</div>
              <div className="text-sm text-green-200">One-time payment • Course + AI Assistant</div>
            </div>

            <ul className="space-y-4 mb-8">
              {bundleFeatures?.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-300 flex-shrink-0 mt-0.5" />
                  <span className="text-white">{feature}</span>
                </li>
              ))}
            </ul>

            <button 
              onClick={() => handlePurchase('bundle')}
              className="w-full bg-white text-green-600 hover:bg-gray-100 font-bold py-4 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
            >
              <Bot className="w-5 h-5" />
              Get Bundle - $12.99
            </button>

            <div className="flex items-center justify-center gap-2 mt-4 text-sm text-green-200">
              <Shield className="w-4 h-4" />
              <span>Instant access, lifetime use</span>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="text-center mt-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="flex flex-col items-center">
              <Download className="w-12 h-12 text-orange-500 mb-4" />
              <h4 className="font-semibold text-gray-800 mb-2">Instant Access</h4>
              <p className="text-gray-600 text-sm">
                Download immediately after purchase
              </p>
            </div>
            <div className="flex flex-col items-center">
              <Shield className="w-12 h-12 text-green-500 mb-4" />
              <h4 className="font-semibold text-gray-800 mb-2">Lifetime Access</h4>
              <p className="text-gray-600 text-sm">
                Yours forever - no subscriptions or hidden fees
              </p>
            </div>
            <div className="flex flex-col items-center">
              <CreditCard className="w-12 h-12 text-blue-500 mb-4" />
              <h4 className="font-semibent text-gray-800 mb-2">Secure Payment</h4>
              <p className="text-gray-600 text-sm">
                Powered by Gumroad - your data is safe
              </p>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center mt-16">
          <div className="bg-gray-800 text-white rounded-2xl p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">
              Still not sure? Here's what you get today:
            </h3>
            <p className="text-gray-300 mb-6">
              Complete step-by-step system to go from financial stress to financial confidence in just 30 days. 
              Over 1,200 students have already transformed their money situation. Your turn!
            </p>
            <button 
              onClick={() => handlePurchase('bundle')}
              className="btn-primary text-xl px-12 py-6"
            >
              Start Your Financial Transformation - $12.99
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
