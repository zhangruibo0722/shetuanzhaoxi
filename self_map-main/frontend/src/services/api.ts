/**
 * API Service for Club Recruitment Platform
 */

import type {
  ApiResponse,
  PaginatedResponse,
  Club,
  ClubReview,
  User,
  InterestProfile,
  Assessment,
  AssessmentResult,
  Registration,
  Recruitment,
  MatchResult,
  DashboardStats,
  Notification,
  ClubCategory,
  RegistrationStatus,
} from '../types';

const API_BASE = '/api';

class ApiService {
  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const url = `${API_BASE}${endpoint}`;

    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });

    const data: ApiResponse<T> = await response.json();

    if (!data.success) {
      throw new Error(data.error || 'Request failed');
    }

    return data.data as T;
  }

  // ==================== Clubs ====================
  async getClubs(params?: {
    category?: ClubCategory;
    searchKeyword?: string;
    minRating?: number;
    maxMembers?: number;
    page?: number;
    pageSize?: number;
  }): Promise<PaginatedResponse<Club> | Club[]> {
    const query = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          query.append(key, String(value));
        }
      });
    }

    const queryString = query.toString();
    return this.request<any>(`/clubs${queryString ? `?${queryString}` : ''}`);
  }

  async getClub(id: string): Promise<Club> {
    return this.request(`/clubs/${id}`);
  }

  async getClubReviews(clubId: string): Promise<ClubReview[]> {
    return this.request(`/clubs/${clubId}/reviews`);
  }

  async addClubReview(clubId: string, review: Partial<ClubReview>): Promise<ClubReview> {
    return this.request(`/clubs/${clubId}/reviews`, {
      method: 'POST',
      body: JSON.stringify(review),
    });
  }

  async getPopularClubs(limit: number = 10): Promise<Club[]> {
    return this.request(`/clubs/popular?limit=${limit}`);
  }

  async getClubsByCategory(category: ClubCategory): Promise<Club[]> {
    return this.request(`/clubs/category/${category}`);
  }

  async searchClubs(keyword: string): Promise<Club[]> {
    return this.request(`/clubs/search/${encodeURIComponent(keyword)}`);
  }

  // ==================== Students ====================
  async createStudent(student: Partial<User>): Promise<User> {
    return this.request('/students', {
      method: 'POST',
      body: JSON.stringify(student),
    });
  }

  async getStudent(studentId: string): Promise<User> {
    return this.request(`/students/${studentId}`);
  }

  async updateStudent(studentId: string, updates: Partial<User>): Promise<User> {
    return this.request(`/students/${studentId}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  async getInterestProfile(studentId: string): Promise<InterestProfile | null> {
    return this.request(`/students/${studentId}/profile`);
  }

  async updateInterestProfile(studentId: string, profile: Partial<InterestProfile>): Promise<InterestProfile> {
    return this.request(`/students/${studentId}/profile`, {
      method: 'PUT',
      body: JSON.stringify(profile),
    });
  }

  async getStudentClubs(studentId: string): Promise<Array<{ club: Club; registrationStatus: string; appliedAt: Date; matchScore: number }>> {
    return this.request(`/students/${studentId}/clubs`);
  }

  async getStudentStats(studentId: string): Promise<any> {
    return this.request(`/students/${studentId}/stats`);
  }

  async getNotifications(studentId: string, unreadOnly: boolean = false): Promise<Notification[]> {
    return this.request(`/students/${studentId}/notifications?unreadOnly=${unreadOnly}`);
  }

  async markNotificationRead(notificationId: string, studentId: string): Promise<{ read: boolean }> {
    return this.request(`/students/${studentId}/notifications/${notificationId}/read`, {
      method: 'PUT',
    });
  }

  // ==================== Assessments ====================
  async getAssessments(): Promise<Assessment[]> {
    return this.request('/assessments');
  }

  async getAssessment(id: string): Promise<Assessment> {
    return this.request(`/assessments/${id}`);
  }

  async submitAssessment(studentId: string, assessmentId: string, answers: Record<string, string>): Promise<AssessmentResult> {
    return this.request(`/assessments/${assessmentId}/submit`, {
      method: 'POST',
      body: JSON.stringify({ studentId, answers }),
    });
  }

  async getAssessmentResults(studentId: string): Promise<AssessmentResult[]> {
    return this.request(`/students/${studentId}/assessment-results`);
  }

  // ==================== Recommendations ====================
  async getRecommendations(studentId: string, limit: number = 10): Promise<MatchResult[]> {
    return this.request(`/recommendations/${studentId}?limit=${limit}`);
  }

  async getRecommendationsByAssessment(studentId: string, assessmentResult: AssessmentResult, limit: number = 10): Promise<MatchResult[]> {
    return this.request('/recommendations/assessment', {
      method: 'POST',
      body: JSON.stringify({ studentId, assessmentResult, limit }),
    });
  }

  // ==================== Registrations ====================
  async createRegistration(
    studentId: string,
    clubId: number,
    recruitmentId?: number,
    additionalInfo?: string
  ): Promise<Registration> {
    return this.request('/registrations', {
      method: 'POST',
      body: JSON.stringify({ studentId, clubId, recruitmentId, additionalInfo }),
    });
  }

  async getRegistration(id: string): Promise<Registration> {
    return this.request(`/registrations/${id}`);
  }

  async getStudentRegistrations(studentId: string, status?: RegistrationStatus): Promise<Registration[]> {
    const query = status ? `?status=${status}` : '';
    return this.request(`/students/${studentId}/registrations${query}`);
  }

  async getClubRegistrations(clubId: number, params?: {
    page?: number;
    pageSize?: number;
    status?: RegistrationStatus;
    major?: string;
    grade?: number;
    minMatchScore?: number;
  }): Promise<PaginatedResponse<any> | any[]> {
    const query = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          query.append(key, String(value));
        }
      });
    }

    const queryString = query.toString();
    return this.request<any>(`/clubs/${clubId}/registrations${queryString ? `?${queryString}` : ''}`);
  }

  async updateRegistrationStatus(
    id: string | number,
    status: RegistrationStatus,
    interviewScore?: number,
    interviewNotes?: string
  ): Promise<Registration> {
    return this.request(`/registrations/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status, interviewScore, interviewNotes }),
    });
  }

  async withdrawRegistration(id: string | number, studentId: string): Promise<{ withdrawn: boolean }> {
    return this.request(`/registrations/${id}/withdraw`, {
      method: 'PUT',
      body: JSON.stringify({ studentId }),
    });
  }

  async batchUpdateRegistrationStatus(ids: number[], status: RegistrationStatus): Promise<{ updated: number }> {
    return this.request('/registrations/batch-update', {
      method: 'POST',
      body: JSON.stringify({ ids, status }),
    });
  }

  async getClubRegistrationStats(clubId: number): Promise<any> {
    return this.request(`/clubs/${clubId}/registrations/stats`);
  }

  // ==================== Recruitments ====================
  async getRecruitments(clubId?: number): Promise<Recruitment[]> {
    const query = clubId ? `?clubId=${clubId}` : '';
    return this.request(`/recruitments${query}`);
  }

  async getActiveRecruitments(): Promise<Recruitment[]> {
    return this.request('/recruitments/active');
  }

  async getRecruitment(id: string): Promise<Recruitment> {
    return this.request(`/recruitments/${id}`);
  }

  async createRecruitment(recruitment: Partial<Recruitment>): Promise<Recruitment> {
    return this.request('/recruitments', {
      method: 'POST',
      body: JSON.stringify(recruitment),
    });
  }

  async updateRecruitment(id: string, updates: Partial<Recruitment>): Promise<Recruitment> {
    return this.request(`/recruitments/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  async deleteRecruitment(id: string): Promise<{ deleted: boolean }> {
    return this.request(`/recruitments/${id}`, {
      method: 'DELETE',
    });
  }

  async getRecruitmentRegistrations(recruitmentId: string): Promise<Registration[]> {
    return this.request(`/recruitments/${recruitmentId}/registrations`);
  }

  // ==================== Analytics ====================
  async getDashboardStats(): Promise<DashboardStats> {
    return this.request('/analytics/dashboard');
  }

  async getClubAnalytics(clubId: string): Promise<any> {
    return this.request(`/analytics/clubs/${clubId}`);
  }

  async getSchoolAnalytics(): Promise<any> {
    return this.request('/analytics/school');
  }

  async getApplicationTrend(days: number = 30): Promise<Array<{ date: string; count: number }>> {
    return this.request(`/analytics/trend?days=${days}`);
  }

  async getStatusDistribution(clubId?: number): Promise<Array<{ status: string; count: number; percentage: number }>> {
    const query = clubId ? `?clubId=${clubId}` : '';
    return this.request(`/analytics/status-distribution${query}`);
  }

  async getMatchScoreDistribution(clubId?: number): Promise<Array<{ range: string; count: number }>> {
    const query = clubId ? `?clubId=${clubId}` : '';
    return this.request(`/analytics/match-score-distribution${query}`);
  }

  async getClubPerformance(limit: number = 10): Promise<any[]> {
    return this.request(`/analytics/club-performance?limit=${limit}`);
  }

  // ==================== Seed ====================
  async seedDatabase(): Promise<{ success: boolean; message: string }> {
    return this.request('/seed', {
      method: 'POST',
    });
  }
}

export const api = new ApiService();
