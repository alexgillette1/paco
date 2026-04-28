import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Checkbox } from './ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Progress } from './ui/progress';
import { toast } from 'sonner';
import { CheckCircle2, ChevronRight, ChevronLeft, User, FileText, GraduationCap, Stethoscope, Calendar as CalendarIcon, Shield, Link2, CalendarCheck, Lock, Mail, Check, PartyPopper, DollarSign, Video, Phone, Info, Eye, EyeOff, Loader2, X } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import { Avatar, AvatarFallback } from './ui/avatar';
import { baseUrl } from '../lib/base-url';
import ExpertDashboard from './ExpertDashboard';

interface FormData {
  // Personal Information
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  profileImage?: string;
  
  // Professional Credentials
  professionalRole: string;
  licenseNumber: string;
  licenseType: string;
  licenseState: string[];
  otherLicenseState: string;
  npiNumber: string;
  certificationStatus: string;
  certificationDetails: string;
  
  // Education & Experience
  professionalSchool: string;
  graduationYear: string;
  residency: string;
  fellowships: string;
  
  // Specialization & Practice
  primarySpecialty: string[];
  otherSpecialty: string;
  subspecialties: string;
  yearsOfPractice: string;
  practiceType: string;
  hospitalAffiliations: string;
  
  // Availability & Approach
  consultationTypes: string[];
  consultationRates: {
    video: {
      '15min': string;
      '30min': string;
      '45min': string;
      '60min': string;
    };
    phone: {
      '15min': string;
      '30min': string;
      '45min': string;
      '60min': string;
    };
  };
  calendarConnections: {
    google: boolean;
    microsoft: boolean;
    apple: boolean;
  };
  availability: string;
  approach: string;
  
  // Legal & Compliance
  languages: string[];
  otherLanguage: string;
  backgroundCheck: boolean;
  termsOfUse: boolean;
  liabilityInsurance: string;
  
  // Account Setup
  password: string;
  confirmPassword: string;
  twoFactorEnabled: boolean;
  twoFactorMethod: string;
  twoFactorPhone: string;
}

const professionalRoles = [
  'Physician (MD/DO)',
  'Registered Nurse (RN)',
  'Nurse Practitioner (NP)',
  'Physician Assistant (PA-C)',
  'Clinical Nurse Specialist (CNS)',
  'Certified Registered Nurse Anesthetist (CRNA)',
  'Licensed Practical Nurse (LPN)',
  'Licensed Vocational Nurse (LVN)',
  'Pharmacist',
  'Physical Therapist',
  'Occupational Therapist',
  'Mental Health Counselor',
  'Social Worker',
  'Other Healthcare Professional'
];

const languageOptions = [
  'English',
  'Spanish',
  'Mandarin',
  'Cantonese',
  'Tagalog',
  'Vietnamese',
  'Korean',
  'French',
  'Arabic',
  'Russian',
  'German',
  'Portuguese',
  'Japanese',
  'Hindi',
  'Italian',
  'Polish',
  'Other'
];

const specialties = [
  'Allergy and Immunology',
  'Anesthesiology',
  'Cardiology',
  'Dermatology',
  'Emergency Medicine',
  'Endocrinology',
  'Family Medicine',
  'Gastroenterology',
  'General Surgery',
  'Geriatrics',
  'Hematology',
  'Infectious Disease',
  'Internal Medicine',
  'Nephrology',
  'Neurology',
  'Obstetrics and Gynecology',
  'Oncology',
  'Ophthalmology',
  'Orthopedic Surgery',
  'Otolaryngology (ENT)',
  'Pediatrics',
  'Physical Medicine and Rehabilitation',
  'Plastic Surgery',
  'Psychiatry',
  'Pulmonology',
  'Radiology',
  'Rheumatology',
  'Urology',
  'Critical Care',
  'Pain Management',
  'Wound Care',
  'Home Health',
  'Public Health',
  'Other'
];

const practiceTypes = [
  'Private Practice',
  'Hospital',
  'Academic Medical Center',
  'Group Practice',
  'Telemedicine Only',
  'Urgent Care',
  'Community Health Center',
  'Home Health',
  'Long-term Care Facility',
  'Outpatient Clinic',
  'Other'
];

const timeZones = [
  'Eastern Time (ET)',
  'Central Time (CT)',
  'Mountain Time (MT)',
  'Pacific Time (PT)',
  'Alaska Time (AKT)',
  'Hawaii-Aleutian Time (HAT)'
];

const usStatesAndTerritories = [
  'Alabama',
  'Alaska',
  'Arizona',
  'Arkansas',
  'California',
  'Colorado',
  'Connecticut',
  'Delaware',
  'Florida',
  'Georgia',
  'Hawaii',
  'Idaho',
  'Illinois',
  'Indiana',
  'Iowa',
  'Kansas',
  'Kentucky',
  'Louisiana',
  'Maine',
  'Maryland',
  'Massachusetts',
  'Michigan',
  'Minnesota',
  'Mississippi',
  'Missouri',
  'Montana',
  'Nebraska',
  'Nevada',
  'New Hampshire',
  'New Jersey',
  'New Mexico',
  'New York',
  'North Carolina',
  'North Dakota',
  'Ohio',
  'Oklahoma',
  'Oregon',
  'Pennsylvania',
  'Rhode Island',
  'South Carolina',
  'South Dakota',
  'Tennessee',
  'Texas',
  'Utah',
  'Vermont',
  'Virginia',
  'Washington',
  'West Virginia',
  'Wisconsin',
  'Wyoming',
  'District of Columbia',
  'Puerto Rico',
  'U.S. Virgin Islands',
  'Guam',
  'American Samoa',
  'Northern Mariana Islands',
  'Other'
];

const calendarProviders = [
  { value: 'google', label: 'Google Calendar', icon: '🗓️' },
  { value: 'microsoft', label: 'Microsoft Outlook', icon: '📅' },
  { value: 'apple', label: 'Apple Calendar', icon: '🍎' },
];

const WEBHOOK_URL = 'https://hook.us2.make.com/ipwl1f15dnwarwj1vovzyd67rqt1bj2k';

// Languages array for checkboxes
const languages = [
  'English',
  'Spanish',
  'Mandarin',
  'Cantonese',
  'French',
  'German',
  'Italian',
  'Portuguese',
  'Russian',
  'Arabic',
  'Hindi',
  'Japanese',
  'Korean',
  'Vietnamese',
  'Tagalog',
  'Polish',
  'Other'
];

// Info Tooltip Component
const InfoTooltip = ({ content }: { content: string }) => (
  <TooltipProvider delayDuration={200}>
    <Tooltip>
      <TooltipTrigger asChild>
        <Info className="w-4 h-4 text-muted-foreground hover:text-foreground cursor-help inline-block ml-1.5 -mt-0.5" />
      </TooltipTrigger>
      <TooltipContent side="top" className="max-w-xs">
        <p className="text-xs">{content}</p>
      </TooltipContent>
    </Tooltip>
  </TooltipProvider>
);

