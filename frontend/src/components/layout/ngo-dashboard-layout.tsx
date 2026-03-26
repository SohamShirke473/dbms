import { useLocation, Link } from "wouter"
import { useAuthStore } from "@/store/auth"
import { Button } from "@/components/ui/button"

interface DashboardLayoutProps {
  children: React.ReactNode
}

export function NgoDashboardLayout({ children }: DashboardLayoutProps) {
  const [location] = useLocation()
  const { user, logout } = useAuthStore()

  const handleLogout = () => {
    logout()
    window.location.href = "/"
  }

  const navItems = [
    { href: "/ngo/dashboard/campaigns", label: "Campaigns" },
    { href: "/ngo/dashboard/collaborations", label: "Collaborations" },
    { href: "/ngo/dashboard/content", label: "Content" },
    { href: "/ngo/dashboard/reports", label: "Reports" },
  ]

  return (
    <div className="min-h-screen flex">
      <aside className="w-64 border-r bg-card p-4">
        <h2 className="text-xl font-bold mb-6">NGO Dashboard</h2>
        <nav className="space-y-2">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <Button
                variant={location === item.href ? "default" : "ghost"}
                className="w-full justify-start"
              >
                {item.label}
              </Button>
            </Link>
          ))}
        </nav>
        <div className="mt-8 pt-4 border-t">
          <p className="text-sm text-muted-foreground mb-2">{user?.email}</p>
          <Button variant="outline" onClick={handleLogout} className="w-full">
            Logout
          </Button>
        </div>
      </aside>
      <main className="flex-1 p-8">{children}</main>
    </div>
  )
}