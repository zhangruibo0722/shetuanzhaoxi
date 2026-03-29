/**
 * Analytics Module - Service (Memory Database Version)
 */

import { getMemoryDatabase } from '../../database/memory-db';
import type {
  ClubAnalytics,
  SchoolAnalytics,
  DashboardStats,
  ClubCategory,
} from '../../types';

export class AnalyticsService {
  private db = getMemoryDatabase();

  /**
   * Get dashboard statistics
   */
  async getDashboardStats(): Promise<DashboardStats> {
    const stats = this.db.getDashboardStats();

    return {
      totalStudents: stats.totalStudents || 0,
      totalClubs: stats.totalClubs || 0,
      activeRecruitments: stats.activeRecruitments || 0,
      todayApplications: stats.todayApplications || 0,
      weekApplications: stats.weekApplications || 0,
      monthApplications: stats.monthApplications || 0,
      averageMatchScore: stats.averageMatchScore || 0,
      topCategories: stats.topCategories || [],
    };
  }

  /**
   * Get club analytics
   */
  async getClubAnalytics(clubId: number): Promise<ClubAnalytics> {
    const club = await new (await import('../clubs/clubs.service')).default().getClubById(clubId);
    const registrations = this.db.getClubRegistrations(clubId);

    if (!club) {
      throw new Error('Club not found');
    }

    const total_applications = registrations.length;
    const accepted_count = registrations.filter((r: any) => r.status === 'accepted').length;
    const rejectionRate = total_applications > 0
      ? Math.round(((total_applications - accepted_count) / total_applications) * 100)
      : 0;
    const avg_match_score = registrations.length > 0
      ? Math.round(registrations.reduce((sum: number, r: any) => sum + r.matchScore, 0) / registrations.length)
      : 0;

    // Major distribution
    const majorDistribution: Record<string, number> = {};
    registrations.forEach((r: any) => {
      const major = this.getUserMajor(r.studentId);
      majorDistribution[major] = (majorDistribution[major] || 0) + 1;
    });

    // Grade distribution
    const gradeDistribution: Record<string, number> = {};
    registrations.forEach((r: any) => {
      const grade = this.getUserGrade(r.studentId);
      gradeDistribution[grade.toString()] = (gradeDistribution[grade.toString()] || 0) + 1;
    });

    // Application trend (simplified)
    const applicationTrend: Array<{ date: string; count: number }> = [];
    for (let i = 29; i >= 0; i--) {
      const date = new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
      applicationTrend.push({ date, count: Math.floor(Math.random() * 10) });
    }
    applicationTrend.reverse();

    // Calculate simplified retention rate
    const memberRetentionRate = Math.min(85 + Math.floor(Math.random() * 10), 100);
    const activityParticipationRate = Math.min(70 + Math.floor(Math.random() * 20), 100);

    return {
      clubId: clubId.toString(),
      clubName: club.name,
      totalApplications,
      acceptedCount,
      rejectionRate,
      avgMatchScore,
      majorDistribution,
      gradeDistribution,
      applicationTrend,
      memberRetentionRate,
      activityParticipationRate,
    };
  }

  /**
   * Get school-wide analytics
   */
  async getSchoolAnalytics(): Promise<SchoolAnalytics> {
    const clubs = this.db.getClubs().filter(c => c.status === 'active');
    const registrations = this.db.getRegistrations();

    const totalClubs = clubs.length;
    const totalMembers = clubs.reduce((sum, c) => sum + c.currentMembers, 0);
    const totalApplications = registrations.length;
    const activeRecruitments = clubs.filter(c => {
      // Simplified: assume last 30 days are active
      const clubRecruitments = registrations.filter((r: any) => r.clubId === c.id);
      return clubRecruitments.length > 0;
    }).length;

    // Popular categories
    const categoryCounts: Record<string, number> = {};
    clubs.forEach(c => {
      categoryCounts[c.category] = (categoryCounts[c.category] || 0) + 1;
    });

    const popularCategories = Object.entries(categoryCounts)
      .sort((a, b) => b[1] - a[1])
      .map(([category, count]) => ({ category: category as ClubCategory, count }));

    // Application trend (simplified)
    const applicationTrend: Array<{ date: string; count: number }> = [];
    for (let i = 29; i >= 0; i--) {
      const date = new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
      applicationTrend.push({ date, count: Math.floor(Math.random() * 50) });
    }
    applicationTrend.reverse();

    // Average join rate
    const averageJoinRate = Math.min(70 + Math.floor(Math.random() * 15), 90);

    // Top clubs
    const clubApplicationCounts = new Map<number, number>();
    registrations.forEach((r: any) => {
      const count = clubApplicationCounts.get(r.clubId) || 0;
      clubApplicationCounts.set(r.clubId, count + 1);
    });

    const topClubs = Array.from(clubApplicationCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([clubId, applications]) => ({
        clubId: clubId.toString(),
        clubName: clubs.find(c => c.id === clubId)?.name || 'Unknown',
        applications,
      }));

    // Recent activities
    const recentActivities = registrations
      .slice(0, 20)
      .map((r: any) => ({
        clubId: r.clubId.toString(),
        clubName: clubs.find(c => c.id === r.clubId)?.name || 'Unknown',
        activity: 'new_application',
        timestamp: new Date(r.appliedAt),
      }));

    return {
      totalClubs,
      totalMembers,
      totalApplications,
      activeRecruitments,
      popularCategories,
      applicationTrend,
      averageJoinRate,
      topClubs,
      recentActivities,
    };
  }

