"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Sidebar } from "@/components/sidebar"
import { StatCard } from "@/components/stat-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, User, Calendar, AlertTriangle, FileText } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts"

const sidebarItems = [
  { label: "Overview", icon: BarChart, href: "/dashboard/guardian" },
  { label: "Notes", icon: FileText, href: "/dashboard/guardian" },
  { label: "Reports", icon: Calendar, href: "/dashboard/guardian" },
]

const performanceData = [
  { month: "Sep", gpa: 3.2, attendance: 85 },
  { month: "Oct", gpa: 3.3, attendance: 88 },
  { month: "Nov", gpa: 3.4, attendance: 90 },
  { month: "Dec", gpa: 3.5, attendance: 92 },
]

const notes = [
  { id: 1, date: "2024-10-20", author: "Dr. Sarah Johnson", text: "Excellent progress in Computer Science fundamentals. Very engaged in class discussions." },
  { id: 2, date: "2024-10-15", author: "Prof. Michael Chen", text: "Great improvement in attendance. Keep encouraging consistent participation." },
  { id: 3, date: "2024-10-10", author: "Dr. Sarah Johnson", text: "Recommended additional tutoring sessions for advanced topics." },
]

export default function GuardianDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="min-h-screen bg-background">
      <Navbar role="GUARDIAN" userName="Parent - John Doe" onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex">
        <Sidebar items={sidebarItems} isOpen={sidebarOpen} />
        <main className="flex-1 p-6 md:ml-0">
          <div className="mb-6">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent">
              Guardian Dashboard
            </h1>
            <p className="text-muted-foreground">Monitor your child's academic progress</p>
          </div>

          <Card className="mb-6 bg-gradient-to-r from-amber-500 to-orange-600 text-white border-0">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <User className="h-12 w-12" />
                <div>
                  <h2 className="text-2xl font-bold">John Doe Jr.</h2>
                  <p className="text-white/90">Computer Science, Sophomore</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <StatCard
              title="Current GPA"
              value="3.5"
              icon={BarChart}
              gradient="from-amber-500 to-orange-600"
            />
            <StatCard
              title="Attendance"
              value="92%"
              icon={Calendar}
              gradient="from-emerald-500 to-teal-600"
            />
            <StatCard
              title="Risk Level"
              value="Low"
              icon={AlertTriangle}
              gradient="from-green-500 to-emerald-600"
            />
            <StatCard
              title="Faculty Notes"
              value="3"
              icon={FileText}
              gradient="from-sky-500 to-indigo-600"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Performance Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={performanceData}>
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="gpa" stroke="#f59e0b" strokeWidth={2} name="GPA" />
                    <Line type="monotone" dataKey="attendance" stroke="#10b981" strokeWidth={2} name="Attendance %" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Faculty Notes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 max-h-[300px] overflow-y-auto">
                  {notes.map((note) => (
                    <div key={note.id} className="border-l-4 border-amber-500 pl-4 py-2">
                      <div className="flex justify-between items-start mb-2">
                        <p className="text-sm font-semibold">{note.author}</p>
                        <p className="text-xs text-muted-foreground">{note.date}</p>
                      </div>
                      <p className="text-sm">{note.text}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
