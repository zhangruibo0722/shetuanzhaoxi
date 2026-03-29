/**
 * API Routes for Club Recruitment Platform
 */

import { clubsService } from '../modules/clubs/clubs.service';
import { studentsService } from '../modules/students/students.service';
import { registrationsService } from '../modules/registrations/registrations.service';
import { recruitmentsService } from '../modules/recruitments/recruitments.service';
import { matchingService } from '../modules/matching/matching.service';
import { analyticsService } from '../modules/analytics/analytics.service';
import { Router, Request, Response } from 'express';

// Import memory database instead of SQLite for development
const db = (await import('../database/memory-db')).default();

const router = Router();

// ==================== Health Check ====================
router.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ==================== Clubs ====================

/**
 * GET /api/clubs - Get all clubs with optional filters
 * Query params: category, searchKeyword, minRating, maxMembers, page, pageSize
 */
router.get('/clubs', async (req: Request, res: Response) => {
  try {
    const { page, pageSize, ...filters } = req.query;

    if (page && pageSize) {
      const result = await clubsService.getPaginatedClubs(
        parseInt(page as string),
        parseInt(pageSize as string),
        filters
      );
      res.json({ success: true, data: result });
    } else {
      const clubs = await clubsService.getClubs(filters);
      res.json({ success: true, data: clubs });
    }
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/clubs/:id - Get club by ID
 */
router.get('/clubs/:id', async (req: Request, res: Response) => {
  try {
    const club = await clubsService.getClubById(parseInt(req.params.id));
    if (!club) {
      return res.status(404).json({ success: false, error: 'Club not found' });
    }
    res.json({ success: true, data: club });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/clubs/:id/reviews - Get club reviews
 */
router.get('/clubs/:id/reviews', async (req: Request, res: Response) => {
  try {
    const reviews = await clubsService.getClubReviews(parseInt(req.params.id));
    res.json({ success: true, data: reviews });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * POST /api/clubs/:id/reviews - Add club review
 */
router.post('/clubs/:id/reviews', async (req: Request, res: Response) => {
  try {
    const review = await clubsService.addClubReview({
      clubId: parseInt(req.params.id),
      ...req.body,
    });
    res.json({ success: true, data: review });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/clubs/popular - Get popular clubs
 */
router.get('/clubs/popular', async (req: Request, res: Response) => {
  try {
    const limit = parseInt(req.query.limit as string) || 10;
    const clubs = await clubsService.getPopularClubs(limit);
    res.json({ success: true, data: clubs });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/clubs/category/:category - Get clubs by category
 */
router.get('/clubs/category/:category', async (req: Request, res: Response) => {
  try {
    const clubs = await clubsService.getClubsByCategory(req.params.category as any);
    res.json({ success: true, data: clubs });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/clubs/search/:keyword - Search clubs
 */
router.get('/clubs/search/:keyword', async (req: Request, res: Response) => {
  try {
    const clubs = await clubsService.searchClubs(req.params.keyword);
    res.json({ success: true, data: clubs });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ==================== Students ====================

/**
 * POST /api/students - Create a new student
 */
router.post('/students', async (req: Request, res: Response) => {
  try {
    const student = await studentsService.createStudent(req.body);
    res.json({ success: true, data: student });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/students/:studentId - Get student by ID
 */
router.get('/students/:studentId', async (req: Request, res: Response) => {
  try {
    const student = await studentsService.getStudentByStudentId(req.params.studentId);
    if (!student) {
      return res.status(404).json({ success: false, error: 'Student not found' });
    }
    res.json({ success: true, data: student });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * PUT /api/students/:studentId - Update student
 */
router.put('/students/:studentId', async (req: Request, res: Response) => {
  try {
    const student = await studentsService.updateStudent(req.params.studentId, req.body);
    if (!student) {
      return res.status(404).json({ success: false, error: 'Student not found' });
    }
    res.json({ success: true, data: student });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/students/:studentId/profile - Get interest profile
 */
router.get('/students/:studentId/profile', async (req: Request, res: Response) => {
  try {
    const profile = await studentsService.getInterestProfile(req.params.studentId);
    res.json({ success: true, data: profile });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * PUT /api/students/:studentId/profile - Update interest profile
 */
router.put('/students/:studentId/profile', async (req: Request, res: Response) => {
  try {
    const profile = await studentsService.updateInterestProfile(req.params.studentId, req.body);
    res.json({ success: true, data: profile });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/students/:studentId/clubs - Get student's clubs
 */
router.get('/students/:studentId/clubs', async (req: Request, res: Response) => {
  try {
    const clubs = await studentsService.getStudentClubs(req.params.studentId);
    res.json({ success: true, data: clubs });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/students/:studentId/stats - Get student statistics
 */
router.get('/students/:studentId/stats', async (req: Request, res: Response) => {
  try {
    const stats = await studentsService.getStudentStats(req.params.studentId);
    res.json({ success: true, data: stats });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/students/:studentId/notifications - Get student notifications
 */
router.get('/students/:studentId/notifications', async (req: Request, res: Response) => {
  try {
    const unreadOnly = req.query.unreadOnly === 'true';
    const notifications = await studentsService.getNotifications(req.params.studentId, unreadOnly);
    res.json({ success: true, data: notifications });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * PUT /api/students/:studentId/notifications/:notificationId/read - Mark notification as read
 */
router.put('/students/:studentId/notifications/:notificationId/read', async (req: Request, res: Response) => {
  try {
    const result = await studentsService.markNotificationRead(req.params.notificationId, req.params.studentId);
    res.json({ success: true, data: { read: result } });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ==================== Assessments ====================

/**
 * GET /api/assessments - Get all assessments
 */
router.get('/assessments', async (req: Request, res: Response) => {
  try {
    const assessments = await studentsService.getAssessments();
    res.json({ success: true, data: assessments });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/assessments/:id - Get assessment by ID
 */
router.get('/assessments/:id', async (req: Request, res: Response) => {
  try {
    const assessment = await studentsService.getAssessmentById(req.params.id);
    if (!assessment) {
      return res.status(404).json({ success: false, error: 'Assessment not found' });
    }
    res.json({ success: true, data: assessment });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * POST /api/assessments/:id/submit - Submit assessment result
 */
router.post('/assessments/:id/submit', async (req: Request, res: Response) => {
  try {
    const { studentId, answers } = req.body;
    const result = await studentsService.submitAssessmentResult(
      studentId,
      req.params.id,
      answers
    );
    res.json({ success: true, data: result });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/students/:studentId/assessment-results - Get student's assessment results
 */
router.get('/students/:studentId/assessment-results', async (req: Request, res: Response) => {
  try {
    const results = await studentsService.getAssessmentResults(req.params.studentId);
    res.json({ success: true, data: results });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ==================== Matching & Recommendations ====================

/**
 * GET /api/recommendations/:studentId - Get club recommendations for a student
 */
router.get('/recommendations/:studentId', async (req: Request, res: Response) => {
  try {
    const limit = parseInt(req.query.limit as string) || 10;
    const recommendations = await matchingService.getRecommendations(req.params.studentId, limit);
    res.json({ success: true, data: recommendations });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * POST /api/recommendations/assessment - Get recommendations based on assessment
 */
router.post('/recommendations/assessment', async (req: Request, res: Response) => {
  try {
    const { studentId, assessmentResult, limit } = req.body;
    const recommendations = await matchingService.getRecommendationsByAssessment(
      studentId,
      assessmentResult,
      limit || 10
    );
    res.json({ success: true, data: recommendations });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ==================== Registrations ====================

/**
 * POST /api/registrations - Create a new registration
 */
router.post('/registrations', async (req: Request, res: Response) => {
  try {
    const { studentId, clubId, recruitmentId, additionalInfo } = req.body;
    const registration = await registrationsService.createRegistration(
      studentId,
      parseInt(clubId),
      recruitmentId,
      additionalInfo
    );
    res.json({ success: true, data: registration });
  } catch (error: any) {
    if (error.message === 'Already registered for this club') {
      return res.status(400).json({ success: false, error: error.message });
    }
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/registrations/:id - Get registration by ID
 */
router.get('/registrations/:id', async (req: Request, res: Response) => {
  try {
    const registration = await registrationsService.getRegistrationById(parseInt(req.params.id));
    if (!registration) {
      return res.status(404).json({ success: false, error: 'Registration not found' });
    }
    res.json({ success: true, data: registration });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/students/:studentId/registrations - Get student's registrations
 */
router.get('/students/:studentId/registrations', async (req: Request, res: Response) => {
  try {
    const { status } = req.query;
    const registrations = await registrationsService.getStudentRegistrations(
      req.params.studentId,
      status as any
    );
    res.json({ success: true, data: registrations });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/clubs/:clubId/registrations - Get club registrations (admin view)
 */
router.get('/clubs/:clubId/registrations', async (req: Request, res: Response) => {
  try {
    const { page, pageSize, status, major, grade, minMatchScore } = req.query;

    if (page && pageSize) {
      const result = await registrationsService.getPaginatedClubRegistrations(
        parseInt(req.params.clubId),
        parseInt(page as string),
        parseInt(pageSize as string),
        { status: status as any, major: major as string, grade: grade ? parseInt(grade as string) : undefined, minMatchScore: minMatchScore ? parseFloat(minMatchScore as string) : undefined }
      );
      res.json({ success: true, data: result });
    } else {
      const registrations = await registrationsService.getClubRegistrations(
        parseInt(req.params.clubId),
        { status: status as any, major: major as string, grade: grade ? parseInt(grade as string) : undefined, minMatchScore: minMatchScore ? parseFloat(minMatchScore as string) : undefined }
      );
      res.json({ success: true, data: registrations });
    }
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * PUT /api/registrations/:id/status - Update registration status
 */
router.put('/registrations/:id/status', async (req: Request, res: Response) => {
  try {
    const { status, interviewScore, interviewNotes } = req.body;
    const registration = await registrationsService.updateRegistrationStatus(
      parseInt(req.params.id),
      status,
      interviewScore,
      interviewNotes
    );
    res.json({ success: true, data: registration });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * PUT /api/registrations/:id/withdraw - Withdraw registration
 */
router.put('/registrations/:id/withdraw', async (req: Request, res: Response) => {
  try {
    const { studentId } = req.body;
    const result = await registrationsService.withdrawRegistration(
      parseInt(req.params.id),
      studentId
    );
    res.json({ success: true, data: { withdrawn: result } });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * POST /api/registrations/batch-update - Batch update registration status
 */
router.post('/registrations/batch-update', async (req: Request, res: Response) => {
  try {
    const { ids, status } = req.body;
    const count = await registrationsService.batchUpdateStatus(ids, status);
    res.json({ success: true, data: { updated: count } });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/clubs/:clubId/registrations/stats - Get club registration statistics
 */
router.get('/clubs/:clubId/registrations/stats', async (req: Request, res: Response) => {
  try {
    const stats = await registrationsService.getClubRegistrationStats(parseInt(req.params.clubId));
    res.json({ success: true, data: stats });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ==================== Recruitments ====================

/**
 * GET /api/recruitments - Get all recruitments
 */
router.get('/recruitments', async (req: Request, res: Response) => {
  try {
    const { clubId, page, pageSize } = req.query;

    if (page && pageSize) {
      const result = await recruitmentsService.getPaginatedRecruitments(
        parseInt(page as string),
        parseInt(pageSize as string),
        clubId ? parseInt(clubId as string) : undefined
      );
      res.json({ success: true, data: result });
    } else {
      const recruitments = await recruitmentsService.getRecruitments(
        clubId ? parseInt(clubId as string) : undefined
      );
      res.json({ success: true, data: recruitments });
    }
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/recruitments/active - Get active recruitments
 */
router.get('/recruitments/active', async (req: Request, res: Response) => {
  try {
    const recruitments = await recruitmentsService.getActiveRecruitments();
    res.json({ success: true, data: recruitments });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/recruitments/:id - Get recruitment by ID
 */
router.get('/recruitments/:id', async (req: Request, res: Response) => {
  try {
    const recruitment = await recruitmentsService.getRecruitmentById(parseInt(req.params.id));
    if (!recruitment) {
      return res.status(404).json({ success: false, error: 'Recruitment not found' });
    }
    res.json({ success: true, data: recruitment });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * POST /api/recruitments - Create a new recruitment
 */
router.post('/recruitments', async (req: Request, res: Response) => {
  try {
    const recruitment = await recruitmentsService.createRecruitment(req.body);
    res.json({ success: true, data: recruitment });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * PUT /api/recruitments/:id - Update a recruitment
 */
router.put('/recruitments/:id', async (req: Request, res: Response) => {
  try {
    const recruitment = await recruitmentsService.updateRecruitment(
      parseInt(req.params.id),
      req.body
    );
    if (!recruitment) {
      return res.status(404).json({ success: false, error: 'Recruitment not found' });
    }
    res.json({ success: true, data: recruitment });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * DELETE /api/recruitments/:id - Delete a recruitment
 */
router.delete('/recruitments/:id', async (req: Request, res: Response) => {
  try {
    const result = await recruitmentsService.deleteRecruitment(parseInt(req.params.id));
    res.json({ success: true, data: { deleted: result } });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/recruitments/:id/registrations - Get registrations for a recruitment
 */
router.get('/recruitments/:id/registrations', async (req: Request, res: Response) => {
  try {
    const registrations = await recruitmentsService.getRecruitmentRegistrations(
      parseInt(req.params.id)
    );
    res.json({ success: true, data: registrations });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ==================== Analytics ====================

/**
 * GET /api/analytics/dashboard - Get dashboard statistics
 */
router.get('/analytics/dashboard', async (req: Request, res: Response) => {
  try {
    const stats = await analyticsService.getDashboardStats();
    res.json({ success: true, data: stats });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/analytics/clubs/:clubId - Get club analytics
 */
router.get('/analytics/clubs/:clubId', async (req: Request, res: Response) => {
  try {
    const analytics = await analyticsService.getClubAnalytics(parseInt(req.params.clubId));
    res.json({ success: true, data: analytics });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/analytics/school - Get school-wide analytics
 */
router.get('/analytics/school', async (req: Request, res: Response) => {
  try {
    const analytics = await analyticsService.getSchoolAnalytics();
    res.json({ success: true, data: analytics });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/analytics/trend - Get application trend
 */
router.get('/analytics/trend', async (req: Request, res: Response) => {
  try {
    const days = parseInt(req.query.days as string) || 30;
    const trend = await analyticsService.getApplicationTrend(days);
    res.json({ success: true, data: trend });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/analytics/status-distribution - Get registration status distribution
 */
router.get('/analytics/status-distribution', async (req: Request, res: Response) => {
  try {
    const clubId = req.query.clubId ? parseInt(req.query.clubId as string) : undefined;
    const distribution = await analyticsService.getStatusDistribution(clubId);
    res.json({ success: true, data: distribution });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/analytics/match-score-distribution - Get match score distribution
 */
router.get('/analytics/match-score-distribution', async (req: Request, res: Response) => {
  try {
    const clubId = req.query.clubId ? parseInt(req.query.clubId as string) : undefined;
    const distribution = await analyticsService.getMatchScoreDistribution(clubId);
    res.json({ success: true, data: distribution });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/analytics/club-performance - Get club performance comparison
 */
router.get('/analytics/club-performance', async (req: Request, res: Response) => {
  try {
    const limit = parseInt(req.query.limit as string) || 10;
    const performance = await analyticsService.getClubPerformanceComparison(limit);
    res.json({ success: true, data: performance });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ==================== Seed Database ====================

/**
 * POST /api/seed - Seed database with sample data
 */
router.post('/seed', async (req: Request, res: Response) => {
  try {
    const { seedDatabase } = await import('../database/seed');
    seedDatabase();
    res.json({ success: true, message: 'Database seeded successfully' });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
