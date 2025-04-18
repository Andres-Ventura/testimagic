import type React from "react"
import { DashboardHeader } from "@/components/dashboard-header"
import ProtectedRoute from "@/components/auth/protected-route"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ProtectedRoute>
      <div className="flex min-h-screen flex-col">
        <DashboardHeader />
        {children}
      </div>
    </ProtectedRoute>
  )
}
