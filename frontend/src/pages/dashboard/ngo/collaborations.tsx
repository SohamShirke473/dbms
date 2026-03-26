import { useEffect, useState } from "react"
import { collaborationApi, type Collaboration } from "@/lib/api"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"

export function CollaborationsPage() {
  const [collaborations, setCollaborations] = useState<Collaboration[]>([])
  const [loading, setLoading] = useState(true)

  const loadCollaborations = () => {
    collaborationApi.getByNgo()
      .then(setCollaborations)
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadCollaborations()
  }, [])

  const handleStatus = async (id: number, status: "accepted" | "rejected") => {
    try {
      await collaborationApi.updateStatus(id, status)
      loadCollaborations()
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Collaborations</h2>

      {loading ? (
        <p>Loading...</p>
      ) : collaborations.length === 0 ? (
        <p className="text-muted-foreground">No collaborations yet.</p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Campaign</TableHead>
              <TableHead>Influencer</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Compensation</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {collaborations.map((collab) => (
              <TableRow key={collab.id}>
                <TableCell>{collab.campaign?.title || `Campaign #${collab.campaignId}`}</TableCell>
                <TableCell>{collab.influencer?.name || `Influencer #${collab.influencerId}`}</TableCell>
                <TableCell>{collab.role}</TableCell>
                <TableCell className="capitalize">{collab.compensationType}</TableCell>
                <TableCell className="capitalize">{collab.status}</TableCell>
                <TableCell>
                  {collab.status === "pending" && (
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => handleStatus(collab.id, "accepted")}>
                        Accept
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleStatus(collab.id, "rejected")}>
                        Reject
                      </Button>
                    </div>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  )
}