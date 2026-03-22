'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth-context';
import { StatCard } from '@/components/stat-card';
import { CampaignCard } from '@/components/campaign-card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

interface Campaign {
  id: string;
  title: string;
  description: string;
  status: 'active' | 'draft' | 'completed' | 'closed';
  category: string;
  influencersNeeded?: number;
  influencersApplied?: number;
  budget?: number;
  deadline?: string;
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    activeCampaigns: 0,
    totalReach: 0,
    engagement: 0,
    impactScore: 0,
  });
  const [recentCampaigns, setRecentCampaigns] = useState<Campaign[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Mock data - in real app, fetch from API
    setStats({
      activeCampaigns: 3,
      totalReach: 2400000,
      engagement: 45.8,
      impactScore: 8.7,
    });

    setRecentCampaigns([
      {
        id: '1',
        title: 'Clean Water Initiative 2024',
        description: 'Help us raise awareness about water pollution and conservation',
        status: 'active',
        category: 'Environment',
        influencersNeeded: 10,
        influencersApplied: 7,
        budget: 50000,
        deadline: '2024-06-30',
      },
      {
        id: '2',
        title: 'Youth Education Program',
        description: 'Promote quality education for underprivileged children',
        status: 'active',
        category: 'Education',
        influencersNeeded: 8,
        influencersApplied: 3,
        budget: 35000,
        deadline: '2024-05-15',
      },
      {
        id: '3',
        title: 'Health Awareness Campaign',
        description: 'Spread information about preventive healthcare',
        status: 'draft',
        category: 'Health',
        influencersNeeded: 15,
        influencersApplied: 0,
        budget: 60000,
        deadline: '2024-07-20',
      },
    ]);

    setIsLoading(false);
  }, []);

  const isNGO = user?.role === 'ngo';

  if (!isNGO) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
        <p className="text-muted-foreground">This page is only accessible to NGOs.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Welcome, {user?.name}!</h1>
        <p className="text-muted-foreground">Here's an overview of your organization's impact</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Active Campaigns"
          value={stats.activeCampaigns}
          change="+1 this month"
        />
        <StatCard
          label="Total Reach"
          value={`${(stats.totalReach / 1000000).toFixed(1)}M`}
          change="+12% increase"
        />
        <StatCard
          label="Avg. Engagement"
          value={`${stats.engagement}%`}
          change="↑ +3.2%"
        />
        <StatCard
          label="Impact Score"
          value={stats.impactScore}
          change="Strong performance"
        />
      </div>

      {/* Recent Campaigns */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Recent Campaigns</h2>
            <p className="text-sm text-muted-foreground">Manage your active and draft campaigns</p>
          </div>
          <Link href="/dashboard/campaigns/new">
            <Button className="bg-primary hover:bg-primary/90">
              New Campaign
            </Button>
          </Link>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          </div>
        ) : recentCampaigns.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentCampaigns.map((campaign) => (
              <CampaignCard
                key={campaign.id}
                {...campaign}
                actionLabel="View Campaign"
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 border-2 border-dashed border-border rounded-lg">
            <p className="text-muted-foreground mb-4">No campaigns yet</p>
            <Link href="/dashboard/campaigns/new">
              <Button>Create Your First Campaign</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
