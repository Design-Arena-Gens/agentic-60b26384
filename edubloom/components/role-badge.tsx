import { Badge } from "@/components/ui/badge"

export type Role = "ADMIN" | "FACULTY" | "STUDENT" | "GUARDIAN" | "SUPERADMIN"

const roleGradients = {
  ADMIN: "from-fuchsia-500 to-purple-600",
  FACULTY: "from-emerald-500 to-teal-600",
  STUDENT: "from-sky-500 to-indigo-600",
  GUARDIAN: "from-amber-500 to-orange-600",
  SUPERADMIN: "from-rose-500 to-red-600",
}

export function RoleBadge({ role }: { role: Role }) {
  return (
    <Badge className={`bg-gradient-to-r ${roleGradients[role]} text-white border-0`}>
      {role}
    </Badge>
  )
}
