
import { CheckCircle, Clock, Target, TrendingUp, Shield, Calculator, PiggyBank, Trophy } from 'lucide-react'

const modules = [
  {
    number: 1,
    title: "Why Budgeting Matters",
    description: "Discover how tracking your daily coffee runs can lead to big savings. We'll show you real examples of where your money goes and how small changes create massive results.",
    icon: Target,
    duration: "45 min"
  },
  {
    number: 2,
    title: "Assessing Your Current Situation", 
    description: "Learn to evaluate your income and expenses with real examples. No scary spreadsheets – just simple tools that show you exactly where you stand financially.",
    icon: Calculator,
    duration: "60 min"
  },
  {
    number: 3,
    title: "Setting Realistic Goals",
    description: "Set achievable financial goals that actually stick. From paying off that credit card to building your first emergency fund, we'll map your path to success.",
    icon: CheckCircle,
    duration: "40 min"
  },
  {
    number: 4,
    title: "Creating Your First Budget",
    description: "Build a budget that works for YOUR life. We'll use the 50/30/20 rule and show you how to adjust it based on your unique situation and priorities.",
    icon: PiggyBank,
    duration: "75 min"
  },
  {
    number: 5,
    title: "Tracking and Adjusting",
    description: "Master the art of expense tracking without getting overwhelmed. Learn simple apps and methods that take just 5 minutes a day to keep you on track.",
    icon: TrendingUp,
    duration: "50 min"
  },
  {
    number: 6,
    title: "Building an Emergency Fund",
    description: "Start your emergency fund even if you only have $5. We'll show you creative ways to save and where to keep your money so it grows while staying accessible.",
    icon: Shield,
    duration: "55 min"
  },
  {
    number: 7,
    title: "Handling Unexpected Expenses",
    description: "When life throws curveballs, you'll be ready. Learn how to handle car repairs, medical bills, and other surprises without derailing your progress.",
    icon: Clock,
    duration: "45 min"
  },
  {
    number: 8,
    title: "Staying Motivated Long-Term",
    description: "Keep your momentum going beyond 30 days. Discover accountability systems, celebration milestones, and how to turn budgeting into a habit you actually enjoy.",
    icon: Trophy,
    duration: "40 min"
  }
]

export default function CourseOutline() {
  return (
    <section id="course" className="bg-gradient-to-b from-stone-50 to-orange-50">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">
            What You'll Learn in 8 Easy Modules
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Each module is designed to be completed in under an hour, with practical exercises you can do right away. No overwhelming theory – just actionable steps that work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {modules?.map((module) => {
            const IconComponent = module?.icon
            return (
              <div key={module?.number} className="module-card group">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-orange-400 text-white rounded-full flex items-center justify-center font-bold text-lg">
                      {module?.number}
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      {IconComponent && <IconComponent className="w-6 h-6 text-orange-500" />}
                      <h3 className="text-xl font-semibold text-gray-800">
                        {module?.title}
                      </h3>
                    </div>
                    
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {module?.description}
                    </p>
                    
                    <div className="flex items-center gap-2 text-sm text-orange-600">
                      <Clock className="w-4 h-4" />
                      <span>{module?.duration}</span>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="text-center mt-12">
          <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">
              Plus You Get These Bonuses
            </h3>
            <ul className="space-y-3 text-left">
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span>Downloadable budget templates and worksheets</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span>Monthly expense tracking sheets</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span>Goal-setting worksheets with examples</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span>Lifetime access to all updates and new content</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
