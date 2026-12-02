import type {TranslationDictionary} from '../i18n/types';

interface WebNoCodeCueSvgProps {
  t: TranslationDictionary;
  activeLessonIndex: number;
  completionPct: number;
  isRtl: boolean;
}

export function WebNoCodeCueSvg({t, activeLessonIndex, completionPct, isRtl}: WebNoCodeCueSvgProps) {
  // Highlight which architecture stage corresponds to the active lesson (0..5)
  const activeStage = activeLessonIndex === 0 || activeLessonIndex === 4 ? 1 : activeLessonIndex <= 3 ? 2 : 3;

  return (
    <figure className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">{t.svg.title}</h2>
          <p className="mt-1 text-sm text-slate-600">{t.svg.subtitle}</p>
        </div>
        <span className="tabular-nums text-xs font-medium text-[#1E40AF]">
          {t.svg.activeIndicator}: {String(activeLessonIndex + 1).padStart(2, '0')} / 06 · {completionPct}%
        </span>
      </div>

      <div className="w-full overflow-x-auto" dir="ltr">
        <svg
          viewBox="0 0 960 220"
          role="img"
          aria-label={t.svg.title}
          className="h-auto w-full min-w-[640px]"
        >
          <defs>
            <marker
              id="wnc-arrow-indigo"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#1E40AF" />
            </marker>
            <marker
              id="wnc-arrow-emerald"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
            </marker>
          </defs>

          {/* Subtle structural baseline grid */}
          <rect x="0" y="0" width="960" height="220" rx="12" fill="#F8FAFC" />

          {/* Connecting Arrows */}
          {isRtl ? (
            <>
              <line
                x1="658"
                y1="110"
                x2="618"
                y2="110"
                stroke="#1E40AF"
                strokeWidth="2"
                markerEnd="url(#wnc-arrow-indigo)"
              />
              <line
                x1="346"
                y1="110"
                x2="306"
                y2="110"
                stroke="#059669"
                strokeWidth="2"
                markerEnd="url(#wnc-arrow-emerald)"
              />
            </>
          ) : (
            <>
              <line
                x1="302"
                y1="110"
                x2="342"
                y2="110"
                stroke="#1E40AF"
                strokeWidth="2"
                markerEnd="url(#wnc-arrow-indigo)"
              />
              <line
                x1="614"
                y1="110"
                x2="654"
                y2="110"
                stroke="#059669"
                strokeWidth="2"
                markerEnd="url(#wnc-arrow-emerald)"
              />
            </>
          )}

          {/* Stage 1 Box */}
          <g transform={`translate(${isRtl ? 662 : 24}, 24)`}>
            <rect
              x="0"
              y="0"
              width="274"
              height="172"
              rx="10"
              fill="#FFFFFF"
              stroke={activeStage === 1 ? '#1E40AF' : '#CBD5E1'}
              strokeWidth={activeStage === 1 ? '2' : '1'}
            />
            <rect x="0" y="0" width="274" height="38" rx="10" fill={activeStage === 1 ? '#1E40AF' : '#EFF6FF'} />
            <rect x="0" y="24" width="274" height="14" fill={activeStage === 1 ? '#1E40AF' : '#EFF6FF'} />
            <text
              x="16"
              y="24"
              fontSize="13"
              fontWeight="700"
              fill={activeStage === 1 ? '#FFFFFF' : '#1E40AF'}
            >
              {t.svg.stage1Title}
            </text>
            {t.svg.stage1Items.map((item, idx) => (
              <g key={item} transform={`translate(16, ${64 + idx * 36})`}>
                <rect x="0" y="-14" width="242" height="28" rx="6" fill="#F8FAFC" stroke="#E2E8F0" />
                <text x="12" y="4" fontSize="12" fontWeight="500" fill="#1E293B">
                  {item}
                </text>
              </g>
            ))}
          </g>

          {/* Stage 2 Box */}
          <g transform="translate(346, 24)">
            <rect
              x="0"
              y="0"
              width="268"
              height="172"
              rx="10"
              fill="#FFFFFF"
              stroke={activeStage === 2 ? '#D97706' : '#CBD5E1'}
              strokeWidth={activeStage === 2 ? '2' : '1'}
            />
            <rect x="0" y="0" width="268" height="38" rx="10" fill={activeStage === 2 ? '#D97706' : '#FFFBEB'} />
            <rect x="0" y="24" width="268" height="14" fill={activeStage === 2 ? '#D97706' : '#FFFBEB'} />
            <text
              x="16"
              y="24"
              fontSize="13"
              fontWeight="700"
              fill={activeStage === 2 ? '#FFFFFF' : '#B45309'}
            >
              {t.svg.stage2Title}
            </text>
            {t.svg.stage2Items.map((item, idx) => (
              <g key={item} transform={`translate(16, ${64 + idx * 36})`}>
                <rect x="0" y="-14" width="236" height="28" rx="6" fill="#F8FAFC" stroke="#E2E8F0" />
                <text x="12" y="4" fontSize="12" fontWeight="500" fill="#1E293B">
                  {item}
                </text>
              </g>
            ))}
          </g>

          {/* Stage 3 Box */}
          <g transform={`translate(${isRtl ? 24 : 662}, 24)`}>
            <rect
              x="0"
              y="0"
              width="274"
              height="172"
              rx="10"
              fill="#FFFFFF"
              stroke={activeStage === 3 ? '#059669' : '#CBD5E1'}
              strokeWidth={activeStage === 3 ? '2' : '1'}
            />
            <rect x="0" y="0" width="274" height="38" rx="10" fill={activeStage === 3 ? '#059669' : '#ECFDF5'} />
            <rect x="0" y="24" width="274" height="14" fill={activeStage === 3 ? '#059669' : '#ECFDF5'} />
            <text
              x="16"
              y="24"
              fontSize="13"
              fontWeight="700"
              fill={activeStage === 3 ? '#FFFFFF' : '#047857'}
            >
              {t.svg.stage3Title}
            </text>
            {t.svg.stage3Items.map((item, idx) => (
              <g key={item} transform={`translate(16, ${64 + idx * 36})`}>
                <rect x="0" y="-14" width="242" height="28" rx="6" fill="#F8FAFC" stroke="#E2E8F0" />
                <text x="12" y="4" fontSize="12" fontWeight="500" fill="#1E293B">
                  {item}
                </text>
              </g>
            ))}
          </g>
        </svg>
      </div>
    </figure>
  );
}
