import { useEffect, useState } from "react"
import { Link } from "wouter"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { campaignApi, type Campaign } from "@/lib/api"

export function LandingPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    campaignApi.getAll()
      .then(setCampaigns)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="min-h-screen">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold">NGO Platform</h1>
          <nav className="flex gap-4">
            <Link href="/ngo/login">
              <Button variant="ghost">NGO Login</Button>
            </Link>
            <Link href="/ngo/register">
              <Button variant="outline">Register NGO</Button>
            </Link>
            <Link href="/influencer/login">
              <Button variant="ghost">Influencer Login</Button>
            </Link>
            <Link href="/influencer/register">
              <Button>Join as Influencer</Button>
            </Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-4">Active Campaigns</h2>
          <p className="text-muted-foreground mb-8">
            Browse campaigns from NGOs looking for influencer partnerships
          </p>
          
          {loading ? (
            <p className="text-muted-foreground">Loading campaigns...</p>
          ) : campaigns.length === 0 ? (
            <p className="text-muted-foreground">No active campaigns at the moment.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {campaigns.map((campaign) => (
                <Card key={campaign.id}>
                  <CardHeader>
                    <CardTitle>{campaign.title}</CardTitle>
                    <CardDescription>{campaign.ngoName}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      {campaign.description}
                    </p>
                    <div className="flex gap-2 text-sm">
                      <span className="bg-muted px-2 py-1 rounded">
                        Budget: ${campaign.budget.toLocaleString()}
                      </span>
                      <span className="bg-muted px-2 py-1 rounded">
                        {campaign.status}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>For NGOs</CardTitle>
              <CardDescription>Create campaigns and find influencers</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/ngo/register">
                <Button>Get Started</Button>
              </Link>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>For Influencers</CardTitle>
              <CardDescription>Find campaigns and make an impact</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/influencer/register">
                <Button>Get Started</Button>
              </Link>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  )
}