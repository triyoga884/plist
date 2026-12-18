import type { Student } from '../../types/student';
import { BasicInfoTab } from './BasicInfoTab';
import { EquipmentTab } from './EquipmentTab';
import { ProfileTab } from './ProfileTab';
import { SkillsTab } from './SkillsTab';

export type DetailTabKey = 'basic' | 'skills' | 'equipment' | 'profile';

const TABS: Array<{ key: DetailTabKey; label: string }> = [
  { key: 'basic', label: 'Basic Info' },
  { key: 'skills', label: 'Skills' },
  { key: 'equipment', label: 'Equipment' },
  { key: 'profile', label: 'Profile & Lore' },
];

interface DetailTabsProps {
  student: Student;
  activeTab: DetailTabKey;
  onSelectTab: (tab: DetailTabKey) => void;
  onOpenDetailedStats: () => void;
}

export function DetailTabs({
  student,
  activeTab,
  onSelectTab,
  onOpenDetailedStats,
}: DetailTabsProps) {
  return (
    <div
      className="flex flex-col overflow-hidden rounded-xl border border-[var(--border-default)] bg-[var(--surface-card)]/96 backdrop-blur-sm"
      style={{ boxShadow: 'var(--ingame-panel-shadow)' }}
    >
      {/* Attached In-Game Top Tab Strip */}
      <div
        role="tablist"
        aria-label="Student detail sections"
        className="grid grid-cols-2 bg-[var(--ingame-tab-inactive-bg)] sm:grid-cols-4"
      >
        {TABS.map((tab) => {
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectTab(tab.key)}
              className={`relative cursor-pointer px-3 py-3 text-center text-xs font-extrabold tracking-wide transition-colors sm:text-sm ${
                active
                  ? 'bg-[var(--ingame-tab-active-bg)] text-[var(--text-primary)]'
                  : 'bg-[var(--ingame-tab-inactive-bg)] text-white/90 hover:bg-[#354C6E] hover:text-white'
              }`}
            >
              {tab.label}
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[var(--ba-gold-400)]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Active Panel Content */}
      <div className="bg-[var(--ingame-tab-active-bg)]/45 p-4 sm:p-5">
        {activeTab === 'basic' && (
          <BasicInfoTab
            student={student}
            onOpenDetailedStats={onOpenDetailedStats}
            onSelectTab={onSelectTab}
          />
        )}
        {activeTab === 'skills' && <SkillsTab student={student} />}
        {activeTab === 'equipment' && <EquipmentTab student={student} />}
        {activeTab === 'profile' && <ProfileTab student={student} />}
      </div>
    </div>
  );
}
