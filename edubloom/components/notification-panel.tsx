"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bell } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface Notification {
  id: string
  message: string
  time: string
  type: "info" | "warning" | "success"
}

interface NotificationPanelProps {
  notifications: Notification[]
}

export function NotificationPanel({ notifications }: NotificationPanelProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="h-5 w-5" />
          Notifications
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {notifications.length === 0 ? (
          <p className="text-sm text-muted-foreground">No new notifications</p>
        ) : (
          notifications.map((notif) => (
            <div key={notif.id} className="flex flex-col gap-1 border-b pb-3 last:border-0">
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm flex-1">{notif.message}</p>
                <Badge variant={notif.type === "warning" ? "destructive" : "secondary"}>
                  {notif.type}
                </Badge>
              </div>
              <span className="text-xs text-muted-foreground">{notif.time}</span>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  )
}
