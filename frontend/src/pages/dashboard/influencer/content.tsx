import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { contentApi, type Content, collaborationApi, type Collaboration } from "@/lib/api"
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

const contentSchema = z.object({
  collaborationId: z.number().min(1, "Collaboration is required"),
  contentType: z.string().min(1, "Content type is required"),
  contentUrl: z.string().url("Must be a valid URL"),
})

type ContentForm = z.infer<typeof contentSchema>

export function ContentPage() {
  const [contents, setContents] = useState<Content[]>([])
  const [collaborations, setCollaborations] = useState<Collaboration[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContentForm>({
    resolver: zodResolver(contentSchema),
  })

  useEffect(() => {
    collaborationApi.getByInfluencer()
      .then((cols) => setCollaborations(cols.filter((c) => c.status === "accepted")))
      .catch(console.error)
  }, [])

  const loadContent = () => {
    contentApi.getByInfluencer()
      .then(setContents)
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadContent()
  }, [])

  const onSubmit = async (data: ContentForm) => {
    setSubmitting(true)
    try {
      await contentApi.submit(data)
      reset()
      setShowForm(false)
      loadContent()
    } catch (err) {
      console.error(err)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Submit Content</h2>
        <Button onClick={() => setShowForm(!showForm)}>
          {showForm ? "Cancel" : "Submit New Content"}
        </Button>
      </div>

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>Submit Content</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="collaborationId">Collaboration</Label>
                <select
                  id="collaborationId"
                  {...register("collaborationId", { valueAsNumber: true })}
                  className="flex h-8 w-full rounded-md border border-input bg-background px-3 py-1 text-sm"
                >
                  <option value={0}>Select collaboration</option>
                  {collaborations.map((collab) => (
                    <option key={collab.id} value={collab.id}>
                      {collab.campaign?.title} - {collab.role}
                    </option>
                  ))}
                </select>
                {errors.collaborationId && (
                  <p className="text-sm text-destructive">{errors.collaborationId.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="contentType">Content Type</Label>
                <select
                  id="contentType"
                  {...register("contentType")}
                  className="flex h-8 w-full rounded-md border border-input bg-background px-3 py-1 text-sm"
                >
                  <option value="">Select type</option>
                  <option value="image">Image</option>
                  <option value="video">Video</option>
                  <option value="story">Story</option>
                  <option value="reel">Reel</option>
                  <option value="blog">Blog</option>
                  <option value="tweet">Tweet</option>
                </select>
                {errors.contentType && (
                  <p className="text-sm text-destructive">{errors.contentType.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="contentUrl">Content URL</Label>
                <Input id="contentUrl" placeholder="https://..." {...register("contentUrl")} />
                {errors.contentUrl && (
                  <p className="text-sm text-destructive">{errors.contentUrl.message}</p>
                )}
              </div>
              <Button type="submit" disabled={submitting}>
                {submitting ? "Submitting..." : "Submit Content"}
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      {loading ? (
        <p>Loading...</p>
      ) : contents.length === 0 ? (
        <p className="text-muted-foreground">No content submitted yet.</p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Collaboration</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>URL</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {contents.map((content) => (
              <TableRow key={content.id}>
                <TableCell>Collaboration #{content.collaborationId}</TableCell>
                <TableCell className="capitalize">{content.contentType}</TableCell>
                <TableCell>
                  <a
                    href={content.contentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    View
                  </a>
                </TableCell>
                <TableCell className="capitalize">{content.status}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  )
}