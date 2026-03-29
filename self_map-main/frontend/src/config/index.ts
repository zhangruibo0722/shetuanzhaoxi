/**
 * Frontend Configuration
 */

export const config = {
  // API Configuration
  api: {
    baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
    timeout: 30000, // 30 seconds
  },

  // App Configuration
  app: {
    name: '社团招新智能匹配平台',
    version: '1.0.0',
    defaultPageSize: 12,
    maxPageSize: 100,
  },

  // Storage Keys
  storage: {
    appType: 'appType',
    studentId: 'studentId',
    theme: 'theme',
    language: 'language',
  },

  // Category Configuration
  categories: {
    culture: { label: '文化类', color: 'purple', icon: '🎨' },
    sports: { label: '体育类', color: 'green', icon: '⚽' },
    technology: { label: '科技类', color: 'blue', icon: '💻' },
    academic: { label: '学术类', color: 'yellow', icon: '📚' },
    art: { label: '艺术类', color: 'pink', icon: '🎭' },
    volunteer: { label: '公益类', color: 'red', icon: '❤️' },
    social: { label: '社交类', color: 'orange', icon: '👥' },
    entrepreneurship: { label: '创业类', color: 'indigo', icon: '🚀' },
  },

  // Registration Status
  registrationStatus: {
    pending: { label: '待审核', color: 'yellow' },
    reviewing: { label: '审核中', color: 'blue' },
    interviewing: { label: '面试中', color: 'purple' },
    accepted: { label: '已通过', color: 'green' },
    rejected: { label: '未通过', color: 'red' },
    withdrawn: { label: '已取消', color: 'gray' },
  },

  // Match Score Ranges
  matchScore: {
    high: { min: 80, label: '高度匹配', color: 'green' },
    medium: { min: 60, label: '中度匹配', color: 'yellow' },
    low: { min: 40, label: '一般匹配', color: 'orange' },
    poor: { min: 0, label: '匹配度较低', color: 'gray' },
  },

  // Pagination
  pagination: {
    pageSizeOptions: [10, 20, 50, 100],
    defaultPageSize: 10,
  },

  // Routes
  routes: {
    home: '/',
    clubs: '/clubs',
    clubDetail: '/clubs/:id',
    recommendations: '/recommendations',
    assessments: '/assessments',
    myClubs: '/my-clubs',
  },
} as const;

export type Config = typeof config;
