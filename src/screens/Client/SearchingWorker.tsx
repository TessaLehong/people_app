import { useEffect, useState } from 'react';
import { Layout } from '@/components/Layout';
import { useApp } from '@/context/AppContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

export function SearchingWorker() {
  const navigate = useNavigate();
  const { currentJob, updateJobStatus, worker } = useApp();
  const [searchText, setSearchText] = useState('Finding available workers');

  useEffect(() => {
    const texts = [
      'Finding available workers',
      'Matching you with the best worker',
      'Almost there...',
    ];
    let index = 0;
    const interval = setInterval(() => {
      index = (index + 1) % texts.length;
      setSearchText(texts[index]);
    }, 2000);

    // Simulate finding a worker after 4 seconds
    const timeout = setTimeout(() => {
      if (currentJob) {
        updateJobStatus(currentJob.id, 'active', worker.name);
        navigate('/client/assigned');
      }
    }, 4000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [currentJob, updateJobStatus, navigate, worker.name]);

  return (
    <Layout>
      <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="mb-8"
        >
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
            <Loader2 className="h-12 w-12 text-primary" />
          </div>
        </motion.div>

        <motion.h2
          key={searchText}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-2 text-xl font-semibold text-foreground"
        >
          {searchText}
        </motion.h2>
        
        <p className="text-muted-foreground">
          This usually takes less than a minute
        </p>

        {currentJob && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8 rounded-xl bg-muted/50 p-4 text-left"
          >
            <p className="text-sm font-medium text-foreground">
              📍 {currentJob.location}
            </p>
            <p className="text-sm text-muted-foreground">
              💰 R{currentJob.payAmount} • ⏱️ {currentJob.estimatedWaitTime}
            </p>
          </motion.div>
        )}

        <div className="mt-8 flex gap-2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
              className="h-3 w-3 rounded-full bg-primary"
            />
          ))}
        </div>
      </div>
    </Layout>
  );
}
