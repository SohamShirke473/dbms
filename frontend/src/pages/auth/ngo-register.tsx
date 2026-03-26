import { useState } from "react"
import { useLocation } from "wouter"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Link } from "wouter"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { authApi } from "@/lib/api"
import { useAuthStore, type User } from "@/store/auth"

const ngoRegisterSchema = z.object({
  name: z.string().min(1, "Organization name is required"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  mission: z.string().min(1, "Mission is required"),
  causeArea: z.string().min(1, "Cause area is required"),
})

type NgoRegisterForm = z.infer<typeof ngoRegisterSchema>

export function NgoRegisterPage() {
  const [, setLocation] = useLocation()
  const setAuth = useAuthStore((s) => s.setAuth)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<NgoRegisterForm>({
    resolver: zodResolver(ngoRegisterSchema),
  })

  const onSubmit = async (data: NgoRegisterForm) => {
    setLoading(true)
    setError(null)
    try {
      await authApi.ngoRegister(data)
      const result = await authApi.ngoLogin(data.email, data.password)
      const user: User = { ...result.user as unknown as User, type: "ngo" }
      setAuth(result.token, user)
      setLocation("/ngo/dashboard/campaigns")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Register NGO</CardTitle>
          <CardDescription>Create your organization account</CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
            {error && (
              <div className="p-3 text-sm text-destructive bg-destructive/10 rounded-md">
                {error}
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="name">Organization Name</Label>
              <Input id="name" {...register("name")} />
              {errors.name && (
                <p className="text-sm text-destructive">{errors.name.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" {...register("email")} />
              {errors.email && (
                <p className="text-sm text-destructive">{errors.email.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" {...register("password")} />
              {errors.password && (
                <p className="text-sm text-destructive">{errors.password.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="mission">Mission</Label>
              <Input id="mission" {...register("mission")} />
              {errors.mission && (
                <p className="text-sm text-destructive">{errors.mission.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="causeArea">Cause Area</Label>
              <Input id="causeArea" placeholder="e.g., Education, Healthcare" {...register("causeArea")} />
              {errors.causeArea && (
                <p className="text-sm text-destructive">{errors.causeArea.message}</p>
              )}
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Registering..." : "Register"}
            </Button>
            <p className="text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link href="/ngo/login" className="text-primary hover:underline">
                Login
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}