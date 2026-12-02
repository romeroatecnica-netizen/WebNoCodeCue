import type {TranslationDictionary} from '../i18n/types';
import type {WebNoCodeState} from '../utils/storage';

interface PrintSummaryProps {
  t: TranslationDictionary;
  state: WebNoCodeState;
}

export function PrintSummary({t, state}: PrintSummaryProps) {
  const {calculator} = state;
  const estAdsense = (calculator.monthlyVisits / 1000) * calculator.adsenseRpm;
  const estAffiliate =
    calculator.monthlyVisits * (calculator.affiliateConversionPct / 100) * calculator.affiliateCommission;
  const estTotal = estAdsense + estAffiliate;
  const estNet = estTotal - calculator.monthlyCost;

  return (
    <section className="print-only hidden p-2 text-slate-900">
      <div className="border-b border-slate-300 pb-3">
        <h1 className="text-xl font-bold">{t.print.headerTitle}</h1>
        <p className="text-xs text-slate-600">{t.print.generatedLabel}</p>
      </div>

      <div className="mt-4">
        <h2 className="text-base font-bold">{t.print.checklistSummaryTitle}</h2>
        <div className="mt-2 space-y-3">
          {t.lessons.map((lesson) => (
            <div key={lesson.id} className="rounded border border-slate-300 p-3">
              <div className="text-sm font-bold">
                {lesson.number}. {lesson.title}
              </div>
              <ul className="mt-1.5 space-y-1 text-xs">
                {lesson.checklist.map((item) => {
                  const done = Boolean(state.checkedItems[item.id]);
                  return (
                    <li key={item.id}>
                      [{done ? 'x' : ' '}] {item.label}
                    </li>
                  );
                })}
              </ul>
              {state.notesByLesson[lesson.id]?.trim() && (
                <div className="mt-2 border-t border-slate-200 pt-1.5 text-xs text-slate-700">
                  <strong>{t.print.notesSummaryTitle}:</strong> {state.notesByLesson[lesson.id]}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 rounded border border-slate-300 p-3 text-xs">
        <h2 className="text-sm font-bold">{t.print.calculatorSummaryTitle}</h2>
        <div className="mt-1.5 grid grid-cols-2 gap-2 tabular-nums">
          <div>
            {t.calculator.monthlyCostLabel}: {calculator.monthlyCost} {t.calculator.currencySymbol}
          </div>
          <div>
            {t.calculator.monthlyVisitsLabel}: {calculator.monthlyVisits.toLocaleString()}
          </div>
          <div>
            {t.calculator.totalEstimatedRevenueLabel}: {estTotal.toFixed(2)} {t.calculator.currencySymbol}
          </div>
          <div>
            {t.calculator.estimatedNetBalanceLabel}: {estNet.toFixed(2)} {t.calculator.currencySymbol}
          </div>
        </div>
        <p className="mt-2 text-[11px] text-slate-600">{t.calculator.disclaimer}</p>
      </div>
    </section>
  );
}
