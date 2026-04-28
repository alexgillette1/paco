import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { 
  Calendar, 
  Clock, 
  DollarSign, 
  Bell, 
  FileText, 
  Video, 
  Phone,
  CheckCircle,
  Building2,
  CreditCard,
  Download,
  ExternalLink,
  User,
  Mail,
  BarChart3,
  Award,
  Camera,
  CalendarCheck,
  MessageSquare,
  X,
  TrendingUp,
  Upload
} from 'lucide-react';
import { toast } from 'sonner';

interface ExpertProfile {
  firstName: string;
  lastName: string;
  professionalRole: string;
  licenseNumber: string;
  licenseType: string;
  email: string;
  profileImage?: string;
}

interface Appointment {
  id: string;
  patientName: string;
  patientInitials: string;
  date: string;
  time: string;
  duration: number;
  type: 'video' | 'phone';
  status: 'upcoming' | 'completed' | 'cancelled';
  fee: number;
  reason?: string;
}

interface Notification {
  id: string;
  type: 'medical-records' | 'scans' | 'myChart' | 'appointment' | 'payment';
  patientName: string;
  message: string;
  timestamp: string;
  read: boolean;
}

interface Earnings {
  thisMonth: number;
  lastMonth: number;
  total: number;
  pending: number;
  nextPayoutDate: string;
  nextPayoutAmount: number;
}

// Mock data
const mockUpcomingAppointments: Appointment[] = [
  {
    id: '1',
    patientName: 'Rebecca Martinez',
    patientInitials: 'RM',
    date: '2026-01-20',
    time: '10:00 AM',
    duration: 30,
    type: 'video',
    status: 'upcoming',
    fee: 100,
    reason: 'Cardiology consultation'
  },
  {
    id: '2',
    patientName: 'James Thompson',
    patientInitials: 'JT',
    date: '2026-01-21',
    time: '2:30 PM',
    duration: 45,
    type: 'phone',
    status: 'upcoming',
    fee: 120,
    reason: 'Follow-up discussion'
  },
  {
    id: '3',
    patientName: 'Patricia Williams',
    patientInitials: 'PW',
    date: '2026-01-22',
    time: '9:00 AM',
    duration: 60,
    type: 'video',
    status: 'upcoming',
    fee: 200,
    reason: 'Treatment plan review'
  }
];

const mockPastAppointments: Appointment[] = [
  {
    id: '4',
    patientName: 'David Miller',
    patientInitials: 'DM',
    date: '2026-01-14',
    time: '11:00 AM',
    duration: 30,
    type: 'video',
    status: 'completed',
    fee: 100,
    reason: 'Initial consultation'
  },
  {
    id: '5',
    patientName: 'Lisa Anderson',
    patientInitials: 'LA',
    date: '2026-01-13',
    time: '3:00 PM',
    duration: 45,
    type: 'phone',
    status: 'completed',
    fee: 120,
    reason: 'Medication review'
  }
];

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'medical-records',
    patientName: 'Rebecca Martinez',
    message: 'has shared medical records for your review',
    timestamp: '2 hours ago',
    read: false
  },
  {
    id: '2',
    type: 'myChart',
    patientName: 'James Thompson',
    message: 'has linked their Epic MyChart account',
    timestamp: '5 hours ago',
    read: false
  },
  {
    id: '3',
    type: 'scans',
    patientName: 'Patricia Williams',
    message: 'has uploaded new imaging scans',
    timestamp: '1 day ago',
    read: true
  },
  {
    id: '4',
    type: 'appointment',
    patientName: 'System',
    message: 'You have 3 upcoming appointments this week',
    timestamp: '2 days ago',
    read: true
  }
];

const mockEarnings: Earnings = {
  thisMonth: 1840,
  lastMonth: 2450,
  total: 12680,
  pending: 520,
  nextPayoutDate: '2026-01-31',
  nextPayoutAmount: 1840
};

