/**
 * Recruitments Module - Service (Memory Database Version)
 */

import { getMemoryDatabase } from '../../database/memory-db';
import type {
  Recruitment,
} from '../../types';

export class RecruitmentsService {
  private db = getMemoryDatabase();

  /**
   * Get all recruitments
   */
  async getRecruitments(clubId?: number): Promise<Recruitment[]> {
    return this.db.getRecruitments(clubId);
  }

  /**
   * Get active recruitments
   */
  async getActiveRecruitments(): Promise<Recruitment[]> {
    return this.db.getActiveRecruitments();
  }

  /**
   * Get recruitment by ID
   */
  async getRecruitmentById(id: number): Promise<Recruitment | null> {
    return this.db.getRecruitmentById(id);
  }

  /**
   * Create a new recruitment
   */
  async createRecruitment(recruitment: Partial<Recruitment>): Promise<Recruitment> {
    return this.db.createRecruitment({
      clubId: recruitment.clubId!,
      title: recruitment.title || '新招新活动',
      description: recruitment.description,
      posterUrl: recruitment.posterUrl,
      quota: recruitment.quota,
      applicationCount: 0,
      startDate: recruitment.startDate || new Date(),
      endDate: recruitment.endDate || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      hasInterview: recruitment.hasInterview || false,
      interviewInstructions: recruitment.interviewInstructions,
      customFields: recruitment.customFields,
      status: 'active',
    });
  }

  /**
   * Update a recruitment
   */
  async updateRecruitment(id: number, updates: Partial<Recruitment>): Promise<Recruitment | null> {
    const existing = await this.getRecruitmentById(id);
    if (!existing) return null;

    return this.db.updateRecruitment(id, updates) || null;
  }

  /**
   * Delete a recruitment
   */
  async deleteRecruitment(id: number): Promise<boolean> {
    const recruitment = await this.getRecruitmentById(id);
    if (!recruitment) return false;

    // Mark as closed instead of deleting (for history)
    return (await this.updateRecruitment(id, { status: 'closed' })) !== null;
  }

  /**
   * Get registrations for a recruitment
   */
  async getRecruitmentRegistrations(recruitmentId: string) {
    const recruitment = await this.getRecruitmentById(parseInt(recruitmentId));
    if (!recruitment) return [];

    return this.db.getClubRegistrations(recruitment.clubId)
      .filter(r => r.recruitmentId === parseInt(recruitmentId))
      .map(r => ({
        id: r.id.toString(),
        studentId: r.studentId,
        studentName: r.studentId,
        studentIdDisplay: r.studentId,
        major: r.studentId,
        grade: r.studentId,
        avatar: r.studentId,
        phone: r.studentId,
        clubId: r.clubId,
        recruitmentId: r.recruitmentId,
        matchScore: r.matchScore,
        status: r.status,
        additionalInfo: r.additionalInfo,
        customAnswers: r.customAnswers,
        interviewScore: r.interviewScore,
        interviewNotes: r.interviewNotes,
        appliedAt: r.appliedAt,
        reviewedAt: r.reviewedAt,
        acceptedAt: r.acceptedAt,
      }));
  }

  /**
   * Get paginated recruitments
   */
  async getPaginatedRecruitments(
    page: number = 1,
    pageSize: number = 10,
    clubId?: number
  ): Promise<{
    items: Recruitment[];
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
  }> {
    const all = await this.getRecruitments(clubId);

    const offset = (page - 1) * pageSize;
    const items = all.slice(offset, offset + pageSize);
    const total = all.length;
    const totalPages = Math.ceil(total / pageSize);

    return {
      items,
      total,
      page,
      pageSize,
      totalPages,
    };
  }

  /**
   * Get recruitments by status
   */
  async getRecruitmentsByStatus(status: Recruitment['status']): Promise<Recruitment[]> {
    const all = await this.getRecruitments();
    return all.filter(r => r.status === status);
  }

  /**
   * Get recruitment statistics
   */
  async getRecruitmentStats(recruitmentId: number) {
    const recruitment = await this.getRecruitmentById(recruitmentId);
    if (!recruitment) {
      throw new Error('Recruitment not found');
    }

    const registrations = this.db.getClubRegistrations(recruitment.clubId)
      .filter(r => r.recruitmentId === recruitmentId);

    return {
      id: recruitment.id,
      title: recruitment.title,
      total_applications: registrations.length,
      pending_count: registrations.filter(r => r.status === 'pending').length,
      accepted_count: registrations.filter(r => r.status === 'accepted').length,
      rejected_count: registrations.filter(r => r.status === 'rejected').length,
      avg_match_score: registrations.length > 0
        ? Math.round(registrations.reduce((sum, r) => sum + r.matchScore, 0) / registrations.length)
        : 0,
      fill_rate: recruitment.quota
        ? Math.round((registrations.filter(r => r.status === 'accepted').length / recruitment.quota) * 100)
        : 0,
    };
  }

  /**
   * Check if recruitment is active
   */
  async isRecruitmentActive(recruitmentId: number): Promise<boolean> {
    const recruitment = await this.getRecruitmentById(recruitmentId);
    if (!recruitment || recruitment.status !== 'active') {
      return false;
    }

    const now = new Date();
    const startDate = recruitment.startDate instanceof Date ? recruitment.startDate : new Date(recruitment.startDate);
    const endDate = recruitment.endDate instanceof Date ? recruitment.endDate : new Date(recruitment.endDate);

    return startDate <= now && now <= endDate;
  }

  /**
   * Close recruitment
   */
  async closeRecruitment(recruitmentId: number): Promise<boolean> {
    const result = await this.updateRecruitment(recruitmentId, { status: 'closed' });
    return result !== null;
  }
}

export const recruitmentsService = new RecruitmentsService();
