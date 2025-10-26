"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Sidebar } from "@/components/sidebar"
import { StatCard } from "@/components/stat-card"
import { NotificationPanel } from "@/components/notification-panel"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, AlertTriangle, GraduationCap, Bell, BarChart, Settings } from "lucide-react"
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart as RechartsBarChart, Bar, XAxis, YAxis, Tooltip, Legend } from "recharts"

const sidebarItems = [
  { label: "Overview", icon: BarChart, href: "/dashboard/admin" },
  { label: "Users", icon: Users, href: "/dashboard/admin" },
  { label: "Alerts", icon: Bell, href: "/dashboard/admin" },
  { label: "Settings", icon: Settings, href: "/dashboard/admin" },
]

const riskData = [
  { name: "Low Risk", value: 120, color: "#10b981" },
  { name: "Medium Risk", value: 45, color: "#f59e0b" },
  { name: "High Risk", value: 15, color: "#ef4444" },
]

const performanceData = [
  { program: "Computer Science", avgGpa: 3.4, students: 45 },
  { program: "Engineering", avgGpa: 3.2, students: 38 },
  { program: "Business", avgGpa: 3.6, students: 52 },
  { program: "Arts", avgGpa: 3.5, students: 28 },
]

const notifications = [
  { id: "1", message: "15 students flagged as high-risk", time: "2 hours ago", type: "warning" as const },
  { id: "2", message: "New faculty member added", time: "5 hours ago", type: "info" as const },
  { id: "3", message: "Semester analytics ready", time: "1 day ago", type: "success" as const },
]

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="min-h-screen bg-background">
      <Navbar role="ADMIN" userName="Admin User" onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex">
        <Sidebar items={sidebarItems} isOpen={sidebarOpen} />
        <main className="flex-1 p-6 md:ml-0">
          <div className="mb-6">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-fuchsia-500 to-purple-600 bg-clip-text text-transparent">
              Admin Dashboard
            </h1>
            <p className="text-muted-foreground">Manage users, analytics, and system alerts</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <StatCard
              title="Total Students"
              value="180"
              icon={Users}
              gradient="from-fuchsia-500 to-purple-600"
            />
            <StatCard
              title="High-Risk Cases"
              value="15"
              icon={AlertTriangle}
              gradient="from-rose-500 to-red-600"
            />
            <StatCard
              title="Faculty Count"
              value="24"
              icon={GraduationCap}
              gradient="from-emerald-500 to-teal-600"
            />
            <StatCard
              title="Alerts Sent"
              value="37"
              icon={Bell}
              gradient="from-amber-500 to-orange-600"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Student Risk Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={riskData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }: any) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {riskData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <NotificationPanel notifications={notifications} />
          </div>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Program Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <RechartsBarChart data={performanceData}>
                  <XAxis dataKey="program" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="avgGpa" fill="#a855f7" name="Average GPA" />
                  <Bar dataKey="students" fill="#ec4899" name="Students" />
                </RechartsBarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}