export default function ExpertDashboard({ expertProfile }: { expertProfile: ExpertProfile }) {
  const [notifications, setNotifications] = useState(mockNotifications);
  const [bankConnected, setBankConnected] = useState(false);
  const [showBankForm, setShowBankForm] = useState(false);
  const [bankDetails, setBankDetails] = useState({
    accountHolderName: '',
    routingNumber: '',
    accountNumber: '',
    accountType: 'checking'
  });
  const [currentProfileImage, setCurrentProfileImage] = useState(expertProfile.profileImage || '');
  const [showProfileDialog, setShowProfileDialog] = useState(false);

  const [showAppointmentsDialog, setShowAppointmentsDialog] = useState(false);
  const [showAvailabilityDialog, setShowAvailabilityDialog] = useState(false);
  const [availability, setAvailability] = useState('Monday-Friday 9 AM - 5 PM EST, Weekends by appointment only');

  const unreadCount = notifications.filter(n => !n.read).length;

  // Generate initials from name
  const getInitials = () => {
    return `${expertProfile.firstName.charAt(0)}${expertProfile.lastName.charAt(0)}`.toUpperCase();
  };

  const handleProfileImageUpdate = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size must be less than 5MB');
        return;
      }
      
      // Check file type
      if (!file.type.startsWith('image/')) {
        toast.error('Please select a valid image file');
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setCurrentProfileImage(reader.result as string);
        setShowProfileDialog(false);
        toast.success('Profile photo updated successfully!');
      };
      reader.readAsDataURL(file);
    }
  };

  const removeProfileImage = () => {
    setCurrentProfileImage('');
    setShowProfileDialog(false);
    toast.success('Profile photo removed');
  };

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const handleBankConnection = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!bankDetails.accountHolderName || !bankDetails.routingNumber || !bankDetails.accountNumber) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Validate routing number (9 digits)
    if (!/^\d{9}$/.test(bankDetails.routingNumber)) {
      toast.error('Routing number must be 9 digits');
      return;
    }

    // Validate account number (typically 8-17 digits)
    if (!/^\d{8,17}$/.test(bankDetails.accountNumber)) {
      toast.error('Please enter a valid account number');
      return;
    }

    // Simulate API call
    setTimeout(() => {
      setBankConnected(true);
      setShowBankForm(false);
      toast.success('Bank account connected successfully! Payouts will be processed bi-weekly.');
    }, 1000);
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'medical-records':
        return <FileText className="w-5 h-5 text-blue-600" />;
      case 'scans':
        return <FileText className="w-5 h-5 text-purple-600" />;
      case 'myChart':
        return <ExternalLink className="w-5 h-5 text-green-600" />;
      case 'appointment':
        return <Calendar className="w-5 h-5 text-orange-600" />;
      case 'payment':
        return <DollarSign className="w-5 h-5 text-emerald-600" />;
      default:
        return <Bell className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen bg-background py-6 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Expert Dashboard</h1>
          <p className="text-muted-foreground">Manage your appointments and track your earnings</p>
        </div>

        {/* Expert Profile Header */}
        <Card className="mb-8 shadow-sm">
          <CardContent className="pt-6">
            <div className="flex items-center gap-6">
              {/* Avatar with Edit Dialog */}
              <div className="relative group">
                <Avatar className="w-24 h-24 border-4 border-primary/10">
                  {currentProfileImage ? (
                    <img 
                      src={currentProfileImage} 
                      alt={`${expertProfile.firstName} ${expertProfile.lastName}`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <AvatarFallback className="bg-primary/20 text-primary text-2xl font-bold">
                      {getInitials()}
                    </AvatarFallback>
                  )}
                </Avatar>
                
                {/* Edit Button Overlay */}
                <Dialog open={showProfileDialog} onOpenChange={setShowProfileDialog}>
                  <DialogTrigger asChild>
                    <button 
                      className="absolute inset-0 rounded-full bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer"
                      aria-label="Edit profile photo"
                    >
                      <Camera className="w-8 h-8 text-white" />
                    </button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>Update Profile Photo</DialogTitle>
                      <DialogDescription>
                        Upload a new profile photo or remove your current one
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-6 py-4">
                      {/* Current Photo Preview */}
                      <div className="flex justify-center">
                        <Avatar className="w-32 h-32 border-4 border-primary/10">
                          {currentProfileImage ? (
                            <img 
                              src={currentProfileImage} 
                              alt="Current profile" 
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <AvatarFallback className="bg-primary/20 text-primary text-3xl font-bold">
                              {getInitials()}
                            </AvatarFallback>
                          )}
                        </Avatar>
                      </div>

                      {/* Upload Section */}
                      <div className="space-y-3">
                        <Label htmlFor="profile-photo" className="text-sm font-semibold">
                          Choose New Photo
                        </Label>
                        <Input
                          id="profile-photo"
                          type="file"
                          accept="image/*"
                          onChange={handleProfileImageUpdate}
                          className="cursor-pointer"
                        />
                        <p className="text-xs text-muted-foreground">
                          Recommended: Square image, at least 200x200px. Max size: 5MB
                        </p>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2">
                        {currentProfileImage && (
                          <Button
                            type="button"
                            variant="outline"
                            onClick={removeProfileImage}
                            className="flex-1"
                          >
                            Remove Photo
                          </Button>
                        )}
                        <Button
                          type="button"
                          variant="secondary"
                          onClick={() => setShowProfileDialog(false)}
                          className="flex-1"
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>

              {/* Profile Info */}
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-foreground mb-1">
                  {expertProfile.firstName} {expertProfile.lastName}
                </h2>
                <div className="flex flex-wrap items-center gap-3 text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4" />
                    <span className="text-sm font-medium">{expertProfile.professionalRole}</span>
                  </div>
                  <span className="text-muted-foreground">•</span>
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    <span className="text-sm">
                      {expertProfile.licenseType} #{expertProfile.licenseNumber}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{expertProfile.email}</span>
                </div>
              </div>

              {/* Status Badge */}
              <div className="hidden md:block">
                <Badge className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 border-green-200 dark:border-green-800">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Active
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {/* This Month Earnings */}
          <Card>
            <CardHeader className="pb-3">
              <CardDescription className="text-xs">This Month</CardDescription>
              <CardTitle className="text-2xl font-bold flex items-center">
                ${mockEarnings.thisMonth.toLocaleString()}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center text-xs text-muted-foreground">
                <TrendingUp className="w-4 h-4 mr-1 text-green-600" />
                <span className="text-green-600">+{Math.round(((mockEarnings.thisMonth - mockEarnings.lastMonth) / mockEarnings.lastMonth) * 100)}%</span>
                <span className="ml-1">from last month</span>
              </div>
            </CardContent>
          </Card>

          {/* Total Earnings */}
          <Card>
            <CardHeader className="pb-3">
              <CardDescription className="text-xs">Total Earnings</CardDescription>
              <CardTitle className="text-2xl font-bold flex items-center">
                ${mockEarnings.total.toLocaleString()}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center text-xs text-muted-foreground">
                <BarChart3 className="w-4 h-4 mr-1" />
                All time
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Appointments */}
          <Card>
            <CardHeader className="pb-3">
              <CardDescription className="text-xs">Upcoming Appointments</CardDescription>
              <CardTitle className="text-2xl font-bold">
                {mockUpcomingAppointments.length}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center text-xs text-muted-foreground">
                <Calendar className="w-4 h-4 mr-1" />
                This week
              </div>
            </CardContent>
          </Card>

          {/* Pending Payout */}
          <Card>
            <CardHeader className="pb-3">
              <CardDescription className="text-xs">Next Payout</CardDescription>
              <CardTitle className="text-2xl font-bold">
                ${mockEarnings.nextPayoutAmount.toLocaleString()}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center text-xs text-muted-foreground">
                <Clock className="w-4 h-4 mr-1" />
                {formatDate(mockEarnings.nextPayoutDate)}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions - Now at the top */}
        <Card className="mb-8 shadow-sm">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Manage your appointments, availability, and payments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <Button 
                variant="outline" 
                className="h-auto py-4 flex-col items-start hover:border-primary hover:bg-primary/5"
                size="lg"
                onClick={() => setShowAppointmentsDialog(true)}
              >
                <Calendar className="w-5 h-5 mb-2 text-primary" />
                <div className="text-left">
                  <div className="font-semibold text-sm">Upcoming Appointments</div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {mockUpcomingAppointments.length} scheduled
                  </div>
                </div>
              </Button>
              
              <Button 
                variant="outline" 
                className="h-auto py-4 flex-col items-start hover:border-primary hover:bg-primary/5"
                size="lg"
                onClick={() => setShowAvailabilityDialog(true)}
              >
                <CalendarCheck className="w-5 h-5 mb-2 text-primary" />
                <div className="text-left">
                  <div className="font-semibold text-sm">Edit Availability</div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    Update your schedule
                  </div>
                </div>
              </Button>
              
              <Button 
                variant="outline" 
                className="h-auto py-4 flex-col items-start hover:border-primary hover:bg-primary/5"
                size="lg"
                onClick={() => !bankConnected && setShowBankForm(true)}
              >
                <CreditCard className="w-5 h-5 mb-2 text-primary" />
                <div className="text-left">
                  <div className="font-semibold text-sm">
                    {bankConnected ? 'Bank Connected' : 'Connect Bank Account'}
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {bankConnected ? 'Manage payment settings' : 'Set up payouts'}
                  </div>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Appointments */}
            <Card>
              <CardHeader>
                <CardTitle>Appointments</CardTitle>
                <CardDescription>View and manage your consultation schedule</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="upcoming" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="upcoming">
                      Upcoming ({mockUpcomingAppointments.length})
                    </TabsTrigger>
                    <TabsTrigger value="past">
                      Past ({mockPastAppointments.length})
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="upcoming" className="space-y-4 mt-4">
                    {mockUpcomingAppointments.map((appointment) => (
                      <div
                        key={appointment.id}
                        className="flex items-center justify-between p-4 border border-border rounded-lg hover:border-primary/50 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <Avatar className="w-12 h-12">
                            <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                              {appointment.patientInitials}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h4 className="font-semibold text-foreground">{appointment.patientName}</h4>
                            <p className="text-sm text-muted-foreground">{appointment.reason}</p>
                            <div className="flex items-center gap-3 mt-1">
                              <span className="text-xs text-muted-foreground flex items-center">
                                <Calendar className="w-3 h-3 mr-1" />
                                {formatDate(appointment.date)}
                              </span>
                              <span className="text-xs text-muted-foreground flex items-center">
                                <Clock className="w-3 h-3 mr-1" />
                                {appointment.time}
                              </span>
                              <Badge variant="outline" className="text-xs">
                                {appointment.type === 'video' ? (
                                  <><Video className="w-3 h-3 mr-1" />Video</>
                                ) : (
                                  <><Phone className="w-3 h-3 mr-1" />Phone</>
                                )}
                              </Badge>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-foreground">${appointment.fee}</p>
                          <p className="text-xs text-muted-foreground">{appointment.duration} min</p>
                          <Button size="sm" className="mt-2">
                            Join Call
                          </Button>
                        </div>
                      </div>
                    ))}
                  </TabsContent>

                  <TabsContent value="past" className="space-y-4 mt-4">
                    {mockPastAppointments.map((appointment) => (
                      <div
                        key={appointment.id}
                        className="flex items-center justify-between p-4 border border-border rounded-lg opacity-80"
                      >
                        <div className="flex items-center gap-4">
                          <Avatar className="w-12 h-12">
                            <AvatarFallback className="bg-muted text-muted-foreground font-semibold">
                              {appointment.patientInitials}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h4 className="font-semibold text-foreground">{appointment.patientName}</h4>
                            <p className="text-sm text-muted-foreground">{appointment.reason}</p>
                            <div className="flex items-center gap-3 mt-1">
                              <span className="text-xs text-muted-foreground flex items-center">
                                <Calendar className="w-3 h-3 mr-1" />
                                {formatDate(appointment.date)}
                              </span>
                              <span className="text-xs text-muted-foreground flex items-center">
                                <Clock className="w-3 h-3 mr-1" />
                                {appointment.time}
                              </span>
                              <Badge variant="secondary" className="text-xs">
                                <CheckCircle className="w-3 h-3 mr-1" />
                                Completed
                              </Badge>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-green-600">${appointment.fee}</p>
                          <p className="text-xs text-muted-foreground">{appointment.duration} min</p>
                        </div>
                      </div>
                    ))}
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* Earnings & Payouts */}
            <Card>
              <CardHeader>
                <CardTitle>Earnings & Payouts</CardTitle>
                <CardDescription>Track your income and payment schedule</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Bank Account Section */}
                <div className="p-4 border-2 border-dashed border-border rounded-lg">
                  {bankConnected ? (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground">Bank Account Connected</h4>
                          <p className="text-xs text-muted-foreground">
                            {bankDetails.accountType.charAt(0).toUpperCase() + bankDetails.accountType.slice(1)} •••• {bankDetails.accountNumber.slice(-4)}
                          </p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" onClick={() => setBankConnected(false)}>
                        Update
                      </Button>
                    </div>
                  ) : (
                    <div>
                      {!showBankForm ? (
                        <div className="text-center py-4">
                          <Building2 className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
                          <h4 className="font-semibold text-foreground mb-2">Connect Your Bank Account</h4>
                          <p className="text-sm text-muted-foreground mb-4">
                            Add your bank details to receive bi-weekly payouts
                          </p>
                          <Button onClick={() => setShowBankForm(true)}>
                            <CreditCard className="w-4 h-4 mr-2" />
                            Connect Bank Account
                          </Button>
                        </div>
                      ) : (
                        <form onSubmit={handleBankConnection} className="space-y-4">
                          <div className="space-y-2">
                            <Label htmlFor="accountHolderName" className="text-sm font-semibold">
                              Account Holder Name *
                            </Label>
                            <Input
                              id="accountHolderName"
                              value={bankDetails.accountHolderName}
                              onChange={(e) => setBankDetails({ ...bankDetails, accountHolderName: e.target.value })}
                              placeholder="John Doe"
                              className="h-10"
                            />
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="routingNumber" className="text-sm font-semibold">
                                Routing Number *
                              </Label>
                              <Input
                                id="routingNumber"
                                value={bankDetails.routingNumber}
                                onChange={(e) => setBankDetails({ ...bankDetails, routingNumber: e.target.value })}
                                placeholder="123456789"
                                maxLength={9}
                                className="h-10"
                              />
                            </div>

                            <div className="space-y-2">
                              <Label htmlFor="accountNumber" className="text-sm font-semibold">
                                Account Number *
                              </Label>
                              <Input
                                id="accountNumber"
                                value={bankDetails.accountNumber}
                                onChange={(e) => setBankDetails({ ...bankDetails, accountNumber: e.target.value })}
                                placeholder="00000000"
                                className="h-10"
                              />
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="accountType" className="text-sm font-semibold">
                              Account Type *
                            </Label>
                            <div className="flex gap-4">
                              <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                  type="radio"
                                  name="accountType"
                                  value="checking"
                                  checked={bankDetails.accountType === 'checking'}
                                  onChange={(e) => setBankDetails({ ...bankDetails, accountType: e.target.value })}
                                  className="w-4 h-4"
                                />
                                <span className="text-sm">Checking</span>
                              </label>
                              <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                  type="radio"
                                  name="accountType"
                                  value="savings"
                                  checked={bankDetails.accountType === 'savings'}
                                  onChange={(e) => setBankDetails({ ...bankDetails, accountType: e.target.value })}
                                  className="w-4 h-4"
                                />
                                <span className="text-sm">Savings</span>
                              </label>
                            </div>
                          </div>

                          <div className="flex gap-2 pt-2">
                            <Button type="submit" className="flex-1">
                              Connect Account
                            </Button>
                            <Button
                              type="button"
                              variant="outline"
                              onClick={() => setShowBankForm(false)}
                            >
                              Cancel
                            </Button>
                          </div>
                        </form>
                      )}
                    </div>
                  )}
                </div>

                {/* Earnings Breakdown */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-sm text-foreground">Earnings Summary</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">This Month</span>
                      <span className="font-semibold text-foreground">${mockEarnings.thisMonth.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">Last Month</span>
                      <span className="font-semibold text-foreground">${mockEarnings.lastMonth.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">Pending</span>
                      <span className="font-semibold text-orange-600">${mockEarnings.pending.toLocaleString()}</span>
                    </div>
                    <div className="h-px bg-border my-2"></div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-semibold text-foreground">Total Lifetime</span>
                      <span className="font-bold text-lg text-foreground">${mockEarnings.total.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Next Payout Info */}
                <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold text-sm text-foreground mb-1">Next Payout</h4>
                      <p className="text-xs text-muted-foreground mb-2">
                        Scheduled for {formatDate(mockEarnings.nextPayoutDate)}
                      </p>
                      <p className="text-2xl font-bold text-foreground">${mockEarnings.nextPayoutAmount.toLocaleString()}</p>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Statement
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Notifications */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      Notifications
                      {unreadCount > 0 && (
                        <Badge variant="destructive" className="text-xs">
                          {unreadCount}
                        </Badge>
                      )}
                    </CardTitle>
                    <CardDescription>Patient updates and activity</CardDescription>
                  </div>
                  {unreadCount > 0 && (
                    <Button variant="ghost" size="sm" onClick={markAllAsRead}>
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Mark all
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {notifications.length === 0 ? (
                  <div className="text-center py-8">
                    <Bell className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
                    <p className="text-sm text-muted-foreground">No new notifications</p>
                  </div>
                ) : (
                  notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-3 rounded-lg border transition-colors cursor-pointer ${
                        notification.read 
                          ? 'border-border bg-background' 
                          : 'border-primary/30 bg-primary/5'
                      }`}
                      onClick={() => markAsRead(notification.id)}
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 mt-0.5">
                          {getNotificationIcon(notification.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground">
                            {notification.patientName}
                          </p>
                          <p className="text-xs text-muted-foreground line-clamp-2">
                            {notification.message}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {notification.timestamp}
                          </p>
                        </div>
                        {!notification.read && (
                          <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-2"></div>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Appointments Dialog */}
      <Dialog open={showAppointmentsDialog} onOpenChange={setShowAppointmentsDialog}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Upcoming Appointments</DialogTitle>
            <DialogDescription>
              View and manage your scheduled consultations
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            {mockUpcomingAppointments.map((appointment) => (
              <Card key={appointment.id} className="shadow-sm">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                            {appointment.patientInitials}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-semibold">{appointment.patientName}</h4>
                          <p className="text-sm text-muted-foreground">{appointment.type}</p>
                        </div>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center text-muted-foreground">
                          <Calendar className="w-4 h-4 mr-2" />
                          {formatDate(appointment.date)} at {appointment.time}
                        </div>
                        <div className="flex items-center text-muted-foreground">
                          <Clock className="w-4 h-4 mr-2" />
                          {appointment.duration}
                        </div>
                        <div className="flex items-center">
                          <DollarSign className="w-4 h-4 mr-2 text-muted-foreground" />
                          <span className="font-semibold text-green-600">${appointment.fee}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Button size="sm" variant="outline">
                        <Video className="w-4 h-4 mr-2" />
                        Join Call
                      </Button>
                      <Button size="sm" variant="ghost">
                        <MessageSquare className="w-4 h-4 mr-2" />
                        Message
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* Availability Dialog */}
      <Dialog open={showAvailabilityDialog} onOpenChange={setShowAvailabilityDialog}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Your Availability</DialogTitle>
            <DialogDescription>
              Update your schedule and availability preferences
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 mt-4">
            {/* Current Availability */}
            <div>
              <Label className="text-base font-semibold mb-3 block">Current Availability</Label>
              <Textarea 
                defaultValue={availability}
                onChange={(e) => setAvailability(e.target.value)}
                rows={4}
                placeholder="e.g., Monday-Friday 9 AM - 5 PM EST, Weekends by appointment only"
                className="resize-none"
              />
              <p className="text-xs text-muted-foreground mt-2">
                Describe your typical availability or work schedule
              </p>
            </div>

            {/* Weekly Schedule */}
            <div>
              <Label className="text-base font-semibold mb-3 block">Weekly Schedule</Label>
              <div className="space-y-3">
                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => (
                  <div key={day} className="flex items-center gap-4">
                    <div className="w-28 font-medium text-sm">{day}</div>
                    <Input type="time" className="w-32" defaultValue="09:00" />
                    <span className="text-muted-foreground">to</span>
                    <Input type="time" className="w-32" defaultValue="17:00" />
                    <Button variant="ghost" size="sm">
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            {/* Calendar Integration Status */}
            <div>
              <Label className="text-base font-semibold mb-3 block">Calendar Integration</Label>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-between">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2 text-primary" />
                    Google Calendar
                  </div>
                  <span className="text-xs text-muted-foreground">Not connected</span>
                </Button>
                <Button variant="outline" className="w-full justify-between">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2 text-primary" />
                    Microsoft Outlook
                  </div>
                  <span className="text-xs text-muted-foreground">Not connected</span>
                </Button>
                <Button variant="outline" className="w-full justify-between">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2 text-primary" />
                    Apple Calendar
                  </div>
                  <span className="text-xs text-muted-foreground">Not connected</span>
                </Button>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t">
              <Button variant="outline" onClick={() => setShowAvailabilityDialog(false)}>
                Cancel
              </Button>
              <Button onClick={() => setShowAvailabilityDialog(false)}>
                Save Changes
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Profile Photo Dialog */}
      <Dialog open={showProfileDialog} onOpenChange={setShowProfileDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Update Profile Photo</DialogTitle>
            <DialogDescription>
              Upload a new profile photo or remove your current one
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-4">
            {/* Current Photo Preview */}
            <div className="flex justify-center">
              <Avatar className="w-32 h-32 border-4 border-primary/10">
                {currentProfileImage ? (
                  <img 
                    src={currentProfileImage} 
                    alt="Current profile" 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <AvatarFallback className="bg-primary/20 text-primary text-3xl font-bold">
                    {getInitials()}
                  </AvatarFallback>
                )}
              </Avatar>
            </div>

            {/* Upload Section */}
            <div className="space-y-3">
              <Label htmlFor="profile-photo" className="text-sm font-semibold">
                Choose New Photo
              </Label>
              <Input
                id="profile-photo"
                type="file"
                accept="image/*"
                onChange={handleProfileImageUpdate}
                className="cursor-pointer"
              />
              <p className="text-xs text-muted-foreground">
                Recommended: Square image, at least 200x200px. Max size: 5MB
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              {currentProfileImage && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={removeProfileImage}
                  className="flex-1"
                >
                  Remove Photo
                </Button>
              )}
              <Button
                type="button"
                variant="secondary"
                onClick={() => setShowProfileDialog(false)}
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}































