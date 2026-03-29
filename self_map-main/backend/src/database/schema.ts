/**
 * Database Schema Definitions for Club Recruitment Platform
 * Uses SQLite for simplicity in development, MySQL for production
 */

export const schemaSQL = `
-- Users Table
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id VARCHAR(50) UNIQUE NOT NULL,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  phone VARCHAR(20),
  gender VARCHAR(10) CHECK(gender IN ('male', 'female', 'other')),
  major VARCHAR(100),
  grade INTEGER CHECK(grade BETWEEN 1 AND 5),
  role VARCHAR(20) DEFAULT 'student' CHECK(role IN ('student', 'club_admin', 'school_admin')),
  avatar TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Interest Profiles Table
CREATE TABLE IF NOT EXISTS interest_profiles (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id VARCHAR(50) UNIQUE NOT NULL,
  interest_tags TEXT, -- JSON array
  skill_tags TEXT, -- JSON array
  time_availability TEXT, -- JSON array
  expectations TEXT, -- JSON array
  mbti_type VARCHAR(4),
  personality_tags TEXT, -- JSON array
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES users(student_id) ON DELETE CASCADE
);

-- Assessments Table
CREATE TABLE IF NOT EXISTS assessments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  type VARCHAR(20) CHECK(type IN ('quick', 'deep')),
  duration INTEGER NOT NULL,
  questions TEXT NOT NULL, -- JSON array
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Assessment Results Table
CREATE TABLE IF NOT EXISTS assessment_results (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id VARCHAR(50) NOT NULL,
  assessment_id INTEGER NOT NULL,
  answers TEXT NOT NULL, -- JSON object
  scores TEXT NOT NULL, -- JSON object
  recommended_interests TEXT, -- JSON array
  completed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES users(student_id) ON DELETE CASCADE,
  FOREIGN KEY (assessment_id) REFERENCES assessments(id) ON DELETE CASCADE
);

-- Clubs Table
CREATE TABLE IF NOT EXISTS clubs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name VARCHAR(100) NOT NULL,
  category VARCHAR(20) NOT NULL CHECK(category IN ('culture', 'sports', 'technology', 'academic', 'art', 'volunteer', 'social', 'entrepreneurship')),
  logo_url TEXT,
  banner_url TEXT,
  description TEXT NOT NULL,
  requirements TEXT,
  activity_time TEXT, -- JSON array
  max_members INTEGER,
  current_members INTEGER DEFAULT 0,
  established_year INTEGER,
  advisor VARCHAR(100),
  president VARCHAR(100),
  contact_email VARCHAR(100) NOT NULL,
  contact_phone VARCHAR(20),
  location VARCHAR(200),
  tags TEXT, -- JSON array
  required_skills TEXT, -- JSON array
  can_provide TEXT, -- JSON array
  departments TEXT, -- JSON array
  status VARCHAR(20) DEFAULT 'active' CHECK(status IN ('active', 'suspended', 'dissolved')),
  rating_avg REAL DEFAULT 0,
  rating_count INTEGER DEFAULT 0,
  view_count INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Club Reviews Table
CREATE TABLE IF NOT EXISTS club_reviews (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  club_id INTEGER NOT NULL,
  student_id VARCHAR(50) NOT NULL,
  rating INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5),
  comment TEXT,
  is_anonymous BOOLEAN DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (club_id) REFERENCES clubs(id) ON DELETE CASCADE,
  FOREIGN KEY (student_id) REFERENCES users(student_id) ON DELETE CASCADE,
  UNIQUE(club_id, student_id)
);

-- Recruitments Table
CREATE TABLE IF NOT EXISTS recruitments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  club_id INTEGER NOT NULL,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  poster_url TEXT,
  quota INTEGER,
  application_count INTEGER DEFAULT 0,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  has interview BOOLEAN DEFAULT 0,
  interview_instructions TEXT,
  custom_fields TEXT, -- JSON array
  status VARCHAR(20) DEFAULT 'active' CHECK(status IN ('draft', 'active', 'closed', 'related')),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (club_id) REFERENCES clubs(id) ON DELETE CASCADE
);

-- Registrations Table
CREATE TABLE IF NOT EXISTS registrations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id VARCHAR(50) NOT NULL,
  club_id INTEGER NOT NULL,
  recruitment_id INTEGER NOT NULL,
  match_score REAL DEFAULT 0,
  status VARCHAR(20) DEFAULT 'pending' CHECK(status IN ('pending', 'reviewing', 'interviewing', 'accepted', 'rejected', 'withdrawn')),
  additional_info TEXT,
  custom_answers TEXT, -- JSON object
  interview_score REAL,
  interview_notes TEXT,
  applied_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  reviewed_at DATETIME,
  accepted_at DATETIME,
  FOREIGN KEY (student_id) REFERENCES users(student_id) ON DELETE CASCADE,
  FOREIGN KEY (club_id) REFERENCES clubs(id) ON DELETE CASCADE,
  FOREIGN KEY (recruitment_id) REFERENCES recruitments(id) ON DELETE CASCADE,
  UNIQUE(student_id, recruitment_id)
);

-- Activities Table
CREATE TABLE IF NOT EXISTS activities (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  club_id INTEGER NOT NULL,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  cover_url TEXT,
  start_time DATETIME NOT NULL,
  end_time DATETIME NOT NULL,
  location VARCHAR(200),
  max_participants INTEGER,
  current_participants INTEGER DEFAULT 0,
  tags TEXT, -- JSON array
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (club_id) REFERENCES clubs(id) ON DELETE CASCADE
);

-- Activity Participants Table
CREATE TABLE IF NOT EXISTS activity_participants (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  activity_id INTEGER NOT NULL,
  student_id VARCHAR(50) NOT NULL,
  joined_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (activity_id) REFERENCES activities(id) ON DELETE CASCADE,
  FOREIGN KEY (student_id) REFERENCES users(student_id) ON DELETE CASCADE,
  UNIQUE(activity_id, student_id)
);

-- Notifications Table
CREATE TABLE IF NOT EXISTS notifications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id VARCHAR(50) NOT NULL,
  type VARCHAR(50) NOT NULL,
  title VARCHAR(200) NOT NULL,
  content TEXT,
  related_id VARCHAR(100),
  related_type VARCHAR(20),
  is_read BOOLEAN DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(student_id) ON DELETE CASCADE
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_users_student_id ON users(student_id);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_interest_profiles_student_id ON interest_profiles(student_id);
CREATE INDEX IF NOT EXISTS idx_assessment_results_student_id ON assessment_results(student_id);
CREATE INDEX IF NOT EXISTS idx_assessment_results_assessment_id ON assessment_results(assessment_id);
CREATE INDEX IF NOT EXISTS idx_clubs_category ON clubs(category);
CREATE INDEX IF NOT EXISTS idx_clubs_status ON clubs(status);
CREATE INDEX IF NOT EXISTS idx_club_reviews_club_id ON club_reviews(club_id);
CREATE INDEX IF NOT EXISTS idx_recruitments_club_id ON recruitments(club_id);
CREATE INDEX IF NOT EXISTS idx_recruitments_status ON recruitments(status);
CREATE INDEX IF NOT EXISTS idx_registrations_student_id ON registrations(student_id);
CREATE INDEX IF NOT EXISTS idx_registrations_club_id ON registrations(club_id);
CREATE INDEX IF NOT EXISTS idx_registrations_recruitment_id ON registrations(recruitment_id);
CREATE INDEX IF NOT EXISTS idx_registrations_status ON registrations(status);
CREATE INDEX IF NOT EXISTS idx_activities_club_id ON activities(club_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_is_read ON notifications(is_read);
`;

export const dropTablesSQL = `
DROP TABLE IF EXISTS notifications;
DROP TABLE IF EXISTS activity_participants;
DROP TABLE IF EXISTS activities;
DROP TABLE IF EXISTS registrations;
DROP TABLE IF EXISTS recruitments;
DROP TABLE IF EXISTS club_reviews;
DROP TABLE IF EXISTS clubs;
DROP TABLE IF EXISTS assessment_results;
DROP TABLE IF EXISTS assessments;
DROP TABLE IF EXISTS interest_profiles;
DROP TABLE IF EXISTS users;
`;
