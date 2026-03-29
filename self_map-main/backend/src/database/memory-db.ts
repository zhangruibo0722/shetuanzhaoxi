/**
 * In-Memory Database for Development
 * Simple JSON-based storage to avoid native dependencies
 */

import type {
  User,
  Club,
  Recruitment,
  Registration,
  InterestProfile,
  Assessment,
  AssessmentResult,
  ClubReview,
  Notification,
  Activity,
} from '../../types';

class MemoryDatabase {
  private users: Map<string, User> = new Map();
  private clubs: Map<number, Club> = new Map();
  private recruitments: Map<number, Recruitment> = new Map();
  private registrations: Map<number, Registration> = new Map();
  private interestProfiles: Map<string, InterestProfile> = new Map();
  private assessments: Map<string, Assessment> = new Map();
  private assessmentResults: Map<string, AssessmentResult> = new Map();
  private clubReviews: Map<string, ClubReview> = new Map();
  private notifications: Map<string, Notification> = new Map();
  private activities: Map<number, Activity> = new Map();
  private clubIdCounter = 1;
  private recruitmentIdCounter = 1;
  private registrationIdCounter = 1;
  private reviewIdCounter = 1;
  private notificationIdCounter = 1;
  private activityIdCounter = 1;
  private assessmentIdCounter = 1;
  private assessmentResultIdCounter = 1;

  constructor() {
    this.initializeSeedData();
  }

  // ==================== Users ====================
  getUsers(): User[] {
    return Array.from(this.users.values());
  }

  getUserByStudentId(studentId: string): User | undefined {
    return Array.from(this.users.values()).find(u => u.studentId === studentId);
  }

  getUserById(id: string): User | undefined {
    return this.users.get(id);
  }

