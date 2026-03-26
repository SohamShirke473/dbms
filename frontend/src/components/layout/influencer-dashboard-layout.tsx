import { useLocation, Link } from "wouter"
import { useAuthStore } from "@/store/auth"
import { Button } from "@/components/ui/button"

interface DashboardLayoutProps {
  children: React.ReactNode
}

export function InfluencerDashboardLayout({ children }: DashboardLayoutProps) {
  const [location] = useLocation()
  const { user, logout } = useAuthStore()

  const handleLogout = () => {
    logout()
    window.location.href = "/"
  }

  const navItems = [
    { href: "/influencer/dashboard/campaigns", label: "Browse Campaigns" },
    { href: "/influencer/dashboard/collaborations", label: "My Collaborations" },
    { href: "/influencer/dashboard/content", label: "Submit Content" },
  ]

  return (
    <div className="min-h-screen flex">
      <aside className="w-64 border-r bg-card p-4">
        <h2 className="text-xl font-bold mb-6">Influencer Dashboard</h2>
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
          <p className="text-sm text-muted-foreground mb-2">{user?.name}</p>
          <p className="text-xs text-muted-foreground mb-2">{user?.email}</p>
          <Button variant="outline" onClick={handleLogout} className="w-full">
            Logout
          </Button>
        </div>
      </aside>
      <main className="flex-1 p-8">{children}</main>
    </div>
  )
}