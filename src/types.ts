export type Role = 'ADMIN' | 'END_USER' | 'SERVICE_PROVIDER' | 'WORKER';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
}

export interface Service {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  image?: string;
}

export interface Task {
  id: string;
  serviceId: string;
  clientId: string;
  providerId: string;
  workerId?: string;
  status: 'PENDING' | 'ASSIGNED' | 'ON_THE_WAY' | 'ARRIVED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  scheduledAt: string;
  location: string;
  description: string;
  otp?: string;
  rating?: number;
  feedback?: string;
}

export interface Worker extends User {
  providerId: string;
  isAvailable: boolean;
  currentLocation?: { lat: number; lng: number };
}
