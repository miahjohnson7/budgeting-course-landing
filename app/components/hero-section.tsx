
'use client'

import { ArrowRight, Star } from 'lucide-react'

export default function HeroSection() {
  const scrollToPricing = () => {
    const element = document.getElementById('pricing')
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="hero-background min-h-screen flex items-center">
      <div className="section-container text-center text-white">
        <div className="max-w-4xl mx-auto">
          {/* Testimonial Stars */}
          <div className="flex justify-center items-center mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-yellow-300 text-yellow-300" />
            ))}
            <span className="ml-2 text-sm text-yellow-100">
              Loved by 1,200+ students
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            From Broke to Balanced in{' '}
            <span className="text-white bg-orange-500 px-3 py-1 rounded-lg font-bold shadow-lg">30 Days</span>
          </h1>
          
          <h2 className="text-xl md:text-2xl mb-8 font-normal text-yellow-100">
            Budgeting Made Simple for Beginners!
          </h2>

          {/* Subheadline */}
          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto leading-relaxed text-white/90">
            If you're tired of living paycheck to paycheck, this easy course will help you take control with practical steps, no fancy jargon needed.{' '}
            <span className="font-semibold text-yellow-300">Just $9.99</span> – start today!
          </p>

          {/* CTA Button */}
          <div className="mb-12">
            <button 
              onClick={scrollToPricing}
              className="btn-primary text-xl px-12 py-6 inline-flex items-center gap-3 shadow-2xl"
            >
              Enroll Now
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-300 mb-2">30 Days</div>
              <div className="text-white/80">Complete Transformation</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-300 mb-2">8 Modules</div>
              <div className="text-white/80">Step-by-Step Guidance</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-300 mb-2">Instant</div>
              <div className="text-white/80">Lifetime Access</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
