import React, { useState } from 'react';
import { useStudy } from '../context/StudyContext';

const AVATAR_COLORS = ['#BEF264', '#DBEAFE', '#EDE9FE', '#CCFBF1', '#FEF3C7'];

export const SettingsPage: React.FC = () => {
  const { state, updateProfile, updatePreferences, updateNotificationSettings, logout } =
    useStudy();

  const [fullName, setFullName] = useState(state.user.fullName);
  const [email, setEmail] = useState(state.user.email);
  const [major, setMajor] = useState(state.user.major);
  const [term, setTerm] = useState(state.user.term);
  const [avatarColor, setAvatarColor] = useState(state.user.avatarColor);
  const [avatarPickerOpen, setAvatarPickerOpen] = useState(false);

  const [weeklyGoalHours, setWeeklyGoalHours] = useState(
    state.preferences.weeklyGoalHours,
  );
  const [defaultQuizLength, setDefaultQuizLength] = useState(
    state.preferences.defaultQuizLength,
  );
  const [strictCitationMode, setStrictCitationMode] = useState(
    state.preferences.strictCitationMode,
  );

  const [quizDueReminders, setQuizDueReminders] = useState(
    state.notificationSettings.quizDueReminders,
  );
  const [pdfProcessingAlerts, setPdfProcessingAlerts] = useState(
    state.notificationSettings.pdfProcessingAlerts,
  );
  const [weeklyMasteryDigest, setWeeklyMasteryDigest] = useState(
    state.notificationSettings.weeklyMasteryDigest,
  );

  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [pwFeedback, setPwFeedback] = useState<{
    type: 'error' | 'success';
    text: string;
  } | null>(null);

  const [savedBannerVisible, setSavedBannerVisible] = useState(false);

  const handleSaveAll = () => {
    const normalizedEmail = email.trim();
    if (!normalizedEmail.includes('@') || !normalizedEmail.split('@')[1]?.includes('.')) {
      setPwFeedback({ type: 'error', text: 'Please enter a valid email address before saving.' });
      return;
    }
    setPwFeedback(null);
    updateProfile({
      fullName: fullName.trim() || state.user.fullName,
      email: email.trim() || state.user.email,
      major: major.trim() || state.user.major,
      term,
      avatarColor,
    });
    updatePreferences({
      weeklyGoalHours,
      defaultQuizLength,
      strictCitationMode,
    });
    updateNotificationSettings({
      quizDueReminders,
      pdfProcessingAlerts,
      weeklyMasteryDigest,
    });
    setSavedBannerVisible(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdatePassword = () => {
    if (!currentPw || !newPw) {
      setPwFeedback({
        type: 'error',
        text: 'Enter your current password and a new password (min 8 characters).',
      });
      return;
    }
    if (newPw.length < 8) {
      setPwFeedback({
        type: 'error',
        text: 'New password must be at least 8 characters.',
      });
      return;
    }
    if (newPw !== confirmPw) {
      setPwFeedback({ type: 'error', text: 'New passwords do not match.' });
      return;
    }
    setCurrentPw('');
    setNewPw('');
    setConfirmPw('');
    setPwFeedback({
      type: 'success',
      text: 'Password update is simulated in this demo; connect authentication to change it securely.',
    });
  };

  const renderSwitch = (checked: boolean, onToggle: () => void, label: string) => (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onToggle}
      className={`w-11 h-6 rounded-full p-0.5 flex items-center transition-colors duration-state-change ease-state-change shrink-0 ${
        checked
          ? 'bg-light-primary-container justify-end'
          : 'bg-light-surface-container-highest justify-start'
      }`}
    >
      <span
        className={`w-5 h-5 rounded-full shadow-sm ${
          checked ? 'bg-light-on-primary' : 'bg-light-surface-container-lowest'
        }`}
      />
    </button>
  );

  return (
    <main className="flex-1 p-gutter-lg lg:p-page-padding max-w-[1400px] w-full mx-auto flex flex-col gap-section-gap">
      {/* Page Title & Save Changes CTA */}
      <section
        aria-labelledby="settings-heading"
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-lg"
      >
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-mono-sm text-light-primary-container">
            ACCOUNT & PREFERENCES
          </span>
          <h1
            id="settings-heading"
            className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance"
          >
            Settings
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Manage your student profile, security, notifications, and AI study
            preferences.
          </p>
        </div>

        <div className="shrink-0">
          <button
            type="button"
            onClick={handleSaveAll}
            style={{ background: 'linear-gradient(135deg, #312E81 0%, #6D28D9 100%)' }}
            className="inline-flex items-center justify-center gap-gutter-sm px-5 py-2.5 rounded text-light-on-primary font-label text-label-lg shadow-sm hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-opacity duration-state-change ease-state-change"
          >
            <span
              className="material-symbols-outlined text-[18px] text-lime-sharp"
              aria-hidden="true"
            >
              check_circle
            </span>
            <span>Save Changes</span>
          </button>
        </div>
      </section>

      {/* Save Confirmation Banner */}
      {savedBannerVisible && (
        <div
          role="status"
          className="rounded-md bg-success-container text-on-success-container border border-success/25 px-card-padding py-gutter-md flex items-center justify-between gap-gutter-md"
        >
          <div className="flex items-center gap-gutter-sm">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              check_circle
            </span>
            <span className="font-label text-label-md">
              Your profile and study preferences have been saved.
            </span>
          </div>
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setSavedBannerVisible(false)}
            className="w-7 h-7 rounded hover:bg-on-success-container/10 inline-flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>
      )}

      {/* Profile Identity Banner Card */}
      <section
        aria-label="Student profile overview"
        style={{
          background: 'linear-gradient(135deg, #312E81 0%, #4338CA 52%, #6D28D9 100%)',
        }}
        className="rounded-md p-card-padding lg:p-page-padding text-light-on-primary shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-lg"
      >
        <div className="flex items-center gap-gutter-lg">
          <div
            style={{ backgroundColor: avatarColor }}
            className="w-16 h-16 rounded-full text-on-lime-sharp flex items-center justify-center font-display text-headline-lg shadow-sm shrink-0"
          >
            {state.user.initials}
          </div>
          <div className="flex flex-col gap-gutter-xs min-w-0">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-light-on-primary">
                {fullName || state.user.fullName}
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-navy-deep/45 border border-light-on-primary/20 font-mono text-mono-sm text-lime-sharp">
                {term.toUpperCase()}
              </span>
            </div>
            <span className="font-body text-body-md text-light-primary-soft">
              {email || state.user.email}
            </span>
            <span className="font-body text-body-sm text-light-primary-soft">
              {state.user.yearLabel} · {major || state.user.major} ·{' '}
              {state.courses.length} active courses
            </span>
          </div>
        </div>

        <div className="flex flex-col items-start sm:items-end gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setAvatarPickerOpen((prev) => !prev)}
            className="inline-flex items-center gap-gutter-sm px-4 py-2 rounded bg-navy-deep/40 border border-light-on-primary/20 text-light-on-primary font-label text-label-md hover:bg-navy-deep/60 transition-colors duration-state-change ease-state-change"
          >
            <span
              className="material-symbols-outlined text-[18px] text-lime-sharp"
              aria-hidden="true"
            >
              photo_camera
            </span>
            <span>Change Avatar</span>
          </button>

          {avatarPickerOpen && (
            <div className="flex items-center gap-2 bg-navy-deep/75 px-3 py-1.5 rounded-full border border-light-on-primary/20">
              {AVATAR_COLORS.map((color) => (
                <button
                  key={color}
                  type="button"
                  aria-label={`Select avatar badge color ${color}`}
                  onClick={() => {
                    setAvatarColor(color);
                    updateProfile({ avatarColor: color });
                    setAvatarPickerOpen(false);
                  }}
                  style={{ backgroundColor: color }}
                  className={`w-6 h-6 rounded-full border-2 ${
                    avatarColor === color
                      ? 'border-white scale-110'
                      : 'border-transparent'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Main 12-Column Settings Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-section-gap items-start">
        {/* Left Column (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-section-gap">
          {/* Profile Information Card */}
          <section
            aria-labelledby="profile-info-heading"
            className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-card-padding shadow-sm flex flex-col gap-gutter-lg"
          >
            <div className="flex items-center justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant">
              <div className="flex flex-col gap-gutter-xs">
                <h2
                  id="profile-info-heading"
                  className="font-headline text-headline-md text-light-on-surface"
                >
                  Profile information
                </h2>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Update your name, university email, and academic details.
                </span>
              </div>
              <span className="w-9 h-9 rounded bg-light-primary-soft text-light-primary flex items-center justify-center shrink-0">
                <span
                  className="material-symbols-outlined text-[20px]"
                  aria-hidden="true"
                >
                  person
                </span>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="settings-name"
                  className="font-label text-label-md text-light-on-surface"
                >
                  Full name
                </label>
                <input
                  id="settings-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface focus:border-light-primary-container focus:outline-none focus:ring-2 focus:ring-light-primary-soft transition-colors"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="settings-email"
                  className="font-label text-label-md text-light-on-surface"
                >
                  Email address
                </label>
                <input
                  id="settings-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface focus:border-light-primary-container focus:outline-none focus:ring-2 focus:ring-light-primary-soft transition-colors"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="settings-major"
                  className="font-label text-label-md text-light-on-surface"
                >
                  Major / Program
                </label>
                <input
                  id="settings-major"
                  type="text"
                  value={major}
                  onChange={(e) => setMajor(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface focus:border-light-primary-container focus:outline-none focus:ring-2 focus:ring-light-primary-soft transition-colors"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="settings-term"
                  className="font-label text-label-md text-light-on-surface"
                >
                  Academic term
                </label>
                <select
                  id="settings-term"
                  value={term}
                  onChange={(e) => setTerm(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface focus:border-light-primary-container focus:outline-none focus:ring-2 focus:ring-light-primary-soft transition-colors"
                >
                  <option value="Fall 2026">Fall 2026</option>
                  <option value="Spring 2027">Spring 2027</option>
                  <option value="Summer 2027">Summer 2027</option>
                </select>
              </div>
            </div>
          </section>

          {/* Account & Password Change */}
          <section
            aria-labelledby="password-heading"
            className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-card-padding shadow-sm flex flex-col gap-gutter-lg"
          >
            <div className="flex items-center justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant">
              <div className="flex flex-col gap-gutter-xs">
                <h2
                  id="password-heading"
                  className="font-headline text-headline-md text-light-on-surface"
                >
                  Account & password
                </h2>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Keep your account secure by updating your password periodically.
                </span>
              </div>
              <span className="w-9 h-9 rounded bg-cobalt-soft text-cobalt flex items-center justify-center shrink-0">
                <span
                  className="material-symbols-outlined text-[20px]"
                  aria-hidden="true"
                >
                  lock
                </span>
              </span>
            </div>

            <div className="flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="current-password"
                  className="font-label text-label-md text-light-on-surface"
                >
                  Current password
                </label>
                <input
                  id="current-password"
                  type="password"
                  value={currentPw}
                  onChange={(e) => setCurrentPw(e.target.value)}
                  placeholder="Enter current password"
                  className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary-container focus:outline-none focus:ring-2 focus:ring-light-primary-soft transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="new-password"
                    className="font-label text-label-md text-light-on-surface"
                  >
                    New password
                  </label>
                  <input
                    id="new-password"
                    type="password"
                    value={newPw}
                    onChange={(e) => setNewPw(e.target.value)}
                    placeholder="Minimum 8 characters"
                    className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary-container focus:outline-none focus:ring-2 focus:ring-light-primary-soft transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="confirm-new-password"
                    className="font-label text-label-md text-light-on-surface"
                  >
                    Confirm new password
                  </label>
                  <input
                    id="confirm-new-password"
                    type="password"
                    value={confirmPw}
                    onChange={(e) => setConfirmPw(e.target.value)}
                    placeholder="Re-enter new password"
                    className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary-container focus:outline-none focus:ring-2 focus:ring-light-primary-soft transition-colors"
                  />
                </div>
              </div>

              {pwFeedback && (
                <div
                  role="status"
                  className={`rounded px-gutter-md py-gutter-sm font-body text-body-sm ${
                    pwFeedback.type === 'error'
                      ? 'bg-light-error-container text-light-on-error-container'
                      : 'bg-success-container text-on-success-container'
                  }`}
                >
                  {pwFeedback.text}
                </div>
              )}

              <div className="pt-gutter-xs flex justify-end">
                <button
                  type="button"
                  onClick={handleUpdatePassword}
                  className="px-4 py-2 rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-md hover:bg-light-surface-container transition-colors"
                >
                  Update Password
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-section-gap">
          {/* Study Preferences Card */}
          <section
            aria-labelledby="study-prefs-heading"
            className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-card-padding shadow-sm flex flex-col gap-gutter-lg"
          >
            <div className="flex items-center justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant">
              <div className="flex flex-col gap-gutter-xs">
                <h2
                  id="study-prefs-heading"
                  className="font-headline text-headline-md text-light-on-surface"
                >
                  Study preferences
                </h2>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Customize your AI Tutor and quiz defaults.
                </span>
              </div>
              <span className="w-9 h-9 rounded bg-violet-soft text-violet-electric flex items-center justify-center shrink-0">
                <span
                  className="material-symbols-outlined text-[20px]"
                  aria-hidden="true"
                >
                  tune
                </span>
              </span>
            </div>

            <div className="flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="weekly-goal-select"
                  className="font-label text-label-md text-light-on-surface"
                >
                  Weekly study goal
                </label>
                <select
                  id="weekly-goal-select"
                  value={weeklyGoalHours}
                  onChange={(e) => setWeeklyGoalHours(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface focus:border-light-primary-container focus:outline-none focus:ring-2 focus:ring-light-primary-soft transition-colors"
                >
                  <option value={12}>12 hours / week</option>
                  <option value={15}>15 hours / week</option>
                  <option value={20}>20 hours / week</option>
                  <option value={25}>25 hours / week</option>
                </select>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="default-quiz-length"
                  className="font-label text-label-md text-light-on-surface"
                >
                  Default quiz length
                </label>
                <select
                  id="default-quiz-length"
                  value={defaultQuizLength}
                  onChange={(e) => setDefaultQuizLength(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface focus:border-light-primary-container focus:outline-none focus:ring-2 focus:ring-light-primary-soft transition-colors"
                >
                  <option value={5}>5 questions</option>
                  <option value={10}>10 questions</option>
                  <option value={15}>15 questions</option>
                  <option value={20}>20 questions</option>
                </select>
              </div>

              <div className="pt-gutter-xs flex items-center justify-between gap-gutter-md">
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-light-on-surface">
                    Strict PDF citation mode
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Always include page numbers in AI Tutor replies
                  </span>
                </div>
                {renderSwitch(
                  strictCitationMode,
                  () => setStrictCitationMode((v) => !v),
                  'Strict PDF citation mode',
                )}
              </div>
            </div>
          </section>

          {/* Notification Preferences Card */}
          <section
            aria-labelledby="notifications-heading"
            className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-card-padding shadow-sm flex flex-col gap-gutter-lg"
          >
            <div className="flex items-center justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant">
              <div className="flex flex-col gap-gutter-xs">
                <h2
                  id="notifications-heading"
                  className="font-headline text-headline-md text-light-on-surface"
                >
                  Notifications
                </h2>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Choose what alerts you receive.
                </span>
              </div>
              <span className="w-9 h-9 rounded bg-teal-soft text-teal-deep flex items-center justify-center shrink-0">
                <span
                  className="material-symbols-outlined text-[20px]"
                  aria-hidden="true"
                >
                  notifications_active
                </span>
              </span>
            </div>

            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-md">
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-light-on-surface">
                    Quiz due-date reminders
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    24 hours before scheduled quizzes
                  </span>
                </div>
                {renderSwitch(
                  quizDueReminders,
                  () => setQuizDueReminders((v) => !v),
                  'Quiz due-date reminders',
                )}
              </div>

              <div className="flex items-center justify-between gap-gutter-md">
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-light-on-surface">
                    PDF processing alerts
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Notify when uploaded slides finish indexing
                  </span>
                </div>
                {renderSwitch(
                  pdfProcessingAlerts,
                  () => setPdfProcessingAlerts((v) => !v),
                  'PDF processing alerts',
                )}
              </div>

              <div className="flex items-center justify-between gap-gutter-md">
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-light-on-surface">
                    Weekly mastery digest
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Sunday summary of study hours & streak
                  </span>
                </div>
                {renderSwitch(
                  weeklyMasteryDigest,
                  () => setWeeklyMasteryDigest((v) => !v),
                  'Weekly mastery digest',
                )}
              </div>
            </div>
          </section>

          {/* Save & Logout Card */}
          <section
            aria-label="Account actions"
            className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-card-padding shadow-sm flex flex-col gap-gutter-md"
          >
            <button
              type="button"
              onClick={handleSaveAll}
              style={{ background: 'linear-gradient(135deg, #312E81 0%, #6D28D9 100%)' }}
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-5 py-3 rounded text-light-on-primary font-label text-label-lg shadow-sm hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-opacity duration-state-change ease-state-change"
            >
              <span
                className="material-symbols-outlined text-[18px] text-lime-sharp"
                aria-hidden="true"
              >
                save
              </span>
              <span>Save Changes</span>
            </button>

            <div className="pt-gutter-md border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
              <div className="flex flex-col">
                <span className="font-label text-label-md text-light-on-surface">
                  Sign out of AI Study
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  End your current session on this browser
                </span>
              </div>
              <button
                type="button"
                onClick={logout}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-error-container text-light-on-error-container font-label text-label-md hover:opacity-90 transition-opacity duration-state-change ease-state-change shrink-0"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  aria-hidden="true"
                >
                  logout
                </span>
                <span>Log Out</span>
              </button>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};
