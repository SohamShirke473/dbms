import { useEffect, useState } from "react"
import { contentApi, type Content } from "@/lib/api"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"

export function ContentPage() {
  const [contents, setContents] = useState<Content[]>([])
  const [loading, setLoading] = useState(true)

  const loadContent = () => {
    contentApi.getByNgo()
      .then(setContents)
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadContent()
  }, [])

  const handleStatus = async (id: number, status: "approved" | "rejected") => {
    try {
      await contentApi.updateStatus(id, status)
      loadContent()
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Content Submissions</h2>

      {loading ? (
        <p>Loading...</p>
      ) : contents.length === 0 ? (
        <p className="text-muted-foreground">No content submissions yet.</p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Type</TableHead>
              <TableHead>URL</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {contents.map((content) => (
              <TableRow key={content.id}>
                <TableCell className="capitalize">{content.contentType}</TableCell>
                <TableCell>
                  <a
                    href={content.contentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    View Content
                  </a>
                </TableCell>
                <TableCell className="capitalize">{content.status}</TableCell>
                <TableCell>
                  {content.status === "pending" && (
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => handleStatus(content.id, "approved")}>
                        Approve
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleStatus(content.id, "rejected")}>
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