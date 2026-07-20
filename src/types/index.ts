export type UserRole = 'client' | 'worker' | null;

export type JobStatus = 'pending' | 'active' | 'completed';

export interface Job {
  id: string;
  location: string;
  locationType: 'hospital' | 'clinic' | 'home_affairs'  |'car_guard'| 'other';
  estimatedWaitTime: string;
  payAmount: number;
  status: JobStatus;
  clientName: string;
  workerName?: string;
  createdAt: Date;
}

export interface Worker {
  id: string;
  name: string;
  isOnline: boolean;
  hasActiveSubscription: boolean;
  subscriptionExpiresAt?: Date;
  rating: number;
  completedJobs: number;
}

export interface AppState {
  role: UserRole;
  currentJob: Job | null;
  worker: Worker;
  availableJobs: Job[];
}
