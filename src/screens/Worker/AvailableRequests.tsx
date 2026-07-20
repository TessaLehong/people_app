import { Layout } from '@/components/Layout';
import { useApp } from '@/context/AppContext';
import { useNavigate } from 'react-router-dom';
import { JobCard } from '@/components/JobCard';
import { Briefcase } from 'lucide-react';

export function AvailableRequests() {
  const navigate = useNavigate();
  const { availableJobs, worker } = useApp();

  const pendingJobs = availableJobs.filter((job) => job.status === 'pending');

  return (
    <Layout title="Available Requests" showBack onBack={() => navigate('/worker')}>
      <div className="space-y-4">
        {!worker.isOnline && (
          <div className="rounded-xl border-2 border-warning/30 bg-warning/5 p-4">
            <p className="text-sm text-warning">
              ⚠️ You're offline. Go online from the dashboard to accept requests.
            </p>
          </div>
        )}

        {pendingJobs.length === 0 ? (
          <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-muted">
              <Briefcase className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">
              No requests available
            </h3>
            <p className="text-muted-foreground">
              Check back later for new job requests
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              {pendingJobs.length} request{pendingJobs.length !== 1 ? 's' : ''} available
            </p>
            {pendingJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                showClient
                onClick={() => navigate(`/worker/request/${job.id}`)}
              />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
