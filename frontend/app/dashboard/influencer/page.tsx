'use client';

import { useAuth } from '@/lib/auth-context';
import { StatCard } from '@/components/stat-card';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

interface Application {
  id: string;
  campaignId: string;
  campaignTitle: string;
  ngoName: string;
  status: 'pending' | 'approved' | 'rejected';
  budget: number;
  appliedDate: string;
}

export default function InfluencerDashboardPage() {
  const { user } = useAuth();

  const isInfluencer = user?.role === 'influencer';

  const stats = {
    activeCollaborations: 2,
    earnings: 15000,
    followers: 125400,
    avgEngagement: 6.8,
  };

  const applications: Application[] = [
    {
      id: '1',
      campaignId: '1',
      campaignTitle: 'Clean Water Initiative 2024',
      ngoName: 'Water For All NGO',
      status: 'approved',
      budget: 5000,
      appliedDate: '2024-04-01',
    },
    {
      id: '2',
      campaignId: '2',
      campaignTitle: 'Youth Education Program',
      ngoName: 'Education First',
      status: 'pending',
      budget: 3500,
      appliedDate: '2024-04-10',
    },
    {
      id: '3',
      campaignId: '3',
      campaignTitle: 'Community Safety Initiative',
      ngoName: 'Safe Communities',
      status: 'approved',
      budget: 4200,
      appliedDate: '2024-03-20',
    },
  ];

  if (!isInfluencer) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
        <p className="text-muted-foreground">This page is only accessible to influencers.</p>
      </div>
    );
  }

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    approved: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800',
  };

  const pendingApplications = applications.filter((a) => a.status === 'pending');
  const approvedApplications = applications.filter((a) => a.status === 'approved');

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Welcome, {user?.name}!
        </h1>
        <p className="text-muted-foreground">
          Grow your influence while supporting meaningful causes
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Active Collaborations"
          value={stats.activeCollaborations}
          change="2 ongoing projects"
        />
        <StatCard
          label="Total Earnings"
          value={`$${stats.earnings.toLocaleString()}`}
          change="This year"
        />
        <StatCard
          label="Followers"
          value={`${stats.followers.toLocaleString()}`}
          change="+5.2% growth"
        />
        <StatCard
          label="Avg. Engagement"
          value={`${stats.avgEngagement}%`}
          change="Excellent reach"
        />
      </div>

      {/* Applications Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Applications */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Recent Applications</h2>
              <p className="text-sm text-muted-foreground">
                {pendingApplications.length} pending decisions
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {applications.slice(0, 3).map((app) => (
              <Card key={app.id} className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-foreground">
                      {app.campaignTitle}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      {app.ngoName}
                    </p>
                  </div>
                  <Badge className={statusColors[app.status]}>
                    {app.status}
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <p className="text-muted-foreground">
                    ${app.budget.toLocaleString()}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(app.appliedDate).toLocaleDateString()}
                  </p>
                </div>
              </Card>
            ))}
          </div>

          <Link href="/dashboard/applications" className="w-full">
            <Button variant="outline" className="w-full">
              View All Applications
            </Button>
          </Link>
        </div>

        {/* Quick Actions */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">Ready to Collaborate?</h2>
          <Card className="p-6 space-y-4 bg-primary/5 border-primary/20">
            <div>
              <p className="text-sm text-muted-foreground mb-4">
                Discover new campaigns that align with your audience and values
              </p>
              <Link href="/dashboard/discover" className="w-full block">
                <Button className="w-full bg-primary hover:bg-primary/90">
                  Discover Campaigns
                </Button>
              </Link>
            </div>

            <div className="border-t border-border pt-4">
              <p className="text-sm text-foreground font-medium mb-2">Quick Stats</p>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>
                  You've completed{' '}
                  <span className="font-semibold text-foreground">5 campaigns</span>
                </p>
                <p>
                  Your reputation score:{' '}
                  <span className="font-semibold text-green-600">4.8/5.0</span>
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
