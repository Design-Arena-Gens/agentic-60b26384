"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Sidebar } from "@/components/sidebar"
import { NotificationPanel } from "@/components/notification-panel"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Users, AlertTriangle, FileText, MessageSquare } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const sidebarItems = [
  { label: "Students", icon: Users, href: "/dashboard/faculty" },
  { label: "Risk Alerts", icon: AlertTriangle, href: "/dashboard/faculty" },
  { label: "Notes", icon: FileText, href: "/dashboard/faculty" },
]

const students = [
  { id: 1, name: "John Doe", program: "Computer Science", riskScore: 0.75, gpa: 2.8 },
  { id: 2, name: "Jane Smith", program: "Engineering", riskScore: 0.25, gpa: 3.6 },
  { id: 3, name: "Mike Johnson", program: "Business", riskScore: 0.45, gpa: 3.2 },
  { id: 4, name: "Sarah Williams", program: "Arts", riskScore: 0.15, gpa: 3.8 },
]

const notifications = [
  { id: "1", message: "John Doe flagged as high-risk", time: "1 hour ago", type: "warning" as const },
  { id: "2", message: "New counseling note added", time: "3 hours ago", type: "info" as const },
  { id: "3", message: "Attendance report generated", time: "1 day ago", type: "success" as const },
]

export default function FacultyDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [noteText, setNoteText] = useState("")

  const getRiskBadge = (score: number) => {
    if (score >= 0.7) return <Badge variant="destructive">High Risk</Badge>
    if (score >= 0.4) return <Badge className="bg-orange-500">Medium Risk</Badge>
    return <Badge className="bg-green-500">Low Risk</Badge>
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar role="FACULTY" userName="Dr. Sarah Johnson" onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex">
        <Sidebar items={sidebarItems} isOpen={sidebarOpen} />
        <main className="flex-1 p-6 md:ml-0">
          <div className="mb-6">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
              Faculty Dashboard
            </h1>
            <p className="text-muted-foreground">View student risks and manage counseling notes</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Assigned Students
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {students.map((student) => (
                    <div key={student.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent transition-colors">
                      <div className="flex-1">
                        <h3 className="font-semibold">{student.name}</h3>
                        <p className="text-sm text-muted-foreground">{student.program}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-sm font-medium">GPA: {student.gpa}</p>
                          <p className="text-xs text-muted-foreground">Risk: {(student.riskScore * 100).toFixed(0)}%</p>
                        </div>
                        {getRiskBadge(student.riskScore)}
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm">
                              <MessageSquare className="h-4 w-4 mr-2" />
                              Add Note
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Add Counseling Note</DialogTitle>
                              <DialogDescription>
                                Add a note for {student.name}
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div>
                                <Label htmlFor="note">Note</Label>
                                <Input
                                  id="note"
                                  placeholder="Enter counseling note..."
                                  value={noteText}
                                  onChange={(e) => setNoteText(e.target.value)}
                                />
                              </div>
                              <Button className="w-full bg-gradient-to-r from-emerald-500 to-teal-600">
                                Save Note
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <NotificationPanel notifications={notifications} />
          </div>
        </main>
      </div>
    </div>
  )
}
