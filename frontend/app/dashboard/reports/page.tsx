'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { Card } from '@/components/ui/card';
import { StatCard } from '@/components/stat-card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface CampaignReport {
  id: string;
  campaignId: string;
  campaignTitle: string;
  status: 'draft' | 'published' | 'archived';
  totalReach: number;
  engagement: number;
  conversions: number;
  contentPieces: number;
  generatedDate: string;
}

export default function ReportsPage() {
  const { user } = useAuth();
  const [selectedCampaign, setSelectedCampaign] = useState('all');
  const [reports, setReports] = useState<CampaignReport[]>([
    {
      id: '1',
      campaignId: '1',
      campaignTitle: 'Clean Water Initiative 2024',
      status: 'published',
      totalReach: 2400000,
      engagement: 45.8,
      conversions: 12400,
      contentPieces: 24,
      generatedDate: '2024-04-15',
    },
    {
      id: '2',
      campaignId: '2',
      campaignTitle: 'Youth Education Program',
      status: 'draft',
      totalReach: 1200000,
      engagement: 38.2,
      conversions: 8500,
      contentPieces: 18,
      generatedDate: '2024-04-10',
    },
    {
      id: '3',
      campaignId: '3',
      campaignTitle: 'Community Safety Initiative',
      status: 'published',
      totalReach: 1800000,
      engagement: 52.1,
      conversions: 9200,
      contentPieces: 20,
      generatedDate: '2024-04-08',
    },
  ]);

  const isNGO = user?.role === 'ngo';

  const stats = {
    totalCampaigns: reports.length,
    totalReach: reports.reduce((sum, r) => sum + r.totalReach, 0),
    avgEngagement:
      reports.reduce((sum, r) => sum + r.engagement, 0) / reports.length,
    totalConversions: reports.reduce((sum, r) => sum + r.conversions, 0),
  };

  const filteredReports =
    selectedCampaign === 'all'
      ? reports
      : reports.filter((r) => r.campaignId === selectedCampaign);

  const statusBadgeColor = {
    draft: 'bg-gray-100 text-gray-800',
    published: 'bg-green-100 text-green-800',
    archived: 'bg-gray-100 text-gray-800',
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Impact Reports</h1>
        <p className="text-muted-foreground">
          Track campaign performance and measure social impact
        </p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Active Reports"
          value={reports.filter((r) => r.status === 'published').length}
        />
        <StatCard
          label="Total Reach"
          value={`${(stats.totalReach / 1000000).toFixed(1)}M`}
          change="Combined reach"
        />
        <StatCard
          label="Avg. Engagement"
          value={`${stats.avgEngagement.toFixed(1)}%`}
        />
        <StatCard
          label="Total Conversions"
          value={stats.totalConversions.toLocaleString()}
        />
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex items-center gap-4 flex-wrap">
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              Filter by Campaign
            </label>
            <Select value={selectedCampaign} onValueChange={setSelectedCampaign}>
              <SelectTrigger className="w-64">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Campaigns</SelectItem>
                {reports.map((report) => (
                  <SelectItem key={report.campaignId} value={report.campaignId}>
                    {report.campaignTitle}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button className="mt-auto bg-primary hover:bg-primary/90">
            Export Report
          </Button>
        </div>
      </Card>

      {/* Reports List */}
      <div className="space-y-4">
        {filteredReports.length > 0 ? (
          filteredReports.map((report) => (
            <ReportCard key={report.id} report={report} />
          ))
        ) : (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground">No reports found</p>
          </Card>
        )}
      </div>
    </div>
  );
}

interface ReportCardProps {
  report: CampaignReport;
}

function ReportCard({ report }: ReportCardProps) {
  const statusBadgeColor = {
    draft: 'bg-gray-100 text-gray-800',
    published: 'bg-green-100 text-green-800',
    archived: 'bg-gray-100 text-gray-800',
  };

  return (
    <Card className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="font-semibold text-lg text-foreground">
              {report.campaignTitle}
            </h3>
            <Badge className={statusBadgeColor[report.status]}>
              {report.status}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            Generated on {new Date(report.generatedDate).toLocaleDateString()}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 pb-4 border-b border-border">
        <div>
          <p className="text-xs text-muted-foreground mb-1">Total Reach</p>
          <p className="text-lg font-semibold text-foreground">
            {(report.totalReach / 1000000).toFixed(1)}M
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Engagement</p>
          <p className="text-lg font-semibold text-foreground">
            {report.engagement}%
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Conversions</p>
          <p className="text-lg font-semibold text-foreground">
            {report.conversions.toLocaleString()}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Content Pieces</p>
          <p className="text-lg font-semibold text-foreground">
            {report.contentPieces}
          </p>
        </div>
      </div>

      <div className="flex gap-2">
        <Button variant="outline" className="flex-1">
          View Details
        </Button>
        <Button variant="outline" className="flex-1">
          Download PDF
        </Button>
        {report.status === 'draft' && (
          <Button className="flex-1 bg-primary hover:bg-primary/90">
            Publish Report
          </Button>
        )}
      </div>
    </Card>
  );
}
