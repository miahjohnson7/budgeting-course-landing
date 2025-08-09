
'use client'

import { Bot, MessageCircle, Sparkles } from 'lucide-react'

export default function BudgetBuddyIntegration() {
  return (
    <section className="bg-gradient-to-br from-blue-900 to-purple-900 text-white">
      <div className="w-full px-4 py-16">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Bot className="w-10 h-10 text-blue-400" />
            <h2 className="text-4xl font-bold">
              Try Budget Buddy AI Right Now
            </h2>
            <Sparkles className="w-8 h-8 text-yellow-400" />
          </div>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto">
            Get a taste of what Budget Buddy AI can do for you. Ask it questions about budgeting, saving, or managing expenses. 
            This is the same AI that comes with the complete bundle!
          </p>
        </div>

        {/* Chatbot Integration */}
        <div className="w-full">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 flex items-center gap-3">
              <MessageCircle className="w-6 h-6" />
              <span className="font-semibold">Budget Buddy AI - Free Preview</span>
              <div className="ml-auto bg-green-500 text-white px-3 py-1 rounded-full text-sm">
                Live
              </div>
            </div>
            
            <div className="p-0">
              <iframe
                src="https://apps.abacus.ai/chatllm/?appId=12a5c9da58&hideTopBar=2"
                className="w-full border-0"
                style={{ minHeight: '800px' }}
                title="Budget Buddy AI Chatbot"
                allow="microphone; camera"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-top-navigation"
              />
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">
              Love what you see? Get the full experience!
            </h3>
            <p className="text-blue-200 mb-6 text-lg">
              This is just a preview. With the complete bundle, Budget Buddy AI becomes your personal finance assistant, 
              tracking your specific goals and giving you customized advice for YOUR situation.
            </p>
            <button 
              onClick={() => {
                const element = document.getElementById('pricing')
                element?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="btn-primary text-xl px-12 py-6 bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600"
            >
              Get Budget Buddy AI + Course - $12.99
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
