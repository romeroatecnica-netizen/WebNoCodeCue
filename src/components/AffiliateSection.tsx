import {BookOpen, ExternalLink} from 'lucide-react';
import {AMAZON_AFFILIATE_TAG} from '../config/seo';
import type {TranslationDictionary} from '../i18n/types';

interface AffiliateSectionProps {
  t: TranslationDictionary;
}

export function AffiliateSection({t}: AffiliateSectionProps) {
  return (
    <section className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-[#D97706]">
          <BookOpen className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-slate-900">{t.affiliate.title}</h2>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{t.affiliate.disclosure}</p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {t.affiliate.categories.map((cat) => {
          const href = `https://www.amazon.es/s?k=${encodeURIComponent(
            cat.searchQuery
          )}&tag=${AMAZON_AFFILIATE_TAG}`;
          return (
            <div
              key={cat.id}
              className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
            >
              <div>
                <h3 className="text-sm font-bold text-slate-900">{cat.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{cat.description}</p>
              </div>
              <a
                href={href}
                target="_blank"
                rel="sponsored nofollow noopener"
                className="mt-4 inline-flex items-center justify-between gap-2 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#D97706] hover:text-[#B45309]"
              >
                <span className="truncate">{cat.ctaLabel}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}
