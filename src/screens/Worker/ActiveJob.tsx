import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useApp } from '@/context/AppContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Banknote, CheckCircle, Phone, MessageCircle, Navigation } from 'lucide-react';

export function ActiveJob() {
  const navigate = useNavigate();
  const { currentJob, updateJobStatus, setCurrentJob } = useApp();

  if (!currentJob || currentJob.status !== 'active') {
    navigate('/worker');
    return null;
  }

  const handleComplete = () => {
    updateJobStatus(currentJob.id, 'completed');
    setCurrentJob(null);
    navigate('/worker');
  };

  const locationIcons = {
    hospital: '🏥',
    clinic: '🏨',
    home_affairs: '🏛️',
    car_guard: '🛡️',
    other: '📍',
  };

  return (
    <Layout title="Active Job" showBack onBack={() => navigate('/worker')}>
      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-xl border-2 border-info/30 bg-info/5 p-4"
        >
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 animate-pulse rounded-full bg-info" />
            <p className="font-medium text-info">Job in Progress</p>
          </div>
        </motion.div>

        <Card className="card-shadow-lg">
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-4xl">{locationIcons[currentJob.locationType]}</span>
              <div>
                <h2 className="text-xl font-bold text-foreground">
                  {currentJob.location}
                </h2>
                <p className="text-sm text-muted-foreground">
                  Client: {currentJob.clientName}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Est. Wait</p>
                  <p className="font-medium text-foreground">
                    {currentJob.estimatedWaitTime}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Banknote className="h-5 w-5 text-success" />
                <div>
                  <p className="text-xs text-muted-foreground">You'll Earn</p>
                  <p className="font-bold text-success">R{currentJob.payAmount}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-3 gap-2">
          <Button variant="outline" className="flex-col gap-1 h-auto py-3">
            <Navigation className="h-5 w-5" />
            <span className="text-xs">Navigate</span>
          </Button>
          <Button variant="outline" className="flex-col gap-1 h-auto py-3">
            <Phone className="h-5 w-5" />
            <span className="text-xs">Call</span>
          </Button>
          <Button variant="outline" className="flex-col gap-1 h-auto py-3">
            <MessageCircle className="h-5 w-5" />
            <span className="text-xs">Message</span>
          </Button>
        </div>

        <Card className="bg-muted/50">
          <CardContent className="p-4">
            <h4 className="font-semibold text-foreground mb-2">Instructions</h4>
            <ol className="space-y-2 text-sm text-muted-foreground">
              <li>1. Head to the location</li>
              <li>2. Take the client's place in the queue</li>
              <li>3. Keep the client updated on progress</li>
              <li>4. Complete the job when finished</li>
            </ol>
          </CardContent>
        </Card>

        <Button
          onClick={handleComplete}
          className="h-14 w-full gap-2 text-lg gradient-primary shadow-lg"
        >
          <CheckCircle className="h-5 w-5" />
          Complete Job
        </Button>
        <p className="text-center text-xs text-muted-foreground">
          Only complete when you've finished the job
        </p>
      </div>
    </Layout>
  );
}
