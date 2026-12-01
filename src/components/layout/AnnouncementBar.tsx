import { useState } from 'react';
import { X } from 'lucide-react';
import { BRAND_IDENTITY } from '../../data/brandContent';

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="relative bg-[#292722] text-[#EFE9DF]">
      <div className="ac-container flex items-center justify-center py-2 px-10 text-center">
        <p className="text-[0.67rem] sm:text-[0.71rem] tracking-[0.2em] uppercase font-normal">
          {BRAND_IDENTITY.announcement}
        </p>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss announcement"
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-1 text-[#A99885] hover:text-[#F8F6F1] cursor-pointer"
        >
          <X className="h-3.5 w-3.5" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
