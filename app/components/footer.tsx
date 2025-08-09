
import { Mail, Shield, FileText, Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-orange-400 mb-4" style={{ fontFamily: 'Lora, serif' }}>
              Budgeting Basics
            </h3>
            <p className="text-gray-400 mb-4">
              Helping people go from broke to balanced, one budget at a time. Simple, practical financial education for everyone.
            </p>
            <div className="flex items-center gap-2 text-gray-400">
              <Heart className="w-4 h-4 text-red-400" />
              <span className="text-sm">Made with care for your financial future</span>
            </div>
          </div>

          {/* Course Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">What You Get</h4>
            <div className="space-y-3 text-gray-400 text-sm">
              <p>✅ 8 comprehensive video modules</p>
              <p>✅ Downloadable worksheets</p>
              <p>✅ Lifetime access</p>
              <p>✅ All future updates</p>
            </div>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Legal & Policies</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-green-400" />
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </div>
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-blue-400" />
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Terms of Service
                </a>
              </div>

            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 text-sm">
              © 2025 Budgeting Basics. All rights reserved.
            </div>
            
            <div className="text-gray-400 text-sm text-center md:text-right">
              <p className="text-xs">Not financial advice. Educational content only.</p>
            </div>
          </div>
        </div>

        {/* Final Message */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          <p>Remember: The best time to start budgeting was yesterday. The second best time is now. 💪</p>
        </div>
      </div>
    </footer>
  )
}
