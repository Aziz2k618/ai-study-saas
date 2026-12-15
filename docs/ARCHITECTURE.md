# Architecture (planned, not yet built)

```mermaid
flowchart LR
  W[React web app] -->|REST| A[Express API]
  A --> S[Services: auth, courses, quizzes]
  S --> DB[(PostgreSQL)]
  S --> F[Private file storage]
  S --> AI[AI adapter]
  AI --> L[LLM API]
```

## Rules
- The browser never holds secrets or talks to the database.
- The backend decides permissions, ownership, scoring and progress.
- All LLM calls go through the AI adapter and record usage.
- Retrieval is filtered by user and course.
- Uploaded text is untrusted input.
- Document pipeline: upload, validate, store, extract, clean, chunk, embed, index.
- Entitlement checks stay separate from feature logic.
- In M1, mock data sits behind a small API module so screens do not change much when the real API arrives.
