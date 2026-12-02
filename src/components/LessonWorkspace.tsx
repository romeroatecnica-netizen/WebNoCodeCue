import {useEffect, useState} from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  ExternalLink,
  PlaySquare,
  Search,
  Trash2,
} from 'lucide-react';
import type {LessonData, TranslationDictionary} from '../i18n/types';
import {parseYoutubeId} from '../utils/storage';

interface LessonWorkspaceProps {
  t: TranslationDictionary;
  lessons: LessonData[];
  activeLessonId: string;
  onSelectLesson: (id: string) => void;
  checkedItems: Record<string, boolean>;
  onToggleCheck: (itemId: string) => void;
  notesByLesson: Record<string, string>;
  onUpdateNote: (lessonId: string, note: string) => void;
  youtubeIdsByLesson: Record<string, string>;
  onSetYoutubeId: (lessonId: string, ytId: string | null) => void;
  isRtl: boolean;
}

export function LessonWorkspace({
  t,
  lessons,
  activeLessonId,
  onSelectLesson,
  checkedItems,
  onToggleCheck,
  notesByLesson,
  onUpdateNote,
  youtubeIdsByLesson,
  onSetYoutubeId,
  isRtl,
}: LessonWorkspaceProps) {
  const activeIndex = Math.max(
    0,
    lessons.findIndex((l) => l.id === activeLessonId)
  );
  const activeLesson = lessons[activeIndex] ?? lessons[0];
  const savedYtId = youtubeIdsByLesson[activeLesson.id] ?? '';

  const [ytInput, setYtInput] = useState(savedYtId);
  const [ytError, setYtError] = useState(false);

  useEffect(() => {
    setYtInput(youtubeIdsByLesson[activeLesson.id] ?? '');
    setYtError(false);
  }, [activeLesson.id, youtubeIdsByLesson]);

  const handleApplyYoutube = () => {
    const parsed = parseYoutubeId(ytInput);
    if (!parsed) {
      setYtError(true);
      return;
    }
    setYtError(false);
    setYtInput(parsed);
    onSetYoutubeId(activeLesson.id, parsed);
  };

  const handleClearYoutube = () => {
    setYtInput('');
    setYtError(false);
    onSetYoutubeId(activeLesson.id, null);
  };

  const lessonCheckedCount = activeLesson.checklist.filter((item) => checkedItems[item.id]).length;
  const youtubeSearchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(
    activeLesson.youtubeQuery
  )}`;

  const PrevIcon = isRtl ? ChevronRight : ChevronLeft;
  const NextIcon = isRtl ? ChevronLeft : ChevronRight;

  return (
    <section id="lessons" className="scroll-mt-20">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Sidebar Lesson Selector */}
        <aside className="rounded-xl border border-[#E2E8F0] bg-white p-4 lg:col-span-4">
          <h2 className="mb-3 px-2 text-sm font-semibold text-slate-900">
            {t.workspace.lessonListTitle}
          </h2>
          <div className="space-y-1.5">
            {lessons.map((lesson) => {
              const total = lesson.checklist.length;
              const done = lesson.checklist.filter((c) => checkedItems[c.id]).length;
              const isComplete = total > 0 && done === total;
              const isActive = lesson.id === activeLesson.id;

              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => onSelectLesson(lesson.id)}
                  className={`flex w-full items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-start transition-colors ${
                    isActive
                      ? 'border-[#1E40AF] bg-[#EFF6FF] text-slate-900'
                      : 'border-transparent bg-white text-slate-700 hover:bg-[#F8FAFC]'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="tabular-nums font-semibold text-[#1E40AF]">{lesson.number}</span>
                      <span aria-hidden="true">·</span>
                      <span className={isComplete ? 'font-medium text-[#059669]' : 'text-slate-500'}>
                        {isComplete ? t.workspace.completedLabel : t.workspace.pendingLabel}
                      </span>
                    </div>
                    <div className="mt-0.5 truncate text-sm font-semibold text-slate-900">
                      {lesson.shortTitle}
                    </div>
                  </div>
                  <span
                    className={`tabular-nums shrink-0 text-xs font-semibold ${
                      isComplete ? 'text-[#059669]' : 'text-slate-500'
                    }`}
                  >
                    {done}/{total}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Active Lesson Detail Workspace */}
        <article className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
            <span className="tabular-nums text-xs font-semibold text-[#1E40AF]">
              {activeLesson.number} / 0{lessons.length}
            </span>
            <span className="tabular-nums text-xs font-medium text-slate-600">
              {lessonCheckedCount} / {activeLesson.checklist.length} {t.workspace.checklistProgress}
            </span>
          </div>

          <h2 className="mt-4 text-xl font-bold text-slate-900 sm:text-2xl">
            {activeLesson.title}
          </h2>

          {/* Direct Answer */}
          <div className="mt-4 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4">
            <div className="text-xs font-semibold text-[#1E40AF]">{t.workspace.directAnswerLabel}</div>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-800">{activeLesson.directAnswer}</p>
          </div>

          {/* 5 Numbered Steps */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-slate-900">{t.workspace.stepsLabel}</h3>
            <ol className="mt-3 space-y-2.5">
              {activeLesson.steps.map((step, idx) => (
                <li key={step} className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="tabular-nums mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#EFF6FF] text-xs font-bold text-[#1E40AF]">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Common Mistakes */}
          <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50/70 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#B45309]">
              <AlertTriangle className="h-4 w-4 shrink-0 text-[#D97706]" aria-hidden="true" />
              <span>{t.workspace.mistakesLabel}</span>
            </div>
            <ul className="mt-2.5 space-y-1.5 text-sm text-amber-950">
              {activeLesson.mistakes.map((mistake) => (
                <li key={mistake} className="flex items-start gap-2">
                  <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D97706]" />
                  <span>{mistake}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive Checklist */}
          <div className="mt-6 border-t border-[#E2E8F0] pt-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-900">{t.workspace.checklistTitle}</h3>
              <span className="tabular-nums text-xs font-semibold text-[#059669]">
                {Math.round((lessonCheckedCount / activeLesson.checklist.length) * 100)}%
              </span>
            </div>
            <div className="mt-3 space-y-2">
              {activeLesson.checklist.map((item) => {
                const checked = Boolean(checkedItems[item.id]);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onToggleCheck(item.id)}
                    aria-pressed={checked}
                    className={`flex w-full items-center gap-3 rounded-lg border px-3.5 py-2.5 text-start text-sm transition-colors ${
                      checked
                        ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
                        : 'border-[#E2E8F0] bg-white text-slate-800 hover:bg-[#F8FAFC]'
                    }`}
                  >
                    {checked ? (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#059669]" aria-hidden="true" />
                    ) : (
                      <Circle className="h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
                    )}
                    <span className={checked ? 'line-through decoration-emerald-500/60' : ''}>
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Curated YouTube Search + Optional Local Embed */}
          <div className="mt-6 border-t border-[#E2E8F0] pt-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <PlaySquare className="h-4 w-4 text-[#1E40AF]" aria-hidden="true" />
                <span>{t.workspace.youtubeSectionTitle}</span>
              </div>
              <a
                href={youtubeSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#1E40AF] bg-white px-3.5 py-2 text-xs font-semibold text-[#1E40AF] transition-colors hover:bg-[#EFF6FF] whitespace-nowrap shrink-0"
              >
                <Search className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{activeLesson.youtubeQueryLabel || t.workspace.youtubeSearchBtn}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
              <label className="block text-xs font-medium text-slate-700">
                {t.workspace.youtubeEmbedLabel}
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                <input
                  type="text"
                  value={ytInput}
                  onChange={(e) => {
                    setYtInput(e.target.value);
                    if (ytError) setYtError(false);
                  }}
                  placeholder={t.workspace.youtubePlaceholder}
                  className="min-w-[200px] flex-1 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-slate-900 focus:border-[#1E40AF] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleApplyYoutube}
                  className="rounded-lg bg-[#1E40AF] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-900 whitespace-nowrap shrink-0"
                >
                  {t.workspace.youtubeApplyBtn}
                </button>
                {savedYtId && (
                  <button
                    type="button"
                    onClick={handleClearYoutube}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.workspace.youtubeClearBtn}</span>
                  </button>
                )}
              </div>
              {ytError && <p className="mt-2 text-xs font-medium text-red-600">{t.workspace.youtubeInvalidMsg}</p>}
              <p className="mt-2 text-[11px] text-slate-500">{t.workspace.youtubeHint}</p>

              {savedYtId && (
                <div className="mt-3 aspect-video w-full overflow-hidden rounded-lg border border-[#E2E8F0] bg-slate-900">
                  <iframe
                    src={`https://www.youtube.com/embed/${savedYtId}`}
                    title={activeLesson.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                    className="h-full w-full border-0"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Local Lesson Notes */}
          <div className="mt-6 border-t border-[#E2E8F0] pt-5">
            <label htmlFor={`note-${activeLesson.id}`} className="block text-sm font-semibold text-slate-900">
              {t.workspace.notesTitle}
            </label>
            <textarea
              id={`note-${activeLesson.id}`}
              rows={3}
              value={notesByLesson[activeLesson.id] ?? ''}
              onChange={(e) => onUpdateNote(activeLesson.id, e.target.value)}
              placeholder={t.workspace.notesPlaceholder}
              className="mt-2 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-sm text-slate-900 focus:border-[#1E40AF] focus:bg-white focus:outline-none"
            />
          </div>

          {/* Lesson Navigation */}
          <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => onSelectLesson(lessons[activeIndex - 1].id)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
            >
              <PrevIcon className="h-4 w-4" aria-hidden="true" />
              <span>{t.workspace.prevLesson}</span>
            </button>
            <button
              type="button"
              disabled={activeIndex === lessons.length - 1}
              onClick={() => onSelectLesson(lessons[activeIndex + 1].id)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E40AF] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
            >
              <span>{t.workspace.nextLesson}</span>
              <NextIcon className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}
