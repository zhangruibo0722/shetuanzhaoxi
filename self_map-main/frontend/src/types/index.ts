/**
 * Frontend Type Definitions for Club Recruitment Platform
 */

export type ClubCategory = 'culture' | 'sports' | 'technology' | 'academic' | 'art' | 'volunteer' | 'social' | 'entrepreneurship';
export type ClubStatus = 'active' | 'suspended' | 'dissolved';
export type RegistrationStatus = 'pending' | 'reviewing' | 'interviewing' | 'accepted' | 'rejected' | 'withdrawn';
export type UserRole = 'student' | 'club_admin' | 'school_admin';

export interface Department {
  id: string;
  name: string;
  category: string;
  description: string;
  responsibilities: string[];
  memberTypes: string[];
  activities?: string[];
  icon?: string;
}

export interface Club {
  id: string;
  name: string;
  category: ClubCategory;
  logoUrl?: string;
  bannerUrl?: string;
  description: string;
  requirements?: string;
  activityTime: Array<{ day: string; timeRanges: string[] }>;
  maxMembers?: number;
  currentMembers: number;
  establishedYear: number;
  advisor: string;
  president: string;
  contactEmail: string;
  contactPhone?: string;
  location?: string;
  tags: string[];
  requiredSkills?: string[];
  canProvide?: string[];
  departments?: Department[];
  status: ClubStatus;
  ratingAvg: number;
  ratingCount: number;
  viewCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ClubReview {
  id: string;
  clubId: string;
  studentId: string;
  rating: number;
  comment?: string;
  isAnonymous: boolean;
  createdAt: Date;
}

export interface User {
  id: string;
  studentId: string;
  name: string;
  email: string;
  phone?: string;
  gender: 'male' | 'female' | 'other';
  major: string;
  grade: number;
  role: UserRole;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface InterestProfile {
  id: string;
  studentId: string;
  interestTags: string[];
  skillTags: string[];
  timeAvailability: Array<{ day: string; timeRanges: string[] }>;
  expectations: string[];
  mbtiType?: string;
  personalityTags?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Assessment {
  id: string;
  title: string;
  description: string;
  type: 'quick' | 'deep';
  duration: number;
  questions: AssessmentQuestion[];
  createdAt: Date;
}

export interface AssessmentQuestion {
  id: string;
  question: string;
  options: AssessmentOption[];
  category: 'interest' | 'skill' | 'personality' | 'time' | 'expectation';
}

export interface AssessmentOption {
  id: string;
  label: string;
  value: string;
  tags?: string[];
  points?: Record<string, number>;
}

export interface AssessmentResult {
  id: string;
  studentId: string;
  assessmentId: string;
  answers: Record<string, string>;
  scores: Record<string, number>;
  recommendedInterests: string[];
  completedAt: Date;
}

export interface Registration {
  id: string;
  studentId: string;
  clubId: string;
  recruitmentId?: string;
  matchScore: number;
  status: RegistrationStatus;
  additionalInfo?: string;
  customAnswers?: Record<string, any>;
  interviewScore?: number;
  interviewNotes?: string;
  appliedAt: Date;
  reviewedAt?: Date;
  acceptedAt?: Date;
}

export interface Recruitment {
  id: string;
  clubId: string;
  title: string;
  description: string;
  posterUrl?: string;
  quota?: number;
  applicationCount: number;
  startDate: Date;
  endDate: Date;
  hasInterview: boolean;
  interviewInstructions?: string;
  customFields?: CustomField[];
  status: 'draft' | 'active' | 'closed' | 'archived';
  createdAt: Date;
  updatedAt: Date;
}

export interface CustomField {
  id: string;
  label: string;
  type: 'text' | 'textarea' | 'select' | 'checkbox' | 'file';
  options?: string[];
  required: boolean;
}

export interface MatchResult {
  clubId: string;
  clubName: string;
  matchScore: number;
  matchReasons: string[];
  matchDetails: {
    interestMatch: number;
    skillMatch: number;
    timeMatch: number;
    goalMatch: number;
    categoryMatch: number;
    popularityBoost: number;
  };
  clubPreview: Partial<Club>;
}

export interface DashboardStats {
  totalStudents: number;
  totalClubs: number;
  activeRecruitments: number;
  todayApplications: number;
  weekApplications: number;
  monthApplications: number;
  averageMatchScore: number;
  topCategories: Array<{ category: ClubCategory; count: number }>;
}

export interface Notification {
  id: string;
  userId: string;
  type: string;
  title: string;
  content?: string;
  relatedId?: string;
  relatedType?: 'club' | 'recruitment' | 'activity';
  isRead: boolean;
  createdAt: Date;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Club Category Display Names
export const ClubCategoryNames: Record<ClubCategory, string> = {
  culture: '文化类',
  sports: '体育类',
  technology: '科技类',
  academic: '学术类',
  art: '艺术类',
  volunteer: '公益类',
  social: '社交类',
  entrepreneurship: '创业类',
};

// Club Category Colors
export const ClubCategoryColors: Record<ClubCategory, string> = {
  culture: 'bg-purple-100 text-purple-700 border-purple-200',
  sports: 'bg-green-100 text-green-700 border-green-200',
  technology: 'bg-blue-100 text-blue-700 border-blue-200',
  academic: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  art: 'bg-pink-100 text-pink-700 border-pink-200',
  volunteer: 'bg-red-100 text-red-700 border-red-200',
  social: 'bg-orange-100 text-orange-700 border-orange-200',
  entrepreneurship: 'bg-indigo-100 text-indigo-700 border-indigo-200',
};
