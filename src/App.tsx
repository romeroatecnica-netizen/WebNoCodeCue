import {useEffect, useMemo, useRef, useState} from 'react';
import {
  Check,
  Copy,
  Download,
  FileSpreadsheet,
  MessageCircle,
  Printer,
  RotateCcw,
  Upload,
} from 'lucide-react';
import {AdSlot} from './components/AdSlot';
import {AffiliateSection} from './components/AffiliateSection';
import {ConsentBanner} from './components/ConsentBanner';
import {EcosystemSection} from './components/EcosystemSection';
import {EditorialSeoSection} from './components/EditorialSeoSection';
import {LegalModal} from './components/LegalModal';
import {LessonWorkspace} from './components/LessonWorkspace';
import {PrintSummary} from './components/PrintSummary';
import {ViabilityCalculator} from './components/ViabilityCalculator';
import {WebNoCodeCueSvg} from './components/WebNoCodeCueSvg';
import {
  DEFAULT_LANG,
  detectInitialLanguage,
  getCanonicalUrl,
  getLangDirection,
  LANGUAGE_OPTIONS,
  syncSeoHead,
  type SupportedLang,
} from './config/seo';
import {getDictionary} from './i18n';
import type {LegalDocKey} from './i18n/types';
import {
  CONSENT_STORAGE_KEY,
  createDefaultState,
  decodeStateFromHash,
  encodeStateToHash,
  exportStateToCsv,
  importStateFromCsv,
  importStateFromJson,
  loadStoredState,
  saveStoredState,
  type CalculatorState,
  type WebNoCodeState,
} from './utils/storage';

function buildInitialState(): WebNoCodeState {
  const stored = loadStoredState();
  const urlParams =
    typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const hasExplicitLangParam = Boolean(urlParams?.get('lang'));
  const detectedLang = detectInitialLanguage(stored?.lang);
  const hashDecoded =
    typeof window !== 'undefined' ? decodeStateFromHash(window.location.hash) : null;

  const base = createDefaultState(detectedLang);
  const merged: WebNoCodeState = {
    ...base,
    ...stored,
    ...hashDecoded,
    lang: hasExplicitLangParam ? detectedLang : hashDecoded?.lang ?? stored?.lang ?? detectedLang,
    calculator: {
      ...base.calculator,
      ...(stored?.calculator ?? {}),
      ...(hashDecoded?.calculator ?? {}),
    },
    checkedItems: {
      ...(stored?.checkedItems ?? {}),
      ...(hashDecoded?.checkedItems ?? {}),
    },
    notesByLesson: {
      ...(stored?.notesByLesson ?? {}),
    },
    youtubeIdsByLesson: {
      ...(stored?.youtubeIdsByLesson ?? {}),
    },
  };

  return merged;
}

