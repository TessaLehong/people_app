import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { useApp } from '@/context/AppContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Star, Home } from 'lucide-react';
import { useState } from 'react';

export function JobCompleted() {
  const navigate = useNavigate();
  const { currentJob, setCurrentJob } = useApp();
  const [rating, setRating] = useState(5);

  const handleDone = () => {
    setCurrentJob(null);
    navigate('/client');
  };

  return (
    <Layout>
      <div className="flex min-h-[80vh] flex-col items-center justify-center text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="mb-6"
        >
          <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-success/10">
            <CheckCircle className="h-16 w-16 text-success" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-2"
        >
          <h1 className="text-2xl font-bold text-foreground">Job Completed!</h1>
          <p className="text-muted-foreground">
            Thank you for using People's Assistance
          </p>
        </motion.div>

        {currentJob && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-8 w-full max-w-sm space-y-6"
          >
            <div className="rounded-xl bg-muted/50 p-4 text-left">
              <p className="font-medium text-foreground">
                📍 {currentJob.location}
              </p>
              <p className="text-sm text-muted-foreground">
                Worker: {currentJob.workerName}
              </p>
              <p className="mt-2 font-semibold text-success">
                Paid: R{currentJob.payAmount}
              </p>
            </div>

            <div className="space-y-3">
              <p className="font-medium text-foreground">Rate your experience</p>
              <div className="flex justify-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    className="transition-transform hover:scale-110"
                  >
                    <Star
                      className={`h-10 w-10 ${
                        star <= rating
                          ? 'fill-warning text-warning'
                          : 'text-muted'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <Button
              onClick={handleDone}
              className="h-14 w-full gap-2 text-lg gradient-primary shadow-lg"
            >
              <Home className="h-5 w-5" />
              Back to Home
            </Button>
          </motion.div>
        )}
      </div>
    </Layout>
  );
}
