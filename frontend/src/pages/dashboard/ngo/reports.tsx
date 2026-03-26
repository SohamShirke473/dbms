import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { reportApi, type Report, campaignApi, type Campaign } from "@/lib/api"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { format } from "date-fns"

const reportSchema = z.object({
  campaignId: z.number().min(1, "Campaign is required"),
  reach: z.number().min(0, "Reach must be positive"),
  clicks: z.number().min(0, "Clicks must be positive"),
  donations: z.number().min(0, "Donations must be positive"),
  awarenessScore: z.number().min(0).max(100, "Score must be 0-100"),
})

type ReportForm = z.infer<typeof reportSchema>

export function ReportsPage() {
  const [reports, setReports] = useState<Report[]>([])
  const [campaigns, setCampaigns] = useState<Campaign[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ReportForm>({
    resolver: zodResolver(reportSchema),
  })

  useEffect(() => {
    campaignApi.getMyCampaigns()
      .then(setCampaigns)
      .catch(console.error)
  }, [])

  const loadReports = async () => {
    try {
      const allReports: Report[] = []
      for (const campaign of campaigns) {
        const campaignReports = await reportApi.getByCampaign(campaign.id)
        allReports.push(...campaignReports)
      }
      setReports(allReports)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (campaigns.length > 0) {
      loadReports()
    }
  }, [campaigns])

  const onSubmit = async (data: ReportForm) => {
    setSubmitting(true)
    try {
      await reportApi.create(data)
      reset()
      setShowForm(false)
      loadReports()
    } catch (err) {
      console.error(err)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Impact Reports</h2>
        <Button onClick={() => setShowForm(!showForm)}>
          {showForm ? "Cancel" : "Create Report"}
        </Button>
      </div>

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>Create Impact Report</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="campaignId">Campaign</Label>
                <select
                  id="campaignId"
                  {...register("campaignId", { valueAsNumber: true })}
                  className="flex h-8 w-full rounded-md border border-input bg-background px-3 py-1 text-sm"
                >
                  <option value={0}>Select campaign</option>
                  {campaigns.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
                </select>
                {errors.campaignId && (
                  <p className="text-sm text-destructive">{errors.campaignId.message}</p>
                )}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="reach">Reach</Label>
                  <Input id="reach" type="number" {...register("reach", { valueAsNumber: true })} />
                  {errors.reach && (
                    <p className="text-sm text-destructive">{errors.reach.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="clicks">Clicks</Label>
                  <Input id="clicks" type="number" {...register("clicks", { valueAsNumber: true })} />
                  {errors.clicks && (
                    <p className="text-sm text-destructive">{errors.clicks.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="donations">Donations ($)</Label>
                  <Input id="donations" type="number" {...register("donations", { valueAsNumber: true })} />
                  {errors.donations && (
                    <p className="text-sm text-destructive">{errors.donations.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="awarenessScore">Awareness Score (0-100)</Label>
                  <Input id="awarenessScore" type="number" {...register("awarenessScore", { valueAsNumber: true })} />
                  {errors.awarenessScore && (
                    <p className="text-sm text-destructive">{errors.awarenessScore.message}</p>
                  )}
                </div>
              </div>
              <Button type="submit" disabled={submitting}>
                {submitting ? "Creating..." : "Create Report"}
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      {loading ? (
        <p>Loading...</p>
      ) : reports.length === 0 ? (
        <p className="text-muted-foreground">No reports yet.</p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Campaign</TableHead>
              <TableHead>Reach</TableHead>
              <TableHead>Clicks</TableHead>
              <TableHead>Donations</TableHead>
              <TableHead>Awareness</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {reports.map((report) => (
              <TableRow key={report.id}>
                <TableCell>{report.campaign?.title || `Campaign #${report.campaignId}`}</TableCell>
                <TableCell>{report.reach.toLocaleString()}</TableCell>
                <TableCell>{report.clicks.toLocaleString()}</TableCell>
                <TableCell>${report.donations.toLocaleString()}</TableCell>
                <TableCell>{report.awarenessScore}%</TableCell>
                <TableCell>{format(new Date(report.createdAt), "MMM d, yyyy")}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  )
}