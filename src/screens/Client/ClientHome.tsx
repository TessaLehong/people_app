import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useApp } from '@/context/AppContext';
import { Plus, Clock, LogOut } from 'lucide-react';
import { JobCard } from '@/components/JobCard';
import { useNavigate } from 'react-router-dom';

export function ClientHome() {
  const { currentJob, resetApp } = useApp();
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Hello there! 👋</h1>
            <p className="text-muted-foreground">Need help with a queue?</p>
          </div>
          <button
            onClick={resetApp}
            className="flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <LogOut className="h-5 w-5" />
          </button>
        </div>

        {currentJob && currentJob.status !== 'completed' ? (
          <div className="space-y-3">
            <h2 className="font-semibold text-foreground">Your Active Request</h2>
            <JobCard
              job={currentJob}
              onClick={() => {
                if (currentJob.status === 'pending') {
                  navigate('/client/searching');
                } else if (currentJob.status === 'active') {
                  navigate('/client/assigned');
                }
              }}
            />
          </div>
        ) : (
          <Card className="card-shadow border-2 border-dashed border-primary/30 bg-primary/5">
            <CardContent className="flex flex-col items-center justify-center p-8 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Clock className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">
                No active requests
              </h3>
              <p className="mb-4 text-sm text-muted-foreground">
                Create a request and we'll find someone to wait for you
              </p>
              <Button
                onClick={() => navigate('/client/request')}
                className="gap-2 gradient-primary"
              >
                <Plus className="h-4 w-4" />
                Create Request
              </Button>
            </CardContent>
          </Card>
        )}

        <div className="space-y-4">
          <h2 className="font-semibold text-foreground">How it works</h2>
          <div className="grid gap-3">
            {[
              { step: '1', title: 'Create Request', desc: 'Tell us where and when' },
              { step: '2', title: 'Worker Matches', desc: 'A worker accepts your job' },
              { step: '3', title: 'Stay Updated', desc: 'Track progress in real-time' },
              { step: '4', title: 'Complete', desc: 'Worker holds your spot' },
            ].map((item) => (
              <div key={item.step} className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold">
                  {item.step}
                </div>
                <div>
                  <p className="font-medium text-foreground">{item.title}</p>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
