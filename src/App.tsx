import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Menu, 
  User as UserIcon, 
  History, 
  CreditCard, 
  LogOut, 
  MapPin, 
  Star, 
  CheckCircle2, 
  Clock, 
  X, 
  ArrowRight,
  ShieldCheck,
  Briefcase,
  Users,
  BarChart3,
  Settings,
  Bell
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Role, User, Service, Task, Worker } from './types';
import { MOCK_SERVICES, MOCK_USERS, MOCK_WORKERS, MOCK_TASKS } from './mockData';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [currentRole, setCurrentRole] = useState<Role | null>(null);
  const [view, setView] = useState<'AUTH' | 'DASHBOARD'>('AUTH');
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [bookingStep, setBookingStep] = useState<'LIST' | 'DETAILS' | 'SUCCESS'>('LIST');

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = (role: Role) => {
    const mockUser = MOCK_USERS.find(u => u.role === role) || MOCK_USERS[1];
    setUser(mockUser);
    setCurrentRole(role);
    setView('DASHBOARD');
    setBookingStep('LIST');
    setSelectedService(null);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentRole(null);
    setView('AUTH');
  };

  if (showSplash) return <SplashScreen />;

  return (
    <div className="min-h-screen bg-neutral-100 flex items-center justify-center p-0 sm:p-4">
      <div className="mobile-viewport bg-white flex flex-col">
        <AnimatePresence mode="wait">
          {view === 'AUTH' ? (
            <AuthScreen key="auth" onLogin={handleLogin} />
          ) : (
            <Dashboard 
              key="dashboard" 
              user={user!} 
              role={currentRole!} 
              onLogout={handleLogout}
              tasks={tasks}
              setTasks={setTasks}
              selectedService={selectedService}
              setSelectedService={setSelectedService}
              bookingStep={bookingStep}
              setBookingStep={setBookingStep}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function SplashScreen() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-neutral-900 flex flex-col items-center justify-center z-50"
    >
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex flex-col items-center"
      >
        <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center mb-6 shadow-2xl shadow-white/10">
          <ShieldCheck className="w-14 h-14 text-neutral-900" />
        </div>
        <h1 className="text-4xl font-display font-bold text-white tracking-tight">InstaZoop</h1>
        <p className="text-neutral-400 mt-2 font-medium">On-Demand Services</p>
      </motion.div>
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: 200 }}
        transition={{ duration: 1.5, delay: 0.5 }}
        className="h-1 bg-white/20 mt-12 rounded-full overflow-hidden"
      >
        <motion.div 
          animate={{ x: [-200, 200] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          className="w-1/2 h-full bg-white"
        />
      </motion.div>
    </motion.div>
  );
}

function AuthScreen({ onLogin }: { onLogin: (role: Role) => void; key?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex-1 flex flex-col p-8 justify-center"
    >
      <div className="mb-12">
        <h2 className="text-3xl font-display font-bold mb-2">Welcome back</h2>
        <p className="text-neutral-500">Select your role to continue the demo</p>
      </div>

      <div className="space-y-4">
        <Button 
          variant="outline" 
          className="w-full h-16 justify-between text-lg font-medium group hover:bg-neutral-900 hover:text-white transition-all"
          onClick={() => onLogin('END_USER')}
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center group-hover:bg-white/20">
              <UserIcon className="w-5 h-5" />
            </div>
            End User
          </div>
          <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
        </Button>

        <Button 
          variant="outline" 
          className="w-full h-16 justify-between text-lg font-medium group hover:bg-neutral-900 hover:text-white transition-all"
          onClick={() => onLogin('SERVICE_PROVIDER')}
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center group-hover:bg-white/20">
              <Briefcase className="w-5 h-5" />
            </div>
            Service Provider
          </div>
          <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
        </Button>

        <Button 
          variant="outline" 
          className="w-full h-16 justify-between text-lg font-medium group hover:bg-neutral-900 hover:text-white transition-all"
          onClick={() => onLogin('WORKER')}
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center group-hover:bg-white/20">
              <ShieldCheck className="w-5 h-5" />
            </div>
            Worker
          </div>
          <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
        </Button>

        <Button 
          variant="outline" 
          className="w-full h-16 justify-between text-lg font-medium group hover:bg-neutral-900 hover:text-white transition-all"
          onClick={() => onLogin('ADMIN')}
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center group-hover:bg-white/20">
              <Settings className="w-5 h-5" />
            </div>
            Administrator
          </div>
          <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
        </Button>
      </div>

      <div className="mt-12 text-center">
        <p className="text-sm text-neutral-400">
          Don't have an account? <span className="text-neutral-900 font-semibold cursor-pointer">Sign up</span>
        </p>
      </div>
    </motion.div>
  );
}

function Dashboard({ 
  user, 
  role, 
  onLogout,
  tasks,
  setTasks,
  selectedService,
  setSelectedService,
  bookingStep,
  setBookingStep
}: { 
  user: User; 
  role: Role; 
  onLogout: () => void;
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  selectedService: Service | null;
  setSelectedService: (s: Service | null) => void;
  bookingStep: 'LIST' | 'DETAILS' | 'SUCCESS';
  setBookingStep: (step: 'LIST' | 'DETAILS' | 'SUCCESS') => void;
  key?: string;
}) {
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    switch (role) {
      case 'END_USER': return (
        <EndUserView 
          activeTab={activeTab} 
          tasks={tasks} 
          selectedService={selectedService}
          setSelectedService={setSelectedService}
          bookingStep={bookingStep}
          setBookingStep={setBookingStep}
          setTasks={setTasks}
        />
      );
      case 'SERVICE_PROVIDER': return <ServiceProviderView activeTab={activeTab} tasks={tasks} />;
      case 'WORKER': return <WorkerView activeTab={activeTab} tasks={tasks} setTasks={setTasks} />;
      case 'ADMIN': return <AdminView activeTab={activeTab} tasks={tasks} />;
      default: return null;
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full relative">
      {/* Header */}
      <header className="p-4 flex items-center justify-between border-b bg-white sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 p-0">
              <div className="p-6 bg-neutral-900 text-white">
                <Avatar className="w-16 h-16 mb-4 border-2 border-white/20">
                  <AvatarImage src={user.avatar} />
                  <AvatarFallback className="bg-neutral-800 text-white text-xl">{user.name[0]}</AvatarFallback>
                </Avatar>
                <h3 className="text-xl font-bold">{user.name}</h3>
                <p className="text-neutral-400 text-sm">{user.email}</p>
                <Badge variant="secondary" className="mt-2 bg-white/10 text-white hover:bg-white/20 border-none">
                  {role.replace('_', ' ')}
                </Badge>
              </div>
              <div className="p-4 space-y-2">
                <Button variant="ghost" className="w-full justify-start gap-3" onClick={() => setActiveTab('home')}>
                  <Search className="w-5 h-5" /> Home
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-3" onClick={() => setActiveTab('services')}>
                  <Briefcase className="w-5 h-5" /> Services
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-3" onClick={() => setActiveTab('history')}>
                  <History className="w-5 h-5" /> History
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-3" onClick={() => setActiveTab('payment')}>
                  <CreditCard className="w-5 h-5" /> Payment
                </Button>
                <Separator className="my-4" />
                <Button variant="ghost" className="w-full justify-start gap-3 text-red-500 hover:text-red-600 hover:bg-red-50" onClick={onLogout}>
                  <LogOut className="w-5 h-5" /> Logout
                </Button>
              </div>
            </SheetContent>
          </Sheet>
          <h1 className="font-display font-bold text-xl tracking-tight">InstaZoop</h1>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="rounded-full relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
          </Button>
          <Avatar className="w-8 h-8">
            <AvatarImage src={user.avatar} />
            <AvatarFallback>{user.name[0]}</AvatarFallback>
          </Avatar>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden flex flex-col">
        <ScrollArea className="flex-1">
          <div className="p-4 pb-24">
            {renderContent()}
          </div>
        </ScrollArea>
      </main>

      {/* Bottom Nav */}
      <nav className="absolute bottom-0 left-0 right-0 bg-white border-t flex items-center justify-around p-2 pb-6 z-10">
        <NavButton active={activeTab === 'home'} icon={<Search />} label="Search" onClick={() => setActiveTab('home')} />
        <NavButton active={activeTab === 'services'} icon={<Briefcase />} label="Services" onClick={() => setActiveTab('services')} />
        <NavButton active={activeTab === 'history'} icon={<History />} label="History" onClick={() => setActiveTab('history')} />
        <NavButton active={activeTab === 'profile'} icon={<UserIcon />} label="Profile" onClick={() => setActiveTab('profile')} />
      </nav>
    </div>
  );
}

function NavButton({ active, icon, label, onClick }: { active: boolean; icon: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1 p-2 transition-colors ${active ? 'text-neutral-900' : 'text-neutral-400'}`}
    >
      <div className={`transition-transform ${active ? 'scale-110' : 'scale-100'}`}>
        {icon}
      </div>
      <span className="text-[10px] font-medium uppercase tracking-wider">{label}</span>
      {active && <motion.div layoutId="nav-indicator" className="w-1 h-1 bg-neutral-900 rounded-full mt-0.5" />}
    </button>
  );
}

// --- View Components ---

function EndUserView({ 
  activeTab, 
  tasks, 
  selectedService, 
  setSelectedService, 
  bookingStep, 
  setBookingStep,
  setTasks
}: { 
  activeTab: string; 
  tasks: Task[];
  selectedService: Service | null;
  setSelectedService: (s: Service | null) => void;
  bookingStep: 'LIST' | 'DETAILS' | 'SUCCESS';
  setBookingStep: (step: 'LIST' | 'DETAILS' | 'SUCCESS') => void;
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
}) {
  if (activeTab === 'home') {
    if (bookingStep === 'DETAILS' && selectedService) {
      return (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
          <Button variant="ghost" onClick={() => setBookingStep('LIST')} className="p-0 h-auto hover:bg-transparent">
            <X className="w-6 h-6 mr-2" /> Back to list
          </Button>
          <div className="aspect-video bg-neutral-100 rounded-3xl flex items-center justify-center">
            <Briefcase className="w-16 h-16 text-neutral-300" />
          </div>
          <div>
            <Badge className="mb-2">{selectedService.category}</Badge>
            <h3 className="text-3xl font-display font-bold">{selectedService.name}</h3>
            <p className="text-2xl font-bold text-neutral-900 mt-2">${selectedService.price}</p>
          </div>
          <p className="text-neutral-500 leading-relaxed">{selectedService.description}</p>
          
          <div className="space-y-4 pt-4">
            <div className="flex items-center gap-3 p-4 bg-neutral-50 rounded-2xl">
              <MapPin className="w-5 h-5 text-neutral-400" />
              <span className="text-sm font-medium">123 Main St, Springfield</span>
            </div>
            <div className="flex items-center gap-3 p-4 bg-neutral-50 rounded-2xl">
              <Clock className="w-5 h-5 text-neutral-400" />
              <span className="text-sm font-medium">Tomorrow, 10:00 AM</span>
            </div>
          </div>

          <Button 
            className="w-full h-14 rounded-2xl text-lg font-bold bg-neutral-900"
            onClick={() => {
              const newTask: Task = {
                id: `t${Date.now()}`,
                serviceId: selectedService.id,
                clientId: 'u2',
                providerId: 'u3',
                status: 'PENDING',
                scheduledAt: new Date().toISOString(),
                location: '123 Main St, Springfield',
                description: selectedService.description,
              };
              setTasks(prev => [...prev, newTask]);
              setBookingStep('SUCCESS');
            }}
          >
            Confirm Booking
          </Button>
        </motion.div>
      );
    }

    if (bookingStep === 'SUCCESS') {
      return (
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }} 
          animate={{ scale: 1, opacity: 1 }} 
          className="flex flex-col items-center justify-center py-12 text-center"
        >
          <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <h3 className="text-2xl font-display font-bold mb-2">Booking Confirmed!</h3>
          <p className="text-neutral-500 mb-8 px-8">Your service provider has been notified and will assign a worker shortly.</p>
          <Button className="rounded-full px-8" onClick={() => setBookingStep('LIST')}>Done</Button>
        </motion.div>
      );
    }

    return (
      <div className="space-y-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 w-5 h-5" />
          <Input placeholder="Search for services..." className="pl-10 h-12 bg-neutral-50 border-none rounded-2xl" />
        </div>

        <section>
          <h3 className="text-lg font-display font-bold mb-4">Popular Services</h3>
          <div className="grid grid-cols-2 gap-4">
            {MOCK_SERVICES.map(service => (
              <Card 
                key={service.id} 
                className="overflow-hidden border-none shadow-sm bg-neutral-50 hover:bg-neutral-100 transition-colors cursor-pointer group"
                onClick={() => {
                  setSelectedService(service);
                  setBookingStep('DETAILS');
                }}
              >
                <div className="aspect-square bg-neutral-200 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Briefcase className="w-8 h-8 text-neutral-400" />
                </div>
                <CardContent className="p-3">
                  <p className="font-bold text-sm">{service.name}</p>
                  <p className="text-xs text-neutral-500">From ${service.price}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-display font-bold">Ongoing Tasks</h3>
            <Badge variant="outline" className="rounded-full">{tasks.filter(t => t.status !== 'COMPLETED').length} Active</Badge>
          </div>
          {tasks.filter(t => t.status !== 'COMPLETED').map(task => (
            <Card key={task.id} className="border-none shadow-md bg-neutral-900 text-white overflow-hidden mb-4">
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <Badge className="bg-white/20 text-white border-none mb-2">{task.status.replace('_', ' ')}</Badge>
                    <h4 className="text-xl font-bold">AC Repair</h4>
                  </div>
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                    <Clock className="w-6 h-6" />
                  </div>
                </div>
                <div className="flex items-center gap-2 text-neutral-400 text-sm mb-4">
                  <MapPin className="w-4 h-4" />
                  <span className="truncate">{task.location}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Avatar className="w-8 h-8 border border-white/20">
                      <AvatarFallback className="bg-neutral-800 text-[10px]">MW</AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-medium">Mike Worker</span>
                  </div>
                  <Button size="sm" className="bg-white text-neutral-900 hover:bg-neutral-200 rounded-full">Track</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </section>
      </div>
    );
  }

  if (activeTab === 'history') {
    return (
      <div className="space-y-4">
        <h3 className="text-2xl font-display font-bold mb-6">Service History</h3>
        {tasks.filter(t => t.status === 'COMPLETED').length === 0 && (
          <div className="text-center py-12 text-neutral-400">No completed tasks yet.</div>
        )}
        {tasks.filter(t => t.status === 'COMPLETED').map(task => (
          <Card key={task.id} className="border-none shadow-sm bg-neutral-50">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold">AC Repair</h4>
                <p className="text-xs text-neutral-500">{new Date(task.scheduledAt).toLocaleDateString()} • $500</p>
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-bold">5.0</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (activeTab === 'profile') {
    return (
      <div className="space-y-8">
        <div className="flex flex-col items-center text-center">
          <Avatar className="w-24 h-24 mb-4 border-4 border-white shadow-xl">
            <AvatarImage src="" />
            <AvatarFallback className="bg-neutral-900 text-white text-3xl">JD</AvatarFallback>
          </Avatar>
          <h3 className="text-2xl font-display font-bold">John Doe</h3>
          <p className="text-neutral-500">john@example.com</p>
          <Button variant="outline" size="sm" className="mt-4 rounded-full">Edit Profile</Button>
        </div>

        <div className="space-y-4">
          <h4 className="text-sm font-bold text-neutral-400 uppercase tracking-widest px-1">Settings</h4>
          <div className="bg-neutral-50 rounded-3xl overflow-hidden">
            <ProfileItem icon={<MapPin className="w-5 h-5" />} label="Saved Addresses" />
            <Separator />
            <ProfileItem icon={<CreditCard className="w-5 h-5" />} label="Payment Methods" />
            <Separator />
            <ProfileItem icon={<Bell className="w-5 h-5" />} label="Notifications" />
            <Separator />
            <ProfileItem icon={<ShieldCheck className="w-5 h-5" />} label="Security" />
          </div>
        </div>
      </div>
    );
  }

  return <div className="text-center py-20 text-neutral-400">View coming soon</div>;
}

function ProfileItem({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <button className="w-full flex items-center justify-between p-4 hover:bg-neutral-100 transition-colors">
      <div className="flex items-center gap-3">
        <div className="text-neutral-400">{icon}</div>
        <span className="font-medium">{label}</span>
      </div>
      <ArrowRight className="w-4 h-4 text-neutral-300" />
    </button>
  );
}

function ServiceProviderView({ activeTab, tasks }: { activeTab: string; tasks: Task[] }) {
  if (activeTab === 'home') {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <Card className="border-none shadow-sm bg-blue-50">
            <CardContent className="p-4">
              <p className="text-xs text-blue-600 font-bold uppercase tracking-wider mb-1">Total Earnings</p>
              <h4 className="text-2xl font-display font-bold text-blue-900">$12,450</h4>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-green-50">
            <CardContent className="p-4">
              <p className="text-xs text-green-600 font-bold uppercase tracking-wider mb-1">Active Tasks</p>
              <h4 className="text-2xl font-display font-bold text-green-900">8</h4>
            </CardContent>
          </Card>
        </div>

        <section>
          <h3 className="text-lg font-display font-bold mb-4">Worker Status</h3>
          <div className="space-y-3">
            {MOCK_WORKERS.map(worker => (
              <Card key={worker.id} className="border-none shadow-sm">
                <CardContent className="p-3 flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback>{worker.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-bold text-sm">{worker.name}</p>
                    <p className="text-xs text-neutral-500">AC Specialist</p>
                  </div>
                  <Badge variant={worker.isAvailable ? "default" : "secondary"} className={worker.isAvailable ? "bg-green-500" : ""}>
                    {worker.isAvailable ? 'Available' : 'Busy'}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-lg font-display font-bold mb-4">Recent Enquiries</h3>
          <div className="space-y-3">
            <Card className="border-none shadow-md">
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold">New Request: Plumbing</h4>
                  <Badge className="bg-blue-500">New</Badge>
                </div>
                <p className="text-sm text-neutral-500 mb-4">Client: John Doe • 2.5km away</p>
                <div className="flex gap-2">
                  <Button className="flex-1 rounded-full">Assign Worker</Button>
                  <Button variant="outline" className="rounded-full">Decline</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    );
  }
  return <div className="text-center py-20 text-neutral-400">View coming soon</div>;
}

function WorkerView({ activeTab, tasks, setTasks }: { activeTab: string; tasks: Task[]; setTasks: React.Dispatch<React.SetStateAction<Task[]>> }) {
  const [isAvailable, setIsAvailable] = useState(true);
  const currentTask = tasks.find(t => t.workerId === 'w1' && t.status !== 'COMPLETED');

  const handleStatusUpdate = (newStatus: Task['status']) => {
    if (currentTask) {
      setTasks(prev => prev.map(t => t.id === currentTask.id ? { ...t, status: newStatus } : t));
    }
  };

  if (activeTab === 'home') {
    return (
      <div className="space-y-6">
        <Card className={`border-none shadow-lg transition-colors ${isAvailable ? 'bg-green-600' : 'bg-neutral-800'} text-white`}>
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-display font-bold mb-1">{isAvailable ? 'You are Online' : 'You are Offline'}</h3>
              <p className="text-white/70 text-sm">{isAvailable ? 'Ready to receive tasks' : 'Switch online to get tasks'}</p>
            </div>
            <Button 
              onClick={() => setIsAvailable(!isAvailable)}
              className="bg-white text-neutral-900 hover:bg-neutral-100 rounded-full h-12 px-6 font-bold"
            >
              {isAvailable ? 'Go Offline' : 'Go Online'}
            </Button>
          </CardContent>
        </Card>

        <section>
          <h3 className="text-lg font-display font-bold mb-4">Assigned Task</h3>
          {currentTask ? (
            <Card className="border-none shadow-md overflow-hidden">
              <div className="bg-neutral-100 p-3 flex items-center justify-between">
                <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Job ID: {currentTask.id}</span>
                <Badge className="bg-blue-500">{currentTask.status.replace('_', ' ')}</Badge>
              </div>
              <CardContent className="p-4">
                <h4 className="text-xl font-bold mb-2">AC Repair & Service</h4>
                <div className="flex items-center gap-2 text-neutral-500 text-sm mb-4">
                  <MapPin className="w-4 h-4" />
                  <span>{currentTask.location}</span>
                </div>
                <div className="bg-neutral-50 p-3 rounded-xl mb-4">
                  <p className="text-xs text-neutral-400 uppercase font-bold mb-1">Client Note</p>
                  <p className="text-sm">"{currentTask.description}"</p>
                </div>
                
                <div className="flex gap-2">
                  {currentTask.status === 'IN_PROGRESS' ? (
                    <Button 
                      className="flex-1 bg-green-600 hover:bg-green-700 rounded-full h-12 font-bold"
                      onClick={() => handleStatusUpdate('COMPLETED')}
                    >
                      Complete Task
                    </Button>
                  ) : (
                    <Button 
                      className="flex-1 bg-neutral-900 rounded-full h-12 font-bold"
                      onClick={() => handleStatusUpdate('IN_PROGRESS')}
                    >
                      Mark as Arrived
                    </Button>
                  )}
                  <Button variant="outline" className="rounded-full h-12 px-4"><MapPin className="w-5 h-5" /></Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="text-center py-12 bg-neutral-50 rounded-3xl border-2 border-dashed border-neutral-200 text-neutral-400">
              No active tasks assigned.
            </div>
          )}
        </section>
      </div>
    );
  }
  return <div className="text-center py-20 text-neutral-400">View coming soon</div>;
}

function AdminView({ activeTab, tasks }: { activeTab: string; tasks: Task[] }) {
  if (activeTab === 'home') {
    return (
      <div className="space-y-6">
        <h3 className="text-2xl font-display font-bold">Platform Overview</h3>
        
        <div className="grid grid-cols-2 gap-4">
          <StatCard icon={<Users className="text-blue-500" />} label="Users" value="1,240" />
          <StatCard icon={<Briefcase className="text-purple-500" />} label="Providers" value="86" />
          <StatCard icon={<BarChart3 className="text-green-500" />} label="Revenue" value="$42.5k" />
          <StatCard icon={<Clock className="text-orange-500" />} label="Active Jobs" value="142" />
        </div>

        <section>
          <h3 className="text-lg font-display font-bold mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm border border-neutral-100">
                <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center">
                  <UserIcon className="w-5 h-5 text-neutral-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold">New Service Provider Registered</p>
                  <p className="text-xs text-neutral-500">"TechFix Solutions" applied for verification</p>
                </div>
                <span className="text-[10px] text-neutral-400">2m ago</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }
  return <div className="text-center py-20 text-neutral-400">View coming soon</div>;
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <Card className="border-none shadow-sm bg-white">
      <CardContent className="p-4 flex flex-col items-center text-center">
        <div className="w-10 h-10 rounded-full bg-neutral-50 flex items-center justify-center mb-2">
          {icon}
        </div>
        <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest">{label}</p>
        <h4 className="text-xl font-display font-bold">{value}</h4>
      </CardContent>
    </Card>
  );
}

