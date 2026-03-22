'use client';

import { useState } from 'react';
import { CampaignCard } from '@/components/campaign-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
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

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([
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
    {
      id: '4',
      title: 'Community Safety Initiative',
      description: 'Promote safety awareness in local communities',
      status: 'completed',
      category: 'Community',
      influencersNeeded: 12,
      influencersApplied: 12,
      budget: 45000,
      deadline: '2024-03-30',
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filteredCampaigns = campaigns.filter((campaign) => {
    const matchesSearch =
      campaign.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      campaign.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = filterStatus === 'all' || campaign.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const statusCounts = {
    all: campaigns.length,
    active: campaigns.filter((c) => c.status === 'active').length,
    draft: campaigns.filter((c) => c.status === 'draft').length,
    completed: campaigns.filter((c) => c.status === 'completed').length,
    closed: campaigns.filter((c) => c.status === 'closed').length,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Campaigns</h1>
          <p className="text-muted-foreground">Manage all your campaigns in one place</p>
        </div>
        <Link href="/dashboard/campaigns/new">
          <Button className="bg-primary hover:bg-primary/90">Create New Campaign</Button>
        </Link>
      </div>

      {/* Filter Bar */}
      <Card className="p-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center">
          <Input
            placeholder="Search campaigns..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1"
          />

          <div className="flex gap-2 flex-wrap">
            {(
              ['all', 'active', 'draft', 'completed', 'closed'] as const
            ).map((status) => (
              <Button
                key={status}
                variant={filterStatus === status ? 'default' : 'outline'}
                onClick={() => setFilterStatus(status)}
                className={`capitalize ${
                  filterStatus === status
                    ? 'bg-primary text-primary-foreground'
                    : ''
                }`}
              >
                {status} ({statusCounts[status]})
              </Button>
            ))}
          </div>
        </div>
      </Card>

      {/* Campaigns Grid */}
      {filteredCampaigns.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCampaigns.map((campaign) => (
            <CampaignCard
              key={campaign.id}
              {...campaign}
              actionLabel="View Details"
            />
          ))}
        </div>
      ) : (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground mb-4">No campaigns found</p>
          <p className="text-sm text-muted-foreground mb-6">
            {searchTerm || filterStatus !== 'all'
              ? 'Try adjusting your search or filters'
              : 'Create your first campaign to get started'}
          </p>
          {!searchTerm && filterStatus === 'all' && (
            <Link href="/dashboard/campaigns/new">
              <Button>Create Campaign</Button>
            </Link>
          )}
        </Card>
      )}
    </div>
  );
}