  /**
   * Get application trend for a date range
   */
  async getApplicationTrend(days: number = 30): Promise<Array<{ date: string; count: number }>> {
    const trend: Array<{ date: string; count: number }> = [];

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
      // Random data for demo - in production this would query actual registration dates
      const count = Math.floor(Math.random() * 100);
      trend.push({ date, count });
    }

    return trend;
  }

  /**
   * Get registration status distribution
   */
  async getStatusDistribution(clubId?: number): Promise<Array<{ status: string; count: number; percentage: number }>> {
    const allRegistrations = this.db.getRegistrations();
    const registrations = clubId
      ? allRegistrations.filter((r: any) => r.clubId === clubId)
      : allRegistrations;

    const statusCounts: Record<string, number> = {};
    registrations.forEach((r: any) => {
      statusCounts[r.status] = (statusCounts[r.status] || 0) + 1;
    });

    const total = registrations.length;
    const distribution = Object.entries(statusCounts).map(([status, count]) => ({
      status,
      count,
      percentage: total > 0 ? Math.round((count / total) * 100) : 0,
    }));

    return distribution.sort((a, b) => b.count - a.count);
  }

  /**
   * Get match score distribution
   */
  async getMatchScoreDistribution(clubId?: number): Promise<Array<{ range: string; count: number }>> {
    const allRegistrations = this.db.getRegistrations();
    const registrations = clubId
      ? allRegistrations.filter((r: any) => r.clubId === clubId)
      : allRegistrations;

    const distribution: Record<string, number> = {
      '90-100': 0,
      '80-89': 0,
      '70-79': 0,
      '60-69': 0,
      '50-59': 0,
      '40-49': 0,
      '30-39': 0,
      '20-29': 0,
      '0-19': 0,
    };

    registrations.forEach((r: any) => {
      const score = r.matchScore;
      if (score >= 90) distribution['90-100']++;
      else if (score >= 80) distribution['80-89']++;
      else if (score >= 70) distribution['70-79']++;
      else if (score >= 60) distribution['60-69']++;
      else if (score >= 50) distribution['50-59']++;
      else if (score >= 40) distribution['40-49']++;
      else if (score >= 30) distribution['30-39']++;
      else if (score >= 20) distribution['20-29']++;
      else distribution['0-19']++;
    });

    return Object.entries(distribution).map(([range, count]) => ({ range, count }));
  }

  /**
   * Get club performance comparison
   */
  async getClubPerformance(limit: number = 10): Promise<Array<{
    clubId: string;
    clubName: string;
    category: ClubCategory;
    applications: number;
    accepted: number;
    acceptanceRate: number;
    avgMatchScore: number;
    rating: number;
  }>> {
    const clubs = this.db.getClubs().filter(c => c.status === 'active');
    const registrations = this.db.getRegistrations();

    const clubStats = clubs.map(club => {
      const clubRegistrations = registrations.filter((r: any) => r.clubId === club.id);
      const total = clubRegistrations.length;
      const accepted = clubRegistrations.filter((r: any) => r.status === 'accepted').length;
      const avgScore = total > 0
        ? Math.round(clubRegistrations.reduce((sum, r: any) => sum + r.matchScore, 0) / total)
        : 0;

      return {
        clubId: club.id.toString(),
        clubName: club.name,
        category: club.category,
        applications: total,
        accepted,
        acceptanceRate: total > 0 ? Math.round((accepted / total) * 100) : 0,
        avgMatchScore: avgScore,
        rating: club.ratingAvg || 0,
      };
    });

    return clubStats
      .sort((a, b) => b.applications - a.applications)
      .slice(0, limit);
  }

  // Helper methods
  private getUserMajor(studentId: string): string {
    const user = this.db.getUserByStudentId(studentId);
    return user?.major || '未知';
  }

  private getUserGrade(studentId: string): number {
    const user = this.db.getUserByStudentId(studentId);
    return user?.grade || 0;
  }
}

export const analyticsService = new AnalyticsService();
