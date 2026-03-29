/**
 * Registrations Module - Service (Memory Database Version)
 */

import { getMemoryDatabase } from '../../database/memory-db';
import type {
  Registration,
  RegistrationStatus,
  PaginatedResponse,
  RegistrationFilters,
} from '../../types';

export class RegistrationsService {
  private db = getMemoryDatabase();

  /**
   * Create a new registration
   */
  async createRegistration(
    studentId: string,
    clubId: number,
    recruitmentId?: number,
    additionalInfo?: string
  ): Promise<Registration> {
    // Check if already registered
    const existing = this.db.getStudentRegistrations(studentId).find(
      r => r.clubId === clubId && (recruitmentId === undefined || r.recruitmentId === recruitmentId)
    );

    if (existing) {
      throw new Error('Already registered for this club');
    }

    // Calculate match score
    const matchScore = await this.calculateMatchScore(studentId, clubId);

    const registration = this.db.createRegistration({
      studentId,
      clubId,
      recruitmentId,
      matchScore,
      status: 'pending' as RegistrationStatus,
      additionalInfo,
    });

    // Increment club application count and members
    this.db.incrementRecruitmentCount(recruitmentId || clubId);
    this.db.incrementClubMembers(clubId);

    return registration;
  }

  /**
   * Get registration by IDs
   */
  async getRegistration(studentId: string, clubId: number, recruitmentId?: number): Promise<Registration | null> {
    const registrations = this.db.getStudentRegistrations(studentId);
    return registrations.find(r =>
      r.clubId === clubId && (recruitmentId === undefined || r.recruitmentId === recruitmentId)
    ) || null;
  }

  /**
   * Get registration by ID
   */
  async getRegistrationById(id: number): Promise<Registration | null> {
    return this.db.getRegistrationById(id);
  }

  /**
   * Get all registrations for a student
   */
  async getStudentRegistrations(
    studentId: string,
    status?: RegistrationStatus
  ): Promise<Registration[]> {
    const registrations = this.db.getStudentRegistrations(studentId);

    if (status) {
      return registrations.filter(r => r.status === status);
    }

    return registrations;
  }

  /**
   * Get registrations for a club (admin view)
   */
  async getClubRegistrations(
    clubId: number,
    filters?: RegistrationFilters
  ): Promise<any[]> {
    const registrations = this.db.getClubRegistrations(clubId);

    return registrations.map(reg => ({
      id: reg.id.toString(),
      studentId: reg.studentId,
      studentName: this.getUserName(reg.studentId),
      studentIdDisplay: reg.studentId,
      major: this.getUserMajor(reg.studentId),
      grade: this.getUserGrade(reg.studentId),
      avatar: this.getUserAvatar(reg.studentId),
      phone: this.getUserPhone(reg.studentId),
      clubId: reg.clubId,
      recruitmentId: reg.recruitmentId,
      matchScore: reg.matchScore,
      status: reg.status,
      additionalInfo: reg.additionalInfo,
      customAnswers: reg.customAnswers,
      interviewScore: reg.interviewScore,
      interviewNotes: reg.interviewNotes,
      appliedAt: reg.appliedAt,
      reviewedAt: reg.reviewedAt,
      acceptedAt: reg.acceptedAt,
    }));
  }

  /**
   * Update registration status
   */
  async updateRegistrationStatus(
    id: number,
    status: RegistrationStatus,
    interviewScore?: number,
    interviewNotes?: string
  ): Promise<Registration | null> {
    const existing = await this.getRegistrationById(id);
    if (!existing) return null;

    const updates: Partial<Registration> = { status };

    if (interviewScore !== undefined) {
      updates.interviewScore = interviewScore;
    }
    if (interviewNotes !== undefined) {
      updates.interviewNotes = interviewNotes;
    }

    if (status === 'accepted') {
      updates.acceptedAt = new Date();
    }

    const reviewedAt = new Date();
    return this.db.updateRegistration(id, {
      ...updates,
      reviewedAt,
    }) || null;
  }

  /**
   * Withdraw registration
   */
  async withdrawRegistration(id: number, studentId: string): Promise<boolean> {
    const registration = await this.getRegistrationById(id);
    if (!registration || registration.studentId !== studentId) {
      return false;
    }

    const result = this.db.updateRegistration(id, {
      status: 'withdrawn',
    });

    if (result) {
      this.db.decrementClubMembers(registration.clubId);
    }

    return true;
  }

