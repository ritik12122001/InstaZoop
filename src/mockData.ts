import { Service, Task, User, Worker } from './types';

export const MOCK_SERVICES: Service[] = [
  { id: 's1', name: 'AC Repair', category: 'Home Appliances', description: 'Expert AC servicing and repair', price: 500 },
  { id: 's2', name: 'Plumbing', category: 'Maintenance', description: 'Fix leaks and pipe issues', price: 300 },
  { id: 's3', name: 'House Cleaning', category: 'Cleaning', description: 'Deep cleaning for your home', price: 1000 },
  { id: 's4', name: 'Electrician', category: 'Maintenance', description: 'Wiring and electrical fixes', price: 400 },
];

export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Prakash Kedia', email: 'prakash@example.com', role: 'ADMIN' },
  { id: 'u2', name: 'John Doe', email: 'john@example.com', role: 'END_USER' },
  { id: 'u3', name: 'Service Corp', email: 'corp@example.com', role: 'SERVICE_PROVIDER' },
  { id: 'u4', name: 'Mike Worker', email: 'mike@example.com', role: 'WORKER' },
];

export const MOCK_WORKERS: Worker[] = [
  { id: 'w1', name: 'Mike Worker', email: 'mike@example.com', role: 'WORKER', providerId: 'u3', isAvailable: true },
  { id: 'w2', name: 'Steve Tech', email: 'steve@example.com', role: 'WORKER', providerId: 'u3', isAvailable: false },
];

export const MOCK_TASKS: Task[] = [
  {
    id: 't1',
    serviceId: 's1',
    clientId: 'u2',
    providerId: 'u3',
    workerId: 'w1',
    status: 'IN_PROGRESS',
    scheduledAt: '2026-04-10T10:00:00Z',
    location: '123 Main St, Springfield',
    description: 'AC not cooling properly',
    otp: '1234',
  },
];
