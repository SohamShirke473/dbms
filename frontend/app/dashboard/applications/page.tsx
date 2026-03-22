'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface Application {
  id: string;
  campaignId: string;
  campaignTitle: string;
  ngoName: string;
  category: string;
  status: 'pending' | 'approved' | 'rejected';
  budget: number;
  appliedDate: string;
  deadline: string;
  responseDate?: string;
}

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([
    {
      id: '1',
      campaignId: '1',
      campaignTitle: 'Clean Water Initiative 2024',
      ngoName: 'Water For All NGO',
      category: 'Environment',
      status: 'approved',
      budget: 5000,
      appliedDate: '2024-04-01',
      deadline: '2024-06-30',
      responseDate: '2024-04-05',
    },
    {
      id: '2',
      campaignId: '2',
      campaignTitle: 'Youth Education Program',
      ngoName: 'Education First',
      category: 'Education',
      status: 'pending',
      budget: 3500,
      appliedDate: '2024-04-10',
      deadline: '2024-05-15',
    },
    {
      id: '3',
      campaignId: '3',
      campaignTitle: 'Health Awareness Campaign',
      ngoName: 'HealthCare Heroes',
      category: 'Health',
      status: 'approved',
      budget: 4000,
      appliedDate: '2024-04-08',
      deadline: '2024-07-20',
      responseDate: '2024-04-12',
    },
    {
      id: '4',
      campaignId: '4',
      campaignTitle: 'Tech Inclusion Program',
      ngoName: 'Tech For Good',
      category: 'Technology',
      status: 'rejected',
      budget: 6000,
      appliedDate: '2024-03-25',
      deadline: '2024-08-10',
      responseDate: '2024-04-01',
    },
    {
      id: '5',
      campaignId: '5',
      campaignTitle: 'Community Safety Initiative',
      ngoName: 'Safe Communities',
      category: 'Community',
      status: 'approved',
      budget: 3500,
      appliedDate: '2024-03-20',
      deadline: '2024-05-20',
      responseDate: '2024-03-28',
    },
  ]);

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    approved: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800',
  };

  const pendingApplications = applications.filter((a) => a.status === 'pending');
  const approvedApplications = applications.filter((a) => a.status === 'approved');
  const rejectedApplications = applications.filter((a) => a.status === 'rejected');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">My Applications</h1>
        <p className="text-muted-foreground">
          Track your campaign applications and collaboration status
        </p>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">All ({applications.length})</TabsTrigger>
          <TabsTrigger value="pending">Pending ({pendingApplications.length})</TabsTrigger>
          <TabsTrigger value="approved">Approved ({approvedApplications.length})</TabsTrigger>
          <TabsTrigger value="rejected">Rejected ({rejectedApplications.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {applications.length > 0 ? (
            applications.map((app) => (
              <ApplicationCard key={app.id} application={app} />
            ))
          ) : (
            <Card className="p-8 text-center text-muted-foreground">
              No applications yet
            </Card>
          )}
        </TabsContent>

        <TabsContent value="pending" className="space-y-4">
          {pendingApplications.length > 0 ? (
            pendingApplications.map((app) => (
              <ApplicationCard key={app.id} application={app} />
            ))
          ) : (
            <Card className="p-8 text-center text-muted-foreground">
              No pending applications
            </Card>
          )}
        </TabsContent>

        <TabsContent value="approved" className="space-y-4">
          {approvedApplications.length > 0 ? (
            approvedApplications.map((app) => (
              <ApplicationCard key={app.id} application={app} />
            ))
          ) : (
            <Card className="p-8 text-center text-muted-foreground">
              No approved applications
            </Card>
          )}
        </TabsContent>

        <TabsContent value="rejected" className="space-y-4">
          {rejectedApplications.length > 0 ? (
            rejectedApplications.map((app) => (
              <ApplicationCard key={app.id} application={app} />
            ))
          ) : (
            <Card className="p-8 text-center text-muted-foreground">
              No rejected applications
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

interface ApplicationCardProps {
  application: Application;
}

function ApplicationCard({ application }: ApplicationCardProps) {
  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    approved: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800',
  };

  return (
    <Card className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="font-semibold text-lg text-foreground">
              {application.campaignTitle}
            </h3>
            <Badge className={statusColors[application.status]}>
              {application.status}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            {application.ngoName} • {application.category}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 pb-4 border-b border-border">
        <div>
          <p className="text-xs text-muted-foreground">Budget</p>
          <p className="font-semibold text-foreground">${application.budget.toLocaleString()}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Applied</p>
          <p className="font-semibold text-foreground">
            {new Date(application.appliedDate).toLocaleDateString()}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Deadline</p>
          <p className="font-semibold text-foreground">
            {new Date(application.deadline).toLocaleDateString()}
          </p>
        </div>
        {application.responseDate && (
          <div>
            <p className="text-xs text-muted-foreground">Response</p>
            <p className="font-semibold text-foreground">
              {new Date(application.responseDate).toLocaleDateString()}
            </p>
          </div>
        )}
      </div>

      <div className="flex gap-2">
        <Button variant="outline" className="flex-1">
          View Campaign
        </Button>
        {application.status === 'approved' && (
          <Button className="flex-1 bg-primary hover:bg-primary/90">
            Start Collaboration
          </Button>
        )}
        {application.status === 'pending' && (
          <Button variant="outline" className="flex-1">
            View Status
          </Button>
        )}
        {application.status === 'rejected' && (
          <Button variant="outline" className="flex-1">
            Provide Feedback
          </Button>
        )}
      </div>
    </Card>
  );
}
