'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const CATEGORIES = [
  'Environment',
  'Education',
  'Health',
  'Community',
  'Poverty Alleviation',
  'Gender Equality',
  'Technology Access',
  'Other',
];

export default function NewCampaignPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    influencersNeeded: '5',
    budget: '',
    deadline: '',
    objectives: '',
    targetAudience: '',
    deliverables: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({ ...prev, category: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // In a real app, this would call the API
      console.log('Creating campaign:', formData);

      // Mock success
      setTimeout(() => {
        router.push('/dashboard/campaigns');
      }, 1000);
    } catch (error) {
      console.error('Error creating campaign:', error);
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Create New Campaign</h1>
        <p className="text-muted-foreground">
          Launch a new campaign and connect with influencers
        </p>
      </div>

      <Card className="p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Basic Information
            </h3>
            <div className="space-y-4">
              <div>
                <label htmlFor="title" className="block text-sm font-medium mb-2">
                  Campaign Title *
                </label>
                <Input
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g., Clean Water Initiative 2024"
                  required
                />
              </div>

              <div>
                <label htmlFor="description" className="block text-sm font-medium mb-2">
                  Campaign Description *
                </label>
                <Textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe your campaign, its goals, and impact..."
                  rows={4}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="category" className="block text-sm font-medium mb-2">
                    Category *
                  </label>
                  <Select value={formData.category} onValueChange={handleSelectChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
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
                  <label htmlFor="deadline" className="block text-sm font-medium mb-2">
                    Campaign Deadline *
                  </label>
                  <Input
                    id="deadline"
                    name="deadline"
                    type="date"
                    value={formData.deadline}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Campaign Details */}
          <div className="border-t border-border pt-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Campaign Details</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="influencersNeeded" className="block text-sm font-medium mb-2">
                    Number of Influencers Needed *
                  </label>
                  <Input
                    id="influencersNeeded"
                    name="influencersNeeded"
                    type="number"
                    value={formData.influencersNeeded}
                    onChange={handleChange}
                    min="1"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="budget" className="block text-sm font-medium mb-2">
                    Total Budget (USD) *
                  </label>
                  <Input
                    id="budget"
                    name="budget"
                    type="number"
                    value={formData.budget}
                    onChange={handleChange}
                    placeholder="e.g., 50000"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="objectives" className="block text-sm font-medium mb-2">
                  Campaign Objectives *
                </label>
                <Textarea
                  id="objectives"
                  name="objectives"
                  value={formData.objectives}
                  onChange={handleChange}
                  placeholder="What do you want to achieve with this campaign?"
                  rows={3}
                  required
                />
              </div>

              <div>
                <label htmlFor="targetAudience" className="block text-sm font-medium mb-2">
                  Target Audience *
                </label>
                <Textarea
                  id="targetAudience"
                  name="targetAudience"
                  value={formData.targetAudience}
                  onChange={handleChange}
                  placeholder="Describe your target audience (demographics, interests, location)"
                  rows={3}
                  required
                />
              </div>

              <div>
                <label htmlFor="deliverables" className="block text-sm font-medium mb-2">
                  Required Deliverables *
                </label>
                <Textarea
                  id="deliverables"
                  name="deliverables"
                  value={formData.deliverables}
                  onChange={handleChange}
                  placeholder="List the content/deliverables you expect from influencers (e.g., posts, videos, stories)"
                  rows={3}
                  required
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4 border-t border-border pt-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-primary hover:bg-primary/90"
            >
              {isLoading ? 'Creating...' : 'Create Campaign'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
