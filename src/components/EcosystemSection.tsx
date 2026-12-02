import {ArrowUpRight, Layers} from 'lucide-react';
import type {TranslationDictionary} from '../i18n/types';

interface EcosystemSectionProps {
  t: TranslationDictionary;
  openInNewTab: boolean;
  onToggleOpenMode: (newTab: boolean) => void;
}

export function EcosystemSection({t, openInNewTab, onToggleOpenMode}: EcosystemSectionProps) {
  return (
    <section
      id="ecosystem"
      className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6 scroll-mt-20"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#1E40AF]">
            <Layers className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-slate-900">{t.ecosystem.title}</h2>
            <p className="mt-1 text-sm text-slate-600">{t.ecosystem.subtitle}</p>
          </div>
        </div>

        {/* Open in new tab / same tab segmented control */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-slate-600">{t.ecosystem.openModeLabel}</span>
          <div className="inline-flex rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-0.5">
            <button
              type="button"
              onClick={() => onToggleOpenMode(true)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                openInNewTab ? 'bg-white text-[#1E40AF] shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.ecosystem.newTabLabel}
            </button>
            <button
              type="button"
              onClick={() => onToggleOpenMode(false)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                !openInNewTab ? 'bg-white text-[#1E40AF] shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.ecosystem.sameTabLabel}
            </button>
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {t.ecosystem.projects.map((project) => (
          <a
            key={project.id}
            href={project.url}
            target={openInNewTab ? '_blank' : '_self'}
            rel={openInNewTab ? 'noopener noreferrer' : undefined}
            className="group flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition-colors hover:border-[#1E40AF] hover:bg-white"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                <span className="font-medium text-[#1E40AF]">{project.category}</span>
                <span aria-hidden="true">bastelar.com</span>
              </div>
              <h3 className="mt-1.5 text-base font-bold text-slate-900 group-hover:text-[#1E40AF]">
                {project.name}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{project.description}</p>
            </div>
            <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E40AF]">
              <span>{t.ecosystem.visitLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
