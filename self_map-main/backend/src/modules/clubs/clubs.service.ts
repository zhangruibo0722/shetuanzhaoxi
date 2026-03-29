/**
 * Clubs Module - Service (Memory Database Version)
 */

import { getMemoryDatabase } from '../../database/memory-db';
import type {
  Club,
  ClubCategory,
  ClubFilters,
  PaginatedResponse,
  ClubReview,
} from '../../types';

export class ClubsService {
  private db = getMemoryDatabase();

  /**
   * Get all clubs with filters and pagination
   */
  async getClubs(filters?: ClubFilters): Promise<Club[]> {
    let clubs = this.db.getClubs().filter(c => c.status === 'active');

    if (filters) {
      if (filters.category) {
        clubs = clubs.filter(c => c.category === filters.category);
      }
      if (filters.minRating) {
        clubs = clubs.filter(c => c.ratingAvg >= filters.minRating!);
      }
      if (filters.maxMembers) {
        clubs = clubs.filter(c => c.currentMembers < filters.maxMembers!);
      }
      if (filters.searchKeyword) {
        const keyword = filters.searchKeyword.toLowerCase();
        clubs = clubs.filter(c =>
          c.name.toLowerCase().includes(keyword) ||
          c.description.toLowerCase().includes(keyword)
        );
      }
      if (filters.tags && filters.tags.length > 0) {
        clubs = clubs.filter(c =>
          filters.tags!.some(tag => c.tags.includes(tag))
        );
      }
    }

    return clubs.sort((a, b) => b.ratingAvg - a.ratingAvg || b.viewCount - a.viewCount);
  }

  /**
   * Get paginated clubs
   */
  async getPaginatedClubs(
    page: number = 1,
    pageSize: number = 12,
    filters?: ClubFilters
  ): Promise<PaginatedResponse<Club>> {
    const allClubs = await this.getClubs(filters);
    const offset = (page - 1) * pageSize;

    const items = allClubs.slice(offset, offset + pageSize);
    const total = allClubs.length;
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
   * Get club by ID
   */
  async getClubById(id: number): Promise<Club | null> {
    const club = this.db.getClubById(id);
    if (club) {
      this.db.incrementClubViewCount(id);
      return club;
    }
    return null;
  }

  /**
   * Create a new club
   */
  async createClub(club: Partial<Club>): Promise<Club> {
    return this.db.createClub({
      name: club.name || '',
      category: club.category || 'culture',
      logoUrl: club.logoUrl,
      bannerUrl: club.bannerUrl,
      description: club.description || '',
      requirements: club.requirements,
      activityTime: club.activityTime || [],
      maxMembers: club.maxMembers,
      currentMembers: 0,
      establishedYear: club.establishedYear || new Date().getFullYear(),
      advisor: club.advisor || '',
      president: club.president || '',
      contactEmail: club.contactEmail || '',
      contactPhone: club.contactPhone,
      location: club.location,
      tags: club.tags || [],
      requiredSkills: club.requiredSkills,
      canProvide: club.canProvide,
      status: club.status || 'active',
      ratingAvg: 0,
      ratingCount: 0,
      viewCount: 0,
    });
  }

  /**
   * Update a club
   */
  async updateClub(id: number, updates: Partial<Club>): Promise<Club | null> {
    const existing = await this.getClubById(id);
    if (!existing) return null;

    return this.db.updateClub(id, updates) || null;
  }

  /**
   * Delete a club
   */
  async deleteClub(id: number): Promise<boolean> {
    const club = await this.getClubById(id);
    if (!club) return false;

    // In memory DB, we'd implement this
    // For now, just mark as dissolved
    this.db.updateClub(id, { status: 'dissolved' });
    return true;
  }

  /**
   * Get club reviews
   */
  async getClubReviews(clubId: number): Promise<ClubReview[]> {
    return this.db.getClubReviews(clubId);
  }

  /**
   * Add club review
   */
  async addClubReview(review: Partial<ClubReview>): Promise<ClubReview> {
    const newReview = this.db.createClubReview({
      ...review,
      isAnonymous: review.isAnonymous || false,
    });

    // Update club rating
    const reviews = this.db.getClubReviews(review.clubId!);
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

    this.db.updateClubRating(review.clubId!, avgRating, reviews.length);

    return newReview;
  }

  /**
   * Get popular clubs
   */
  async getPopularClubs(limit: number = 10): Promise<Club[]> {
    const clubs = this.db.getClubs()
      .filter(c => c.status === 'active')
      .sort((a, b) => b.ratingAvg - a.ratingAvg || b.viewCount - a.viewCount);

    return clubs.slice(0, limit);
  }

  /**
   * Get clubs by category
   */
  async getClubsByCategory(category: ClubCategory): Promise<Club[]> {
    return this.db.getClubs()
      .filter(c => c.status === 'active' && c.category === category)
      .sort((a, b) => b.ratingAvg - a.ratingAvg);
  }

  /**
   * Search clubs
   */
  async searchClubs(keyword: string): Promise<Club[]> {
    const clubs = this.db.getClubs().filter(c => c.status === 'active');
    const lowerKeyword = keyword.toLowerCase();

    return clubs.filter(c =>
      c.name.toLowerCase().includes(lowerKeyword) ||
      c.description.toLowerCase().includes(lowerKeyword) ||
      c.tags.some(tag => tag.toLowerCase().includes(lowerKeyword))
    ).sort((a, b) => b.ratingAvg - a.ratingAvg);
  }

  /**
   * Get club statistics
   */
  async getClubStats(clubId: number) {
    const registrations = this.db.getClubRegistrations(clubId);
    const reviews = this.db.getClubReviews(clubId);

    return {
      total_applications: registrations.length,
      accepted_count: registrations.filter(r => r.status === 'accepted').length,
      avg_match_score: registrations.length > 0
        ? Math.round(registrations.reduce((sum, r) => sum + r.matchScore, 0) / registrations.length)
        : 0,
      review_count: reviews.length,
    };
  }
}

export const clubsService = new ClubsService();
