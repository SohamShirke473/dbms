'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface Collaboration {
  id: string;
  campaignId: string;
  campaignTitle: string;
  influencerName: string;
  influencerHandle: string;
  status: 'pending' | 'approved' | 'in-progress' | 'completed';
  appliedDate: string;
  deliveryDate: string;
}

export default function CollaborationsPage() {
  const { user } = useAuth();
  const [collaborations, setCollaborations] = useState<Collaboration[]>([
    {
      id: '1',
      campaignId: '1',
      campaignTitle: 'Clean Water Initiative 2024',
      influencerName: 'Sarah Johnson',
      influencerHandle: '@sarahjohnson',
      status: 'approved',
      appliedDate: '2024-04-01',
      deliveryDate: '2024-06-15',
    },
    {
      id: '2',
      campaignId: '1',
      campaignTitle: 'Clean Water Initiative 2024',
      influencerName: 'Mike Chen',
      influencerHandle: '@mikechen_',
      status: 'in-progress',
      appliedDate: '2024-04-05',
      deliveryDate: '2024-06-20',
    },
    {
      id: '3',
      campaignId: '2',
      campaignTitle: 'Youth Education Program',
      influencerName: 'Emma Davis',
      influencerHandle: '@emmadavis',
      status: 'pending',
      appliedDate: '2024-04-10',
      deliveryDate: '2024-05-30',
    },
  ]);

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    approved: 'bg-green-100 text-green-800',
    'in-progress': 'bg-blue-100 text-blue-800',
    completed: 'bg-gray-100 text-gray-800',
  };

  const isNGO = user?.role === 'ngo';

  if (!isNGO) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold mb-4">Collaborations</h1>
        <p className="text-muted-foreground">
          View active collaborations with NGOs and submit your content
        </p>
      </div>
    );
  }

  const pendingCollaborations = collaborations.filter(
    (c) => c.status === 'pending'
  );
  const approvedCollaborations = collaborations.filter(
    (c) => c.status === 'approved'
  );
  const inProgressCollaborations = collaborations.filter(
    (c) => c.status === 'in-progress'
  );
  const completedCollaborations = collaborations.filter(
    (c) => c.status === 'completed'
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Collaborations</h1>
        <p className="text-muted-foreground">
          Manage influencer collaborations and track content delivery
        </p>
      </div>

      <Tabs defaultValue="pending" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="pending">
            Pending ({pendingCollaborations.length})
          </TabsTrigger>
          <TabsTrigger value="approved">
            Approved ({approvedCollaborations.length})
          </TabsTrigger>
          <TabsTrigger value="in-progress">
            In Progress ({inProgressCollaborations.length})
          </TabsTrigger>
          <TabsTrigger value="completed">
            Completed ({completedCollaborations.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-4">
          {pendingCollaborations.length > 0 ? (
            pendingCollaborations.map((collab) => (
              <CollaborationCard key={collab.id} collaboration={collab} />
            ))
          ) : (
            <Card className="p-8 text-center text-muted-foreground">
              No pending collaborations
            </Card>
          )}
        </TabsContent>

        <TabsContent value="approved" className="space-y-4">
          {approvedCollaborations.length > 0 ? (
            approvedCollaborations.map((collab) => (
              <CollaborationCard key={collab.id} collaboration={collab} />
            ))
          ) : (
            <Card className="p-8 text-center text-muted-foreground">
              No approved collaborations
            </Card>
          )}
        </TabsContent>

        <TabsContent value="in-progress" className="space-y-4">
          {inProgressCollaborations.length > 0 ? (
            inProgressCollaborations.map((collab) => (
              <CollaborationCard key={collab.id} collaboration={collab} />
            ))
          ) : (
            <Card className="p-8 text-center text-muted-foreground">
              No in-progress collaborations
            </Card>
          )}
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          {completedCollaborations.length > 0 ? (
            completedCollaborations.map((collab) => (
              <CollaborationCard key={collab.id} collaboration={collab} />
            ))
          ) : (
            <Card className="p-8 text-center text-muted-foreground">
              No completed collaborations
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

interface CollaborationCardProps {
  collaboration: Collaboration;
}

function CollaborationCard({ collaboration }: CollaborationCardProps) {
  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    approved: 'bg-green-100 text-green-800',
    'in-progress': 'bg-blue-100 text-blue-800',
    completed: 'bg-gray-100 text-gray-800',
  };

  return (
    <Card className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-semibold text-lg text-foreground">
            {collaboration.campaignTitle}
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            {collaboration.influencerName}{' '}
            <span className="text-xs">({collaboration.influencerHandle})</span>
          </p>
        </div>
        <Badge className={statusColors[collaboration.status]}>
          {collaboration.status}
        </Badge>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-4 pb-4 border-b border-border">
        <div>
          <p className="text-xs text-muted-foreground">Applied</p>
          <p className="font-medium text-foreground">
            {new Date(collaboration.appliedDate).toLocaleDateString()}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Expected Delivery</p>
          <p className="font-medium text-foreground">
            {new Date(collaboration.deliveryDate).toLocaleDateString()}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Status</p>
          <p className="font-medium text-foreground capitalize">
            {collaboration.status}
          </p>
        </div>
      </div>

      <div className="flex gap-2">
        <Button variant="outline" className="flex-1">
          View Details
        </Button>
        {collaboration.status === 'approved' && (
          <Button className="flex-1 bg-primary hover:bg-primary/90">
            Review Submission
          </Button>
        )}
        {collaboration.status === 'in-progress' && (
          <Button variant="outline" className="flex-1">
            Request Update
          </Button>
        )}
      </div>
    </Card>
  );
}
