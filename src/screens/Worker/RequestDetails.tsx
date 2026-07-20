import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useApp } from '@/context/AppContext';
import { useNavigate, useParams } from 'react-router-dom';
import { Clock, Banknote, User, AlertCircle } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export function RequestDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { availableJobs, updateJobStatus, setCurrentJob, worker } = useApp();

  const job = availableJobs.find((j) => j.id === id);

  if (!job) {
    return (
      <Layout title="Request Details" showBack onBack={() => navigate('/worker/requests')}>
        <div className="flex min-h-[50vh] items-center justify-center">
          <p className="text-muted-foreground">Request not found</p>
        </div>
      </Layout>
    );
  }

  const handleAccept = () => {
  updateJobStatus(job.id, 'active', worker.name);
  setCurrentJob({ ...job, status: 'active', workerName: worker.name });
  navigate('/worker/active'); // Changed from '/worker/active-job'
};

  const locationIcons = {
    hospital: '🏥',
    clinic: '🏨',
    home_affairs: '🏛️',
    car_guard: '🛡️', 
    other: '📍',
  };

  const canAccept = worker.isOnline && worker.hasActiveSubscription;

  return (
    <Layout title="Request Details" showBack onBack={() => navigate('/worker/requests')}>
      <div className="space-y-6">
        <Card className="card-shadow-lg">
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-4xl">{locationIcons[job.locationType]}</span>
              <div>
                <h2 className="text-xl font-bold text-foreground">{job.location}</h2>
                <p className="text-sm text-muted-foreground capitalize">
                  {job.locationType.replace('_', ' ')}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="h-5 w-5" />
                <div>
                  <p className="text-xs">Wait Time</p>
                  <p className="font-medium text-foreground">{job.estimatedWaitTime}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-success">
                <Banknote className="h-5 w-5" />
                <div>
                  <p className="text-xs text-muted-foreground">Payment</p>
                  <p className="font-bold text-success">R{job.payAmount}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-muted/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary/10">
                <User className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <p className="font-medium text-foreground">{job.clientName}</p>
                <p className="text-sm text-muted-foreground">
                  Posted {formatDistanceToNow(job.createdAt, { addSuffix: true })}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {!canAccept && (
          <div className="flex items-start gap-3 rounded-xl border-2 border-warning/30 bg-warning/5 p-4">
            <AlertCircle className="h-5 w-5 text-warning mt-0.5" />
            <div>
              <p className="font-medium text-foreground">Cannot accept job</p>
              <p className="text-sm text-muted-foreground">
                {!worker.hasActiveSubscription
                  ? 'You need an active subscription to accept jobs'
                  : 'You need to be online to accept jobs'}
              </p>
            </div>
          </div>
        )}

        <Button
          onClick={handleAccept}
          disabled={!canAccept}
          className="h-14 w-full text-lg gradient-primary shadow-lg"
        >
          Accept Job • R{job.payAmount}
        </Button>
      </div>
    </Layout>
  );
}
