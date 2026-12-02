import type {TranslationDictionary} from '../i18n/types';

interface ConsentBannerProps {
  t: TranslationDictionary;
  visible: boolean;
  onAcceptAll: () => void;
  onEssentialOnly: () => void;
  onOpenPrivacy: () => void;
}

export function ConsentBanner({
  t,
  visible,
  onAcceptAll,
  onEssentialOnly,
  onOpenPrivacy,
}: ConsentBannerProps) {
  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label={t.consent.privacyLinkLabel}
      className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-[#E2E8F0] bg-white/95 px-4 py-3 backdrop-blur-sm"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
        <p className="max-w-3xl text-xs leading-relaxed text-slate-700">
          {t.consent.message}{' '}
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="font-semibold text-[#1E40AF] underline underline-offset-2 hover:text-blue-900"
          >
            {t.consent.privacyLinkLabel}
          </button>
        </p>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onEssentialOnly}
            className="rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0"
          >
            {t.consent.essentialOnly}
          </button>
          <button
            type="button"
            onClick={onAcceptAll}
            className="rounded-lg bg-[#1E40AF] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-900 whitespace-nowrap shrink-0"
          >
            {t.consent.acceptAll}
          </button>
        </div>
      </div>
    </div>
  );
}
