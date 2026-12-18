import { Quote } from 'lucide-react';
import type { Student } from '../../types/student';

interface ProfileTabProps {
  student: Student;
}

export function ProfileTab({ student }: ProfileTabProps) {
  const { profile } = student;

  const dossierFields = [
    { label: 'Full Name', value: profile.fullName },
    { label: 'School', value: student.school },
    { label: 'Club', value: student.club },
    { label: 'Age', value: profile.age },
    { label: 'Birthday', value: profile.birthday },
    { label: 'Height', value: profile.height },
    { label: 'Hobbies', value: profile.hobbies },
    { label: 'Voice Actor (CV)', value: profile.cv },
    { label: 'Illustrator', value: profile.illustrator },
  ];

  return (
    <div className="space-y-4">
      {/* Quote Box */}
      <blockquote className="relative rounded-xl border border-[var(--brand-cyan)]/40 bg-[var(--surface-card)] p-4">
        <Quote className="mb-1.5 h-4 w-4 text-[var(--brand-cyan)]" aria-hidden="true" />
        <p className="text-sm font-semibold italic text-[var(--text-primary)]">
          &ldquo;{profile.quote}&rdquo;
        </p>
      </blockquote>

      {/* Dossier Grid */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {dossierFields.map((field) => (
          <div
            key={field.label}
            className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border-default)] bg-[var(--surface-card)] px-3.5 py-2"
          >
            <span className="text-xs font-bold text-[var(--text-secondary)]">
              {field.label}
            </span>
            <span className="text-right text-xs font-black text-[var(--text-primary)]">
              {field.value}
            </span>
          </div>
        ))}
      </div>

      {/* Bio */}
      <div className="rounded-xl border border-[var(--border-default)] bg-[var(--surface-card)] p-4">
        <h2 className="mb-1.5 text-xs font-black tracking-wider text-[var(--text-secondary)] uppercase">
          Student Introduction
        </h2>
        <p className="text-xs leading-relaxed font-medium text-[var(--text-secondary)]">
          {profile.bio}
        </p>
      </div>
    </div>
  );
}
