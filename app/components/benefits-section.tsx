
'use client'

import { Users, BookOpen, Heart, Lightbulb, MessageCircle, Star } from 'lucide-react'

const benefits = [
  {
    icon: Users,
    title: "Perfect for Complete Beginners",
    description: "Never budgeted before? No problem! We start from absolute zero and explain everything in plain English. No confusing financial jargon or complicated formulas."
  },
  {
    icon: Heart,
    title: "Real-Life Relatable Tips",
    description: "Learn how to handle everyday situations like splitting restaurant bills, planning for Christmas gifts, or saving for that vacation without breaking the bank."
  },
  {
    icon: BookOpen,
    title: "Practical Worksheets Included",
    description: "Get hands-on with our proven worksheets and templates. Fill them out as you go and watch your financial picture become crystal clear."
  },
  {
    icon: Lightbulb,
    title: "Smart Money Hacks",
    description: "Discover simple tricks like the 'Pay Yourself First' method and how to make saving automatic so you don't even have to think about it."
  },
  {
    icon: MessageCircle,
    title: "AI-Powered Assistance Available",
    description: "Get instant answers to your budgeting questions with our optional Budget Buddy AI. It's like having a financial coach in your pocket 24/7."
  },
  {
    icon: Star,
    title: "Build Confidence with Money",
    description: "Stop feeling anxious about your finances. You'll gain the confidence to make smart money decisions and actually enjoy managing your budget."
  }
]

const testimonials = [
  {
    name: "Sarah M.",
    text: "I went from overdraft fees every month to having $500 in savings! The course made everything so simple.",
    savings: "$500 saved"
  },
  {
    name: "Mike T.",
    text: "Finally understand where my money was going. Cut $200/month in unnecessary spending without feeling deprived.",
    savings: "$200/month saved"
  },
  {
    name: "Lisa K.",
    text: "Built my first emergency fund in just 6 weeks. The worksheets made it so easy to track my progress.",
    savings: "$1,000 emergency fund"
  }
]

export default function BenefitsSection() {
  return (
    <section className="bg-white">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">
            Why This Course Works for Beginners
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We know money can feel overwhelming. That's why we've designed this course specifically for people who've never budgeted before or have tried and failed with complicated systems.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {benefits?.map((benefit, index) => {
            const IconComponent = benefit?.icon
            return (
              <div key={index} className="card text-center group hover:border-orange-200 transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-yellow-400 text-white rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  {IconComponent && <IconComponent className="w-8 h-8" />}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  {benefit?.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {benefit?.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* Testimonials */}
        <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-2xl p-8 md:p-12">
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-12">
            What Our Students Are Saying
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials?.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">
                  "{testimonial?.text}"
                </p>
                <div className="border-t pt-4">
                  <div className="font-semibold text-gray-800">{testimonial?.name}</div>
                  <div className="text-sm text-green-600 font-medium">{testimonial?.savings}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gray-800 text-white rounded-2xl p-8 md:p-12">
            <h3 className="text-3xl font-bold mb-4">
              Ready to Transform Your Finances?
            </h3>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join over 1,200 students who've already taken control of their money. Your future self will thank you for starting today.
            </p>
            <button 
              onClick={() => {
                const element = document.getElementById('pricing')
                element?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="btn-primary text-xl px-12 py-6"
            >
              Get Started Now - Just $9.99
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