  /**
   * Get paginated registrations for a club
   */
  async getPaginatedClubRegistrations(
    clubId: number,
    page: number = 1,
    pageSize: number = 20,
    filters?: RegistrationFilters
  ): Promise<PaginatedResponse<any>> {
    const registrations = await this.getClubRegistrations(clubId, filters);

    let filtered = registrations;

    if (filters) {
      if (filters.status) {
        filtered = filtered.filter(r => r.status === filters.status);
      }
      if (filters.major) {
        filtered = filtered.filter(r => r.major === filters.major);
      }
      if (filters.grade) {
        filtered = filtered.filter(r => r.grade === filters.grade);
      }
      if (filters.minMatchScore) {
        filtered = filtered.filter(r => r.matchScore >= filters.minMatchScore!);
      }
    }

    const offset = (page - 1) * pageSize;
    const total = filtered.length;
    const totalPages = Math.ceil(total / pageSize);
    const paginatedItems = filtered.slice(offset, offset + pageSize);

    return {
      items: paginatedItems,
      total,
      page,
      pageSize,
      totalPages,
    };
  }

  /**
   * Batch update registration status
   */
  async batchUpdateStatus(
    ids: number[],
    status: RegistrationStatus
  ): Promise<number> {
    let count = 0;

    for (const id of ids) {
      const result = await this.updateRegistrationStatus(id, status);
      if (result) count++;
    }

    return count;
  }

  /**
   * Get registration statistics for a club
   */
  async getClubRegistrationStats(clubId: number) {
    const registrations = this.db.getClubRegistrations(clubId);

    return {
      total_applications: registrations.length,
      pending_count: registrations.filter(r => r.status === 'pending').length,
      reviewing_count: registrations.filter(r => r.status === 'reviewing').length,
      interviewing_count: registrations.filter(r => r.status === 'interviewing').length,
      accepted_count: registrations.filter(r => r.status === 'accepted').length,
      rejected_count: registrations.filter(r => r.status === 'rejected').length,
      withdrawn_count: registrations.filter(r => r.status === 'withdrawn').length,
      avg_match_score: registrations.length > 0
        ? Math.round(registrations.reduce((sum, r) => sum + r.matchScore, 0) / registrations.length)
        : 0,
      max_match_score: registrations.length > 0
        ? Math.max(...registrations.map(r => r.matchScore))
        : 0,
      min_match_score: registrations.length > 0
        ? Math.min(...registrations.map(r => r.matchScore))
        : 0,
    };
  }

  /**
   * Get registration trend data for a club
   */
  async getClubRegistrationTrend(clubId: number, days: number = 30) {
    const registrations = this.db.getClubRegistrations(clubId);
    const now = new Date();
    const cutoffDate = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);

    const dailyCounts: Record<string, number> = {};

    registrations.forEach(reg => {
      const dateKey = reg.appliedAt.toISOString().split('T')[0];
      if (reg.appliedAt >= cutoffDate) {
        dailyCounts[dateKey] = (dailyCounts[dateKey] || 0) + 1;
      }
    });