  createUser(user: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): User {
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
      updatedAt: new Date(),
      ...user,
    };
    this.users.set(newUser.id, newUser);
    return newUser;
  }

  updateUser(id: string, updates: Partial<User>): User | undefined {
    const user = this.users.get(id);
    if (!user) return undefined;

    const updated = { ...user, ...updates, updatedAt: new Date() };
    this.users.set(id, updated);
    return updated;
  }

  // ==================== Clubs ====================
  getClubs(): Club[] {
    return Array.from(this.clubs.values());
  }

  getClubById(id: number): Club | undefined {
    return this.clubs.get(id);
  }

  createClub(club: Omit<Club, 'id' | 'createdAt' | 'updatedAt'>): Club {
    const newClub: Club = {
      id: this.clubIdCounter++,
      createdAt: new Date(),
      updatedAt: new Date(),
      ...club,
    };
    this.clubs.set(newClub.id, newClub);
    return newClub;
  }

  updateClub(id: number, updates: Partial<Club>): Club | undefined {
    const club = this.clubs.get(id);
    if (!club) return undefined;

    const updated = { ...club, ...updates, updatedAt: new Date() };
    this.clubs.set(id, updated);
    return updated;
  }

  incrementClubViewCount(id: number): void {
    const club = this.clubs.get(id);
    if (club) {
      club.viewCount++;
    }
  }

  incrementClubMembers(id: number): void {
    const club = this.clubs.get(id);
    if (club) {
      club.currentMembers++;
    }
  }

  decrementClubMembers(id: number): void {
    const club = this.clubs.get(id);
    if (club && club.currentMembers > 0) {
      club.currentMembers--;
    }
  }

  updateClubRating(id: number, rating: number, count: number): void {
    const club = this.clubs.get(id);
    if (club) {
      club.ratingAvg = rating;
      club.ratingCount = count;
    }
  }

  // ==================== Recruitments ====================
  getRecruitments(clubId?: number): Recruitment[] {
    const all = Array.from(this.recruitments.values());
    if (clubId !== undefined) {
      return all.filter(r => r.clubId === clubId);
    }
    return all;
  }

  getActiveRecruitments(): Recruitment[] {
    const now = new Date();
    return this.getRecruitments().filter(
      r => r.status === 'active' && r.startDate <= now && r.endDate >= now
    );
  }

  getRecruitmentById(id: number): Recruitment | undefined {
    return this.recruitments.get(id);
  }

  createRecruitment(recruitment: Omit<Recruitment, 'id' | 'createdAt' | 'updatedAt'>): Recruitment {
    const newRecruitment: Recruitment = {
      id: this.recruitmentIdCounter++,
      createdAt: new Date(),
      updatedAt: new Date(),
      ...recruitment,
    };
    this.recruitments.set(newRecruitment.id, newRecruitment);
    return newRecruitment;
  }

  updateRecruitment(id: number, updates: Partial<Recruitment>): Recruitment | undefined {
    const recruitment = this.recruitments.get(id);
    if (!recruitment) return undefined;

    const updated = { ...recruitment, ...updates, updatedAt: new Date() };
    this.recruitments.set(id, updated);
    return updated;
  }

  incrementRecruitmentCount(id: number): void {
    const recruitment = this.recruitments.get(id);
    if (recruitment) {
      recruitment.applicationCount++;
    }
  }

  // ==================== Registrations ====================
  getRegistrations(): Registration[] {
    return Array.from(this.registrations.values());
  }

  getRegistrationById(id: number): Registration | undefined {
    return this.registrations.get(id);
  }

  getStudentRegistrations(studentId: string): Registration[] {
    return this.getRegistrations().filter(r => r.studentId === studentId);
  }

  getClubRegistrations(clubId: number): Registration[] {
    return this.getRegistrations().filter(r => r.clubId === clubId);
  }

  createRegistration(registration: Omit<Registration, 'id' | 'appliedAt'>): Registration {
    const newRegistration: Registration = {
      id: this.registrationIdCounter++,
      appliedAt: new Date(),
      ...registration,
    };
    this.registrations.set(newRegistration.id, newRegistration);
    return newRegistration;
  }

  updateRegistration(id: number, updates: Partial<Registration>): Registration | undefined {
    const registration = this.registrations.get(id);
    if (!registration) return undefined;

    const updated = { ...registration, ...updates };
    if (updates.reviewedAt) {
      updated.reviewedAt = updates.reviewedAt;
    }
    if (updates.acceptedAt) {
      updated.acceptedAt = updates.acceptedAt;
    }
    this.registrations.set(id, updated);
    return updated;
  }

  // ==================== Interest Profiles ====================
  getInterestProfile(studentId: string): InterestProfile | undefined {
    return this.interestProfiles.get(studentId);
  }

  createOrUpdateInterestProfile(studentId: string, profile: Partial<InterestProfile>): InterestProfile {
    const existing = this.interestProfiles.get(studentId);
    const newProfile: InterestProfile = {
      id: existing?.id || Math.random().toString(36).substr(2, 9),
      studentId,
      createdAt: existing?.createdAt || new Date(),
      updatedAt: new Date(),
      interestTags: profile.interestTags || existing?.interestTags || [],
      skillTags: profile.skillTags || existing?.skillTags || [],
      timeAvailability: profile.timeAvailability || existing?.timeAvailability || [],
      expectations: profile.expectations || existing?.expectations || [],
      mbtiType: profile.mbtiType || existing?.mbtiType,
      personalityTags: profile.personalityTags || existing?.personalityTags || [],
    };
    this.interestProfiles.set(studentId, newProfile);
    return newProfile;
  }

  // ==================== Assessments ====================
  getAssessments(): Assessment[] {
    return Array.from(this.assessments.values());
  }

  getAssessmentById(id: string): Assessment | undefined {
    return this.assessments.get(id);
  }

  createAssessment(assessment: Omit<Assessment, 'id' | 'createdAt'>): Assessment {
    const newAssessment: Assessment = {
      id: this.assessmentIdCounter++,
      createdAt: new Date(),
      ...assessment,
    };
    this.assessments.set(newAssessment.id, newAssessment);
    return newAssessment;
  }

  // ==================== Assessment Results ====================
  getAssessmentResults(studentId: string): AssessmentResult[] {
    return Array.from(this.assessmentResults.values()).filter(r => r.studentId === studentId);
  }

  createAssessmentResult(result: Omit<AssessmentResult, 'id' | 'completedAt'>): AssessmentResult {
    const newResult: AssessmentResult = {
      id: this.assessmentResultIdCounter++,
      completedAt: new Date(),
      ...result,
    };
    this.assessmentResults.set(newResult.id, newResult);
    return newResult;
  }

  // ==================== Club Reviews ====================
  getClubReviews(clubId: number): ClubReview[] {
    return Array.from(this.clubReviews.values()).filter(r => r.clubId === clubId);
  }

  createClubReview(review: Omit<ClubReview, 'id' | 'createdAt'>): ClubReview {
    const newReview: ClubReview = {
      id: this.reviewIdCounter++,
      createdAt: new Date(),
      ...review,
    };
    this.clubReviews.set(newReview.id, newReview);
    return newReview;
  }

  // ==================== Notifications ====================
  getNotifications(userId: string, unreadOnly: boolean = false): Notification[] {
    const all = Array.from(this.notifications.values()).filter(n => n.userId === userId);
    if (unreadOnly) {
      return all.filter(n => !n.isRead);
    }
    return all;
  }

  createNotification(notification: Omit<Notification, 'id' | 'createdAt'>): Notification {
    const newNotification: Notification = {
      id: this.notificationIdCounter++,
      createdAt: new Date(),
      ...notification,
    };
    this.notifications.set(newNotification.id, newNotification);
    return newNotification;
  }

  markNotificationAsRead(id: string): boolean {
    const notification = this.notifications.get(id);
    if (notification) {
      notification.isRead = true;
      return true;
    }
    return false;
  }

  // ==================== Activities ====================
  getActivities(): Activity[] {
    return Array.from(this.activities.values());
  }

  getActivitiesByClub(clubId: number): Activity[] {
    return this.getActivities().filter(a => a.clubId === clubId);
  }

  createActivity(activity: Omit<Activity, 'id' | 'createdAt' | 'updatedAt'>): Activity {
    const newActivity: Activity = {
      id: this.activityIdCounter++,
      createdAt: new Date(),
      updatedAt: new Date(),
      ...activity,
    };
    this.activities.set(newActivity.id, newActivity);
    return newActivity;
  }

  // ==================== Analytics ====================
  getDashboardStats() {
    const clubs = this.getClubs().filter(c => c.status === 'active');
    const registrations = this.getRegistrations();
    const recruitments = this.getActiveRecruitments();

    return {
      totalStudents: this.users.size,
      totalClubs: clubs.length,
      activeRecruitments: recruitments.length,
      todayApplications: registrations.filter(
        r => new Date(r.appliedAt).toDateString() === new Date().toDateString()
      ).length,
      weekApplications: registrations.filter(
        r => Date.now() - new Date(r.appliedAt).getTime() < 7 * 24 * 60 * 60 * 1000
      ).length,
      monthApplications: registrations.filter(
        r => Date.now() - new Date(r.appliedAt).getTime() < 30 * 24 * 60 * 60 * 1000
      ).length,
      averageMatchScore: Math.round(
        registrations.reduce((sum, r) => sum + r.matchScore, 0) / (registrations.length || 1)
      ),
      topCategories: this.getTopCategories(clubs),
    };
  }

  private getTopCategories(clubs: Club[]) {
    const categoryCounts: Record<string, number> = {};
    clubs.forEach(c => {
      categoryCounts[c.category] = (categoryCounts[c.category] || 0) + 1;
    });

    return Object.entries(categoryCounts)
      .sort((a, b) => b[1] - a[1])
      .map(([category, count]) => ({ category: category as any, count }));
  }

  // ==================== Seed Data ====================
  private async initializeSeedData() {
    // Only seed if empty
    if (this.clubs.size > 0) return;

    console.log('Initializing seed data...');

    // Import seed data
    const { clubs, quickAssessment, deepAssessment } = await import('../database/seed.js');

    // Add assessments
    const assessmentMap: Record<string, any> = {};
    [quickAssessment, deepAssessment].forEach(assessment => {
      const newAssessment = this.createAssessment({
        title: assessment.title,
        description: assessment.description,
        type: assessment.type,
        duration: assessment.duration,
        questions: assessment.questions,
      });
      assessmentMap[assessment.id] = newAssessment;
    });

    // Add clubs
    clubs.forEach(club => {
      this.createClub({
        ...club,
        currentMembers: club.currentMembers,
        ratingAvg: club.ratingAvg,
        ratingCount: club.ratingCount,
        viewCount: club.viewCount,
      });
    });

    // Add sample users
    this.createUser({
      studentId: '2024001',
      name: '张明',
      email: 'zhangming@example.com',
      phone: '13800000001',
      gender: 'male',
      major: '计算机科学',
      grade: 1,
      role: 'student',
    });

    this.createUser({
      studentId: '2024002',
      name: '李芳',
      email: 'lifang@example.com',
      phone: '13800000002',
      gender: 'female',
      major: '文学',
      grade: 1,
      role: 'student',
    });

    // Add sample interest profiles
    this.createOrUpdateInterestProfile('2024001', {
      interestTags: ['编程', '人工智能', '算法'],
      skillTags: ['编程', 'Python', 'JavaScript'],
      timeAvailability: [{ day: 'monday', timeRanges: ['18:00-21:00'] }],
      expectations: ['技能提升', '项目经验'],
    });

    this.createOrUpdateInterestProfile('2024002', {
      interestTags: ['阅读', '写作', '诗歌'],
      skillTags: ['写作'],
      timeAvailability: [{ day: 'tuesday', timeRanges: ['19:00-21:00'] }],
      expectations: ['文学素养', '交流分享'],
    });

    console.log('Seed data initialized successfully!');
  }
}

// Singleton instance
let dbInstance: MemoryDatabase | null = null;

export function getMemoryDatabase(): MemoryDatabase {
  if (!dbInstance) {
    dbInstance = new MemoryDatabase();
  }
  return dbInstance;
}

export default getMemoryDatabase;