export default function PhysicianOnboardingForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConnectingCalendar, setIsConnectingCalendar] = useState<string | null>(null);
  const [verificationSent, setVerificationSent] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    professionalRole: '',
    licenseNumber: '',
    licenseType: '',
    licenseState: [],
    otherLicenseState: '',
    npiNumber: '',
    certificationStatus: '',
    certificationDetails: '',
    professionalSchool: '',
    graduationYear: '',
    residency: '',
    fellowships: '',
    primarySpecialty: [],
    otherSpecialty: '',
    subspecialties: '',
    yearsOfPractice: '',
    practiceType: '',
    hospitalAffiliations: '',
    consultationTypes: [],
    consultationRates: {
      video: {
        '15min': '',
        '30min': '',
        '45min': '',
        '60min': ''
      },
      phone: {
        '15min': '',
        '30min': '',
        '45min': '',
        '60min': ''
      }
    },
    calendarConnections: {
      google: false,
      microsoft: false,
      apple: false
    },
    availability: '',
    approach: '',
    languages: [],
    otherLanguage: '',
    backgroundCheck: false,
    termsOfUse: false,
    liabilityInsurance: '',
    password: '',
    confirmPassword: '',
    twoFactorEnabled: false,
    twoFactorMethod: '',
    twoFactorPhone: ''
  });

  const [errors, setErrors] = useState<{
    consultationTypes?: string;
    videoRates?: string;
    phoneRates?: string;
    languages?: string;
    backgroundCheck?: string;
    termsOfUse?: string;
    password?: string;
    twoFactor?: string;
  }>({});

  const totalSteps = 8;
  const progress = (currentStep / totalSteps) * 100;

  const updateFormData = (field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleLanguage = (language: string) => {
    const currentLanguages = formData.languages;
    if (currentLanguages.includes(language)) {
      updateFormData('languages', currentLanguages.filter(l => l !== language));
    } else {
      updateFormData('languages', [...currentLanguages, language]);
    }
  };

  const handleCalendarConnect = (provider: 'google' | 'microsoft' | 'apple') => {
    updateFormData('calendarConnections', {
      ...formData.calendarConnections,
      [provider]: true
    });
    toast.info(`Calendar connection for ${provider} will be set up after application review`, {
      duration: 4000,
    });
  };

  const handleCalendarDisconnect = (provider: 'google' | 'microsoft' | 'apple') => {
    updateFormData('calendarConnections', {
      ...formData.calendarConnections,
      [provider]: false
    });
    toast.success('Calendar disconnected');
  };

  const handleSend2FACode = () => {
    if (!formData.twoFactorMethod) {
      toast.error('Please select a verification method');
      return;
    }
    
    // Simulate sending verification code
    setVerificationSent(true);
    const method = formData.twoFactorMethod === 'email' ? formData.email : formData.phone;
    toast.success(`Verification code sent to ${method}`);
  };

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone) {
          toast.error('Please fill in all personal information fields');
          return false;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
          toast.error('Please enter a valid email address');
          return false;
        }
        break;
      case 2:
        if (!formData.professionalRole || !formData.licenseNumber || !formData.licenseType || 
            formData.licenseState.length === 0 || !formData.certificationStatus) {
          toast.error('Please fill in all required credential fields');
          return false;
        }
        if (formData.licenseState.includes('Other') && !formData.otherLicenseState.trim()) {
          toast.error('Please specify the other license state/territory');
          return false;
        }
        if (formData.npiNumber && (formData.npiNumber.length !== 10 || !/^\d+$/.test(formData.npiNumber))) {
          toast.error('NPI number must be exactly 10 digits');
          return false;
        }
        break;
      case 3:
        if (!formData.professionalSchool || !formData.graduationYear) {
          toast.error('Please fill in all required education fields');
          return false;
        }
        const currentYear = new Date().getFullYear();
        const gradYear = parseInt(formData.graduationYear);
        if (isNaN(gradYear) || gradYear < 1950 || gradYear > currentYear) {
          toast.error(`Graduation year must be between 1950 and ${currentYear}`);
          return false;
        }
        break;
      case 4:
        if (formData.primarySpecialty.length === 0 || !formData.yearsOfPractice || !formData.practiceType) {
          toast.error('Please fill in all required practice fields');
          return false;
        }
        if (formData.primarySpecialty.includes('Other') && !formData.otherSpecialty.trim()) {
          toast.error('Please specify the other specialty');
          return false;
        }
        break;
      case 5:
        if (!formData.availability || !formData.approach) {
          toast.error('Please fill in all required availability and approach fields');
          return false;
        }
        
        // Check if at least one consultation type is selected
        if (formData.consultationTypes.length === 0) {
          toast.error('Please select at least one consultation type (Video or Phone)');
          return false;
        }
        
        // Validate video rates if video is selected
        if (formData.consultationTypes.includes('video')) {
          const videoRates = formData.consultationRates.video;
          if (!videoRates['15min'] || !videoRates['30min'] || !videoRates['45min'] || !videoRates['60min']) {
            toast.error('Please set all video consultation rates');
            return false;
          }
        }
        
        // Validate phone rates if phone is selected
        if (formData.consultationTypes.includes('phone')) {
          const phoneRates = formData.consultationRates.phone;
          if (!phoneRates['15min'] || !phoneRates['30min'] || !phoneRates['45min'] || !phoneRates['60min']) {
            toast.error('Please set all phone consultation rates');
            return false;
          }
        }
        break;
      case 6:
        if (formData.languages.length === 0) {
          toast.error('Please select at least one language');
          return false;
        }
        if (formData.languages.includes('Other') && !formData.otherLanguage.trim()) {
          toast.error('Please specify the other language');
          return false;
        }
        if (!formData.backgroundCheck || !formData.termsOfUse) {
          toast.error('Please consent to all required compliance items');
          return false;
        }
        break;
      case 7:
        if (!formData.password || !formData.confirmPassword) {
          toast.error('Please enter and confirm your password');
          return false;
        }
        if (formData.password.length < 8) {
          toast.error('Password must be at least 8 characters');
          return false;
        }
        if (!/[A-Z]/.test(formData.password)) {
          toast.error('Password must contain at least one uppercase letter');
          return false;
        }
        if (!/[a-z]/.test(formData.password)) {
          toast.error('Password must contain at least one lowercase letter');
          return false;
        }
        if (!/[0-9]/.test(formData.password)) {
          toast.error('Password must contain at least one number');
          return false;
        }
        if (!/[!@#$%^&*(),.?":{}|<>]/.test(formData.password)) {
          toast.error('Password must contain at least one special character');
          return false;
        }
        if (formData.password !== formData.confirmPassword) {
          toast.error('Passwords do not match');
          return false;
        }
        if (formData.twoFactorEnabled && !formData.twoFactorMethod) {
          toast.error('Please select a two-factor authentication method');
          return false;
        }
        if (formData.twoFactorEnabled && formData.twoFactorMethod === 'sms' && !formData.twoFactorPhone) {
          toast.error('Please provide a phone number for SMS verification');
          return false;
        }
        break;
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, totalSteps));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => {
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      professionalRole: '',
      licenseNumber: '',
      licenseType: '',
      licenseState: [],
      otherLicenseState: '',
      npiNumber: '',
      certificationStatus: '',
      certificationDetails: '',
      professionalSchool: '',
      graduationYear: '',
      residency: '',
      fellowships: '',
      primarySpecialty: [],
      otherSpecialty: '',
      subspecialties: '',
      yearsOfPractice: '',
      practiceType: '',
      hospitalAffiliations: '',
      consultationTypes: [],
      consultationRates: {
        video: {
          '15min': '',
          '30min': '',
          '45min': '',
          '60min': ''
        },
        phone: {
          '15min': '',
          '30min': '',
          '45min': '',
          '60min': ''
        }
      },
      calendarConnections: {
        google: false,
        microsoft: false,
        apple: false
      },
      availability: '',
      approach: '',
      languages: [],
      otherLanguage: '',
      backgroundCheck: false,
      termsOfUse: false,
      liabilityInsurance: '',
      password: '',
      confirmPassword: '',
      twoFactorEnabled: false,
      twoFactorMethod: '',
      twoFactorPhone: ''
    });
    setCurrentStep(1);
    setVerificationSent(false);
    setIsComplete(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateStep(currentStep)) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Move to completion screen
      setIsComplete(true);
      setCurrentStep(8);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      console.error('Form submission error:', error);
      toast.error('Unable to submit application. Please check your connection and try again.', {
        duration: 5000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStepIcon = (step: number) => {
    const icons = [User, FileText, GraduationCap, Stethoscope, CalendarIcon, Shield, Lock, CheckCircle2];
    const Icon = icons[step - 1];
    return <Icon className="w-4 h-4 sm:w-5 sm:h-5" />;
  };

  const steps = [
    { number: 1, title: 'Personal', description: 'Contact Info' },
    { number: 2, title: 'Credentials', description: 'License & Certs' },
    { number: 3, title: 'Education', description: 'Training' },
    { number: 4, title: 'Practice', description: 'Specialty' },
    { number: 5, title: 'Availability', description: 'Pricing' },
    { number: 6, title: 'Legal', description: 'Compliance' },
    { number: 7, title: 'Account', description: 'Security' },
    { number: 8, title: 'Complete', description: '' }
  ];

  const stepTitles = [
    'Personal Information',
    'Professional Credentials',
    'Education & Experience',
    'Specialization & Practice',
    'Pricing & Availability',
    'Legal & Compliance',
    'Account Setup & Verification',
    'Application Complete'
  ];

  const stepDescriptions = [
    'Basic contact information',
    'License and certifications',
    'Professional training and experience',
    'Practice areas and expertise',
    'Schedule and approach',
    'Legal requirements',
    'Create your secure account',
    'Thank you for your application'
  ];

  // Completion screen
  if (isComplete) {
    return <ExpertDashboard expertProfile={{
      firstName: formData.firstName,
      lastName: formData.lastName,
      professionalRole: formData.professionalRole,
      licenseNumber: formData.licenseNumber,
      licenseType: formData.licenseType,
      email: formData.email,
      profileImage: formData.profileImage
    }} />;
  }

  return (
    <div className="min-h-screen bg-background py-4 sm:py-8 px-3 sm:px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-4 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-1 sm:mb-2">Medical Expert Onboarding</h1>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground">Join as a Patient Advocate</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-4 sm:mb-8">
          <div className="flex justify-between mb-2 text-xs sm:text-sm">
            <span className="font-medium text-foreground">Step {currentStep} of {totalSteps}</span>
            <span className="font-medium text-foreground">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-1.5 sm:h-2" />
        </div>

        {/* Step Indicators - Horizontal Scroll on Mobile */}
        <div className="mb-4 sm:mb-8 -mx-3 sm:mx-0 px-3 sm:px-0">
          <div className="flex gap-2 sm:gap-4 overflow-x-auto pb-2 sm:pb-0 scrollbar-hide snap-x snap-mandatory">
            {steps.map((step) => (
              <div 
                key={step.number} 
                className="flex flex-col items-center min-w-[70px] sm:min-w-[90px] flex-shrink-0 snap-center"
              >
                <div
                  className={`flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 transition-all ${
                    currentStep === step.number
                      ? 'border-primary bg-primary/10 text-primary'
                      : currentStep > step.number
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-muted-foreground/30 bg-background text-muted-foreground'
                  }`}
                >
                  {currentStep > step.number ? (
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  ) : (
                    getStepIcon(step.number)
                  )}
                </div>
                <div className="text-center">
                  <p className={`text-[10px] sm:text-xs font-semibold ${
                    currentStep === step.number ? 'text-foreground' : 'text-muted-foreground'
                  }`}>
                    {step.title}
                  </p>
                  <p className="text-[9px] sm:text-xs text-muted-foreground hidden sm:block">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Form Card */}
        <Card className="shadow-lg">
          <CardHeader className="pb-3 sm:pb-6">
            <CardTitle className="text-xl sm:text-2xl">{stepTitles[currentStep - 1]}</CardTitle>
            <CardDescription className="text-xs sm:text-sm">{stepDescriptions[currentStep - 1]}</CardDescription>
          </CardHeader>
          <CardContent className="px-4 sm:px-6">
            <form onSubmit={handleSubmit}>
              {/* Step 1: Personal Information */}
              {currentStep === 1 && (
                <div className="space-y-6 animate-fade-in-up">
                  {/* Profile Image Upload */}
                  <div className="space-y-3">
                    <Label className="text-base font-bold flex items-center gap-2">
                      Profile Photo
                      <span className="text-xs font-normal text-muted-foreground">(Optional)</span>
                    </Label>
                    <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
                      <Avatar className="w-24 h-24 sm:w-28 sm:h-28 border-4 border-primary/10 flex-shrink-0">
                        {formData.profileImage ? (
                          <img 
                            src={formData.profileImage} 
                            alt="Profile" 
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <AvatarFallback className="bg-primary/20 text-primary text-2xl font-bold">
                            {formData.firstName && formData.lastName 
                              ? `${formData.firstName.charAt(0)}${formData.lastName.charAt(0)}`.toUpperCase()
                              : <User className="w-10 h-10" />
                            }
                          </AvatarFallback>
                        )}
                      </Avatar>
                      <div className="flex-1 w-full space-y-3">
                        <div className="flex flex-col sm:flex-row gap-2">
                          <input
                            type="file"
                            id="profile-image-upload"
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                // Check file size (max 5MB)
                                if (file.size > 5 * 1024 * 1024) {
                                  toast.error('Image size must be less than 5MB');
                                  return;
                                }
                                
                                const reader = new FileReader();
                                reader.onloadend = () => {
                                  setFormData({ ...formData, profileImage: reader.result as string });
                                };
                                reader.readAsDataURL(file);
                              }
                            }}
                            className="hidden"
                          />
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => document.getElementById('profile-image-upload')?.click()}
                            className="w-full sm:w-auto h-11 border-2 border-primary/30 hover:border-primary hover:bg-primary/5 font-semibold"
                          >
                            <User className="w-4 h-4 mr-2" />
                            Choose Profile Photo
                          </Button>
                          {formData.profileImage && (
                            <Button
                              type="button"
                              variant="outline"
                              onClick={() => setFormData({ ...formData, profileImage: '' })}
                              className="w-full sm:w-auto h-11 border-destructive/30 hover:border-destructive hover:bg-destructive/5 text-destructive"
                            >
                              Remove Photo
                            </Button>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground mt-2">
                          Recommended: Professional headshot, at least 200x200px. Max size: 5MB
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="firstName" className="text-sm font-semibold">First Name *</Label>
                      <Input
                        id="firstName"
                        value={formData.firstName}
                        onChange={(e) => updateFormData('firstName', e.target.value)}
                        placeholder="John"
                        className="h-11 text-base"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName" className="text-sm font-semibold">Last Name *</Label>
                      <Input
                        id="lastName"
                        value={formData.lastName}
                        onChange={(e) => updateFormData('lastName', e.target.value)}
                        placeholder="Doe"
                        className="h-11 text-base"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-semibold">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => updateFormData('email', e.target.value)}
                      placeholder="john.doe@example.com"
                      className="h-11 text-base"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-sm font-semibold">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => updateFormData('phone', e.target.value)}
                      placeholder="(555) 123-4567"
                      className="h-11 text-base"
                    />
                  </div>
                </div>
              )}

              {/* Step 2: Professional Credentials */}
              {currentStep === 2 && (
                <div className="space-y-5 sm:space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="professionalRole" className="text-sm font-semibold">Professional Role *</Label>
                    <Select
                      value={formData.professionalRole}
                      onValueChange={(value) => updateFormData('professionalRole', value)}
                    >
                      <SelectTrigger className="h-11">
                        <SelectValue placeholder="Select your professional role" />
                      </SelectTrigger>
                      <SelectContent>
                        {professionalRoles.map((role) => (
                          <SelectItem key={role} value={role}>
                            {role}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2 pt-1">
                    <Label htmlFor="licenseType" className="text-sm font-semibold">
                      License Type *
                      <InfoTooltip content="Enter your specific license type or credential (e.g., RN, MD, PA-C, NP, LPN)" />
                    </Label>
                    <Input
                      id="licenseType"
                      value={formData.licenseType}
                      onChange={(e) => updateFormData('licenseType', e.target.value)}
                      placeholder="e.g., RN, MD, PA-C, NP, LPN"
                      className="h-11 text-base"
                    />
                  </div>

                  <div className="space-y-2 pt-1">
                    <Label htmlFor="licenseNumber" className="text-sm font-semibold">License Number *</Label>
                    <Input
                      id="licenseNumber"
                      value={formData.licenseNumber}
                      onChange={(e) => updateFormData('licenseNumber', e.target.value)}
                      placeholder="Enter your professional license number"
                      className="h-11 text-base"
                    />
                  </div>

                  <div className="space-y-2 pt-1">
                    <Label htmlFor="licenseState" className="text-sm font-semibold">
                      Select all states where you can practice *
                      <InfoTooltip content="Select all states and territories where you hold an active license. Include all if you have multi-state licensure." />
                    </Label>
                    <div className="border border-input rounded-lg p-4 max-h-64 overflow-y-auto bg-background">
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                        {usStatesAndTerritories.map((state) => (
                          <div
                            key={state}
                            className={`
                              flex items-center space-x-3 p-3 rounded-lg border-2 transition-all
                              ${formData.licenseState.includes(state)
                                ? 'bg-primary/10 border-primary shadow-sm'
                                : 'bg-background border-border hover:border-primary/50 hover:bg-primary/5'
                              }
                            `}
                          >
                            <Checkbox
                              id={`state-${state}`}
                              checked={formData.licenseState.includes(state)}
                              onCheckedChange={(checked) => {
                                const newStates = checked
                                  ? [...formData.licenseState, state]
                                  : formData.licenseState.filter(s => s !== state);
                                updateFormData('licenseState', newStates);
                              }}
                            />
                            <Label
                              htmlFor={`state-${state}`}
                              className="text-sm font-medium cursor-pointer flex-1"
                            >
                              {state}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>
                    {formData.licenseState.length > 0 && (
                      <p className="text-xs text-muted-foreground mt-2">
                        Selected: {formData.licenseState.join(', ')}
                      </p>
                    )}
                  </div>

                  {formData.licenseState.includes('Other') && (
                    <div className="space-y-2 pt-1">
                      <Label htmlFor="otherLicenseState" className="text-sm font-semibold">
                        Please Specify Other State/Territory *
                      </Label>
                      <Input
                        id="otherLicenseState"
                        value={formData.otherLicenseState}
                        onChange={(e) => updateFormData('otherLicenseState', e.target.value)}
                        placeholder="Enter state/territory name"
                        className="h-11 text-base"
                      />
                    </div>
                  )}

                  <div className="space-y-2 pt-1">
                    <Label htmlFor="npiNumber" className="text-sm font-semibold">
                      NPI Number <span className="font-normal text-muted-foreground">(if applicable)</span>
                      <InfoTooltip content="Required for physicians and some advanced practice providers. Enter your 10-digit National Provider Identifier." />
                    </Label>
                    <Input
                      id="npiNumber"
                      value={formData.npiNumber}
                      onChange={(e) => updateFormData('npiNumber', e.target.value)}
                      placeholder="10-digit NPI number"
                      maxLength={10}
                      inputMode="numeric"
                      className="h-11 text-base"
                    />
                  </div>

                  <div className="space-y-2 pt-1">
                    <Label htmlFor="certificationStatus" className="text-sm font-semibold">Certification Status *</Label>
                    <Select
                      value={formData.certificationStatus}
                      onValueChange={(value) => updateFormData('certificationStatus', value)}
                    >
                      <SelectTrigger className="h-11">
                        <SelectValue placeholder="Select your certification status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="board-certified">Board Certified</SelectItem>
                        <SelectItem value="board-eligible">Board Eligible</SelectItem>
                        <SelectItem value="specialty-certified">Specialty Certified</SelectItem>
                        <SelectItem value="nationally-certified">Nationally Certified</SelectItem>
                        <SelectItem value="state-licensed">State Licensed Only</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2 pt-1">
                    <Label htmlFor="certificationDetails" className="text-sm font-semibold">
                      Certification Details <span className="font-normal text-muted-foreground">(Optional)</span>
                      <InfoTooltip content="List any relevant certifying boards or organizations (e.g., American Board of Internal Medicine, ANCC Family Nurse Practitioner, NCCPA Certified)" />
                    </Label>
                    <Textarea
                      id="certificationDetails"
                      value={formData.certificationDetails}
                      onChange={(e) => updateFormData('certificationDetails', e.target.value)}
                      placeholder="e.g., American Board of Internal Medicine, ANCC Family Nurse Practitioner, NCCPA Certified"
                      rows={3}
                      className="text-base resize-none"
                    />
                  </div>
                </div>
              )}

              {/* Step 3: Education & Background */}
              {currentStep === 3 && (
                <div className="space-y-4 sm:space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="professionalSchool" className="text-sm font-semibold">
                      Professional School/Training Program *
                      <InfoTooltip content="Name of the medical school, nursing school, or professional training program you attended" />
                    </Label>
                    <Input
                      id="professionalSchool"
                      value={formData.professionalSchool}
                      onChange={(e) => updateFormData('professionalSchool', e.target.value)}
                      placeholder="e.g., Johns Hopkins School of Medicine"
                      className="h-11 text-base"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="graduationYear" className="text-sm font-semibold">Graduation Year *</Label>
                    <Input
                      id="graduationYear"
                      type="number"
                      value={formData.graduationYear}
                      onChange={(e) => updateFormData('graduationYear', e.target.value)}
                      placeholder="YYYY"
                      min="1950"
                      max={new Date().getFullYear()}
                      className="h-11 text-base"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="residency" className="text-sm font-semibold">
                      Residency/Clinical Training <span className="font-normal text-muted-foreground">(if applicable)</span>
                      <InfoTooltip content="Provide details about your residency program or advanced clinical training" />
                    </Label>
                    <Textarea
                      id="residency"
                      value={formData.residency}
                      onChange={(e) => updateFormData('residency', e.target.value)}
                      placeholder="e.g., Internal Medicine Residency at Mayo Clinic, 2018-2021"
                      rows={3}
                      className="text-base resize-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="fellowships" className="text-sm font-semibold">
                      Fellowships/Additional Training <span className="font-normal text-muted-foreground">(Optional)</span>
                      <InfoTooltip content="List any fellowship programs, certifications, or specialized training you've completed" />
                    </Label>
                    <Textarea
                      id="fellowships"
                      value={formData.fellowships}
                      onChange={(e) => updateFormData('fellowships', e.target.value)}
                      placeholder="e.g., Cardiology Fellowship at Cleveland Clinic"
                      rows={3}
                      className="text-base resize-none"
                    />
                  </div>
                </div>
              )}

              {/* Step 4: Clinical Specialties & Practice */}
              {currentStep === 4 && (
                <div className="space-y-4 sm:space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="primarySpecialty" className="text-sm font-semibold">
                      Primary Specialty(ies) *
                      <InfoTooltip content="Select all your primary areas of medical practice or specialization" />
                    </Label>
                    <div className="border border-input rounded-lg p-4 max-h-64 overflow-y-auto bg-background">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {specialties.map((specialty) => (
                          <div key={specialty} className="flex items-center space-x-2">
                            <Checkbox
                              id={`specialty-${specialty}`}
                              checked={formData.primarySpecialty.includes(specialty)}
                              onCheckedChange={(checked) => {
                                if (checked) {
                                  updateFormData('primarySpecialty', [...formData.primarySpecialty, specialty]);
                                } else {
                                  updateFormData('primarySpecialty', formData.primarySpecialty.filter((s) => s !== specialty));
                                  if (specialty === 'Other') {
                                    updateFormData('otherSpecialty', '');
                                  }
                                }
                              }}
                            />
                            <Label 
                              htmlFor={`specialty-${specialty}`} 
                              className="text-sm font-medium cursor-pointer"
                            >
                              {specialty}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>
                    {formData.primarySpecialty.length > 0 && (
                      <p className="text-xs text-muted-foreground mt-2">
                        Selected: {formData.primarySpecialty.join(', ')}
                      </p>
                    )}
                  </div>

                  {formData.primarySpecialty.includes('Other') && (
                    <div className="space-y-2">
                      <Label htmlFor="otherSpecialty" className="text-sm font-semibold">
                        Please Specify Other Specialty *
                      </Label>
                      <Input
                        id="otherSpecialty"
                        value={formData.otherSpecialty}
                        onChange={(e) => updateFormData('otherSpecialty', e.target.value)}
                        placeholder="Enter specialty name"
                        className="h-11 text-base"
                      />
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="yearsOfPractice" className="text-sm font-semibold">Years in Practice *</Label>
                    <Input
                      id="yearsOfPractice"
                      type="number"
                      value={formData.yearsOfPractice}
                      onChange={(e) => updateFormData('yearsOfPractice', e.target.value)}
                      placeholder="e.g., 10"
                      min="0"
                      max="70"
                      className="h-11 text-base"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="practiceType" className="text-sm font-semibold">Practice Type *</Label>
                    <Select
                      value={formData.practiceType}
                      onValueChange={(value) => updateFormData('practiceType', value)}
                    >
                      <SelectTrigger className="h-11">
                        <SelectValue placeholder="Select practice type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hospital">Hospital</SelectItem>
                        <SelectItem value="private-practice">Private Practice</SelectItem>
                        <SelectItem value="academic">Academic Medical Center</SelectItem>
                        <SelectItem value="clinic">Outpatient Clinic</SelectItem>
                        <SelectItem value="telehealth">Telehealth</SelectItem>
                        <SelectItem value="urgent-care">Urgent Care</SelectItem>
                        <SelectItem value="home-health">Home Health</SelectItem>
                        <SelectItem value="long-term-care">Long-term Care Facility</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="hospitalAffiliations" className="text-sm font-semibold">
                      Hospital/Clinic Affiliations <span className="font-normal text-muted-foreground">(Optional)</span>
                      <InfoTooltip content="List any hospitals, clinics, or healthcare facilities you're affiliated with" />
                    </Label>
                    <Textarea
                      id="hospitalAffiliations"
                      value={formData.hospitalAffiliations}
                      onChange={(e) => updateFormData('hospitalAffiliations', e.target.value)}
                      placeholder="e.g., Massachusetts General Hospital, Boston Medical Center"
                      rows={3}
                      className="text-base resize-none"
                    />
                  </div>
                </div>
              )}

              {/* Step 5: Pricing & Availability */}
              {currentStep === 5 && (
                <div className="space-y-6 sm:space-y-7">
                  {/* Consultation Types Section */}
                  <div className="space-y-4 pb-4 border-b border-border">
                    <div>
                      <h3 className="text-base font-semibold mb-1">Consultation Types *</h3>
                      <p className="text-sm text-muted-foreground">Select the consultation methods you offer</p>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3 p-3 rounded-lg border border-border hover:border-primary/50 transition-colors">
                        <Checkbox
                          id="video-consultation"
                          checked={formData.consultationTypes.includes('video')}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              updateFormData('consultationTypes', [...formData.consultationTypes, 'video']);
                            } else {
                              updateFormData('consultationTypes', formData.consultationTypes.filter(t => t !== 'video'));
                            }
                          }}
                          className="mt-1"
                        />
                        <div className="flex-1 space-y-1">
                          <Label htmlFor="video-consultation" className="font-semibold cursor-pointer flex items-center">
                            <Video className="w-4 h-4 mr-2" />
                            Video Consultation
                          </Label>
                          <p className="text-xs text-muted-foreground">Offer virtual face-to-face consultations via video call</p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3 p-3 rounded-lg border border-border hover:border-primary/50 transition-colors">
                        <Checkbox
                          id="phone-consultation"
                          checked={formData.consultationTypes.includes('phone')}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              updateFormData('consultationTypes', [...formData.consultationTypes, 'phone']);
                            } else {
                              updateFormData('consultationTypes', formData.consultationTypes.filter(t => t !== 'phone'));
                            }
                          }}
                          className="mt-1"
                        />
                        <div className="flex-1 space-y-1">
                          <Label htmlFor="phone-consultation" className="font-semibold cursor-pointer flex items-center">
                            <Phone className="w-4 h-4 mr-2" />
                            Phone Consultation
                          </Label>
                          <p className="text-xs text-muted-foreground">Offer phone-only consultations</p>
                        </div>
                      </div>
                    </div>

                    {errors.consultationTypes && (
                      <p className="text-sm text-destructive flex items-center">
                        <span className="mr-1">⚠️</span> {errors.consultationTypes}
                      </p>
                    )}
                  </div>

                  {/* Consultation Rates Section */}
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-base font-semibold mb-1 flex items-center">
                        <DollarSign className="w-5 h-5 mr-2" />
                        Consultation Rates
                      </h3>
                      <p className="text-sm text-muted-foreground">Set your rates for different appointment durations (per type selected)</p>
                    </div>

                    {/* Video Consultation Rates */}
                    {formData.consultationTypes.includes('video') && (
                      <div className="space-y-3 p-4 rounded-lg border-2 border-primary/20 bg-primary/5">
                        <div className="flex items-center space-x-2 mb-2">
                          <Video className="w-4 h-4 text-primary" />
                          <h4 className="font-semibold text-sm">Video Consultation Rates</h4>
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="space-y-2">
                            <Label htmlFor="video15Rate" className="text-sm font-semibold">
                              15-Minute Rate *
                              <InfoTooltip content="Your rate for a 15-minute video consultation" />
                            </Label>
                            <div className="relative">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                              <Input
                                id="video15Rate"
                                type="number"
                                value={formData.consultationRates.video['15min']}
                                onChange={(e) => updateFormData('consultationRates', {
                                  ...formData.consultationRates,
                                  video: { ...formData.consultationRates.video, '15min': e.target.value }
                                })}
                                placeholder="50"
                                min="0"
                                step="0.01"
                                className="h-11 text-base pl-7"
                              />
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="video30Rate" className="text-sm font-semibold">
                              30-Minute Rate *
                              <InfoTooltip content="Your rate for a 30-minute video consultation" />
                            </Label>
                            <div className="relative">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                              <Input
                                id="video30Rate"
                                type="number"
                                value={formData.consultationRates.video['30min']}
                                onChange={(e) => updateFormData('consultationRates', {
                                  ...formData.consultationRates,
                                  video: { ...formData.consultationRates.video, '30min': e.target.value }
                                })}
                                placeholder="100"
                                min="0"
                                step="0.01"
                                className="h-11 text-base pl-7"
                              />
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="video45Rate" className="text-sm font-semibold">
                              45-Minute Rate *
                              <InfoTooltip content="Your rate for a 45-minute video consultation" />
                            </Label>
                            <div className="relative">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                              <Input
                                id="video45Rate"
                                type="number"
                                value={formData.consultationRates.video['45min']}
                                onChange={(e) => updateFormData('consultationRates', {
                                  ...formData.consultationRates,
                                  video: { ...formData.consultationRates.video, '45min': e.target.value }
                                })}
                                placeholder="150"
                                min="0"
                                step="0.01"
                                className="h-11 text-base pl-7"
                              />
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="video60Rate" className="text-sm font-semibold">
                              60-Minute Rate *
                              <InfoTooltip content="Your rate for a 60-minute video consultation" />
                            </Label>
                            <div className="relative">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                              <Input
                                id="video60Rate"
                                type="number"
                                value={formData.consultationRates.video['60min']}
                                onChange={(e) => updateFormData('consultationRates', {
                                  ...formData.consultationRates,
                                  video: { ...formData.consultationRates.video, '60min': e.target.value }
                                })}
                                placeholder="200"
                                min="0"
                                step="0.01"
                                className="h-11 text-base pl-7"
                              />
                            </div>
                          </div>
                        </div>

                        {errors.videoRates && (
                          <p className="text-sm text-destructive flex items-center mt-2">
                            <span className="mr-1">⚠️</span> {errors.videoRates}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Phone Consultation Rates */}
                    {formData.consultationTypes.includes('phone') && (
                      <div className="space-y-3 p-4 rounded-lg border-2 border-primary/20 bg-primary/5">
                        <div className="flex items-center space-x-2 mb-2">
                          <Phone className="w-4 h-4 text-primary" />
                          <h4 className="font-semibold text-sm">Phone Consultation Rates</h4>
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="space-y-2">
                            <Label htmlFor="phone15Rate" className="text-sm font-semibold">
                              15-Minute Rate *
                              <InfoTooltip content="Your rate for a 15-minute phone consultation" />
                            </Label>
                            <div className="relative">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                              <Input
                                id="phone15Rate"
                                type="number"
                                value={formData.consultationRates.phone['15min']}
                                onChange={(e) => updateFormData('consultationRates', {
                                  ...formData.consultationRates,
                                  phone: { ...formData.consultationRates.phone, '15min': e.target.value }
                                })}
                                placeholder="40"
                                min="0"
                                step="0.01"
                                className="h-11 text-base pl-7"
                              />
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="phone30Rate" className="text-sm font-semibold">
                              30-Minute Rate *
                              <InfoTooltip content="Your rate for a 30-minute phone consultation" />
                            </Label>
                            <div className="relative">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                              <Input
                                id="phone30Rate"
                                type="number"
                                value={formData.consultationRates.phone['30min']}
                                onChange={(e) => updateFormData('consultationRates', {
                                  ...formData.consultationRates,
                                  phone: { ...formData.consultationRates.phone, '30min': e.target.value }
                                })}
                                placeholder="80"
                                min="0"
                                step="0.01"
                                className="h-11 text-base pl-7"
                              />
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="phone45Rate" className="text-sm font-semibold">
                              45-Minute Rate *
                              <InfoTooltip content="Your rate for a 45-minute phone consultation" />
                            </Label>
                            <div className="relative">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                              <Input
                                id="phone45Rate"
                                type="number"
                                value={formData.consultationRates.phone['45min']}
                                onChange={(e) => updateFormData('consultationRates', {
                                  ...formData.consultationRates,
                                  phone: { ...formData.consultationRates.phone, '45min': e.target.value }
                                })}
                                placeholder="120"
                                min="0"
                                step="0.01"
                                className="h-11 text-base pl-7"
                              />
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="phone60Rate" className="text-sm font-semibold">
                              60-Minute Rate *
                              <InfoTooltip content="Your rate for a 60-minute phone consultation" />
                            </Label>
                            <div className="relative">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                              <Input
                                id="phone60Rate"
                                type="number"
                                value={formData.consultationRates.phone['60min']}
                                onChange={(e) => updateFormData('consultationRates', {
                                  ...formData.consultationRates,
                                  phone: { ...formData.consultationRates.phone, '60min': e.target.value }
                                })}
                                placeholder="160"
                                min="0"
                                step="0.01"
                                className="h-11 text-base pl-7"
                              />
                            </div>
                          </div>
                        </div>

                        {errors.phoneRates && (
                          <p className="text-sm text-destructive flex items-center mt-2">
                            <span className="mr-1">⚠️</span> {errors.phoneRates}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Calendar Connection Section */}
                  <div className="space-y-4 pt-4 border-t border-border">
                    <div>
                      <h3 className="text-base font-semibold mb-1 flex items-center">
                        <CalendarCheck className="w-5 h-5 mr-2" />
                        Calendar Connection
                        <InfoTooltip content="Connect your calendar to automatically sync your availability" />
                      </h3>
                      <p className="text-sm text-muted-foreground">Link your calendar to show your availability automatically</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {/* Google Calendar */}
                      <button
                        type="button"
                        onClick={() => handleCalendarConnect('google')}
                        disabled={isConnectingCalendar === 'google'}
                        className={`p-4 rounded-lg border-2 transition-all text-left ${
                          formData.calendarConnections.google 
                            ? 'border-green-500 bg-green-50 dark:bg-green-950' 
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="w-8 h-8 rounded-md bg-white dark:bg-gray-800 flex items-center justify-center border border-border">
                            <svg className="w-5 h-5" viewBox="0 0 24 24">
                              <path fill="#4285F4" d="M22.56 12.25c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                            </svg>
                          </div>
                          {formData.calendarConnections.google && (
                            <CheckCircle2 className="w-5 h-5 text-green-600" />
                          )}
                        </div>
                        <h4 className="font-semibold text-sm mb-1">Google Calendar</h4>
                        <p className="text-xs text-muted-foreground">
                          {formData.calendarConnections.google ? 'Connected' : 'Connect your Google calendar'}
                        </p>
                        {formData.calendarConnections.google && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleCalendarDisconnect('google');
                            }}
                            className="mt-2 text-xs text-destructive hover:underline"
                          >
                            Disconnect
                          </button>
                        )}
                      </button>

                      {/* Microsoft Outlook */}
                      <button
                        type="button"
                        onClick={() => handleCalendarConnect('microsoft')}
                        disabled={isConnectingCalendar === 'microsoft'}
                        className={`p-4 rounded-lg border-2 transition-all text-left ${
                          formData.calendarConnections.microsoft 
                            ? 'border-green-500 bg-green-50 dark:bg-green-950' 
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="w-8 h-8 rounded-md bg-white dark:bg-gray-800 flex items-center justify-center border border-border">
                            <svg className="w-5 h-5" viewBox="0 0 24 24">
                              <path fill="#0078D4" d="M23 4v16h-9V4h9zM13 4H1v7h12V4zm0 9H1v7h12v-7z"/>
                            </svg>
                          </div>
                          {formData.calendarConnections.microsoft && (
                            <CheckCircle2 className="w-5 h-5 text-green-600" />
                          )}
                        </div>
                        <h4 className="font-semibold text-sm mb-1">Microsoft Outlook</h4>
                        <p className="text-xs text-muted-foreground">
                          {formData.calendarConnections.microsoft ? 'Connected' : 'Connect your Outlook calendar'}
                        </p>
                        {formData.calendarConnections.microsoft && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleCalendarDisconnect('microsoft');
                            }}
                            className="mt-2 text-xs text-destructive hover:underline"
                          >
                            Disconnect
                          </button>
                        )}
                      </button>

                      {/* Apple Calendar */}
                      <button
                        type="button"
                        onClick={() => handleCalendarConnect('apple')}
                        disabled={isConnectingCalendar === 'apple'}
                        className={`p-4 rounded-lg border-2 transition-all text-left ${
                          formData.calendarConnections.apple 
                            ? 'border-green-500 bg-green-50 dark:bg-green-950' 
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="w-8 h-8 rounded-md bg-white dark:bg-gray-800 flex items-center justify-center border border-border">
                            <svg className="w-5 h-5" viewBox="0 0 24 24">
                              <path fill="#000" d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                            </svg>
                          </div>
                          {formData.calendarConnections.apple && (
                            <CheckCircle2 className="w-5 h-5 text-green-600" />
                          )}
                        </div>
                        <h4 className="font-semibold text-sm mb-1">Apple Calendar</h4>
                        <p className="text-xs text-muted-foreground">
                          {formData.calendarConnections.apple ? 'Connected' : 'Connect your Apple calendar'}
                        </p>
                        {formData.calendarConnections.apple && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleCalendarDisconnect('apple');
                            }}
                            className="mt-2 text-xs text-destructive hover:underline"
                          >
                            Disconnect
                          </button>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Availability Schedule */}
                  <div className="space-y-4 pt-4 border-t border-border">
                    <div>
                      <h3 className="text-base font-semibold mb-1">General Availability *</h3>
                      <p className="text-sm text-muted-foreground">Describe your typical availability or work schedule</p>
                    </div>
                    <Textarea
                      value={formData.availability}
                      onChange={(e) => updateFormData('availability', e.target.value)}
                      placeholder="e.g., Monday-Friday 9 AM - 5 PM EST, Weekends by appointment only"
                      rows={4}
                      className="text-base resize-none"
                    />
                  </div>

                  {/* Approach Section */}
                  <div className="space-y-4 pt-4 border-t border-border">
                    <div>
                      <Label htmlFor="approach" className="text-base font-semibold">
                        Clinical Approach *
                        <InfoTooltip content="Describe your approach to patient care and consultation style" />
                      </Label>
                      <p className="text-sm text-muted-foreground mt-1">Share your philosophy and methodology</p>
                    </div>
                    <Textarea
                      id="approach"
                      value={formData.approach}
                      onChange={(e) => updateFormData('approach', e.target.value)}
                      placeholder="Describe your clinical approach, patient care philosophy, and consultation style..."
                      rows={5}
                      className="text-base resize-none"
                    />
                  </div>
                </div>
              )}

              {/* Step 6: Compliance & Consent */}
              {currentStep === 6 && (
                <div className="space-y-5 sm:space-y-6">
                  {/* Languages Spoken */}
                  <div className="space-y-3">
                    <div>
                      <Label className="text-base font-semibold">
                        Languages Spoken *
                        <InfoTooltip content="Select all languages in which you can provide professional consultations" />
                      </Label>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {languages.map((language) => (
                        <div key={language} className="flex items-center space-x-2">
                          <Checkbox
                            id={`language-${language}`}
                            checked={formData.languages.includes(language)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                updateFormData('languages', [...formData.languages, language]);
                              } else {
                                updateFormData('languages', formData.languages.filter((l) => l !== language));
                                if (language === 'Other') {
                                  updateFormData('otherLanguage', '');
                                }
                              }
                            }}
                          />
                          <Label 
                            htmlFor={`language-${language}`} 
                            className="text-sm font-medium cursor-pointer"
                          >
                            {language}
                          </Label>
                        </div>
                      ))}
                    </div>

                    {formData.languages.includes('Other') && (
                      <div className="space-y-2 mt-3">
                        <Label htmlFor="otherLanguage" className="text-sm font-semibold">
                          Please Specify Other Language *
                        </Label>
                        <Input
                          id="otherLanguage"
                          value={formData.otherLanguage}
                          onChange={(e) => updateFormData('otherLanguage', e.target.value)}
                          placeholder="Enter language name"
                          className="h-11 text-base"
                        />
                      </div>
                    )}

                    {errors.languages && (
                      <p className="text-sm text-destructive flex items-center">
                        <span className="mr-1">⚠️</span> {errors.languages}
                      </p>
                    )}
                  </div>

                  {/* Background Check */}
                  <div className="space-y-3 pt-4 border-t border-border">
                    <div className="flex items-start space-x-3 p-4 rounded-lg border border-border bg-muted/30">
                      <Checkbox
                        id="backgroundCheck"
                        checked={formData.backgroundCheck}
                        onCheckedChange={(checked) => updateFormData('backgroundCheck', checked as boolean)}
                      />
                      <div className="flex-1">
                        <Label htmlFor="backgroundCheck" className="text-sm font-semibold cursor-pointer flex items-center">
                          Background Check Consent *
                          <InfoTooltip content="We conduct background checks to ensure patient safety and maintain platform integrity" />
                        </Label>
                        <p className="text-xs text-muted-foreground mt-1">
                          I consent to a background check as part of the credentialing process
                        </p>
                      </div>
                    </div>
                    {errors.backgroundCheck && (
                      <p className="text-sm text-destructive flex items-center">
                        <span className="mr-1">⚠️</span> {errors.backgroundCheck}
                      </p>
                    )}
                  </div>

                  {/* Terms of Use */}
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3 p-4 rounded-lg border border-border bg-muted/30">
                      <Checkbox
                        id="termsOfUse"
                        checked={formData.termsOfUse}
                        onCheckedChange={(checked) => updateFormData('termsOfUse', checked as boolean)}
                      />
                      <div className="flex-1">
                        <Label htmlFor="termsOfUse" className="text-sm font-semibold cursor-pointer flex items-center">
                          Terms of Use Agreement *
                          <InfoTooltip content="Review and accept our Medical Expert Terms of Use and Expectations" />
                        </Label>
                        <p className="text-xs text-muted-foreground mt-1">
                          I agree to the <a href="#" className="text-primary hover:underline">Medical Expert Terms of Use and Expectations</a>
                        </p>
                      </div>
                    </div>
                    {errors.termsOfUse && (
                      <p className="text-sm text-destructive flex items-center">
                        <span className="mr-1">⚠️</span> {errors.termsOfUse}
                      </p>
                    )}
                  </div>

                  {/* Professional Liability Insurance - Optional */}
                  <div className="space-y-3 pt-4 border-t border-border">
                    <div>
                      <Label htmlFor="liabilityInsurance" className="text-base font-semibold">
                        Professional Liability Insurance <span className="font-normal text-muted-foreground">(Optional)</span>
                        <InfoTooltip content="Provide details about your malpractice insurance coverage if you have it" />
                      </Label>
                      <p className="text-sm text-muted-foreground mt-1">Include carrier name, policy number, and coverage amounts if applicable</p>
                    </div>
                    <Textarea
                      id="liabilityInsurance"
                      value={formData.liabilityInsurance}
                      onChange={(e) => updateFormData('liabilityInsurance', e.target.value)}
                      placeholder="e.g., Carrier: ABC Insurance Co., Policy #: 123456789, Coverage: $1M/$3M"
                      rows={3}
                      className="text-base resize-none"
                    />
                  </div>
                </div>
              )}

              {/* Step 7: Account Setup & Verification */}
              {currentStep === 7 && (
                <div className="space-y-5 sm:space-y-6">
                  {/* Password Creation Section */}
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-base font-semibold mb-1 flex items-center">
                        <Lock className="w-5 h-5 mr-2" />
                        Create Your Password
                      </h3>
                      <p className="text-sm text-muted-foreground">Choose a strong password to secure your account</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="password" className="text-sm font-semibold">
                        Password *
                      </Label>
                      <div className="relative">
                        <Input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          value={formData.password}
                          onChange={(e) => updateFormData('password', e.target.value)}
                          placeholder="Enter a strong password"
                          className="h-11 text-base pr-10"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                          aria-label={showPassword ? "Hide password" : "Show password"}
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                      
                      {/* Password Requirements */}
                      <div className="mt-3 p-3 rounded-lg bg-muted/30 border border-border space-y-2">
                        <p className="text-xs font-semibold text-foreground mb-2">Password must contain:</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <div className={`flex items-center text-xs ${formData.password.length >= 8 ? 'text-green-600' : 'text-muted-foreground'}`}>
                            <div className={`w-4 h-4 rounded-full mr-2 flex items-center justify-center ${formData.password.length >= 8 ? 'bg-green-100 dark:bg-green-900/30' : 'bg-muted'}`}>
                              {formData.password.length >= 8 ? <CheckCircle2 className="w-3 h-3" /> : <span className="text-[8px]">•</span>}
                            </div>
                            At least 8 characters
                          </div>
                          <div className={`flex items-center text-xs ${/[A-Z]/.test(formData.password) ? 'text-green-600' : 'text-muted-foreground'}`}>
                            <div className={`w-4 h-4 rounded-full mr-2 flex items-center justify-center ${/[A-Z]/.test(formData.password) ? 'bg-green-100 dark:bg-green-900/30' : 'bg-muted'}`}>
                              {/[A-Z]/.test(formData.password) ? <CheckCircle2 className="w-3 h-3" /> : <span className="text-[8px]">•</span>}
                            </div>
                            One uppercase letter
                          </div>
                          <div className={`flex items-center text-xs ${/[a-z]/.test(formData.password) ? 'text-green-600' : 'text-muted-foreground'}`}>
                            <div className={`w-4 h-4 rounded-full mr-2 flex items-center justify-center ${/[a-z]/.test(formData.password) ? 'bg-green-100 dark:bg-green-900/30' : 'bg-muted'}`}>
                              {/[a-z]/.test(formData.password) ? <CheckCircle2 className="w-3 h-3" /> : <span className="text-[8px]">•</span>}
                            </div>
                            One lowercase letter
                          </div>
                          <div className={`flex items-center text-xs ${/[0-9]/.test(formData.password) ? 'text-green-600' : 'text-muted-foreground'}`}>
                            <div className={`w-4 h-4 rounded-full mr-2 flex items-center justify-center ${/[0-9]/.test(formData.password) ? 'bg-green-100 dark:bg-green-900/30' : 'bg-muted'}`}>
                              {/[0-9]/.test(formData.password) ? <CheckCircle2 className="w-3 h-3" /> : <span className="text-[8px]">•</span>}
                            </div>
                            One number
                          </div>
                          <div className={`flex items-center text-xs ${/[!@#$%^&*(),.?":{}|<>]/.test(formData.password) ? 'text-green-600' : 'text-muted-foreground'}`}>
                            <div className={`w-4 h-4 rounded-full mr-2 flex items-center justify-center ${/[!@#$%^&*(),.?":{}|<>]/.test(formData.password) ? 'bg-green-100 dark:bg-green-900/30' : 'bg-muted'}`}>
                              {/[!@#$%^&*(),.?":{}|<>]/.test(formData.password) ? <CheckCircle2 className="w-3 h-3" /> : <span className="text-[8px]">•</span>}
                            </div>
                            One special character
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="text-sm font-semibold">Confirm Password *</Label>
                      <div className="relative">
                        <Input
                          id="confirmPassword"
                          type={showPassword ? "text" : "password"}
                          value={formData.confirmPassword}
                          onChange={(e) => updateFormData('confirmPassword', e.target.value)}
                          placeholder="Re-enter your password"
                          className="h-11 text-base pr-10"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                          aria-label={showPassword ? "Hide password" : "Show password"}
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                      {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                        <p className="text-xs text-destructive flex items-center mt-1">
                          <span className="mr-1">⚠️</span> Passwords do not match
                        </p>
                      )}
                      {formData.confirmPassword && formData.password === formData.confirmPassword && (
                        <p className="text-xs text-green-600 flex items-center mt-1">
                          <CheckCircle2 className="w-3 h-3 mr-1" /> Passwords match
                        </p>
                      )}
                    </div>

                    {errors.password && (
                      <p className="text-sm text-destructive flex items-center">
                        <span className="mr-1">⚠️</span> {errors.password}
                      </p>
                    )}
                  </div>

                  {/* Two-Factor Authentication Section */}
                  <div className="space-y-4 pt-4 border-t border-border">
                    <div>
                      <h3 className="text-base font-semibold mb-1 flex items-center">
                        <Shield className="w-5 h-5 mr-2" />
                        Two-Factor Authentication
                        <InfoTooltip content="Add an extra layer of security to your account with 2FA" />
                      </h3>
                      <p className="text-sm text-muted-foreground">Enhance your account security (Recommended)</p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-start space-x-3 p-4 rounded-lg border-2 border-primary/20 bg-primary/5">
                        <Checkbox
                          id="twoFactor"
                          checked={formData.twoFactorEnabled}
                          onCheckedChange={(checked) => updateFormData('twoFactorEnabled', checked as boolean)}
                        />
                        <div className="flex-1">
                          <Label htmlFor="twoFactor" className="text-sm font-semibold cursor-pointer">
                            Enable Two-Factor Authentication
                          </Label>
                          <p className="text-xs text-muted-foreground mt-1">
                            Receive verification codes via SMS or authenticator app for added security
                          </p>
                        </div>
                      </div>

                      {formData.twoFactorEnabled && (
                        <div className="space-y-3 pl-4 border-l-2 border-primary">
                          <div className="space-y-2">
                            <Label className="text-sm font-semibold">
                              Preferred 2FA Method *
                              <InfoTooltip content="Choose how you'd like to receive verification codes" />
                            </Label>
                            <Select
                              value={formData.twoFactorMethod}
                              onValueChange={(value) => updateFormData('twoFactorMethod', value)}
                            >
                              <SelectTrigger className="h-11">
                                <SelectValue placeholder="Select method" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="sms">SMS Text Message</SelectItem>
                                <SelectItem value="app">Authenticator App</SelectItem>
                                <SelectItem value="email">Email</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          {formData.twoFactorMethod === 'sms' && (
                            <div className="space-y-2">
                              <Label htmlFor="twoFactorPhone" className="text-sm font-semibold">
                                Phone Number for SMS *
                                <InfoTooltip content="We'll send verification codes to this number" />
                              </Label>
                              <Input
                                id="twoFactorPhone"
                                type="tel"
                                value={formData.twoFactorPhone}
                                onChange={(e) => updateFormData('twoFactorPhone', e.target.value)}
                                placeholder="(555) 123-4567"
                                className="h-11 text-base"
                              />
                            </div>
                          )}

                          {formData.twoFactorMethod === 'app' && (
                            <div className="p-3 rounded-lg bg-muted/50 border border-border">
                              <p className="text-xs text-muted-foreground">
                                📱 You'll receive a QR code after registration to set up your authenticator app (Google Authenticator, Authy, etc.)
                              </p>
                            </div>
                          )}

                          {errors.twoFactor && (
                            <p className="text-sm text-destructive flex items-center">
                              <span className="mr-1">⚠️</span> {errors.twoFactor}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 8: Complete */}
              {currentStep === 8 && (
                <div className="space-y-4 sm:space-y-5">
                  <div className="text-center">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 sm:mb-6">
                      <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10 text-primary" />
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-2 sm:mb-3">
                      Application Submitted Successfully!
                    </h3>
                    <p className="text-lg sm:text-xl text-muted-foreground mb-6 sm:mb-8 leading-relaxed">
                      Thank you for submitting your application. We will review your credentials and contact you within 2-3 business days.
                    </p>
                    
                    <div className="bg-primary/5 border border-primary/20 rounded-lg p-6 mb-8 text-left">
                      <h3 className="text-lg font-semibold text-foreground mb-4">What's Next?</h3>
                      <ul className="space-y-3">
                        <li className="flex items-start gap-3">
                          <div className="flex-shrink-0 mt-0.5">
                            <CheckCircle2 className="w-5 h-5 text-primary" />
                          </div>
                          <span className="text-sm text-foreground">Our credentialing team will verify your license and certifications</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="flex-shrink-0 mt-0.5">
                            <CheckCircle2 className="w-5 h-5 text-primary" />
                          </div>
                          <span className="text-sm text-foreground">You'll receive an email with next steps and calendar integration instructions</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="flex-shrink-0 mt-0.5">
                            <CheckCircle2 className="w-5 h-5 text-primary" />
                          </div>
                          <span className="text-sm text-foreground">Once approved, you can start accepting patient advocacy requests</span>
                        </li>
                      </ul>
                    </div>

                    <div className="space-y-4">
                      <p className="text-sm text-muted-foreground">
                        A confirmation email has been sent to <span className="font-semibold text-foreground">{formData.email}</span>
                      </p>
                      <Button
                        onClick={resetForm}
                        variant="outline"
                        className="mx-auto"
                      >
                        Submit Another Application
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex flex-col-reverse sm:flex-row sm:justify-between gap-3 mt-6 sm:mt-8 pt-4 sm:pt-6 border-t">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleBack}
                  disabled={currentStep === 1 || isSubmitting}
                  className="w-full sm:w-auto h-11 sm:h-10"
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
                {currentStep < 7 ? (
                  <Button 
                    type="button" 
                    onClick={handleNext}
                    disabled={isSubmitting}
                    className="w-full sm:w-auto h-11 sm:h-10"
                  >
                    Next
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                ) : (
                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full sm:w-auto h-11 sm:h-10 bg-primary hover:bg-primary/90"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      'Submit Application'
                    )}
                  </Button>
                )}
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Help Text */}
        <div className="text-center mt-4 sm:mt-6 text-xs sm:text-sm text-muted-foreground px-2">
          <p>Need help? Contact us at <a href="mailto:onboarding@patientadvocates.com" className="text-primary hover:underline break-all">onboarding@patientadvocates.com</a></p>
        </div>
      </div>
    </div>
  );
}



























