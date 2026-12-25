export type AppRoute =
  | 'dashboard'
  | 'courses'
  | 'create-course'
  | 'course-workspace'
  | 'ai-tutor'
  | 'quizzes'
  | 'active-quiz'
  | 'progress'
  | 'settings'
  | 'login'
  | 'registration';

export type CourseAccent = 'cobalt' | 'teal' | 'navy' | 'violet' | 'light';

export interface UserProfile {
  fullName: string;
  initials: string;
  email: string;
  major: string;
  yearLabel: string;
  term: string;
  avatarColor: string;
}

export interface StudyPreferences {
  weeklyGoalHours: number;
  defaultQuizLength: number;
  strictCitationMode: boolean;
}

export interface NotificationSettings {
  quizDueReminders: boolean;
  pdfProcessingAlerts: boolean;
  weeklyMasteryDigest: boolean;
}

export interface MaterialExcerpt {
  page: number;
  heading: string;
  keywords: string[];
  text: string;
}

export interface CourseMaterial {
  id: string;
  courseId: string;
  fileName: string;
  shortLabel: string;
  sizeLabel: string;
  sizeMb: number;
  uploadedAt: string;
  totalPages: number;
  currentPage: number;
  lastStudiedLabel: string;
  status: 'indexing' | 'indexed' | 'failed';
  indexProgress: number;
  ringColor: 'cobalt' | 'teal' | 'violet';
  excerpts: MaterialExcerpt[];
}

export interface Course {
  id: string;
  code: string;
  title: string;
  subject: string;
  description: string;
  accent: CourseAccent;
  mastery: number;
  hoursStudied: number;
  completedModules: number;
  totalModules: number;
  nextMilestone: string;
}

export interface ChatCitation {
  materialId: string;
  label: string;
  page: number;
  color: 'cobalt' | 'teal' | 'violet';
  excerpt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  title?: string;
  bullets?: Array<{ label: string; detail: string }>;
  citations?: ChatCitation[];
  unsupported?: boolean;
  checkedSummary?: string;
  timestamp: string;
}

export interface ConversationThread {
  id: string;
  courseId: string;
  courseCode: string;
  courseColor: 'primary' | 'teal' | 'violet' | 'cobalt';
  title: string;
  dateLabel: string;
  materialFilter: string;
  messages: ChatMessage[];
}

export interface QuizQuestion {
  id: string;
  topic: string;
  source: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Quiz {
  id: string;
  courseId: string;
  courseCode: string;
  courseTitle: string;
  title: string;
  sourceLabel: string;
  status: 'upcoming' | 'completed';
  dueLabel?: string;
  completedDate?: string;
  durationMinutes: number;
  questions: QuizQuestion[];
  userAnswers: Array<number | null>;
  scorePercent?: number;
  correctCount?: number;
  reviewNote?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  timeLabel: string;
  read: boolean;
  route: AppRoute;
  courseId?: string;
  quizId?: string;
}
