import {useEffect, useRef} from 'react';
import {ADSENSE_CLIENT} from '../config/seo';

interface AdSlotProps {
  slotId: string;
  label: string;
  reservedText: string;
  minHeightClass?: string;
  consentMode: 'all' | 'essential' | null;
}

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

export function AdSlot({
  slotId,
  label,
  reservedText,
  minHeightClass = 'min-h-[120px]',
  consentMode,
}: AdSlotProps) {
  const pushedRef = useRef(false);

  useEffect(() => {
    if (consentMode !== 'all' || pushedRef.current) return;
    try {
      if (typeof window !== 'undefined' && Array.isArray(window.adsbygoogle)) {
        window.adsbygoogle.push({});
        pushedRef.current = true;
      }
    } catch {
      // Ignore AdSense initialization errors when blocked or in local dev
    }
  }, [consentMode]);

  return (
    <aside
      aria-label={label}
      className={`ad-slot-container print:hidden rounded-xl border border-[#E2E8F0] bg-white p-4 flex flex-col items-center justify-center text-center ${minHeightClass}`}
    >
      <span className="text-[11px] font-medium text-slate-400">{label}</span>
      <ins
        className="adsbygoogle block w-full overflow-hidden min-h-[90px]"
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
      <span className="mt-1 text-xs text-slate-400">{reservedText}</span>
    </aside>
  );
}
