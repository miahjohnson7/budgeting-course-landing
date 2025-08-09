
'use client'

import { useState } from 'react'
import { Bot, CheckCircle, TrendingUp, MessageSquare, Zap, X } from 'lucide-react'

export default function UpsellSection() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const features = [
    "24/7 instant answers to your budgeting questions",
    "Expense tracking reminders and tips",
    "Personalized saving suggestions based on your spending",
    "Accountability check-ins to keep you motivated",
    "Smart alerts for overspending and bill due dates"
  ]

  const handleAddToCart = () => {
    // This would integrate with actual payment processing
    console.log('Adding Budget Buddy AI to cart...')
    setIsModalOpen(true)
  }

  return (
    <section className="bg-gradient-to-br from-green-50 to-blue-50">
      <div className="section-container">
        <div className="max-w-4xl mx-auto">
          {/* Main Upsell Card */}
          <div 
            className={`bg-white rounded-2xl shadow-xl p-8 md:p-12 border-2 transition-all duration-300 ${
              isHovered ? 'border-green-400 shadow-2xl' : 'border-green-200'
            }`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Badge */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-medium">
                <Zap className="w-4 h-4" />
                90% of students add this for faster results!
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Side - Content */}
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-blue-500 text-white rounded-2xl flex items-center justify-center">
                    <Bot className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-gray-800">Budget Buddy AI</h3>
                    <p className="text-green-600 font-medium">Your Personal Finance Assistant</p>
                  </div>
                </div>

                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  Budget Buddy AI tracks your expenses, gives personalized tips, and keeps you accountable. 
                  It's like having a financial coach available 24/7 to answer questions and guide your progress.
                </p>

                <div className="space-y-3 mb-8">
                  {features?.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Pricing */}
                <div className="bg-green-50 rounded-xl p-6 mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="text-sm text-gray-600">Add Budget Buddy AI for just:</div>
                      <div className="text-3xl font-bold text-green-600">$5</div>
                      <div className="text-sm text-gray-500">One-time payment • Lifetime access</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-600">Bundle Price:</div>
                      <div className="text-lg font-semibold text-gray-800">Course + AI = $12.99</div>
                      <div className="text-sm text-gray-600">Best value option</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side - Interactive Preview */}
              <div className="bg-gray-900 rounded-2xl p-6 text-white">
                <div className="flex items-center gap-3 mb-6">
                  <Bot className="w-6 h-6 text-green-400" />
                  <span className="font-medium">Budget Buddy AI Preview</span>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-gray-800 rounded-lg p-4">
                    <div className="text-sm text-gray-400 mb-2">You:</div>
                    <div className="text-white">I spent $15 on lunch today. Is that okay?</div>
                  </div>
                  
                  <div className="bg-green-600 rounded-lg p-4">
                    <div className="text-sm text-green-200 mb-2">Budget Buddy:</div>
                    <div className="text-white">
                      That puts you at $45 for dining out this week, which is within your $60 budget! 
                      You have $15 left for the rest of the week. Great job staying on track! 🎉
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-green-400 text-sm">
                    <TrendingUp className="w-4 h-4" />
                    <span>Instant feedback • Smart suggestions • Always helpful</span>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="text-center mt-12">
              <button 
                onClick={handleAddToCart}
                className="btn-secondary text-xl px-12 py-6 inline-flex items-center gap-3 hover:bg-green-400 hover:text-white transition-all duration-300"
              >
                <Bot className="w-6 h-6" />
                Add Budget Buddy AI - Just $5
              </button>
              <p className="text-sm text-gray-600 mt-4">
                Bundle now and save time on your financial journey!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full">
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-2xl font-bold text-gray-800">Great Choice!</h4>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8" />
              </div>
              <p className="text-lg text-gray-700 mb-6">
                Budget Buddy AI has been added to your bundle. You'll get both the course and AI assistant for just $12.99!
              </p>
              <button 
                onClick={() => {
                  setIsModalOpen(false)
                  const element = document.getElementById('pricing')
                  element?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="btn-primary w-full"
              >
                Continue to Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
