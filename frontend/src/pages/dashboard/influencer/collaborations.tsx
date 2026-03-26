import { useEffect, useState } from "react"
import { useLocation } from "wouter"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { collaborationApi, type Collaboration } from "@/lib/api"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const applySchema = z.object({
  campaignId: z.number().min(1, "Campaign is required"),
  role: z.string().min(1, "Role is required"),
  compensationType: z.enum(["paid", "volunteer"]),
})

type ApplyForm = z.infer<typeof applySchema>

export function CollaborationsPage() {
  const [collaborations, setCollaborations] = useState<Collaboration[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [location] = useLocation()

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<ApplyForm>({
    resolver: zodResolver(applySchema),
  })

  useEffect(() => {
    const params = new URLSearchParams(location.split("?")[1] || "")
    const campaignId = params.get("campaignId")
    if (campaignId) {
      setValue("campaignId", parseInt(campaignId))
    }
  }, [location, setValue])

  const loadCollaborations = () => {
    collaborationApi.getByInfluencer()
      .then(setCollaborations)
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadCollaborations()
  }, [])

  const onSubmit = async (data: ApplyForm) => {
    setSubmitting(true)
    try {
      await collaborationApi.apply(data)
      reset()
      setShowForm(false)
      loadCollaborations()
    } catch (err) {
      console.error(err)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">My Collaborations</h2>
        <Button onClick={() => setShowForm(!showForm)}>
          {showForm ? "Cancel" : "Apply for Campaign"}
        </Button>
      </div>

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>Apply for Campaign</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="campaignId">Campaign ID</Label>
                <Input
                  id="campaignId"
                  type="number"
                  {...register("campaignId", { valueAsNumber: true })}
                />
                {errors.campaignId && (
                  <p className="text-sm text-destructive">{errors.campaignId.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <Input id="role" placeholder="e.g., Content Creator" {...register("role")} />
                {errors.role && (
                  <p className="text-sm text-destructive">{errors.role.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="compensationType">Compensation Type</Label>
                <select
                  id="compensationType"
                  {...register("compensationType")}
                  className="flex h-8 w-full rounded-md border border-input bg-background px-3 py-1 text-sm"
                >
                  <option value="">Select type</option>
                  <option value="paid">Paid</option>
                  <option value="volunteer">Volunteer</option>
                </select>
                {errors.compensationType && (
                  <p className="text-sm text-destructive">{errors.compensationType.message}</p>
                )}
              </div>
              <Button type="submit" disabled={submitting}>
                {submitting ? "Applying..." : "Submit Application"}
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      {loading ? (
        <p>Loading...</p>
      ) : collaborations.length === 0 ? (
        <p className="text-muted-foreground">No collaborations yet.</p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Campaign</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Compensation</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {collaborations.map((collab) => (
              <TableRow key={collab.id}>
                <TableCell>{collab.campaign?.title || `Campaign #${collab.campaignId}`}</TableCell>
                <TableCell>{collab.role}</TableCell>
                <TableCell className="capitalize">{collab.compensationType}</TableCell>
                <TableCell className="capitalize">{collab.status}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  )
}