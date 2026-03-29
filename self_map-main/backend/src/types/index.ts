/**
 * Club Recruitment Platform - TypeScript Type Definitions
 */

// ==================== User Types ====================

export enum UserRole {
  STUDENT = 'student',
  CLUB_ADMIN = 'club_admin',
  SCHOOL_ADMIN = 'school_admin',
}

export interface User {
  id: string;
  studentId: string;
  name: string;
  email: string;
  phone: string;
  gender: 'male' | 'female' | 'other';
  major: string;
  grade: number;
  role: UserRole;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

// ==================== Interest Profile Types ====================

export interface InterestProfile {
  id: string;
  studentId: string;
  interestTags: string[];
  skillTags: string[];
  timeAvailability: TimeSlot[];
  expectations: string[];
  mbtiType?: string;
  personalityTags?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface TimeSlot {
  day: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';
  timeRanges: string[];
}

// ==================== Assessment Types ====================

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

export interface Assessment {
  id: string;
  title: string;
  description: string;
  type: 'quick' | 'deep';
  duration: number; // in minutes
  questions: AssessmentQuestion[];
  createdAt: Date;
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

// ==================== Club Types ====================

export enum ClubCategory {
  CULTURE = 'culture',
  SPORTS = 'sports',
  TECHNOLOGY = 'technology',
  ACADEMIC = 'academic',
  ART = 'art',
  VOLUNTEER = 'volunteer',
  SOCIAL = 'social',
  ENTREPRENEURSHIP = 'entrepreneurship',
}

export enum ClubStatus {
  ACTIVE = 'active',
  SUSPENDED = 'suspended',
  DISSOLVED = 'dissolved',
}

export interface Department {
  id: string;
  name: string;
  category: string;
  description: string;
  responsibilities: string[];
  memberTypes: string[];
}

export interface Club {
  id: string;
  name: string;
  category: ClubCategory;
  logoUrl?: string;
  bannerUrl?: string;
  description: string;
  requirements?: string;
  activityTime: TimeSlot[];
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
  rating: number; // 1-5
  comment?: string;
  isAnonymous: boolean;
  createdAt: Date;
}

// ==================== Recruitment Types ====================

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

// ==================== Registration Types ====================

export enum RegistrationStatus {
  PENDING = 'pending',
  REVIEWING = 'reviewing',
  INTERVIEWING = 'interviewing',
  ACCEPTED = 'accepted',
  REJECTED = 'rejected',
  WITHDRAWN = 'withdrawn',
}

export interface Registration {
  id: string;
  studentId: string;
  clubId: string;
  recruitmentId: string;
  matchScore: number; // 0-100
  status: RegistrationStatus;
  additionalInfo?: string;
  customAnswers?: Record<string, any>;
  interviewScore?: number;
  interviewNotes?: string;
  appliedAt: Date;
  reviewedAt?: Date;
  acceptedAt?: Date;
}

// ==================== Activity Types ====================

export interface Activity {
  id: string;
  clubId: string;
  title: string;
  description: string;
  coverUrl?: string;
  startTime: Date;
  endTime: Date;
  location?: string;
  maxParticipants?: number;
  currentParticipants: number;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

// ==================== Matching Types ====================

export interface MatchRequest {
  studentId: string;
  preferences?: {
    categories?: ClubCategory[];
    timePreferences?: TimeSlot[];
    excludedTags?: string[];
  };
  limit?: number;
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

// ==================== Analytics Types ====================

export interface ClubAnalytics {
  clubId: string;
  clubName: string;
  totalApplications: number;
  acceptedCount: number;
  rejectionRate: number;
  avgMatchScore: number;
  majorDistribution: Record<string, number>;
  gradeDistribution: Record<string, number>;
  applicationTrend: Array<{ date: string; count: number }>;
  memberRetentionRate: number;
  activityParticipationRate: number;
}

export interface SchoolAnalytics {
  totalClubs: number;
  totalMembers: number;
  totalApplications: number;
  activeRecruitments: number;
  popularCategories: Array<{ category: string; count: number }>;
  applicationTrend: Array<{ date: string; count: number }>;
  averageJoinRate: number;
  topClubs: Array<{ clubId: string; clubName: string; applications: number }>;
  recentActivities: Array<{
    clubId: string;
    clubName: string;
    activity: string;
    timestamp: Date;
  }>;
}

// ==================== Notification Types ====================

export enum NotificationType {
  RECRUITMENT_START = 'recruitment_start',
  APPLICATION_SUBMITTED = 'application_submitted',
  APPLICATION_ACCEPTED = 'application_accepted',
  APPLICATION_REJECTED = 'application_rejected',
  INTERVIEW_SCHEDULED = 'interview_scheduled',
  ACTIVITY_REMINDER = 'activity_reminder',
  SYSTEM_NOTICE = 'system_notice',
}

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  content: string;
  relatedId?: string;
  relatedType?: 'club' | 'recruitment' | 'activity';
  isRead: boolean;
  createdAt: Date;
}

// ==================== API Response Types ====================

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

export interface PaginationParams {
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// ==================== Filter Types ====================

export interface ClubFilters {
  category?: ClubCategory;
  searchKeyword?: string;
  minRating?: number;
  maxMembers?: number;
  day?: string; // for time filter
  tags?: string[];
}

export interface RecruitmentFilters {
  status?: Recruitment['status'];
  startDate?: Date;
  endDate?: Date;
}

export interface RegistrationFilters {
  status?: RegistrationStatus;
  major?: string;
  grade?: number;
  minMatchScore?: number;
}

// ==================== Statistics Types ====================

export interface DashboardStats {
  totalStudents: number;
  totalClubs: number;
  activeRecruitments: number;
  todayApplications: number;
  weekApplications: number;
  monthApplications: number;
  averageMatchScore: number;
  topCategories: Array<{ category: string; count: number }>;
}
