/**
 * Matching Module - Intelligent Club Matching Engine (Memory DB Version)
 */

import { clubsService } from '../clubs/clubs.service';
import { studentsService } from '../students/students.service';
import type {
  MatchRequest,
  MatchResult,
  InterestProfile,
  Club,
  ClubCategory,
} from '../../types';

export class MatchingService {
  private readonly weights = {
    interestMatch: 0.35,
    skillMatch: 0.20,
    timeMatch: 0.15,
    goalMatch: 0.15,
    categoryMatch: 0.10,
    popularityBoost: 0.05,
  };

  /**
   * Get club recommendations for a student
   */
  async getRecommendations(studentId: string, limit: number = 10): Promise<MatchResult[]> {
    const profile = await studentsService.getInterestProfile(studentId);
    if (!profile) {
      const popularClubs = await clubsService.getPopularClubs(limit);
      return popularClubs.map(club => this.createMatchResult(club, {
        interestMatch: 0,
        skillMatch: 0,
        timeMatch: 0,
        goalMatch: 0,
        categoryMatch: 0,
        popularityBoost: 50,
      }, ['基于社团热度推荐']));
    }

    const allClubs = await clubsService.getClubs();
    const matchResults: MatchResult[] = [];

    for (const club of allClubs) {
      const details = this.calculateMatchDetails(profile, club);
      const matchScore = this.calculateFinalMatchScore(details);

      if (matchScore > 20) {
        const matchResult = this.createMatchResult(club, details, this.getMatchReasons(profile, club, details));
        matchResults.push(matchResult);
      }
    }

    matchResults.sort((a, b) => b.matchScore - a.matchScore);

    return matchResults.slice(0, limit);
  }

  /**
   * Calculate detailed match scores between a profile and a club
   */
  private calculateMatchDetails(profile: InterestProfile, club: Club) {
    const interestMatch = this.calculateTagMatch(
      profile.interestTags,
      [...club.tags!, club.category]
    );

    const skillMatch = this.calculateSkillMatch(profile.skillTags, club.requiredSkills || []);

    const timeMatch = this.calculateTimeMatch(profile.timeAvailability, club.activityTime);

    const goalMatch = this.calculateGoalMatch(profile.expectations, club.canProvide || []);

    const categoryMatch = this.calculateCategoryMatch(profile.interestTags, club.category);

    const popularityBoost = this.calculatePopularityBoost(club);

    return {
      interestMatch,
      skillMatch,
      timeMatch,
      goalMatch,
      categoryMatch,
      popularityBoost,
    };
  }

  /**
   * Calculate final match score from details
   */
  private calculateFinalMatchScore(details: {
    interestMatch: number;
    skillMatch: number;
    timeMatch: number;
    goalMatch: number;
    categoryMatch: number;
    popularityBoost: number;
  }): number {
    const finalScore =
      details.interestMatch * this.weights.interestMatch +
      details.skillMatch * this.weights.skillMatch +
      details.timeMatch * this.weights.timeMatch +
      details.goalMatch * this.weights.goalMatch +
      details.categoryMatch * this.weights.categoryMatch +
      details.popularityBoost * this.weights.popularityBoost;

    return Math.round(finalScore);
  }

  /**
   * Calculate tag match percentage
   */
  private calculateTagMatch(userTags: string[], clubTags: string[]): number {
    if (userTags.length === 0) return 0;

    const matchedTags = userTags.filter(tag => {
      const lowerTag = tag.toLowerCase();
      return clubTags.some(ct => ct.toLowerCase().includes(lowerTag) || lowerTag.includes(ct.toLowerCase()));
    });

    return Math.round((matchedTags.length / userTags.length) * 100);
  }

  /**
   * Calculate skill match
   */
  private calculateSkillMatch(userSkills: string[], requiredSkills: string[]): number {
    if (requiredSkills.length === 0) return 100;
    if (userSkills.length === 0) return 50;

    const matchedSkills = userSkills.filter(skill => {
      const lowerSkill = skill.toLowerCase();
      return requiredSkills.some(rs => rs.toLowerCase().includes(lowerSkill) || lowerSkill.includes(rs.toLowerCase()));
    });

    return Math.round((matchedSkills.length / requiredSkills.length) * 100);
  }

