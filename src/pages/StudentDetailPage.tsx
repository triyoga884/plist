import { ArrowLeft, ChevronLeft, ChevronRight, Home, School } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ThemeToggle } from '../components/common/ThemeToggle';
import { CharacterStage } from '../components/detail/CharacterStage';
import { DetailedStatsModal } from '../components/detail/DetailedStatsModal';
import { DetailTabs, type DetailTabKey } from '../components/detail/DetailTabs';
import { senseiProfile } from '../data/profile';
import { getStudentBySlug, students } from '../data/students';

interface LocationState {
  fromSearch?: string;
}

export function StudentDetailPage() {
  const { slug = '' } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const state = (location.state as LocationState | null) ?? null;

  const [activeTab, setActiveTab] = useState<DetailTabKey>('basic');
  const [statsModalOpen, setStatsModalOpen] = useState(false);
  const [cleanView, setCleanView] = useState(false);

  const student = getStudentBySlug(slug);
  const currentIndex = students.findIndex((s) => s.slug === slug);
  const prevStudent = currentIndex > 0 ? students[currentIndex - 1] : null;
  const nextStudent =
    currentIndex >= 0 && currentIndex < students.length - 1
      ? students[currentIndex + 1]
      : null;

  const backUrl = state?.fromSearch ? `/${state.fromSearch}` : '/';

  useEffect(() => {
    setActiveTab('basic');
    setStatsModalOpen(false);
    setCleanView(false);
  }, [slug]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (statsModalOpen) return;
      if (e.key === 'Escape') {
        navigate(backUrl);
      } else if (e.key === 'ArrowLeft' && prevStudent) {
        navigate(`/student/${prevStudent.slug}`, { state });
      } else if (e.key === 'ArrowRight' && nextStudent) {
        navigate(`/student/${nextStudent.slug}`, { state });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [backUrl, navigate, nextStudent, prevStudent, state, statsModalOpen]);

  if (!student) {
    return (
      <div className="schale-grid-bg flex min-h-screen flex-col items-center justify-center p-6 text-center">
        <h1 className="text-2xl font-black text-[var(--text-primary)]">
          Student Not Found
        </h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          No student entry exists for slug <code className="font-mono">{slug}</code>.
        </p>
        <Link
          to="/"
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[var(--brand-cyan)] px-4 py-2 text-xs font-bold text-white hover:opacity-90"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Roster
        </Link>
      </div>
    );
  }

  return (
    <div className="ba-stage-backdrop relative min-h-screen overflow-x-hidden">
      {/* Subtle Ambient Vignette Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/25"
      />

      {/* Floating In-Game Top Bar */}
      <header className="relative z-20 mx-auto max-w-[1380px] px-3 pt-3 sm:px-6">
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-default)] bg-[var(--surface-card)]/95 px-3 py-2 shadow-md backdrop-blur-md sm:px-4">
          <div className="flex items-center gap-3">
            <Link
              to={backUrl}
              aria-label="Back to Student Roster"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--surface-navy)] text-white shadow-sm transition-colors hover:bg-[var(--brand-cyan)]"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </Link>
            <div className="flex items-center gap-2">
              <span className="text-lg font-extrabold tracking-tight text-[var(--text-primary)]">
                Student
              </span>
              <span className="hidden items-center gap-1 rounded bg-[var(--surface-subtle)] px-2 py-0.5 text-xs font-bold text-[var(--text-primary)] sm:inline-flex">
                <School className="h-3.5 w-3.5 text-[var(--brand-cyan)]" aria-hidden="true" />
                {student.school} · {student.club}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 rounded-lg bg-[var(--surface-canvas)] px-3 py-1 text-xs font-bold text-[var(--text-secondary)] md:flex">
              <span>{senseiProfile.senseiName}</span>
              <span className="text-[var(--border-strong)]">|</span>
              <span className="font-mono text-[var(--text-primary)]">
                Lv.{senseiProfile.level}
              </span>
              <span className="rounded bg-[var(--surface-subtle)] px-1.5 py-0.5 text-[10px] font-extrabold text-[var(--brand-cyan)]">
                {senseiProfile.server}
              </span>
            </div>

            <ThemeToggle compact />

            <Link
              to="/"
              aria-label="Roster Home"
              title="Back to Roster Home"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-default)] bg-[var(--surface-canvas)] text-[var(--text-primary)] transition-colors hover:border-[var(--brand-cyan)] hover:text-[var(--brand-cyan)]"
            >
              <Home className="h-4.5 w-4.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      {/* Screen-Edge Prev / Next Student Chevrons */}
      {prevStudent && (
        <button
          type="button"
          onClick={() => navigate(`/student/${prevStudent.slug}`, { state })}
          aria-label={`Previous student: ${prevStudent.name}`}
          className="fixed top-1/2 left-2 z-20 hidden h-12 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg bg-black/25 text-white backdrop-blur-xs transition-colors hover:bg-black/45 lg:flex"
        >
          <ChevronLeft className="h-7 w-7" aria-hidden="true" />
        </button>
      )}
      {nextStudent && (
        <button
          type="button"
          onClick={() => navigate(`/student/${nextStudent.slug}`, { state })}
          aria-label={`Next student: ${nextStudent.name}`}
          className="fixed top-1/2 right-2 z-20 hidden h-12 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg bg-black/25 text-white backdrop-blur-xs transition-colors hover:bg-black/45 lg:flex"
        >
          <ChevronRight className="h-7 w-7" aria-hidden="true" />
        </button>
      )}

      {/* Main 2-Column In-Game Stage */}
      <main className="relative z-10 mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-6 px-3 py-5 sm:px-6 lg:grid-cols-12 lg:py-6">
        <div className="lg:col-span-5">
          <CharacterStage
            student={student}
            cleanView={cleanView}
            onToggleCleanView={() => setCleanView((prev) => !prev)}
            onSelectTab={setActiveTab}
            onOpenDetailedStats={() => setStatsModalOpen(true)}
          />
        </div>

        <div className="lg:col-span-7">
          <DetailTabs
            student={student}
            activeTab={activeTab}
            onSelectTab={setActiveTab}
            onOpenDetailedStats={() => setStatsModalOpen(true)}
          />
        </div>
      </main>

      {/* Detailed Stats Modal */}
      <DetailedStatsModal
        student={student}
        open={statsModalOpen}
        onClose={() => setStatsModalOpen(false)}
      />
    </div>
  );
}
