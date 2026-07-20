import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { useApp } from '@/context/AppContext';
import { useNavigate } from 'react-router-dom';
import { User, Star, Briefcase, CreditCard, LogOut, AlertCircle } from 'lucide-react';

export function WorkerDashboard() {
  const navigate = useNavigate();
  const { worker, toggleWorkerOnline, resetApp } = useApp();

  const handleLogout = () => {
    resetApp();
    navigate('/');
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary/10">
              <User className="h-7 w-7 text-secondary" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">{worker.name}</h1>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Star className="h-4 w-4 fill-warning text-warning" />
                <span>{worker.rating}</span>
                <span className="mx-1">•</span>
                <span>{worker.completedJobs} jobs</span>
              </div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <LogOut className="h-5 w-5" />
          </button>
        </div>

        <Card className="card-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={`h-3 w-3 rounded-full ${
                    worker.isOnline ? 'bg-success' : 'bg-muted-foreground'
                  }`}
                />
                <div>
                  <p className="font-medium text-foreground">
                    {worker.isOnline ? 'Online' : 'Offline'}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {worker.isOnline
                      ? 'You can receive job requests'
                      : 'Go online to receive requests'}
                  </p>
                </div>
              </div>
              <Switch
                checked={worker.isOnline}
                onCheckedChange={toggleWorkerOnline}
                disabled={!worker.hasActiveSubscription}
              />
            </div>
          </CardContent>
        </Card>

        {!worker.hasActiveSubscription && (
          <Card className="border-2 border-tertiary/30 bg-tertiary/5">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-tertiary mt-0.5" />
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">
                    Subscription Required
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Activate your subscription to start accepting jobs
                  </p>
                  <Button
                    onClick={() => navigate('/worker/subscription')}
                    className="mt-3 gradient-tertiary"
                    size="sm"
                  >
                    <CreditCard className="mr-2 h-4 w-4" />
                    Subscribe Now
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {worker.hasActiveSubscription && (
          <Card className="border-2 border-success/30 bg-success/5">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-success/10">
                  <CreditCard className="h-5 w-5 text-success" />
                </div>
                <div>
                  <p className="font-medium text-success">Subscription Active</p>
                  <p className="text-sm text-muted-foreground">
                    Valid until{' '}
                    {worker.subscriptionExpiresAt?.toLocaleDateString()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <Button
          onClick={() => navigate('/worker/requests')}
          disabled={!worker.hasActiveSubscription}
          className="h-14 w-full gap-2 text-lg gradient-primary shadow-lg"
        >
          <Briefcase className="h-5 w-5" />
          View Available Requests
        </Button>

        <div className="grid grid-cols-2 gap-3">
          <Card className="card-shadow">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-foreground">
                {worker.completedJobs}
              </p>
              <p className="text-sm text-muted-foreground">Jobs Completed</p>
            </CardContent>
          </Card>
          <Card className="card-shadow">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-success">
                R{worker.completedJobs * 120}
              </p>
              <p className="text-sm text-muted-foreground">Total Earned</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}