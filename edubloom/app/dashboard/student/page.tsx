"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Sidebar } from "@/components/sidebar"
import { StatCard } from "@/components/stat-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, TrendingUp, Calendar, Award } from "lucide-react"
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, Legend } from "recharts"

const sidebarItems = [
  { label: "Overview", icon: BarChart, href: "/dashboard/student" },
  { label: "Progress", icon: TrendingUp, href: "/dashboard/student" },
  { label: "Schedule", icon: Calendar, href: "/dashboard/student" },
]

const performanceData = [
  { month: "Sep", gpa: 3.2, attendance: 85, quizAvg: 75 },
  { month: "Oct", gpa: 3.3, attendance: 88, quizAvg: 78 },
  { month: "Nov", gpa: 3.4, attendance: 90, quizAvg: 82 },
  { month: "Dec", gpa: 3.5, attendance: 92, quizAvg: 85 },
]

const riskData = [
  { name: "Risk", value: 27, color: "#ef4444" },
  { name: "Safe", value: 73, color: "#10b981" },
]

export default function StudentDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const riskScore = 0.27

  return (
    <div className="min-h-screen bg-background">
      <Navbar role="STUDENT" userName="John Doe" onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex">
        <Sidebar items={sidebarItems} isOpen={sidebarOpen} />
        <main className="flex-1 p-6 md:ml-0">
          <div className="mb-6">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-sky-500 to-indigo-600 bg-clip-text text-transparent">
              Student Dashboard
            </h1>
            <p className="text-muted-foreground">Track your progress and performance</p>
          </div>

          <Card className="mb-6 bg-gradient-to-r from-sky-500 to-indigo-600 text-white border-0">
            <CardContent className="pt-6">
              <div className="text-center">
                <h2 className="text-2xl font-bold mb-2">Keep Growing with EduBloom</h2>
                <p className="text-white/90">Your dedication to learning inspires us all</p>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <StatCard
              title="Current GPA"
              value="3.5"
              icon={Award}
              gradient="from-sky-500 to-indigo-600"
            />
            <StatCard
              title="Attendance"
              value="92%"
              icon={Calendar}
              gradient="from-emerald-500 to-teal-600"
            />
            <StatCard
              title="Quiz Average"
              value="85%"
              icon={TrendingUp}
              gradient="from-amber-500 to-orange-600"
            />
            <StatCard
              title="Risk Score"
              value={`${(riskScore * 100).toFixed(0)}%`}
              icon={BarChart}
              gradient={riskScore > 0.5 ? "from-rose-500 to-red-600" : "from-emerald-500 to-teal-600"}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>AI Risk Meter</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={riskData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      fill="#8884d8"
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {riskData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="text-center mt-4">
                  <p className="text-2xl font-bold text-green-500">{(riskScore * 100).toFixed(0)}%</p>
                  <p className="text-sm text-muted-foreground">Low Risk - Keep up the great work!</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Performance Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={performanceData}>
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="gpa" stroke="#3b82f6" strokeWidth={2} name="GPA" />
                    <Line type="monotone" dataKey="attendance" stroke="#10b981" strokeWidth={2} name="Attendance %" />
                    <Line type="monotone" dataKey="quizAvg" stroke="#f59e0b" strokeWidth={2} name="Quiz Avg %" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