export default function App() {
  const [state, setState] = useState<WebNoCodeState>(buildInitialState);
  const [copied, setCopied] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocKey | null>(null);
  const [consentMode, setConsentMode] = useState<'all' | 'essential' | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (saved === 'all' || saved === 'essential') return saved;
    } catch {
      // Ignore storage access failure
    }
    return null;
  });

  const jsonInputRef = useRef<HTMLInputElement>(null);
  const csvInputRef = useRef<HTMLInputElement>(null);

  const t = useMemo(() => getDictionary(state.lang), [state.lang]);
  const isRtl = getLangDirection(state.lang) === 'rtl';

  // Persist state locally
  useEffect(() => {
    saveStoredState(state);
  }, [state]);

  // Sync canonical, hreflang, og:url, JSON-LD, lang, dir
  useEffect(() => {
    syncSeoHead(state.lang, {
      title: t.meta.title,
      description: t.meta.description,
      courseName: t.meta.courseName,
      howToName: t.meta.howToName,
      steps: t.lessons.slice(0, 5).map((l) => ({
        name: l.title,
        text: l.directAnswer,
      })),
      faqs: t.editorial.faqs,
    });
  }, [state.lang, t]);

  // Auto-clear transient status banner
  useEffect(() => {
    if (!statusMessage) return;
    const timer = window.setTimeout(() => setStatusMessage(null), 3500);
    return () => window.clearTimeout(timer);
  }, [statusMessage]);

  const completedLessonsCount = useMemo(() => {
    return t.lessons.filter(
      (lesson) =>
        lesson.checklist.length > 0 &&
        lesson.checklist.every((item) => Boolean(state.checkedItems[item.id]))
    ).length;
  }, [t.lessons, state.checkedItems]);

  const totalChecklistCount = useMemo(
    () => t.lessons.reduce((acc, l) => acc + l.checklist.length, 0),
    [t.lessons]
  );

  const completedChecklistCount = useMemo(
    () =>
      t.lessons.reduce(
        (acc, l) => acc + l.checklist.filter((c) => Boolean(state.checkedItems[c.id])).length,
        0
      ),
    [t.lessons, state.checkedItems]
  );

  const completionPct =
    totalChecklistCount > 0 ? Math.round((completedChecklistCount / totalChecklistCount) * 100) : 0;

  const activeLessonIndex = Math.max(
    0,
    t.lessons.findIndex((l) => l.id === state.activeLessonId)
  );

  const handleLanguageChange = (nextLang: SupportedLang) => {
    setState((prev) => ({...prev, lang: nextLang}));
    if (typeof window !== 'undefined') {
      const nextSearch = nextLang === DEFAULT_LANG ? '' : `?lang=${nextLang}`;
      const nextUrl = `${window.location.pathname}${nextSearch}${window.location.hash}`;
      window.history.replaceState(null, '', nextUrl);
    }
  };

  const handleToggleCheck = (itemId: string) => {
    setState((prev) => ({
      ...prev,
      checkedItems: {
        ...prev.checkedItems,
        [itemId]: !prev.checkedItems[itemId],
      },
    }));
  };

  const handleUpdateNote = (lessonId: string, note: string) => {
    setState((prev) => ({
      ...prev,
      notesByLesson: {
        ...prev.notesByLesson,
        [lessonId]: note,
      },
    }));
  };

  const handleSetYoutubeId = (lessonId: string, ytId: string | null) => {
    setState((prev) => {
      const nextYt = {...prev.youtubeIdsByLesson};
      if (ytId) {
        nextYt[lessonId] = ytId;
      } else {
        delete nextYt[lessonId];
      }
      return {...prev, youtubeIdsByLesson: nextYt};
    });
  };

  const handleCalculatorChange = (nextCalc: CalculatorState) => {
    setState((prev) => ({...prev, calculator: nextCalc}));
  };

  const buildExactShareUrl = () => {
    const hash = encodeStateToHash(state);
    return `${getCanonicalUrl(state.lang)}${hash}`;
  };

  const handleCopyShareLink = async () => {
    const shareUrl = buildExactShareUrl();
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${encodeStateToHash(state)}`);
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setStatusMessage(shareUrl);
    }
  };

  const handleShareWhatsapp = () => {
    const shareUrl = buildExactShareUrl();
    const message = `${t.meta.courseName} (${completedLessonsCount}/${t.lessons.length} · ${completionPct}%)\n${shareUrl}`;
    const waUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.location.assign(waUrl);
  };

  const triggerDownload = (content: string, filename: string, mimeType: string) => {
    const blob = new Blob([content], {type: mimeType});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleExportJson = () => {
    triggerDownload(JSON.stringify(state, null, 2), 'webnocodecue-plan.json', 'application/json');
  };

  const handleExportCsv = () => {
    triggerDownload(exportStateToCsv(state), 'webnocodecue-plan.csv', 'text/csv;charset=utf-8');
  };

  const handleImportFile = async (
    event: React.ChangeEvent<HTMLInputElement>,
    format: 'json' | 'csv'
  ) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const restored =
        format === 'json' ? importStateFromJson(text, state) : importStateFromCsv(text, state);
      if (!restored) {
        setStatusMessage(t.dataActions.importError);
        return;
      }
      setState(restored);
      setStatusMessage(t.dataActions.importSuccess);
    } catch {
      setStatusMessage(t.dataActions.importError);
    }
  };

  const handleResetProgress = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      window.setTimeout(() => setConfirmReset(false), 4000);
      return;
    }
    setConfirmReset(false);
    setState(createDefaultState(state.lang));
    if (typeof window !== 'undefined' && window.location.hash) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
    }
    setStatusMessage(t.dataActions.resetDone);
  };

  const handleConsentChoice = (mode: 'all' | 'essential') => {
    setConsentMode(mode);
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, mode);
    } catch {
      // Ignore storage error
    }
  };

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="min-h-screen bg-[#F8FAFC] text-slate-900">
      {/* Top Bar Contract: 3 zones (Brand — 4 nav links — Language & Primary Action) */}
      <header className="no-print sticky top-0 z-30 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3 sm:px-6">
          <a
            href={getCanonicalUrl(state.lang)}
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({top: 0, behavior: 'smooth'});
            }}
            className="text-lg font-bold tracking-tight text-[#1E40AF] whitespace-nowrap shrink-0"
          >
            WebNoCodeCue
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex"
          >
            <a
              href="#lessons"
              className="hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {t.nav.lessons}
            </a>
            <a
              href="#calculator"
              className="hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {t.nav.calculator}
            </a>
            <a
              href="#ecosystem"
              className="hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {t.nav.ecosystem}
            </a>
            <a
              href="#guide"
              className="hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {t.nav.guide}
            </a>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <label htmlFor="lang-selector" className="sr-only">
              {t.nav.languageLabel}
            </label>
            <select
              id="lang-selector"
              value={state.lang}
              onChange={(e) => handleLanguageChange(e.target.value as SupportedLang)}
              className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5 text-xs font-medium text-slate-800 focus:border-[#1E40AF] focus:outline-none"
            >
              {LANGUAGE_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.nativeLabel}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => window.print()}
              className="hidden items-center gap-1.5 rounded-lg bg-[#1E40AF] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-900 sm:inline-flex whitespace-nowrap shrink-0"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.nav.exportAction}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="no-print mx-auto max-w-6xl space-y-8 px-4 py-6 sm:px-6 sm:py-8">
        {/* Hero Section */}
        <section className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
                {t.hero.title}
              </h1>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
                {t.hero.subtitle}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href="#lessons"
                  onClick={() => setState((prev) => ({...prev, activeLessonId: 'lesson-1'}))}
                  className="inline-flex items-center justify-center rounded-lg bg-[#1E40AF] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-900 whitespace-nowrap shrink-0"
                >
                  {t.hero.startCta}
                </a>
                <button
                  type="button"
                  onClick={handleShareWhatsapp}
                  className="inline-flex items-center gap-2 rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-[#047857] transition-colors hover:bg-emerald-100 whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t.hero.shareWhatsappCta}</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyShareLink}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-[#F8FAFC] whitespace-nowrap shrink-0"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-[#059669]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4 text-slate-500" aria-hidden="true" />
                  )}
                  <span>{copied ? t.hero.copiedFeedback : t.hero.copyLinkCta}</span>
                </button>
              </div>
            </div>

            {/* Progress Panel */}
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 lg:col-span-4">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-slate-600">{t.hero.progressLabel}</span>
                <span className="tabular-nums text-sm font-bold text-[#059669]">{completionPct}%</span>
              </div>
              <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-[#059669] transition-all duration-200"
                  style={{width: `${completionPct}%`}}
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-slate-600 tabular-nums">
                <span>
                  {completedLessonsCount} / {t.lessons.length} {t.hero.lessonsUnit}
                </span>
                <span>
                  {completedChecklistCount} / {totalChecklistCount} {t.workspace.checklistProgress}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Static Architecture Schematic SVG */}
        <WebNoCodeCueSvg
          t={t}
          activeLessonIndex={activeLessonIndex}
          completionPct={completionPct}
          isRtl={isRtl}
        />

        {/* Interactive 6-Lesson Workspace + Checklist + Notes */}
        <LessonWorkspace
          t={t}
          lessons={t.lessons}
          activeLessonId={state.activeLessonId}
          onSelectLesson={(id) => setState((prev) => ({...prev, activeLessonId: id}))}
          checkedItems={state.checkedItems}
          onToggleCheck={handleToggleCheck}
          notesByLesson={state.notesByLesson}
          onUpdateNote={handleUpdateNote}
          youtubeIdsByLesson={state.youtubeIdsByLesson}
          onSetYoutubeId={handleSetYoutubeId}
          isRtl={isRtl}
        />

        {/* Related Projects Ecosystem (bastelar.com) */}
        <EcosystemSection
          t={t}
          openInNewTab={state.openInNewTab}
          onToggleOpenMode={(newTab) => setState((prev) => ({...prev, openInNewTab: newTab}))}
        />

        {/* Reserved AdSense Slot #1 (Zero CLS, hidden on print) */}
        <AdSlot
          slotId="1000000001"
          label={t.ads.label}
          reservedText={t.ads.reservedText}
          minHeightClass="min-h-[120px]"
          consentMode={consentMode}
        />

        {/* Viability Calculator */}
        <ViabilityCalculator
          t={t}
          values={state.calculator}
          onChange={handleCalculatorChange}
        />

        {/* Data Portability & Print Bar */}
        <section className="rounded-xl border border-[#E2E8F0] bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-sm font-semibold text-slate-900">{t.dataActions.title}</h2>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleExportJson}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-[#F8FAFC] whitespace-nowrap shrink-0"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.dataActions.exportJson}</span>
              </button>

              <button
                type="button"
                onClick={() => jsonInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-[#F8FAFC] whitespace-nowrap shrink-0"
              >
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.dataActions.importJson}</span>
              </button>
              <input
                ref={jsonInputRef}
                type="file"
                accept=".json,application/json"
                className="hidden"
                onChange={(e) => handleImportFile(e, 'json')}
              />

              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-[#F8FAFC] whitespace-nowrap shrink-0"
              >
                <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.dataActions.exportCsv}</span>
              </button>

              <button
                type="button"
                onClick={() => csvInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-[#F8FAFC] whitespace-nowrap shrink-0"
              >
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.dataActions.importCsv}</span>
              </button>
              <input
                ref={csvInputRef}
                type="file"
                accept=".csv,text/csv"
                className="hidden"
                onChange={(e) => handleImportFile(e, 'csv')}
              />

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E40AF] px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-900 whitespace-nowrap shrink-0"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.dataActions.printPlan}</span>
              </button>

              <button
                type="button"
                onClick={handleResetProgress}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium whitespace-nowrap shrink-0 ${
                  confirmReset
                    ? 'border-amber-400 bg-amber-50 text-amber-900'
                    : 'border-[#E2E8F0] bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{confirmReset ? t.dataActions.resetConfirm : t.dataActions.resetAll}</span>
              </button>
            </div>
          </div>
          {statusMessage && (
            <p className="mt-3 text-xs font-medium text-[#1E40AF]">{statusMessage}</p>
          )}
        </section>

        {/* Contextual Amazon Affiliate Resources */}
        <AffiliateSection t={t} />

        {/* Editorial SEO Section + Interactive FAQ + Transparent Disclaimer */}
        <EditorialSeoSection t={t} />

        {/* Reserved AdSense Slot #2 (Bottom of page, zero CLS, hidden on print) */}
        <AdSlot
          slotId="1000000002"
          label={t.ads.label}
          reservedText={t.ads.reservedText}
          minHeightClass="min-h-[120px]"
          consentMode={consentMode}
        />
      </main>

      {/* Clean Footer with Legal & Trust Links */}
      <footer className="no-print border-t border-[#E2E8F0] bg-white py-6 pb-20 sm:pb-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
          <p className="text-xs text-slate-500">{t.legal.footerCopyright}</p>
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600">
            {(['about', 'privacy', 'cookies', 'legal', 'contact'] as LegalDocKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveLegalDoc(key)}
                className="hover:text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                {t.legal.links[key]}
              </button>
            ))}
          </div>
        </div>
      </footer>

      {/* Dedicated Print Summary */}
      <PrintSummary t={t} state={state} />

      {/* Legal Modal & GDPR Consent Banner */}
      <LegalModal t={t} activeDoc={activeLegalDoc} onClose={() => setActiveLegalDoc(null)} />
      <ConsentBanner
        t={t}
        visible={consentMode === null}
        onAcceptAll={() => handleConsentChoice('all')}
        onEssentialOnly={() => handleConsentChoice('essential')}
        onOpenPrivacy={() => setActiveLegalDoc('privacy')}
      />
    </div>
  );
}
