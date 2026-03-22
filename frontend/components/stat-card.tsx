import { Card } from '@/components/ui/card';

interface StatCardProps {
  label: string;
  value: string | number;
  change?: string;
  icon?: React.ReactNode;
}

export function StatCard({ label, value, change, icon }: StatCardProps) {
  return (
    <Card className="p-6 flex flex-col items-start gap-3">
      {icon && <div className="text-primary">{icon}</div>}
      <p className="text-sm text-muted-foreground">{label}</p>
      <div className="flex items-baseline gap-2">
        <p className="text-2xl font-semibold text-foreground">{value}</p>
        {change && <p className="text-xs text-green-600">{change}</p>}
      </div>
    </Card>
  );
}
