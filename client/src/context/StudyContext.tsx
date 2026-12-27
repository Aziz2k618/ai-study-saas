import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_CONVERSATIONS,
  INITIAL_COURSES,
  INITIAL_MATERIALS,
  INITIAL_NOTIFICATIONS,
  INITIAL_NOTIF_SETTINGS,
  INITIAL_PREFERENCES,
  INITIAL_QUIZZES,
  INITIAL_USER,
} from '../data/seedData';
import type {
  AppRoute,
  ChatCitation,
  ConversationThread,
  Course,
  CourseAccent,
  CourseMaterial,
  NotificationItem,
  NotificationSettings,
  Quiz,
  StudyPreferences,
  UserProfile,
} from '../types/study';
import {
  extractTextFromFile,
  generateGroundedTutorReply,
  generateQuizFromCourse,
} from '../utils/tutorEngine';

const STORAGE_KEY = 'ai_study_workspace_v1';

interface PersistedState {
  isAuthenticated: boolean;
  route: AppRoute;
  selectedCourseId: string;
  activeConversationId: string;
  activeQuizId: string;
  quizInitialMode: 'take' | 'results';
  user: UserProfile;
  preferences: StudyPreferences;
  notificationSettings: NotificationSettings;
  courses: Course[];
  materials: CourseMaterial[];
  conversations: ConversationThread[];
  quizzes: Quiz[];
  notifications: NotificationItem[];
}

function getDefaultState(): PersistedState {
  return {
    isAuthenticated: true,
    route: 'dashboard',
    selectedCourseId: 'cs301',
    activeConversationId: 'conv-cs301-dp',
    activeQuizId: 'quiz-cs301-dp',
    quizInitialMode: 'take',
    user: INITIAL_USER,
    preferences: INITIAL_PREFERENCES,
    notificationSettings: INITIAL_NOTIF_SETTINGS,
    courses: INITIAL_COURSES,
    materials: INITIAL_MATERIALS,
    conversations: INITIAL_CONVERSATIONS,
    quizzes: INITIAL_QUIZZES,
    notifications: INITIAL_NOTIFICATIONS,
  };
}

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const defaults = getDefaultState();
    return {
      ...defaults,
      ...parsed,
      user: { ...defaults.user, ...(parsed.user || {}) },
      preferences: { ...defaults.preferences, ...(parsed.preferences || {}) },
      notificationSettings: {
        ...defaults.notificationSettings,
        ...(parsed.notificationSettings || {}),
      },
      courses: Array.isArray(parsed.courses) ? parsed.courses : defaults.courses,
      materials: Array.isArray(parsed.materials) ? parsed.materials : defaults.materials,
      conversations: Array.isArray(parsed.conversations)
        ? parsed.conversations
        : defaults.conversations,
      quizzes: Array.isArray(parsed.quizzes) ? parsed.quizzes : defaults.quizzes,
      notifications: Array.isArray(parsed.notifications)
        ? parsed.notifications
        : defaults.notifications,
    };
  } catch {
    return getDefaultState();
  }
}

export interface PdfReaderState {
  materialId: string;
  page: number;
}