    return Object.entries(dailyCounts)
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([date, count]) => ({ date, count }));
  }

  /**
   * Get major distribution for club registrations
   */
  async getClubRegistrationMajorDistribution(clubId: number) {
    const registrations = this.db.getClubRegistrations(clubId);
    const distribution: Record<string, number> = {};

    registrations.forEach(reg => {
      const major = this.getUserMajor(reg.studentId);
      distribution[major] = (distribution[major] || 0) + 1;
    });

    return Object.entries(distribution).sort((a, b) => b[1] - a[1]);
  }

  /**
   * Get grade distribution for club registrations
   */
  async getClubRegistrationGradeDistribution(clubId: number) {
    const registrations = this.db.getClubRegistrations(clubId);
    const distribution: Record<number, number> = {};

    registrations.forEach(reg => {
      const grade = this.getUserGrade(reg.studentId);
      distribution[grade] = (distribution[grade] || 0) + 1;
    });

    return Object.entries(distribution).sort((a, b) => parseInt(a[0]) - parseInt(b[0]));
  }

  // Helper: Calculate match score for registration
  private async calculateMatchScore(studentId: string, clubId: number): Promise<number> {
    const profile = await new (await import('../students/students.service')).default().getInterestProfile(studentId);
    const club = await new (await import('../clubs/clubs.service')).default().getClubById(clubId);

    if (!profile || !club) return 0;

    // Simple matching algorithm
    let score = 50; // Base score

    // Interest match (30%)
    const matchingInterests = profile.interestTags.filter(tag =>
      club.tags!.some(ct => ct.includes(tag) || tag.includes(ct))
    );
    const interestScore = (matchingInterests.length / (profile.interestTags.length || 1)) * 100 * 0.3;
    score += interestScore;

    // Skill match (20%)
    const matchingSkills = profile.skillTags.filter(skill =>
      club.requiredSkills!.some(rs => rs.includes(skill) || skill.includes(rs))
    );
    const skillScore = club.requiredSkills!.length > 0
      ? (matchingSkills.length / club.requiredSkills!.length) * 100 * 0.2
      : 50 * 0.2; // Partial credit if no skills required
    score += skillScore;

    // Time match (15%)
    const hasTimeOverlap = profile.timeAvailability.some(userTime =>
      club.activityTime!.some(clubTime =>
        userTime.day === clubTime.day &&
        userTime.timeRanges.some(userRange =>
          clubTime.timeRanges.some(clubRange =>
            this.timeRangesOverlap(userRange, clubRange)
          )
        )
      )
    );
    if (hasTimeOverlap) score += 15;

    // Goal match (15%)
    const matchingGoals = profile.expectations.filter(goal =>
      club.canProvide!.some(cp => cp.includes(goal) || goal.includes(cp))
    );
    const goalScore = (matchingGoals.length / (profile.expectations.length || 1)) * 100 * 0.15;
    score += goalScore;

    // Category match (10%)
    const categoryMatch = profile.interestTags.some(tag =>
      this.categoryMatches(tag, club.category)
    ) ? 10 : 0;
    score += categoryMatch;

    // Popularity boost (10%)
    const popularityBoost = ((club.ratingAvg || 0) / 5) + (club.viewCount / 10000) * 5;
    score += popularityBoost;

    return Math.min(Math.round(score), 100);
  }

  private timeRangesOverlap(range1: string, range2: string): boolean {
    const [s1, e1] = range1.split('-').map(Number);
    const [s2, e2] = range2.split('-').map(Number);
    return s1 < e2 && s2 < e1;
  }

  private categoryMatches(interest: string, category: string): boolean {
    const categoryMap: Record<string, string[]> = {
      culture: ['文化', '艺术', '表演', '诗词', '书法', '绘画'],
      sports: ['运动', '体育', '篮球', '足球', '健身', '游泳'],
      technology: ['编程', '科技', '计算机', '算法', '人工智能', 'AI'],
      academic: ['学术', '研究', '辩论', '演讲', '学习', '文学'],
      art: ['艺术', '设计', '摄影', '音乐', '吉他', '表演'],
      volunteer: ['公益', '志愿', '爱心', '帮助', '服务'],
      social: ['社交', '交流', '活动', '组织'],
      entrepreneurship: ['创业', '商业', '创新', '创业'],
    };

    return categoryMap[category]?.some(cat => interest.includes(cat)) || false;
  }

  // Helper methods for user data
  private getUserName(studentId: string): string {
    const user = this.db.getUserByStudentId(studentId);
    return user?.name || '未知';
  }

  private getUserMajor(studentId: string): string {
    const user = this.db.getUserByStudentId(studentId);
    return user?.major || '未知';
  }

  private getUserGrade(studentId: string): number {
    const user = this.db.getUserByStudentId(studentId);
    return user?.grade || 0;
  }

  private getUserAvatar(studentId: string): string | undefined {
    const user = this.db.getUserByStudentId(studentId);
    return user?.avatar;
  }

  private getUserPhone(studentId: string): string | undefined {
    const user = this.db.getUserByStudentId(studentId);
    return user?.phone;
  }
}

export const registrationsService = new RegistrationsService();
