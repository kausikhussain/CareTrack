"use client"

import { Activity, LayoutDashboard, Pill, FileText, Calendar, Bell, LogOut, BarChart3, ScanLine } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { AIWidget } from "@/components/AIWidget"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Smart Scan", href: "/dashboard/upload", icon: ScanLine },
    { name: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
    { name: "Prescriptions", href: "/dashboard/prescriptions", icon: FileText },
    { name: "Medicines", href: "/dashboard/medicines", icon: Pill },
    { name: "Appointments", href: "/dashboard/appointments", icon: Calendar },
    { name: "Reports", href: "/dashboard/reports", icon: Activity },
  ]

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950/50">
      <header className="sticky top-0 z-40 border-b bg-background shadow-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Link href="/dashboard" className="flex items-center gap-2">
              <Activity className="h-6 w-6 text-blue-600" />
              <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                CareTrack
              </span>
            </Link>
          </div>
          
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-600"></span>
            </Button>
            <ThemeToggle />
            <div className="h-8 w-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold text-sm">
              JD
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto flex-1 items-start md:grid md:grid-cols-[220px_minmax(0,1fr)] md:gap-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10 px-4 sm:px-6 lg:px-8 py-8">
        <aside className="fixed top-20 z-30 -ml-2 hidden h-[calc(100vh-5rem)] w-full shrink-0 overflow-y-auto border-r md:sticky md:block">
          <div className="py-6 pr-6">
            <nav className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    pathname === item.href
                      ? "bg-blue-100 text-blue-900 dark:bg-blue-900/30 dark:text-blue-200"
                      : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                  }`}
                >
                  <item.icon className={`h-4 w-4 ${pathname === item.href ? "text-blue-600 dark:text-blue-400" : "text-slate-500"}`} />
                  {item.name}
                </Link>
              ))}
            </nav>
            
            <div className="mt-8 pt-8 border-t">
              <Link href="/">
                <Button variant="ghost" className="w-full justify-start text-red-600 dark:text-red-400 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/50">
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </Button>
              </Link>
            </div>
          </div>
        </aside>
        
        <main className="flex w-full flex-col overflow-hidden">
          {children}
        </main>
      </div>
      <AIWidget />
    </div>
  )
}
