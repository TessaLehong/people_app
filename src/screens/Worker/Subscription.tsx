import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useApp } from '@/context/AppContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Crown, Shield, Zap } from 'lucide-react';

export function Subscription() {
  const navigate = useNavigate();
  const { activateSubscription, worker } = useApp();

  const handleSubscribe = () => {
    activateSubscription();
    navigate('/worker');
  };

  const features = [
    { icon: Zap, text: 'Unlimited job access' },
    { icon: Shield, text: 'Priority support' },
    { icon: Crown, text: 'Featured worker status' },
  ];

  if (worker.hasActiveSubscription) {
    return (
      <Layout title="Subscription" showBack onBack={() => navigate('/worker')}>
        <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
          <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-success/10">
            <Check className="h-10 w-10 text-success" />
          </div>
          <h2 className="text-xl font-bold text-foreground">Already Subscribed!</h2>
          <p className="text-muted-foreground">
            Your subscription is active until{' '}
            {worker.subscriptionExpiresAt?.toLocaleDateString()}
          </p>
          <Button
            onClick={() => navigate('/worker')}
            className="mt-6"
            variant="outline"
          >
            Back to Dashboard
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Subscription" showBack onBack={() => navigate('/worker')}>
      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full gradient-tertiary">
            <Crown className="h-10 w-10 text-tertiary-foreground" />
          </div>
          <h2 className="text-2xl font-bold text-foreground">Worker Pro</h2>
          <p className="text-muted-foreground">
            Unlock access to all job requests
          </p>
        </motion.div>

        <Card className="card-shadow-lg border-2 border-tertiary/30 overflow-hidden">
          <div className="gradient-tertiary p-4 text-center">
            <p className="text-sm text-tertiary-foreground/80">Monthly</p>
            <p className="text-4xl font-bold text-tertiary-foreground">
              R70<span className="text-lg font-normal">/month</span>
            </p>
          </div>
          <CardContent className="p-6 space-y-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.text}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-tertiary/10">
                  <feature.icon className="h-5 w-5 text-tertiary" />
                </div>
                <span className="font-medium text-foreground">{feature.text}</span>
              </motion.div>
            ))}
          </CardContent>
        </Card>

        <div className="space-y-3">
          <Button
            onClick={handleSubscribe}
            className="h-14 w-full text-lg gradient-tertiary shadow-lg"
          >
            Subscribe for R70/month
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            Cancel anytime. Secure payment.
          </p>
        </div>

        <Card className="bg-muted/50">
          <CardContent className="p-4 text-center text-sm text-muted-foreground">
            <p>
              <strong>Demo Mode:</strong> No actual payment will be processed.
              Click subscribe to activate mock subscription.
            </p>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
