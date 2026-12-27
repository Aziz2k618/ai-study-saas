          route: 'course-workspace',
          courseId: newCourse.id,
        },
        ...prev.notifications,
      ],
    }));
    return newCourse;
  };

  const deleteCourse = (courseId: string) => {
    setState((prev) => {
      const remaining = prev.courses.filter((c) => c.id !== courseId);
      const remainingQuizzes = prev.quizzes.filter((q) => q.courseId !== courseId);
      const deletingActiveQuiz = prev.quizzes.some(
        (q) => q.id === prev.activeQuizId && q.courseId === courseId,
      );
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
        notifications: prev.notifications.filter((n) => n.courseId !== courseId),
        conversations: prev.conversations.filter((c) => c.courseId !== courseId),
        route:
          prev.route === 'course-workspace'
            ? 'courses'
            : deletingActiveQuiz
              ? 'quizzes'
              : prev.route,
      };
    });
  };