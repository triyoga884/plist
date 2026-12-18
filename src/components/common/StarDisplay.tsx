import { Star } from 'lucide-react';

interface StarDisplayProps {
  currentStars: number;
  ueStars?: number;
  ueUnlocked?: boolean;
  size?: 'sm' | 'md';
}

export function StarDisplay({
  currentStars,
  ueStars = 0,
  ueUnlocked = false,
  size = 'sm',
}: StarDisplayProps) {
  const iconClass = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';
  const showUe = ueUnlocked && ueStars > 0;

  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`${currentStars} stars`}>
      {Array.from({ length: currentStars }).map((_, idx) => (
        <Star
          key={`star-${idx}`}
          className={`${iconClass} fill-[#F5B82E] text-[#D99B00]`}
        />
      ))}
      {showUe && (
        <span className="ml-1 inline-flex items-center gap-0.5 rounded bg-[#0EA5E9]/15 px-1 py-0.5 text-[10px] font-extrabold text-[#0284C7]">
          UE
          {Array.from({ length: ueStars }).map((_, idx) => (
            <Star
              key={`ue-${idx}`}
              className="h-2.5 w-2.5 fill-[#38BDF8] text-[#0284C7]"
            />
          ))}
        </span>
      )}
    </div>
  );
}
