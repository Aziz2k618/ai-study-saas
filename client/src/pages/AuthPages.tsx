import React, { useState } from 'react';
import { useStudy } from '../context/StudyContext';

const isValidEmail = (email: string): boolean => /^\S+@\S+\.\S+$/.test(email);

export const LoginPage: React.FC = () => {
  const { state, login, navigate } = useStudy();

  const [email, setEmail] = useState(state.user.email || 'maya.chen@university.edu');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'error' | 'success';
    text: string;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setFeedback({
        type: 'error',
        text: 'Please enter both your university email and password.',
      });
      return;
    }
    if (!isValidEmail(email.trim())) {
      setFeedback({
        type: 'error',
        text: 'Please enter a valid email address.',
      });
      return;
    }
    setFeedback({
      type: 'success',
      text: 'Demo sign-in successful. Redirecting to your Student Dashboard...',
    });
    window.setTimeout(() => {
      login(email.trim());
    }, 350);
  };

  const handleForgotPassword = () => {
    setFeedback({
      type: 'success',
      text: `Password reset is a demo interaction; connect an email service to send real instructions.`,
    });
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-gutter-lg lg:p-page-padding bg-light-surface">
      <div className="w-full max-w-6xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Distinctive Gradient Academic Showcase */}
        <section
          aria-label="AI Study platform preview"
          style={{
            background: 'linear-gradient(145deg, #0F172A 0%, #312E81 46%, #6D28D9 100%)',
          }}
          className="lg:col-span-6 p-card-padding lg:p-page-padding text-light-on-primary relative overflow-hidden flex flex-col justify-between gap-section-gap min-h-[340px] lg:min-h-[640px]"
        >
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none opacity-20"
            viewBox="0 0 600 700"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="480" cy="120" r="180" stroke="#C7D2FE" strokeWidth="1.5" />
            <circle
              cx="480"
              cy="120"
              r="120"
              stroke="#BEF264"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <circle cx="110" cy="590" r="160" stroke="#93C5FD" strokeWidth="1.5" />
            <path
              d="M 60 280 L 540 280"
              stroke="#C7D2FE"
              strokeWidth="1"
              strokeDasharray="4 8"
            />
            <path
              d="M 220 40 L 220 660"
              stroke="#C7D2FE"
              strokeWidth="1"
              strokeDasharray="4 8"
            />
          </svg>

          {/* Brand Mark */}
          <div className="relative z-10 flex items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <span className="w-10 h-10 rounded bg-lime-sharp text-on-lime-sharp flex items-center justify-center shadow-sm shrink-0">
                <span
                  className="material-symbols-outlined text-[22px]"
                  aria-hidden="true"
                >
                  school
                </span>
              </span>
              <span className="font-headline text-headline-md text-light-on-primary">
                AI Study
              </span>
            </div>
            <span className="px-3 py-1 rounded-full bg-navy-deep/50 border border-light-on-primary/20 font-mono text-mono-sm text-lime-sharp">
              FALL 2026
            </span>
          </div>

          {/* Center Editorial Headline & Layered Workspace Preview Cards */}
          <div className="relative z-10 flex flex-col gap-gutter-lg my-auto py-gutter-md">
            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-primary text-balance">
                Turn lecture PDFs into active mastery.
              </h2>
              <p className="font-body text-body-md text-light-primary-soft max-w-md text-pretty">
                Ask grounded questions with page-level citations, generate targeted
                quizzes, and track your semester progress in one workspace.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-sm">
              <div className="rounded-md bg-navy-deep/75 border border-light-on-primary/15 p-gutter-lg flex flex-col gap-gutter-sm shadow-sm">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-mono text-mono-sm text-lime-sharp">
                    CS 301 · p. 14
                  </span>
                  <span
                    className="material-symbols-outlined text-[18px] text-lime-sharp"
                    aria-hidden="true"
                  >
                    smart_toy
                  </span>
                </div>
                <p className="font-body text-body-sm text-light-on-primary text-pretty">
                  “Dynamic programming optimizes overlapping subproblems via memoization.”
                </p>
              </div>

              <div className="rounded-md bg-light-surface-container-lowest text-light-on-surface p-gutter-lg flex items-center gap-gutter-md shadow-sm">
                <div className="relative w-12 h-12 shrink-0 flex items-center justify-center">
                  <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">
                    <circle
                      cx="24"
                      cy="24"
                      r="19"
                      fill="none"
                      stroke="#DCE1EE"
                      strokeWidth="4.5"
                    />
                    <circle
                      cx="24"
                      cy="24"
                      r="19"
                      fill="none"
                      stroke="#6D28D9"
                      strokeWidth="4.5"
                      strokeDasharray="102.6 119.4"
                      strokeLinecap="round"
                      transform="rotate(-90 24 24)"
                    />
                  </svg>
                  <span className="absolute font-mono text-mono-sm text-light-primary tabular-nums">
                    86%
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-light-on-surface">
                    Quiz Accuracy
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    14-day streak
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex items-center gap-gutter-sm text-light-primary-soft">
            <span
              className="material-symbols-outlined text-[18px] text-lime-sharp"
              aria-hidden="true"
            >
              verified_user
            </span>
            <span className="font-body text-body-sm">
              Grounded exclusively in your uploaded course materials.
            </span>
          </div>
        </section>

        {/* Right: Clean, Accessible Login Form */}
        <section
          aria-labelledby="login-heading"
          className="lg:col-span-6 p-card-padding sm:p-page-padding lg:p-12 flex flex-col justify-center"
        >
          <div className="w-full max-w-md mx-auto flex flex-col gap-section-gap">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm text-light-primary-container">
                STUDENT PORTAL
              </span>
              <h1
                id="login-heading"
                className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance"
              >
                Welcome back
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Log in to continue studying your courses, PDFs, and quizzes.
              </p>
            </div>

            <form
              className="flex flex-col gap-gutter-lg"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="login-email"
                  className="font-label text-label-md text-light-on-surface"
                >
                  University email
                </label>
                <div className="relative flex items-center">
                  <span
                    className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-3.5 pointer-events-none"
                    aria-hidden="true"
                  >
                    mail
                  </span>
                  <input
                    id="login-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="maya.chen@university.edu"
                    className="w-full pl-10 pr-4 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary-container focus:outline-none focus:ring-2 focus:ring-light-primary-soft transition-colors"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <label
                    htmlFor="login-password"
                    className="font-label text-label-md text-light-on-surface"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="font-label text-label-sm text-light-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative flex items-center">
                  <span
                    className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-3.5 pointer-events-none"
                    aria-hidden="true"
                  >
                    lock
                  </span>
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-10 pr-11 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary-container focus:outline-none focus:ring-2 focus:ring-light-primary-soft transition-colors"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    aria-pressed={showPassword}
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-2.5 w-8 h-8 rounded text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low inline-flex items-center justify-center transition-colors"
                  >
                    <span
                      className="material-symbols-outlined text-[18px]"
                      aria-hidden="true"
                    >
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>

              {feedback && (
                <div
                  role="alert"
                  className={`rounded px-gutter-md py-gutter-sm font-body text-body-sm flex items-center gap-gutter-sm ${
                    feedback.type === 'error'
                      ? 'bg-light-error-container text-light-on-error-container'
                      : 'bg-success-container text-on-success-container'
                  }`}
                >
                  <span
                    className="material-symbols-outlined text-[18px] shrink-0"
                    aria-hidden="true"
                  >
                    {feedback.type === 'error' ? 'error' : 'check_circle'}
                  </span>
                  <span>{feedback.text}</span>
                </div>
              )}

              <button
                type="submit"
                style={{
                  background: 'linear-gradient(135deg, #312E81 0%, #6D28D9 100%)',
                }}
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-5 py-3 rounded text-light-on-primary font-label text-label-lg shadow-sm hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-opacity"
              >
                <span>Log In to AI Study</span>
                <span
                  className="material-symbols-outlined text-[18px] text-lime-sharp"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </button>
            </form>

            <div className="pt-gutter-md border-t border-light-outline-variant flex items-center justify-center gap-gutter-xs flex-wrap">
              <span className="font-body text-body-md text-light-on-surface-variant">
                New to AI Study?
              </span>
              <button
                type="button"
                onClick={() => navigate('registration')}
                className="font-label text-label-lg text-light-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded"
              >
                Create an account
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export const RegistrationPage: React.FC = () => {
  const { register, navigate } = useStudy();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'error' | 'success';
    text: string;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !password.trim()) {
      setFeedback({ type: 'error', text: 'Please complete all required fields.' });
      return;
    }
    if (!isValidEmail(email.trim())) {
      setFeedback({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }
    if (password !== confirmPassword) {
      setFeedback({
        type: 'error',
        text: 'Passwords do not match. Please re-enter them.',
      });
      return;
    }
    setFeedback({
      type: 'success',
      text: 'Demo account created. Preparing your AI Study workspace...',
    });
    window.setTimeout(() => {
      register(fullName.trim(), email.trim());
    }, 350);
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-gutter-lg lg:p-page-padding bg-light-surface">
      <div className="w-full max-w-6xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Showcase */}
        <section
          aria-label="AI Study onboarding highlights"
          style={{
            background: 'linear-gradient(145deg, #312E81 0%, #1D4ED8 48%, #6D28D9 100%)',
          }}
          className="lg:col-span-6 p-card-padding lg:p-page-padding text-light-on-primary relative overflow-hidden flex flex-col justify-between gap-section-gap min-h-[340px] lg:min-h-[680px]"
        >
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none opacity-20"
            viewBox="0 0 600 720"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="340"
              y="60"
              width="210"
              height="210"
              rx="28"
              stroke="#BEF264"
              strokeWidth="1.5"
              transform="rotate(14 445 165)"
            />
            <circle cx="140" cy="560" r="150" stroke="#C7D2FE" strokeWidth="1.5" />
            <circle
              cx="140"
              cy="560"
              r="95"
              stroke="#BEF264"
              strokeWidth="1.5"
              strokeDasharray="5 5"
            />
            <path
              d="M 40 340 L 560 340"
              stroke="#C7D2FE"
              strokeWidth="1"
              strokeDasharray="4 8"
            />
          </svg>

          <div className="relative z-10 flex items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <span className="w-10 h-10 rounded bg-lime-sharp text-on-lime-sharp flex items-center justify-center shadow-sm shrink-0">
                <span
                  className="material-symbols-outlined text-[22px]"
                  aria-hidden="true"
                >
                  school
                </span>
              </span>
              <span className="font-headline text-headline-md text-light-on-primary">
                AI Study
              </span>
            </div>
            <span className="px-3 py-1 rounded-full bg-navy-deep/45 border border-light-on-primary/20 font-label text-label-sm text-lime-sharp">
              Free for Students
            </span>
          </div>

          <div className="relative z-10 flex flex-col gap-gutter-lg my-auto py-gutter-md">
            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-primary text-balance">
                Build your AI-powered study workspace.
              </h2>
              <p className="font-body text-body-md text-light-primary-soft max-w-md text-pretty">
                Organize every semester course, upload lecture slides, and master tough
                exams with cited AI explanations.
              </p>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <div className="rounded-md bg-navy-deep/70 border border-light-on-primary/15 p-gutter-md flex items-center gap-gutter-md">
                <span className="w-9 h-9 rounded bg-lime-sharp text-on-lime-sharp flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-[18px]"
                    aria-hidden="true"
                  >
                    upload_file
                  </span>
                </span>
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-light-on-primary">
                    Upload PDF course materials
                  </span>
                  <span className="font-body text-body-sm text-light-primary-soft">
                    Instant indexing with page-level source tracking
                  </span>
                </div>
              </div>

              <div className="rounded-md bg-navy-deep/70 border border-light-on-primary/15 p-gutter-md flex items-center gap-gutter-md">
                <span className="w-9 h-9 rounded bg-light-on-primary/15 text-lime-sharp flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-[18px]"
                    aria-hidden="true"
                  >
                    quiz
                  </span>
                </span>
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-light-on-primary">
                    Practice with adaptive quizzes
                  </span>
                  <span className="font-body text-body-sm text-light-primary-soft">
                    Targeted questions and mastery analytics per course
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex items-center gap-gutter-sm text-light-primary-soft">
            <span
              className="material-symbols-outlined text-[18px] text-lime-sharp"
              aria-hidden="true"
            >
              auto_awesome
            </span>
            <span className="font-body text-body-sm">
              Set up your first course in under 60 seconds.
            </span>
          </div>
        </section>

        {/* Right: Registration Form */}
        <section
          aria-labelledby="register-heading"
          className="lg:col-span-6 p-card-padding sm:p-page-padding lg:p-12 flex flex-col justify-center"
        >
          <div className="w-full max-w-md mx-auto flex flex-col gap-section-gap">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm text-light-primary-container">
                GET STARTED
              </span>
              <h1
                id="register-heading"
                className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance"
              >
                Create your account
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Join thousands of university students studying smarter with grounded AI.
              </p>
            </div>

            <form
              className="flex flex-col gap-gutter-lg"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="register-name"
                  className="font-label text-label-md text-light-on-surface"
                >
                  Full name
                </label>
                <div className="relative flex items-center">
                  <span
                    className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-3.5 pointer-events-none"
                    aria-hidden="true"
                  >
                    person
                  </span>
                  <input
                    id="register-name"
                    type="text"
                    autoComplete="name"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Maya Chen"
                    className="w-full pl-10 pr-4 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary-container focus:outline-none focus:ring-2 focus:ring-light-primary-soft transition-colors"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="register-email"
                  className="font-label text-label-md text-light-on-surface"
                >
                  University email
                </label>
                <div className="relative flex items-center">
                  <span
                    className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-3.5 pointer-events-none"
                    aria-hidden="true"
                  >
                    mail
                  </span>
                  <input
                    id="register-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="maya.chen@university.edu"
                    className="w-full pl-10 pr-4 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary-container focus:outline-none focus:ring-2 focus:ring-light-primary-soft transition-colors"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="register-password"
                  className="font-label text-label-md text-light-on-surface"
                >
                  Password
                </label>
                <div className="relative flex items-center">
                  <span
                    className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-3.5 pointer-events-none"
                    aria-hidden="true"
                  >
                    lock
                  </span>
                  <input
                    id="register-password"
                    type={showPass ? 'text' : 'password'}
                    autoComplete="new-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a strong password"
                    className="w-full pl-10 pr-11 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary-container focus:outline-none focus:ring-2 focus:ring-light-primary-soft transition-colors"
                  />
                  <button
                    type="button"
                    aria-label={showPass ? 'Hide password' : 'Show password'}
                    aria-pressed={showPass}
                    onClick={() => setShowPass((v) => !v)}
                    className="absolute right-2.5 w-8 h-8 rounded text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low inline-flex items-center justify-center transition-colors"
                  >
                    <span
                      className="material-symbols-outlined text-[18px]"
                      aria-hidden="true"
                    >
                      {showPass ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="register-confirm-password"
                  className="font-label text-label-md text-light-on-surface"
                >
                  Confirm password
                </label>
                <div className="relative flex items-center">
                  <span
                    className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-3.5 pointer-events-none"
                    aria-hidden="true"
                  >
                    verified_user
                  </span>
                  <input
                    id="register-confirm-password"
                    type={showConfirm ? 'text' : 'password'}
                    autoComplete="new-password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter your password"
                    className="w-full pl-10 pr-11 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary-container focus:outline-none focus:ring-2 focus:ring-light-primary-soft transition-colors"
                  />
                  <button
                    type="button"
                    aria-label={
                      showConfirm ? 'Hide confirm password' : 'Show confirm password'
                    }
                    aria-pressed={showConfirm}
                    onClick={() => setShowConfirm((v) => !v)}
                    className="absolute right-2.5 w-8 h-8 rounded text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low inline-flex items-center justify-center transition-colors"
                  >
                    <span
                      className="material-symbols-outlined text-[18px]"
                      aria-hidden="true"
                    >
                      {showConfirm ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>

              {feedback && (
                <div
                  role="alert"
                  className={`rounded px-gutter-md py-gutter-sm font-body text-body-sm flex items-center gap-gutter-sm ${
                    feedback.type === 'error'
                      ? 'bg-light-error-container text-light-on-error-container'
                      : 'bg-success-container text-on-success-container'
                  }`}
                >
                  <span
                    className="material-symbols-outlined text-[18px] shrink-0"
                    aria-hidden="true"
                  >
                    {feedback.type === 'error' ? 'error' : 'check_circle'}
                  </span>
                  <span>{feedback.text}</span>
                </div>
              )}

              <button
                type="submit"
                style={{
                  background: 'linear-gradient(135deg, #312E81 0%, #6D28D9 100%)',
                }}
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-5 py-3 rounded text-light-on-primary font-label text-label-lg shadow-sm hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-opacity"
              >
                <span>Create Account</span>
                <span
                  className="material-symbols-outlined text-[18px] text-lime-sharp"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </button>
            </form>

            <div className="pt-gutter-md border-t border-light-outline-variant flex items-center justify-center gap-gutter-xs flex-wrap">
              <span className="font-body text-body-md text-light-on-surface-variant">
                Already have an account?
              </span>
              <button
                type="button"
                onClick={() => navigate('login')}
                className="font-label text-label-lg text-light-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded"
              >
                Log in
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};
