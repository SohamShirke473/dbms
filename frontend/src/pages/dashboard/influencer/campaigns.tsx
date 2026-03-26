import { useEffect, useState } from "react"
import { Link } from "wouter"
import { campaignApi, type Campaign } from "@/lib/api"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { format } from "date-fns"

export function BrowseCampaignsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    campaignApi.getAll()
      .then(setCampaigns)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Browse Campaigns</h2>

      {loading ? (
        <p>Loading...</p>
      ) : campaigns.length === 0 ? (
        <p className="text-muted-foreground">No campaigns available at the moment.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {campaigns.map((campaign) => (
            <Card key={campaign.id}>
              <CardHeader>
                <CardTitle>{campaign.title}</CardTitle>
                <CardDescription>By {campaign.ngoName || "NGO"}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  {campaign.description}
                </p>
                <div className="space-y-2 text-sm mb-4">
                  <p><strong>Objective:</strong> {campaign.objective}</p>
                  <p><strong>Budget:</strong> ${campaign.budget.toLocaleString()}</p>
                  <p><strong>Dates:</strong> {format(new Date(campaign.startDate), "MMM d")} - {format(new Date(campaign.endDate), "MMM d, yyyy")}</p>
                  <p><strong>Status:</strong> {campaign.status}</p>
                </div>
                <Link href={`/influencer/dashboard/collaborations?campaignId=${campaign.id}`}>
                  <Button className="w-full">Apply</Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}