import { useState } from 'react';
import { X } from 'lucide-react';
import { BRAND_IDENTITY } from '../../data/brandContent';

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="relative bg-[#292722] text-[#EFE9DF] border-b border-[#A58A60]/20">
      <div className="ac-container flex items-center justify-center py-1.5 px-10 text-center">
        <p className="inline-flex items-center gap-2.5 text-[0.72rem] sm:text-[0.75rem] tracking-[0.04em] font-normal text-[#EFE9DF]/92">
          <span
            className="hidden sm:inline-block h-1 w-1 rotate-45 bg-[#A58A60]"
            aria-hidden="true"
          />
          <span>{BRAND_IDENTITY.announcement}</span>
        </p>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss announcement"
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-1.5 text-[#A99885] hover:text-[#F8F6F1] transition-colors cursor-pointer"
        >
          <X className="h-3.5 w-3.5" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