interface StudyContextValue {
  state: PersistedState;
  isTutorLoading: boolean;
  quickCreateCourseOpen: boolean;
  setQuickCreateCourseOpen: (open: boolean) => void;
  pdfReader: PdfReaderState | null;
  openPdfReader: (materialId: string, page?: number) => void;
  closePdfReader: () => void;
  activeCitation: ChatCitation | null;
  setActiveCitation: (citation: ChatCitation | null) => void;
  navigate: (route: AppRoute) => void;
  openCourse: (courseId: string) => void;
  openTutor: (courseId?: string, initialPrompt?: string) => void;
  startQuiz: (quizId: string) => void;
  reviewQuiz: (quizId: string) => void;
  login: (email: string) => void;
  register: (fullName: string, email: string) => void;
  logout: () => void;
  createCourse: (input: {
    code: string;
    title: string;
    subject: string;
    description: string;
    accent: CourseAccent;
  }) => Course;
  deleteCourse: (courseId: string) => void;
  uploadPdfs: (courseId: string, files: File[]) => Promise<void>;
  deleteMaterial: (materialId: string) => void;
  advancePdfPage: (materialId: string, nextPage: number) => void;
  selectConversation: (conversationId: string) => void;
  startNewConversation: (courseId?: string) => void;
  setConversationMaterialFilter: (filter: string) => void;
  sendTutorMessage: (prompt: string, courseIdOverride?: string) => void;
  generateQuiz: (courseId: string, sourceMaterialId: string, count: number) => Quiz;
  saveQuizDraftAnswer: (quizId: string, questionIdx: number, answerIdx: number) => void;
  submitQuizAttempt: (quizId: string, finalAnswers: Array<number | null>) => Quiz | null;
  resetQuizForRetry: (quizId: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
  updatePreferences: (prefs: Partial<StudyPreferences>) => void;
  updateNotificationSettings: (settings: Partial<NotificationSettings>) => void;
  resetDemoWorkspace: () => void;
}

const StudyContext = createContext<StudyContextValue | null>(null);

function computeInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'MC';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export const StudyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(() => loadState());
  const [isTutorLoading, setIsTutorLoading] = useState(false);
  const [quickCreateCourseOpen, setQuickCreateCourseOpen] = useState(false);
  const [pdfReader, setPdfReader] = useState<PdfReaderState | null>(null);
  const [activeCitation, setActiveCitation] = useState<ChatCitation | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors cleanly
    }
  }, [state]);

  const navigate = (route: AppRoute) => {
    setState((prev) => ({ ...prev, route }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCourse = (courseId: string) => {
    setState((prev) => ({
      ...prev,
      selectedCourseId: courseId,
      route: 'course-workspace',
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectConversation = (conversationId: string) => {
    setState((prev) => {
      const conv = prev.conversations.find((c) => c.id === conversationId);
      return {
        ...prev,
        activeConversationId: conversationId,
        selectedCourseId: conv ? conv.courseId : prev.selectedCourseId,
      };
    });
  };

  const startNewConversation = (courseId?: string) => {
    setState((prev) => {
      const targetCourseId =
        courseId || prev.selectedCourseId || prev.courses[0]?.id || 'cs301';
      const course = prev.courses.find((c) => c.id === targetCourseId) || prev.courses[0];
      if (!course) return prev;
      const newId = `conv-${targetCourseId}-${Date.now()}`;
      const newThread: ConversationThread = {
        id: newId,
        courseId: course.id,
        courseCode: course.code,
        courseColor:
          course.accent === 'teal'
            ? 'teal'
            : course.accent === 'violet'
              ? 'violet'
              : course.accent === 'cobalt'
                ? 'cobalt'
                : 'primary',
        title: `New ${course.code} session`,
        dateLabel: 'Just now',
        materialFilter: 'all',
        messages: [],
      };
      return {
        ...prev,
        selectedCourseId: course.id,
        activeConversationId: newId,
        conversations: [newThread, ...prev.conversations],
      };
    });
  };

  const setConversationMaterialFilter = (filter: string) => {
    setState((prev) => ({
      ...prev,
      conversations: prev.conversations.map((c) =>
        c.id === prev.activeConversationId ? { ...c, materialFilter: filter } : c,
      ),
    }));
  };

  const sendTutorMessage = (prompt: string, courseIdOverride?: string) => {
    const trimmed = prompt.trim();
    if (!trimmed) return;

    const targetCourseId = courseIdOverride || state.selectedCourseId;
    const targetCourse =
      state.courses.find((c) => c.id === targetCourseId) || state.courses[0];
    if (!targetCourse) return;

    let targetConvId = state.activeConversationId;
    const currentConv = state.conversations.find((c) => c.id === targetConvId);
    const needNewThread =
      !currentConv || (courseIdOverride && currentConv.courseId !== courseIdOverride);

    const timeNow = new Date().toLocaleTimeString([], {
      hour: 'numeric',
      minute: '2-digit',
    });

    const userMsg = {
      id: `msg-u-${Date.now()}`,
      role: 'user' as const,
      text: trimmed,
      timestamp: timeNow,
    };

    if (needNewThread) {
      targetConvId = `conv-${targetCourse.id}-${Date.now()}`;
      const newThread: ConversationThread = {
        id: targetConvId,
        courseId: targetCourse.id,
        courseCode: targetCourse.code,
        courseColor:
          targetCourse.accent === 'teal'
            ? 'teal'
            : targetCourse.accent === 'violet'
              ? 'violet'
              : 'primary',
        title: trimmed.length > 38 ? `${trimmed.slice(0, 38)}…` : trimmed,
        dateLabel: 'Just now',
        materialFilter: 'all',
        messages: [userMsg],
      };
      setState((prev) => ({
        ...prev,
        selectedCourseId: targetCourse.id,
        activeConversationId: targetConvId,
        conversations: [newThread, ...prev.conversations],
      }));
    } else {
      setState((prev) => ({
        ...prev,
        conversations: prev.conversations.map((c) =>
          c.id === targetConvId
            ? {
                ...c,
                title:
                  c.messages.length === 0
                    ? trimmed.length > 38
                      ? `${trimmed.slice(0, 38)}…`
                      : trimmed
                    : c.title,
                dateLabel: 'Just now',
                messages: [...c.messages, userMsg],
              }
            : c,
        ),
      }));
    }

    const filterForReply = needNewThread ? 'all' : currentConv?.materialFilter || 'all';
    setIsTutorLoading(true);

    window.setTimeout(() => {
      const replyBody = generateGroundedTutorReply(
        trimmed,
        targetCourse,
        state.materials,
        filterForReply,
        state.preferences.strictCitationMode,
      );

      const assistantMsg = {
        id: `msg-a-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString([], {
          hour: 'numeric',
          minute: '2-digit',
        }),
        ...replyBody,
      };

      setState((prev) => ({
        ...prev,
        conversations: prev.conversations.map((c) =>
          c.id === targetConvId ? { ...c, messages: [...c.messages, assistantMsg] } : c,
        ),
      }));
      setIsTutorLoading(false);
    }, 650);
  };

  const openTutor = (courseId?: string, initialPrompt?: string) => {
    const cid = courseId || state.selectedCourseId;
    const existing = state.conversations.find((c) => c.courseId === cid);
    setState((prev) => ({
      ...prev,
      selectedCourseId: cid,
      activeConversationId: existing ? existing.id : prev.activeConversationId,
      route: 'ai-tutor',
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (initialPrompt && initialPrompt.trim()) {
      window.setTimeout(() => {
        sendTutorMessage(initialPrompt, cid);
      }, 60);
    }
  };

  const startQuiz = (quizId: string) => {
    setState((prev) => ({
      ...prev,
      activeQuizId: quizId,
      quizInitialMode: 'take',
      route: 'active-quiz',
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const reviewQuiz = (quizId: string) => {
    setState((prev) => ({
      ...prev,
      activeQuizId: quizId,
      quizInitialMode: 'results',
      route: 'active-quiz',
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const login = (email: string) => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      route: 'dashboard',
      user: {
        ...prev.user,
        email: email.trim() || prev.user.email,
      },
    }));
  };

  const register = (fullName: string, email: string) => {
    const cleanName = fullName.trim() || 'Maya Chen';
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      route: 'dashboard',
      user: {
        ...prev.user,
        fullName: cleanName,
        initials: computeInitials(cleanName),
        email: email.trim() || prev.user.email,
      },
    }));
  };

  const logout = () => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: false,
      route: 'login',
    }));
  };

  const createCourse = (input: {
    code: string;
    title: string;
    subject: string;
    description: string;
    accent: CourseAccent;
  }): Course => {
    const slug = `${input.code}-${Date.now()}`.toLowerCase().replace(/[^a-z0-9-]+/g, '-');
    const newCourse: Course = {
      id: slug,
      code: input.code.trim().toUpperCase(),
      title: input.title.trim(),
      subject: input.subject.trim() || 'Computer Science',
      description:
        input.description.trim() ||
        'Upload your lecture PDFs to activate grounded AI Tutor explanations and adaptive quizzes.',
      accent: input.accent,
      mastery: 0,
      hoursStudied: 0,
      completedModules: 0,
      totalModules: 4,
      nextMilestone: 'Upload first lecture PDF to generate study checkpoints',
    };

    const newThread: ConversationThread = {
      id: `conv-${newCourse.id}`,
      courseId: newCourse.id,
      courseCode: newCourse.code,
      courseColor:
        newCourse.accent === 'teal'
          ? 'teal'
          : newCourse.accent === 'violet'
            ? 'violet'
            : 'primary',
      title: `${newCourse.code} Study Assistant`,
      dateLabel: 'Just now',
      materialFilter: 'all',
      messages: [],
    };

    setState((prev) => ({
      ...prev,
      courses: [newCourse, ...prev.courses],
      selectedCourseId: newCourse.id,
      conversations: [newThread, ...prev.conversations],
      notifications: [
        {
          id: `n-${Date.now()}`,
          title: `Created ${newCourse.code}: ${newCourse.title}`,
          detail: 'Course workspace is ready — upload PDFs to begin indexing.',
          timeLabel: 'Just now',
          read: false,
          route: 'course-workspace',
          courseId: newCourse.id,
        },
        ...prev.notifications,
      ],
    }));
    return newCourse;
  };

  const deleteCourse = (courseId: string) => {
    const removedMaterialIds = state.materials
      .filter((material) => material.courseId === courseId)
      .map((material) => material.id);
    setPdfReader((prev) =>
      prev && removedMaterialIds.includes(prev.materialId) ? null : prev,
    );
    setActiveCitation((prev) =>
      prev && removedMaterialIds.includes(prev.materialId) ? null : prev,
    );

    setState((prev) => {
      const remaining = prev.courses.filter((c) => c.id !== courseId);
      const removedQuizIds = prev.quizzes
        .filter((q) => q.courseId === courseId)
        .map((q) => q.id);
      const remainingQuizzes = prev.quizzes.filter((q) => q.courseId !== courseId);
      const deletingActiveQuiz = removedQuizIds.includes(prev.activeQuizId);
      const nextSelected =
        prev.selectedCourseId === courseId
          ? remaining[0]?.id || ''
          : prev.selectedCourseId;
      return {
        ...prev,
        courses: remaining,
        selectedCourseId: nextSelected,
        materials: prev.materials.filter((m) => m.courseId !== courseId),
        quizzes: remainingQuizzes,
        activeQuizId: deletingActiveQuiz ? remainingQuizzes[0]?.id || '' : prev.activeQuizId,
        conversations: prev.conversations.filter((c) => c.courseId !== courseId),
        notifications: prev.notifications.filter(
          (n) => n.courseId !== courseId && (!n.quizId || !removedQuizIds.includes(n.quizId)),
        ),
        route:
          prev.route === 'course-workspace'
            ? 'courses'
            : deletingActiveQuiz
              ? 'quizzes'
              : prev.route,
      };
    });
  };

  const uploadPdfs = async (courseId: string, files: File[]) => {
    const course = state.courses.find((c) => c.id === courseId);
    if (!course || files.length === 0) return;

    for (const file of files) {
      const matId = `mat-${courseId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const sizeMb = Math.max(0.1, Number((file.size / (1024 * 1024)).toFixed(1)));
      const cleanShort = file.name
        .replace(/\.[^/.]+$/, '')
        .replace(/[_-]+/g, ' ')
        .slice(0, 22);

      const initialMat: CourseMaterial = {
        id: matId,
        courseId,
        fileName: file.name,
        shortLabel: cleanShort || 'Lecture PDF',
        sizeLabel: `${sizeMb} MB`,
        sizeMb,
        uploadedAt: 'Just now',
        totalPages: 24,
        currentPage: 1,
        lastStudiedLabel: 'Just now',
        status: 'indexing',
        indexProgress: 18,
        ringColor:
          course.accent === 'teal'
            ? 'teal'
            : course.accent === 'violet'
              ? 'violet'
              : 'cobalt',
        excerpts: [],
      };

      setState((prev) => ({
        ...prev,
        materials: [initialMat, ...prev.materials],
      }));

      const extracted = await extractTextFromFile(file, course);

      window.setTimeout(() => {
        setState((prev) => ({
          ...prev,
          materials: prev.materials.map((m) =>
            m.id === matId ? { ...m, indexProgress: 68 } : m,
          ),
        }));
      }, 350);

      window.setTimeout(() => {
        setState((prev) => ({
          ...prev,
          materials: prev.materials.map((m) =>
            m.id === matId
              ? {
                  ...m,
                  status: 'indexed',
                  indexProgress: 100,
                  totalPages: extracted.totalPages,
                  excerpts: extracted.excerpts,
                }
              : m,
          ),
          notifications: [
            {
              id: `n-pdf-${Date.now()}`,
              title: `${file.name} indexed`,
              detail: `${course.code} · ${extracted.totalPages} pages ready for AI Tutor & Quizzes`,
              timeLabel: 'Just now',
              read: false,
              route: 'course-workspace',
              courseId,
            },
            ...prev.notifications,
          ],
        }));
      }, 950);
    }
  };

  const deleteMaterial = (materialId: string) => {
    setPdfReader((prev) => (prev?.materialId === materialId ? null : prev));
    setActiveCitation((prev) =>
      prev?.materialId === materialId ? null : prev,
    );
    setState((prev) => ({
      ...prev,
      materials: prev.materials.filter((m) => m.id !== materialId),
    }));
  };

  const advancePdfPage = (materialId: string, nextPage: number) => {
    setState((prev) => ({
      ...prev,
      materials: prev.materials.map((m) => {
        if (m.id !== materialId) return m;
        const clamped = Math.max(1, Math.min(m.totalPages, nextPage));
        return {
          ...m,
          currentPage: clamped,
          lastStudiedLabel: 'Just now',
        };
      }),
    }));
    setPdfReader((prev) =>
      prev && prev.materialId === materialId ? { ...prev, page: nextPage } : prev,
    );
  };

  const openPdfReader = (materialId: string, page?: number) => {
    const mat = state.materials.find((m) => m.id === materialId);
    if (!mat) return;
    setPdfReader({
      materialId,
      page: page || mat.currentPage || 1,
    });
  };

  const closePdfReader = () => setPdfReader(null);

  const generateQuiz = (
    courseId: string,
    sourceMaterialId: string,
    count: number,
  ): Quiz => {
    const course = state.courses.find((c) => c.id === courseId) || state.courses[0];
    const generated = generateQuizFromCourse(
      course,
      state.materials,
      sourceMaterialId,
      count,
    );
    setState((prev) => ({
      ...prev,
      quizzes: [generated, ...prev.quizzes],
      notifications: [
        {
          id: `n-quiz-${Date.now()}`,
          title: `New ${course.code} quiz generated`,
          detail: `${generated.title} · ${generated.questions.length} grounded questions`,
          timeLabel: 'Just now',
          read: false,
          route: 'active-quiz',
          quizId: generated.id,
        },
        ...prev.notifications,
      ],
    }));
    return generated;
  };

  const saveQuizDraftAnswer = (
    quizId: string,
    questionIdx: number,
    answerIdx: number,
  ) => {
    setState((prev) => ({
      ...prev,
      quizzes: prev.quizzes.map((q) => {
        if (q.id !== quizId) return q;
        const nextAnswers = [...q.userAnswers];
        nextAnswers[questionIdx] = answerIdx;
        return { ...q, userAnswers: nextAnswers };
      }),
    }));
  };

  const submitQuizAttempt = (
    quizId: string,
    finalAnswers: Array<number | null>,
  ): Quiz | null => {
    let updatedQuiz: Quiz | null = null;
    setState((prev) => {
      const target = prev.quizzes.find((q) => q.id === quizId);
      if (!target) return prev;
      const correctCount = target.questions.reduce(
        (acc, q, idx) => (finalAnswers[idx] === q.correctIndex ? acc + 1 : acc),
        0,
      );
      const scorePercent = Math.round(
        (correctCount / Math.max(1, target.questions.length)) * 100,
      );
      const missed = target.questions.length - correctCount;
      updatedQuiz = {
        ...target,
        status: 'completed',
        completedDate: 'Today',
        userAnswers: finalAnswers,
        correctCount,
        scorePercent,
        reviewNote:
          missed === 0
            ? '100% grounded citations'
            : `${correctCount}/${target.questions.length} correct`,
      };

      // Update course mastery smoothly
      const nextCourses = prev.courses.map((c) => {
        if (c.id !== target.courseId) return c;
        const blendedMastery = Math.min(
          99,
          Math.round(c.mastery * 0.65 + scorePercent * 0.35),
        );
        return {
          ...c,
          mastery: blendedMastery,
          hoursStudied: Number((c.hoursStudied + 0.4).toFixed(1)),
        };
      });

      return {
        ...prev,
        courses: nextCourses,
        quizzes: prev.quizzes.map((q) => (q.id === quizId ? updatedQuiz! : q)),
      };
    });
    return updatedQuiz;
  };

  const resetQuizForRetry = (quizId: string) => {
    setState((prev) => ({
      ...prev,
      activeQuizId: quizId,
      quizInitialMode: 'take',
      route: 'active-quiz',
      quizzes: prev.quizzes.map((q) =>
        q.id === quizId
          ? {
              ...q,
              userAnswers: q.questions.map(() => null),
            }
          : q,
      ),
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const markNotificationRead = (id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n,
      ),
    }));
  };

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  };

  const updateProfile = (profile: Partial<UserProfile>) => {
    setState((prev) => {
      const nextName =
        profile.fullName !== undefined ? profile.fullName : prev.user.fullName;
      return {
        ...prev,
        user: {
          ...prev.user,
          ...profile,
          initials: computeInitials(nextName),
        },
      };
    });
  };

  const updatePreferences = (prefs: Partial<StudyPreferences>) => {
    setState((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, ...prefs },
    }));
  };

  const updateNotificationSettings = (settings: Partial<NotificationSettings>) => {
    setState((prev) => ({
      ...prev,
      notificationSettings: { ...prev.notificationSettings, ...settings },
    }));
  };

  const resetDemoWorkspace = () => {
    const fresh = getDefaultState();
    setState(fresh);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
  };

  const value = useMemo<StudyContextValue>(
    () => ({
      state,
      isTutorLoading,
      quickCreateCourseOpen,
      setQuickCreateCourseOpen,
      pdfReader,
      openPdfReader,
      closePdfReader,
      activeCitation,
      setActiveCitation,
      navigate,
      openCourse,
      openTutor,
      startQuiz,
      reviewQuiz,
      login,
      register,
      logout,
      createCourse,
      deleteCourse,
      uploadPdfs,
      deleteMaterial,
      advancePdfPage,
      selectConversation,
      startNewConversation,
      setConversationMaterialFilter,
      sendTutorMessage,
      generateQuiz,
      saveQuizDraftAnswer,
      submitQuizAttempt,
      resetQuizForRetry,
      markNotificationRead,
      markAllNotificationsRead,
      updateProfile,
      updatePreferences,
      updateNotificationSettings,
      resetDemoWorkspace,
    }),
    [state, isTutorLoading, quickCreateCourseOpen, pdfReader, activeCitation],
  );

  return <StudyContext.Provider value={value}>{children}</StudyContext.Provider>;
};

export function useStudy(): StudyContextValue {
  const ctx = useContext(StudyContext);
  if (!ctx) throw new Error('useStudy must be used within StudyProvider');
  return ctx;
}
