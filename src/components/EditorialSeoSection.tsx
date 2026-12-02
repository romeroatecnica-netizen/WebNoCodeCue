import {useState} from 'react';
import {ChevronDown, ShieldAlert} from 'lucide-react';
import type {TranslationDictionary} from '../i18n/types';

interface EditorialSeoSectionProps {
  t: TranslationDictionary;
}

export function EditorialSeoSection({t}: EditorialSeoSectionProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <section id="guide" className="space-y-6 scroll-mt-20">
      <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-7">
        <h2 className="text-2xl font-bold text-slate-900">{t.editorial.title}</h2>
        <p className="mt-3 max-w-4xl text-sm leading-relaxed text-slate-700">{t.editorial.intro}</p>

        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
          {t.editorial.articles.map((article) => (
            <article
              key={article.heading}
              className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5"
            >
              <h2 className="text-base font-bold text-slate-900">{article.heading}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{article.summary}</p>
              {article.subSections.map((sub) => (
                <div key={sub.heading} className="mt-4 border-t border-[#E2E8F0] pt-3">
                  <h3 className="text-sm font-semibold text-[#1E40AF]">{sub.heading}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{sub.body}</p>
                </div>
              ))}
            </article>
          ))}
        </div>

        {/* Interactive Collapsible FAQ */}
        <div className="mt-8 border-t border-[#E2E8F0] pt-6">
          <h2 className="text-xl font-bold text-slate-900">{t.editorial.faqTitle}</h2>
          <div className="mt-4 divide-y divide-[#E2E8F0] rounded-xl border border-[#E2E8F0] bg-white">
            {t.editorial.faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-start text-sm font-semibold text-slate-900 hover:bg-[#F8FAFC]"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                        isOpen ? 'rotate-180 text-[#1E40AF]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 text-sm leading-relaxed text-slate-600">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Transparent Educational Disclaimer */}
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-950">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]" aria-hidden="true" />
          <div>
            <div className="font-semibold text-[#B45309]">{t.editorial.disclaimerTitle}</div>
            <p className="mt-1 leading-relaxed">{t.editorial.disclaimerBody}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