  /**
   * Calculate time availability match
   */
  private calculateTimeMatch(userTime: any[], clubTime: any[]): number {
    if (userTime.length === 0 || clubTime.length === 0) return 50;

    let totalClubSlots = 0;
    let matchedSlots = 0;

    clubTime.forEach((ct: any) => {
      const clubDay = ct.day;
      const clubRanges = ct.timeRanges;

      clubRanges.forEach((cr: string) => {
        totalClubSlots++;

        const userDayAvailability = userTime.find((ut: any) => ut.day === clubDay);
        if (userDayAvailability && userDayAvailability.timeRanges) {
          const userHasTime = userDayAvailability.timeRanges.some((ur: string) =>
            this.timeRangesOverlap(ur, cr)
          );

          if (userHasTime) {
            matchedSlots++;
          }
        }
      });
    });

    return totalClubSlots > 0 ? Math.round((matchedSlots / totalClubSlots) * 100) : 50;
  }

  /**
   * Check if two time ranges overlap
   */
  private timeRangesOverlap(range1: string, range2: string): boolean {
    const [s1, e1] = range1.split('-').map((t: string) => this.timeToMinutes(t));
    const [s2, e2] = range2.split('-').map((t: string) => this.timeToMinutes(t));

    return s1 < e2 && s2 < e1;
  }

  /**
   * Convert time string to minutes
   */
  private timeToMinutes(time: string): number {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  }

  /**
   * Calculate goal/expectation match
   */
  private calculateGoalMatch(userExpectations: string[], clubProvide: string[]): number {
    if (userExpectations.length === 0) return 50;

    const matchedExpectations = userExpectations.filter(exp => {
      const lowerExp = exp.toLowerCase();
      return clubProvide.some(cp => cp.toLowerCase().includes(lowerExp) || lowerExp.includes(cp.toLowerCase()));
    });

    return Math.round((matchedExpectations.length / userExpectations.length) * 100);
  }

  /**
   * Calculate category match based on profile
   */
  private calculateCategoryMatch(interestTags: string[], clubCategory: ClubCategory): number {
    const categoryMap: Record<string, ClubCategory[]> = {
      '编程': ['technology', 'academic'],
      '技术': ['technology'],
      '计算机': ['technology', 'academic'],
      '算法': ['technology', 'academic'],
      '人工智能': ['technology', 'academic'],
      '阅读': ['culture', 'academic'],
      '写作': ['culture', 'art'],
      '文学': ['culture'],
      '诗歌': ['culture', 'art'],
      '小说': ['culture'],
      '运动': ['sports'],
      '体育': ['sports'],
      '篮球': ['sports'],
      '足球': ['sports'],
      '健身': ['sports'],
      '游泳': ['sports'],
      '舞蹈': ['sports', 'art'],
      '音乐': ['art', 'culture'],
      '吉他': ['art'],
      '绘画': ['art'],
      '摄影': ['art'],
      '表演': ['art'],
      '志愿服务': ['volunteer'],
      '公益': ['volunteer'],
      '爱心': ['volunteer'],
      '帮助': ['volunteer'],
      '服务': ['volunteer'],
      '辩论': ['academic'],
      '演讲': ['academic'],
      '学习': ['academic'],
      '创业': ['entrepreneurship'],
      '商业': ['entrepreneurship'],
      '创新': ['entrepreneurship'],
      '心理': ['social'],
      '社交': ['social'],
      '交流': ['social'],
      '活动': ['social'],
      '组织': ['social'],
    };

    for (const tag of interestTags) {
      if (categoryMap[tag]?.includes(clubCategory)) {
        return 100;
      }
    }

    const relatedTags = Object.entries(categoryMap).filter(([_, categories]) =>
      categories.includes(clubCategory)
    ).map(([tag]) => tag);

    const hasRelatedInterest = interestTags.some(tag =>
      relatedTags.some(rt => tag.includes(rt) || rt.includes(tag))
    );

    return hasRelatedInterest ? 70 : 0;
  }

  /**
   * Calculate popularity boost
   */
  private calculatePopularityBoost(club: Club): number {
    const ratingBoost = (club.ratingAvg || 0) / 5 * 50;
    const viewBoost = Math.min(club.viewCount || 0 / 10000, 50);

    return (ratingBoost + viewBoost) / 2;
  }

