import type { Job } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { StatusBadge } from "@/components/StatusBadge";
import { Clock, Banknote } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface JobCardProps {
  job: Job;
  onClick?: () => void;
  showClient?: boolean;
}

export function JobCard({ job, onClick, showClient = false }: JobCardProps) {
  const locationIcons = {
     hospital: '🏥',
  clinic: '🏨',
  home_affairs: '🏛️',
  car_guard: '🛡️', 
  other: '📍',
  };

  return (
    <Card
      className={`card-shadow transition-all ${onClick ? 'cursor-pointer hover:card-shadow-lg hover:-translate-y-0.5' : ''}`}
      onClick={onClick}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xl">{locationIcons[job.locationType]}</span>
              <h3 className="font-semibold text-foreground">{job.location}</h3>
            </div>
            
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {job.estimatedWaitTime}
              </span>
              <span className="flex items-center gap-1 font-medium text-success">
                <Banknote className="h-4 w-4" />
                R{job.payAmount}
              </span>
            </div>

            {showClient && (
              <p className="text-sm text-muted-foreground">
                Client: {job.clientName}
              </p>
            )}

            <p className="text-xs text-muted-foreground">
              {formatDistanceToNow(job.createdAt, { addSuffix: true })}
            </p>
          </div>

          <StatusBadge status={job.status} />
        </div>
      </CardContent>
    </Card>
  );
}
