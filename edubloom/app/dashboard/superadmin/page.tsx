"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Sidebar } from "@/components/sidebar"
import { StatCard } from "@/components/stat-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, Users, Globe, Shield, BarChart, Settings } from "lucide-react"
import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Button } from "@/components/ui/button"

const sidebarItems = [
  { label: "Overview", icon: BarChart, href: "/dashboard/superadmin" },
  { label: "Institutions", icon: Building2, href: "/dashboard/superadmin" },
  { label: "Policies", icon: Shield, href: "/dashboard/superadmin" },
  { label: "Settings", icon: Settings, href: "/dashboard/superadmin" },
]

const institutions = [
  { id: 1, name: "Springfield University", region: "North America", students: 15000, status: "Active" },
  { id: 2, name: "Oxford Academy", region: "Europe", students: 8500, status: "Active" },
  { id: 3, name: "Tokyo Institute", region: "Asia", students: 12000, status: "Active" },
  { id: 4, name: "Melbourne College", region: "Oceania", students: 6500, status: "Active" },
]

const regionData = [
  { region: "North America", institutions: 45, students: 125000 },
  { region: "Europe", institutions: 38, students: 98000 },
  { region: "Asia", institutions: 52, students: 156000 },
  { region: "Oceania", institutions: 18, students: 42000 },
]

export default function SuperAdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="min-h-screen bg-background">
      <Navbar role="SUPERADMIN" userName="Super Admin" onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex">
        <Sidebar items={sidebarItems} isOpen={sidebarOpen} />
        <main className="flex-1 p-6 md:ml-0">
          <div className="mb-6">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-rose-500 to-red-600 bg-clip-text text-transparent">
              Super Admin Dashboard
            </h1>
            <p className="text-muted-foreground">Manage institutions and global policies</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <StatCard
              title="Total Institutions"
              value="153"
              icon={Building2}
              gradient="from-rose-500 to-red-600"
            />
            <StatCard
              title="Total Students"
              value="421K"
              icon={Users}
              gradient="from-purple-500 to-pink-600"
            />
            <StatCard
              title="Active Regions"
              value="4"
              icon={Globe}
              gradient="from-sky-500 to-indigo-600"
            />
            <StatCard
              title="Policy Updates"
              value="12"
              icon={Shield}
              gradient="from-emerald-500 to-teal-600"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <Card>
              <CardHeader>
                <CardTitle>Regional Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsBarChart data={regionData}>
                    <XAxis dataKey="region" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="institutions" fill="#ef4444" name="Institutions" />
                    <Bar dataKey="students" fill="#ec4899" name="Students (scaled)" />
                  </RechartsBarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Policy Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border-l-4 border-rose-500 pl-4 py-2">
                    <h3 className="font-semibold mb-1">Data Privacy Compliance</h3>
                    <p className="text-sm text-muted-foreground">All institutions meeting GDPR standards</p>
                  </div>
                  <div className="border-l-4 border-emerald-500 pl-4 py-2">
                    <h3 className="font-semibold mb-1">Security Updates</h3>
                    <p className="text-sm text-muted-foreground">98% of systems on latest security patch</p>
                  </div>
                  <div className="border-l-4 border-amber-500 pl-4 py-2">
                    <h3 className="font-semibold mb-1">Access Control Review</h3>
                    <p className="text-sm text-muted-foreground">Quarterly audit completed successfully</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                Institutions Overview
              </CardTitle>
              <Button className="bg-gradient-to-r from-rose-500 to-red-600">
                Add Institution
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {institutions.map((inst) => (
                  <div key={inst.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent transition-colors">
                    <div className="flex-1">
                      <h3 className="font-semibold">{inst.name}</h3>
                      <p className="text-sm text-muted-foreground">{inst.region}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm font-medium">{inst.students.toLocaleString()} Students</p>
                        <p className="text-xs text-muted-foreground">Status: {inst.status}</p>
                      </div>
                      <Button variant="outline" size="sm">
                        Manage
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}
