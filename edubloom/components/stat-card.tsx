import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LucideIcon } from "lucide-react"

interface StatCardProps {
  title: string
  value: string | number
  icon: LucideIcon
  gradient?: string
}

export function StatCard({ title, value, icon: Icon, gradient }: StatCardProps) {
  return (
    <Card className={`bg-gradient-to-br ${gradient || 'from-slate-800 to-slate-900'} border-0 text-white backdrop-blur-xl bg-opacity-50`}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-white/80" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
      </CardContent>
    </Card>
  )
}
