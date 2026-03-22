'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface ContentSubmissionProps {
  collaborationId: string;
  campaignTitle: string;
  onSubmit?: (data: any) => void;
}

export function ContentSubmission({
  collaborationId,
  campaignTitle,
  onSubmit,
}: ContentSubmissionProps) {
  const [content, setContent] = useState({
    title: '',
    description: '',
    contentType: 'post',
    url: '',
    caption: '',
    metrics: {
      views: '',
      likes: '',
      shares: '',
      comments: '',
    },
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (onSubmit) {
        onSubmit(content);
      }
      // Reset form
      setContent({
        title: '',
        description: '',
        contentType: 'post',
        url: '',
        caption: '',
        metrics: {
          views: '',
          likes: '',
          shares: '',
          comments: '',
        },
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">{campaignTitle}</h3>
        <p className="text-sm text-muted-foreground">Submit your content for review</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Content Type */}
        <div>
          <label className="block text-sm font-medium mb-3 text-foreground">
            Content Type
          </label>
          <div className="flex gap-2 flex-wrap">
            {['post', 'story', 'reel', 'video', 'blog'].map((type) => (
              <Badge
                key={type}
                onClick={() =>
                  setContent((prev) => ({ ...prev, contentType: type }))
                }
                className={`cursor-pointer capitalize ${
                  content.contentType === type
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground'
                }`}
              >
                {type}
              </Badge>
            ))}
          </div>
        </div>

        {/* Content Details */}
        <div className="space-y-4">
          <div>
            <label htmlFor="title" className="block text-sm font-medium mb-2">
              Content Title
            </label>
            <Input
              id="title"
              value={content.title}
              onChange={(e) =>
                setContent((prev) => ({ ...prev, title: e.target.value }))
              }
              placeholder="e.g., My Journey with Clean Water Initiative"
            />
          </div>

          <div>
            <label htmlFor="url" className="block text-sm font-medium mb-2">
              Content URL / Link
            </label>
            <Input
              id="url"
              type="url"
              value={content.url}
              onChange={(e) =>
                setContent((prev) => ({ ...prev, url: e.target.value }))
              }
              placeholder="https://..."
            />
          </div>

          <div>
            <label htmlFor="caption" className="block text-sm font-medium mb-2">
              Caption / Description
            </label>
            <Textarea
              id="caption"
              value={content.caption}
              onChange={(e) =>
                setContent((prev) => ({ ...prev, caption: e.target.value }))
              }
              placeholder="Share the story behind your content..."
              rows={4}
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium mb-2">
              How does this align with the campaign?
            </label>
            <Textarea
              id="description"
              value={content.description}
              onChange={(e) =>
                setContent((prev) => ({ ...prev, description: e.target.value }))
              }
              placeholder="Explain how your content supports the campaign goals..."
              rows={3}
            />
          </div>
        </div>

        {/* Metrics */}
        <div>
          <h4 className="text-sm font-medium mb-3 text-foreground">
            Content Performance (Optional)
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['views', 'likes', 'shares', 'comments'].map((metric) => (
              <div key={metric}>
                <label htmlFor={metric} className="block text-xs text-muted-foreground mb-2">
                  {metric.charAt(0).toUpperCase() + metric.slice(1)}
                </label>
                <Input
                  id={metric}
                  type="number"
                  value={
                    content.metrics[metric as keyof typeof content.metrics]
                  }
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      metrics: {
                        ...prev.metrics,
                        [metric]: e.target.value,
                      },
                    }))
                  }
                  placeholder="0"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" className="flex-1" type="button">
            Save Draft
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 bg-primary hover:bg-primary/90"
          >
            {isSubmitting ? 'Submitting...' : 'Submit Content'}
          </Button>
        </div>
      </form>
    </Card>
  );
}
