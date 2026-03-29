/**
 * Students Module - Service (Memory Database Version)
 */

import { getMemoryDatabase } from '../../database/memory-db';
import type {
  User,
  InterestProfile,
  Assessment,
  AssessmentResult,
  Activity,
  Notification,
} from '../../types';

export class StudentsService {
  private db = getMemoryDatabase();

  /**
   * Get student by student ID
   */
  async getStudentByStudentId(studentId: string): Promise<User | null> {
    return this.db.getUserByStudentId(studentId) || null;
  }

  /**
   * Get student by ID
   */
  async getStudentById(id: string): Promise<User | null> {
    return this.db.getUserById(id) || null;
  }

  /**
   * Create a new student
   */
  async createStudent(student: Partial<User>): Promise<User> {
    return this.db.createUser({
      studentId: student.studentId || '',
      name: student.name || '',
      email: student.email || '',
      phone: student.phone || '',
      gender: student.gender || 'other',
      major: student.major || '',
      grade: student.grade || 1,
      role: 'student',
      avatar: student.avatar,
    });
  }

  /**
   * Update student
   */
  async updateStudent(studentId: string, updates: Partial<User>): Promise<User | null> {
    const existing = await this.getStudentByStudentId(studentId);
    if (!existing) return null;

    return this.db.updateUser(existing.id, updates) || null;
  }

  /**
   * Get or create interest profile
   */
  async getInterestProfile(studentId: string): Promise<InterestProfile | null> {
    return this.db.getInterestProfile(studentId) || null;
  }

  /**
   * Create or update interest profile
   */
  async updateInterestProfile(studentId: string, profile: Partial<InterestProfile>): Promise<InterestProfile> {
    return this.db.createOrUpdateInterestProfile(studentId, profile);
  }

  /**
   * Get all assessments
   */
  async getAssessments(): Promise<Assessment[]> {
    return this.db.getAssessments();
  }

  /**
   * Get assessment by ID
   */
  async getAssessmentById(id: string): Promise<Assessment | null> {
    return this.db.getAssessmentById(id) || null;
  }

  /**
   * Submit assessment result
   */
  async submitAssessmentResult(
    studentId: string,
    assessmentId: string,
    answers: Record<string, string>
  ): Promise<AssessmentResult> {
    const assessment = await this.getAssessmentById(assessmentId);
    if (!assessment) {
      throw new Error('Assessment not found');
    }

    // Calculate scores based on answers
    const scores: Record<string, number> = {};
    const allTags: string[] = [];

    assessment.questions.forEach(question => {
      const answerValue = answers[question.id];
      const selectedOption = question.options.find(o => o.value === answerValue);

      if (selectedOption) {
        // Add points
        if (selectedOption.points) {
          Object.entries(selectedOption.points).forEach(([key, value]) => {
            scores[key] = (scores[key] || 0) + value;
          });
        }

        // Add tags
        if (selectedOption.tags) {
          selectedOption.tags.forEach(tag => {
            if (!allTags.includes(tag)) {
              allTags.push(tag);
            }
          });
        }
      }
    });

    // Normalize scores to 0-100
    const maxScore = Math.max(...Object.values(scores), 1);
    Object.keys(scores).forEach(key => {
      scores[key] = Math.round((scores[key] / maxScore) * 100);
    });

    // Get recommended interests (top 3 scores)
    const recommendedInterests = Object.entries(scores)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([key]) => key);

    return this.db.createAssessmentResult({
      studentId,
      assessmentId,
      answers,
      scores,
      recommendedInterests,
    });
  }

  /**
   * Get assessment results for a student
   */
  async getAssessmentResults(studentId: string): Promise<AssessmentResult[]> {
    return this.db.getAssessmentResults(studentId);
  }

  /**
   * Get student's clubs (registered clubs)
   */
  async getStudentClubs(studentId: string): Promise<Array<{
    club: any;
    registrationStatus: string;
    appliedAt: Date;
    matchScore: number;
  }>> {
    const registrations = this.db.getStudentRegistrations(studentId);
    const clubs = this.db.getClubs();

    return registrations.map(reg => {
      const club = clubs.find(c => c.id === reg.clubId);
      return {
        club: club || null,
        registrationStatus: reg.status,
        appliedAt: reg.appliedAt,
        matchScore: reg.matchScore,
      };
    }).filter(item => item.club !== null) as any;
  }

  /**
   * Get student activities
   */
  async getStudentActivities(studentId: string) {
    // Simplified - return empty for now
    return [];
  }

  /**
   * Get student notifications
   */
  async getNotifications(studentId: string, unreadOnly: boolean = false): Promise<Notification[]> {
    return this.db.getNotifications(studentId, unreadOnly);
  }

  /**
   * Mark notification as read
   */
  async markNotificationRead(notificationId: string, studentId: string): Promise<boolean> {
    return this.db.markNotificationAsRead(notificationId);
  }

  /**
   * Get student statistics
   */
  async getStudentStats(studentId: string): Promise<any> {
    const registrations = this.db.getStudentRegistrations(studentId);
    const assessmentResults = this.db.getAssessmentResults(studentId);

    return {
      total_applications: registrations.length,
      accepted_count: registrations.filter(r => r.status === 'accepted').length,
      completed_assessments: assessmentResults.length,
      joined_clubs: registrations.filter(r => r.status === 'accepted').length,
    };
  }
}

export const studentsService = new StudentsService();