  /**
   * Generate match reasons
   */
  private getMatchReasons(profile: InterestProfile, club: Club, details: any): string[] {
    const reasons: string[] = [];

    if (details.interestMatch > 50) {
      const matchedInterests = profile.interestTags.filter(tag =>
        club.tags!.some(ct => ct.toLowerCase().includes(tag.toLowerCase()))
      );
      if (matchedInterests.length > 0) {
        reasons.push(`您对${matchedInterests.slice(0, 2).join('、')}感兴趣`);
      }
    }

    if (details.skillMatch > 70) {
      reasons.push('您的技能与社团需求高度匹配');
    }

    if (details.timeMatch > 70) {
      reasons.push('活动时间与您的空闲时间吻合');
    }

    if (details.goalMatch > 70) {
      const matchedGoals = profile.expectations.filter(exp =>
        club.canProvide!.some(cp => cp.toLowerCase().includes(exp.toLowerCase()))
      );
      if (matchedGoals.length > 0) {
        reasons.push(`社团能满足您${matchedGoals[0]}的期望`);
      }
    }

    if (club.ratingAvg && club.ratingAvg >= 4.5) {
      reasons.push('高评分社团，成员满意度高');
    }

    if (reasons.length === 0) {
      reasons.push('热门社团，值得了解');
    }

    return reasons;
  }

  /**
   * Create match result object
   */
  private createMatchResult(club: Club, details: any, reasons: string[]): MatchResult {
    return {
      clubId: club.id.toString(),
      clubName: club.name,
      matchScore: this.calculateFinalMatchScore(details),
      matchReasons: reasons,
      matchDetails: details,
      clubPreview: {
        id: club.id,
        name: club.name,
        category: club.category,
        logoUrl: club.logoUrl,
        description: club.description,
        ratingAvg: club.ratingAvg,
        currentMembers: club.currentMembers,
        tags: club.tags,
      },
    };
  }

  /**
   * Get recommendations based on assessment results
   */
  async getRecommendationsByAssessment(
    studentId: string,
    assessmentResult: any,
    limit: number = 10
  ): Promise<MatchResult[]> {
    const recommendedInterests = assessmentResult.recommendedInterests || [];

    if (recommendedInterests.length === 0) {
      return this.getRecommendations(studentId, limit);
    }

    const allClubs = await clubsService.getClubs();
    const matchResults: MatchResult[] = [];

    for (const club of allClubs) {
      let score = 0;
      const reasons: string[] = [];

      if (recommendedInterests.includes(club.category)) {
        score += 60;
        reasons.push(`${club.category}类型社团符合您的测评结果`);
      }

      const matchingTags = recommendedInterests.filter(ri =>
        club.tags!.some(ct => ct.toLowerCase().includes(ri.toLowerCase()))
      );

      if (matchingTags.length > 0) {
        score += matchingTags.length * 15;
        reasons.push(`社团标签与您的兴趣匹配：${matchingTags.join('、')}`);
      }

      score += (club.ratingAvg || 0) / 5 * 10;

      if (score > 20) {
        matchResults.push({
          clubId: club.id.toString(),
          clubName: club.name,
          matchScore: Math.min(score, 100),
          matchReasons: reasons,
          matchDetails: {
            interestMatch: score,
            skillMatch: 0,
            timeMatch: 0,
            goalMatch: 0,
            categoryMatch: recommendedInterests.includes(club.category) ? 100 : 0,
            popularityBoost: (club.ratingAvg || 0) / 5 * 10,
          },
          clubPreview: {
            id: club.id,
            name: club.name,
            category: club.category,
            logoUrl: club.logoUrl,
            description: club.description,
            ratingAvg: club.ratingAvg,
            currentMembers: club.currentMembers,
            tags: club.tags,
          },
        });
      }
    }

    matchResults.sort((a, b) => b.matchScore - a.matchScore);

    return matchResults.slice(0, limit);
  }

  /**
   * Calculate match score for registration
   */
  async calculateRegistrationMatchScore(studentId: string, clubId: number): Promise<number> {
    const profile = await studentsService.getInterestProfile(studentId);
    const club = await clubsService.getClubById(clubId);

    if (!profile || !club) return 0;

    const details = this.calculateMatchDetails(profile, club);
    return this.calculateFinalMatchScore(details);
  }
}

export const matchingService = new MatchingService();
