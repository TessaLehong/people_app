import  { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import  type { UserRole, Job, Worker, JobStatus } from '@/types';

interface LoginData {
  name?: string;
  email?: string;
  phone?: string;
  social?: 'google' | 'facebook' | 'apple';
}

interface AppContextType {
  // Auth
  isAuthenticated: boolean;
  user: LoginData | null;
  login: (data: LoginData) => void;
  logout: () => void;
  
  // Role
  role: UserRole;
  setRole: (role: UserRole) => void;
  
  // Jobs
  currentJob: Job | null;
  setCurrentJob: (job: Job | null) => void;
  availableJobs: Job[];
  createJob: (job: Omit<Job, 'id' | 'status' | 'createdAt' | 'clientName'>) => Job;
  updateJobStatus: (jobId: string, status: JobStatus, workerName?: string) => void;
  
  // Worker
  worker: Worker;
  setWorker: (worker: Worker) => void;
  toggleWorkerOnline: () => void;
  activateSubscription: () => void;
  
  // Reset
  resetApp: () => void;
}

const mockJobs: Job[] = [
  {
    id: '1',
    location: 'Johannesburg General Hospital',
    locationType: 'hospital',
    estimatedWaitTime: '2-3 hours',
    payAmount: 150,
    status: 'pending',
    clientName: 'Sarah M.',
    createdAt: new Date(Date.now() - 1000 * 60 * 30),
  },
  {
    id: '2',
    location: 'Home Affairs Pretoria',
    locationType: 'home_affairs',
    estimatedWaitTime: '4-5 hours',
    payAmount: 200,
    status: 'pending',
    clientName: 'John D.',
    createdAt: new Date(Date.now() - 1000 * 60 * 15),
  },
  {
    id: '3',
    location: 'Sandton Clinic',
    locationType: 'clinic',
    estimatedWaitTime: '1-2 hours',
    payAmount: 100,
    status: 'pending',
    clientName: 'Thabo K.',
    createdAt: new Date(Date.now() - 1000 * 60 * 45),
  },
];

const initialWorker: Worker = {
  id: 'w1',
  name: 'Sipho Ndlovu',
  isOnline: false,
  hasActiveSubscription: false,
  rating: 4.8,
  completedJobs: 47,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<LoginData | null>(null);
  const [role, setRole] = useState<UserRole>(null);
  const [currentJob, setCurrentJob] = useState<Job | null>(null);
  const [worker, setWorker] = useState<Worker>(initialWorker);
  const [availableJobs, setAvailableJobs] = useState<Job[]>(mockJobs);

  const login = (data: LoginData) => {
    setUser(data);
    setIsAuthenticated(true);
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    setRole(null);
    setCurrentJob(null);
    setWorker(initialWorker);
    setAvailableJobs(mockJobs);
  };

  const createJob = (jobData: Omit<Job, 'id' | 'status' | 'createdAt' | 'clientName'>): Job => {
    const newJob: Job = {
      ...jobData,
      id: Date.now().toString(),
      status: 'pending',
      clientName: 'You',
      createdAt: new Date(),
    };
    setAvailableJobs((prev) => [newJob, ...prev]);
    setCurrentJob(newJob);
    return newJob;
  };

  const updateJobStatus = (jobId: string, status: JobStatus, workerName?: string) => {
    setAvailableJobs((prev) =>
      prev.map((job) =>
        job.id === jobId ? { ...job, status, workerName: workerName || job.workerName } : job
      )
    );
    if (currentJob?.id === jobId) {
      setCurrentJob((prev) =>
        prev ? { ...prev, status, workerName: workerName || prev.workerName } : null
      );
    }
  };

  const toggleWorkerOnline = () => {
    setWorker((prev) => ({ ...prev, isOnline: !prev.isOnline }));
  };

  const activateSubscription = () => {
    setWorker((prev) => ({
      ...prev,
      hasActiveSubscription: true,
      subscriptionExpiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30),
    }));
  };

  const resetApp = () => {
    setRole(null);
    setCurrentJob(null);
    setWorker(initialWorker);
    setAvailableJobs(mockJobs);
  };

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        user,
        login,
        logout,
        role,
        setRole,
        currentJob,
        setCurrentJob,
        worker,
        setWorker,
        availableJobs,
        createJob,
        updateJobStatus,
        toggleWorkerOnline,
        activateSubscription,
        resetApp,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}