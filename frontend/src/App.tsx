import { Route, Switch, useLocation } from "wouter"
import { useAuthStore } from "@/store/auth"

import { LandingPage } from "@/pages/landing"
import { NgoRegisterPage } from "@/pages/auth/ngo-register"
import { NgoLoginPage } from "@/pages/auth/ngo-login"
import { InfluencerRegisterPage } from "@/pages/auth/influencer-register"
import { InfluencerLoginPage } from "@/pages/auth/influencer-login"

import { NgoDashboardLayout } from "@/components/layout/ngo-dashboard-layout"
import { InfluencerDashboardLayout } from "@/components/layout/influencer-dashboard-layout"

import NgoCampaignsPage from "@/pages/dashboard/ngo/campaigns"
import { CollaborationsPage as NgoCollaborationsPage } from "@/pages/dashboard/ngo/collaborations"
import { ContentPage as NgoContentPage } from "@/pages/dashboard/ngo/content"
import { ReportsPage as NgoReportsPage } from "@/pages/dashboard/ngo/reports"

import { BrowseCampaignsPage } from "@/pages/dashboard/influencer/campaigns"
import { CollaborationsPage as InfluencerCollaborationsPage } from "@/pages/dashboard/influencer/collaborations"
import { ContentPage as InfluencerContentPage } from "@/pages/dashboard/influencer/content"

import { useEffect, type ReactNode } from "react"

function ProtectedRoute({
  path,
  component: Component,
  layout: Layout,
  allowedTypes,
}: {
  path: string
  component: () => React.ReactElement
  layout: ({ children }: { children: ReactNode }) => React.ReactElement
  allowedTypes: ("ngo" | "influencer")[]
}) {
  const { isAuthenticated, user } = useAuthStore()
  const [, setLocation] = useLocation()

  useEffect(() => {
    if (!isAuthenticated) {
      setLocation("/")
    } else if (user && !allowedTypes.includes(user.type)) {
      if (user.type === "ngo") {
        setLocation("/ngo/dashboard/campaigns")
      } else {
        setLocation("/influencer/dashboard/campaigns")
      }
    }
  }, [isAuthenticated, user, allowedTypes, setLocation])

  if (!isAuthenticated || (user && !allowedTypes.includes(user.type))) {
    return <Route path={path} />
  }

  return (
    <Route path={path}>
      <Layout>
        <Component />
      </Layout>
    </Route>
  )
}

export function App() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      
      <Route path="/ngo/register" component={NgoRegisterPage} />
      <Route path="/ngo/login" component={NgoLoginPage} />
      <Route path="/influencer/register" component={InfluencerRegisterPage} />
      <Route path="/influencer/login" component={InfluencerLoginPage} />

      <ProtectedRoute
        path="/ngo/dashboard/campaigns"
        component={NgoCampaignsPage}
        layout={NgoDashboardLayout}
        allowedTypes={["ngo"]}
      />
      <ProtectedRoute
        path="/ngo/dashboard/collaborations"
        component={NgoCollaborationsPage}
        layout={NgoDashboardLayout}
        allowedTypes={["ngo"]}
      />
      <ProtectedRoute
        path="/ngo/dashboard/content"
        component={NgoContentPage}
        layout={NgoDashboardLayout}
        allowedTypes={["ngo"]}
      />
      <ProtectedRoute
        path="/ngo/dashboard/reports"
        component={NgoReportsPage}
        layout={NgoDashboardLayout}
        allowedTypes={["ngo"]}
      />

      <ProtectedRoute
        path="/influencer/dashboard/campaigns"
        component={BrowseCampaignsPage}
        layout={InfluencerDashboardLayout}
        allowedTypes={["influencer"]}
      />
      <ProtectedRoute
        path="/influencer/dashboard/collaborations"
        component={InfluencerCollaborationsPage}
        layout={InfluencerDashboardLayout}
        allowedTypes={["influencer"]}
      />
      <ProtectedRoute
        path="/influencer/dashboard/content"
        component={InfluencerContentPage}
        layout={InfluencerDashboardLayout}
        allowedTypes={["influencer"]}
      />

      <Route>
        <div className="min-h-screen flex items-center justify-center">
          <p>Page not found</p>
        </div>
      </Route>
    </Switch>
  )
}

export default App