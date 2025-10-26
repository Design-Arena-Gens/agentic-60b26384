import Link from "next/link"
import { Button } from "@/components/ui/button"
import { GraduationCap, TrendingUp, Users, Shield } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-600">
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg bg-white/10 border-b border-white/20">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-3xl">🌸</span>
            <span className="font-bold text-2xl text-white">EduBloom</span>
          </div>
          <Link href="/login">
            <Button variant="secondary" size="lg">
              Login
            </Button>
          </Link>
        </div>
      </nav>

      <main className="container mx-auto px-4 pt-32 pb-16">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-2xl">
              Nurturing Growth Through Data-Driven Guidance
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto">
              AI-powered education analytics platform that helps institutions, faculty, students, and guardians understand and improve academic performance.
            </p>
          </div>

          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/login">
              <Button size="lg" className="text-lg px-8 py-6 bg-white text-purple-600 hover:bg-white/90">
                Get Started
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 bg-white/10 text-white border-white/30 hover:bg-white/20">
              Learn More
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            <FeatureCard
              icon={<GraduationCap className="h-8 w-8" />}
              title="Smart Analytics"
              description="AI-driven insights into student performance"
            />
            <FeatureCard
              icon={<TrendingUp className="h-8 w-8" />}
              title="Risk Prediction"
              description="Early intervention through predictive modeling"
            />
            <FeatureCard
              icon={<Users className="h-8 w-8" />}
              title="Multi-Role Support"
              description="Dashboards for admins, faculty, students & guardians"
            />
            <FeatureCard
              icon={<Shield className="h-8 w-8" />}
              title="Secure & Private"
              description="Enterprise-grade security and data protection"
            />
          </div>
        </div>
      </main>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-lg p-6 text-white hover:bg-white/20 transition-all">
      <div className="mb-4 text-white/80">{icon}</div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-white/70">{description}</p>
    </div>
  )
}
