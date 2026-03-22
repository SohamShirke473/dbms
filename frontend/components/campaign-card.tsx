'use client';

import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface CampaignCardProps {
  id: string;
  title: string;
  description: string;
  status: 'active' | 'draft' | 'completed' | 'closed';
  category: string;
  influencersNeeded?: number;
  influencersApplied?: number;
  budget?: number;
  deadline?: string;
  onAction?: (action: string) => void;
  actionLabel?: string;
}

export function CampaignCard({
  id,
  title,
  description,
  status,
  category,
  influencersNeeded,
  influencersApplied,
  budget,
  deadline,
  onAction,
  actionLabel = 'View',
}: CampaignCardProps) {
  const statusColors = {
    active: 'bg-green-100 text-green-800',
    draft: 'bg-gray-100 text-gray-800',
    completed: 'bg-blue-100 text-blue-800',
    closed: 'bg-red-100 text-red-800',
  };

  return (
    <Card className="flex flex-col p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-semibold text-lg text-foreground mb-2">{title}</h3>
          <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <Badge variant="outline">{category}</Badge>
        <Badge className={statusColors[status]}>{status}</Badge>
      </div>

      {(influencersNeeded || budget || deadline) && (
        <div className="grid grid-cols-3 gap-4 mb-4 pb-4 border-b border-border">
          {influencersNeeded && (
            <div>
              <p className="text-xs text-muted-foreground">Need</p>
              <p className="font-semibold text-foreground">
                {influencersApplied || 0}/{influencersNeeded}
              </p>
            </div>
          )}
          {budget && (
            <div>
              <p className="text-xs text-muted-foreground">Budget</p>
              <p className="font-semibold text-foreground">${budget.toLocaleString()}</p>
            </div>
          )}
          {deadline && (
            <div>
              <p className="text-xs text-muted-foreground">Deadline</p>
              <p className="font-semibold text-foreground">{new Date(deadline).toLocaleDateString()}</p>
            </div>
          )}
        </div>
      )}

      <div className="mt-auto">
        {onAction ? (
          <Button
            onClick={() => onAction('view')}
            className="w-full"
          >
            {actionLabel}
          </Button>
        ) : (
          <Link href={`/campaigns/${id}`} className="w-full">
            <Button className="w-full">{actionLabel}</Button>
          </Link>
        )}
      </div>
    </Card>
  );
}
