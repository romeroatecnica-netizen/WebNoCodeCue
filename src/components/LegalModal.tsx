import {X} from 'lucide-react';
import type {LegalDocKey, TranslationDictionary} from '../i18n/types';

interface LegalModalProps {
  t: TranslationDictionary;
  activeDoc: LegalDocKey | null;
  onClose: () => void;
}

export function LegalModal({t, activeDoc, onClose}: LegalModalProps) {
  if (!activeDoc) return null;
  const doc = t.legal.docs[activeDoc];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4">
          <h2 id="legal-modal-title" className="text-lg font-bold text-slate-900">
            {doc.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.legal.closeBtn}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          {doc.sections.map((sec) => (
            <div key={sec.heading}>
              <h3 className="text-sm font-semibold text-[#1E40AF]">{sec.heading}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-700">{sec.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-end border-t border-[#E2E8F0] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-[#1E40AF] px-4 py-2 text-xs font-semibold text-white hover:bg-blue-900"
          >
            {t.legal.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
