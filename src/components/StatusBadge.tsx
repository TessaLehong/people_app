import type { JobStatus } from '@/types';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: JobStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const statusConfig = {
    pending: {
      label: 'Pending',
      classes: 'bg-warning/10 text-warning',
    },
    active: {
      label: 'Active',
      classes: 'bg-info/10 text-info',
    },
    completed: {
      label: 'Completed',
      classes: 'bg-success/10 text-success',
    },
  };

  const config = statusConfig[status];

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        config.classes,
        className
      )}
    >
      {config.label}
    </span>
  );
}
