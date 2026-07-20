import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom'; // Add this import
import { Button } from "@/components/ui/button";
import { useApp } from '@/context/AppContext';
import { Users, Briefcase } from 'lucide-react';
import logo from "@/assets/pa_logo.jpeg";


export function RoleSelection() {
  const { setRole } = useApp();
  const navigate = useNavigate(); // Add this hook

  const handleClientClick = () => {
    setRole("client");
    navigate("/client"); // Navigate to client home
  };

  const handleWorkerClick = () => {
    setRole("worker");
    navigate("/worker"); // Navigate to worker dashboard
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-primary/5 to-background p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-sm space-y-8 text-center"
      >
            <div className="space-y-3">
  <img
    src={logo}
    alt="People's Assistance Logo"
    className="h-24 w-auto mx-auto object-contain"
  />

  <p className="text-sm font-semibold uppercase tracking-wider text-primary">
    Welcome to
  </p>

  <h1 className="text-3xl font-bold text-foreground">
    People’s Assistance
  </h1>

  <p className="text-muted-foreground">
    Skip the queue. Get help from trusted workers.
  </p>
</div>


        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Button
              onClick={handleClientClick} // Changed this
              className="h-16 w-full gap-3 text-lg gradient-primary shadow-lg"
            >
              <Users className="h-6 w-6" />
              Continue as Client
            </Button>
            <p className="mt-2 text-sm text-muted-foreground">
              Need someone to wait in line for you?
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Button
              onClick={handleWorkerClick} // Changed this
              className="h-16 w-full gap-3 text-lg border-2 border-secondary text-secondary hover:bg-secondary hover:text-white"
            >
              <Briefcase className="h-6 w-6" />
              Continue as Worker
            </Button>
            <p className="mt-2 text-sm text-muted-foreground">
              Earn money by helping others
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}