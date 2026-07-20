import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useApp } from '@/context/AppContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Star, Phone, MessageCircle, CheckCircle, Home } from 'lucide-react';

export function WorkerAssigned() {
  const navigate = useNavigate();
  const { currentJob, updateJobStatus, worker, resetApp } = useApp();

  const handleComplete = () => {
    if (currentJob) {
      updateJobStatus(currentJob.id, 'completed');
      navigate('/client/completed');
    }
  };

  const handleBackToHome = () => {
  resetApp();
  // Use setTimeout to ensure state updates before navigation
  setTimeout(() => {
    navigate('/', { replace: true });
  }, 0);
};

  if (!currentJob) {
    navigate('/client');
    return null;
  }

  return (
    <Layout title="Worker Assigned" showBack onBack={() => navigate('/client')}>
      <div className="space-y-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-success/10">
            <CheckCircle className="h-10 w-10 text-success" />
          </div>
          <h2 className="text-xl font-bold text-foreground">Worker Found!</h2>
          <p className="text-muted-foreground">Your worker is on the way</p>
        </motion.div>

        <Card className="card-shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary/10">
                <User className="h-8 w-8 text-secondary" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground">
                  {currentJob.workerName || worker.name}
                </h3>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Star className="h-4 w-4 fill-warning text-warning" />
                  <span>{worker.rating}</span>
                  <span className="mx-1">•</span>
                  <span>{worker.completedJobs} jobs</span>
                </div>
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <Button variant="outline" className="flex-1 gap-2">
                <Phone className="h-4 w-4" />
                Call
              </Button>
              <Button variant="outline" className="flex-1 gap-2">
                <MessageCircle className="h-4 w-4" />
                Message
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-muted/50">
          <CardContent className="p-4 space-y-3">
            <h4 className="font-semibold text-foreground">Job Details</h4>
            <div className="space-y-2 text-sm">
              <p className="text-foreground">📍 {currentJob.location}</p>
              <p className="text-muted-foreground">⏱️ {currentJob.estimatedWaitTime}</p>
              <p className="font-medium text-success">💰 R{currentJob.payAmount}</p>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-3">
          <div className="rounded-xl border-2 border-info/30 bg-info/5 p-4">
            <p className="text-sm text-info">
              <strong>Status:</strong> Worker is heading to {currentJob.location}
            </p>
          </div>

          <Button
            onClick={handleComplete}
            className="h-14 w-full text-lg gradient-primary shadow-lg"
          >
            Mark as Completed
          </Button>
          
          <Button
            onClick={handleBackToHome}
            variant="outline"
            className="h-12 w-full gap-2"
          >
            <Home className="h-4 w-4" />
            Back to Home
          </Button>
          
          <p className="text-center text-xs text-muted-foreground">
            Only mark as complete when your worker has secured your spot
          </p>
        </div>
      </div>
    </Layout>
  );
}