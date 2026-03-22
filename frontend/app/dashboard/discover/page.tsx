'use client';

import { useState } from 'react';
import { CampaignCard } from '@/components/campaign-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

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

const CATEGORIES = [
  'All Categories',
  'Environment',
  'Education',
  'Health',
  'Community',
  'Technology',
  'Arts & Culture',
];

const SORT_OPTIONS = [
  { value: 'recent', label: 'Most Recent' },
  { value: 'budget-high', label: 'Highest Budget' },
  { value: 'deadline', label: 'Nearest Deadline' },
  { value: 'spots', label: 'Most Spots Available' },
];

export default function DiscoverPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([
    {
      id: '1',
      title: 'Clean Water Initiative 2024',
      description: 'Help us raise awareness about water pollution and conservation',
      status: 'active',
      category: 'Environment',
      influencersNeeded: 10,
      influencersApplied: 7,
      budget: 5000,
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
      budget: 3500,
      deadline: '2024-05-15',
    },
    {
      id: '3',
      title: 'Health Awareness Campaign',
      description: 'Spread information about preventive healthcare',
      status: 'active',
      category: 'Health',
      influencersNeeded: 15,
      influencersApplied: 4,
      budget: 4000,
      deadline: '2024-07-20',
    },
    {
      id: '4',
      title: 'Community Safety Initiative',
      description: 'Promote safety awareness in local communities',
      status: 'active',
      category: 'Community',
      influencersNeeded: 12,
      influencersApplied: 8,
      budget: 3500,
      deadline: '2024-05-20',
    },
    {
      id: '5',
      title: 'Tech Inclusion Program',
      description: 'Bridge the digital divide and promote tech literacy',
      status: 'active',
      category: 'Technology',
      influencersNeeded: 6,
      influencersApplied: 2,
      budget: 6000,
      deadline: '2024-08-10',
    },
    {
      id: '6',
      title: 'Arts & Culture Festival',
      description: 'Celebrate local artists and cultural diversity',
      status: 'active',
      category: 'Arts & Culture',
      influencersNeeded: 5,
      influencersApplied: 3,
      budget: 4500,
      deadline: '2024-06-15',
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [sortBy, setSortBy] = useState('recent');

  let filteredCampaigns = campaigns.filter((campaign) => {
    const matchesSearch =
      campaign.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      campaign.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === 'All Categories' || campaign.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Apply sorting
  filteredCampaigns = [...filteredCampaigns].sort((a, b) => {
    switch (sortBy) {
      case 'budget-high':
        return (b.budget || 0) - (a.budget || 0);
      case 'deadline':
        return new Date(a.deadline || '').getTime() - new Date(b.deadline || '').getTime();
      case 'spots':
        return (
          ((a.influencersNeeded || 0) - (a.influencersApplied || 0)) -
          ((b.influencersNeeded || 0) - (b.influencersApplied || 0))
        );
      case 'recent':
      default:
        return 0;
    }
  });

  const handleApply = (campaignId: string) => {
    console.log('Applied to campaign:', campaignId);
    alert('Application submitted successfully!');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Discover Campaigns</h1>
        <p className="text-muted-foreground">
          Find campaigns that align with your audience and values
        </p>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-foreground">
                Search
              </label>
              <Input
                placeholder="Search campaigns..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-foreground">
                Category
              </label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-foreground">
                Sort By
              </label>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SORT_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </Card>

      {/* Results Summary */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {filteredCampaigns.length} of {campaigns.length} campaigns
        </p>
      </div>

      {/* Campaigns Grid */}
      {filteredCampaigns.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCampaigns.map((campaign) => (
            <DiscoverCampaignCard
              key={campaign.id}
              campaign={campaign}
              onApply={handleApply}
            />
          ))}
        </div>
      ) : (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground mb-4">No campaigns found</p>
          <p className="text-sm text-muted-foreground">
            {searchTerm || selectedCategory !== 'All Categories'
              ? 'Try adjusting your search or filters'
              : 'Check back soon for more campaigns'}
          </p>
        </Card>
      )}
    </div>
  );
}

interface DiscoverCampaignCardProps {
  campaign: Campaign;
  onApply: (campaignId: string) => void;
}

function DiscoverCampaignCard({ campaign, onApply }: DiscoverCampaignCardProps) {
  const availableSpots =
    (campaign.influencersNeeded || 0) - (campaign.influencersApplied || 0);

  return (
    <Card className="flex flex-col p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-semibold text-lg text-foreground mb-2">
            {campaign.title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {campaign.description}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <Badge variant="outline">{campaign.category}</Badge>
        {availableSpots > 0 && (
          <Badge className="bg-green-100 text-green-800">
            {availableSpots} spots available
          </Badge>
        )}
      </div>

      {campaign.budget && campaign.deadline && (
        <div className="grid grid-cols-2 gap-4 mb-4 pb-4 border-b border-border">
          <div>
            <p className="text-xs text-muted-foreground">Budget Per Influencer</p>
            <p className="font-semibold text-foreground">${campaign.budget.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Deadline</p>
            <p className="font-semibold text-foreground">
              {new Date(campaign.deadline).toLocaleDateString()}
            </p>
          </div>
        </div>
      )}

      <div className="mt-auto">
        <Button
          onClick={() => onApply(campaign.id)}
          className="w-full bg-primary hover:bg-primary/90"
        >
          Apply Now
        </Button>
      </div>
    </Card>
  );
}
