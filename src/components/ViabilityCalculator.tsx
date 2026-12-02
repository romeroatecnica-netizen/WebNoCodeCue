import {Calculator, Info} from 'lucide-react';
import type {TranslationDictionary} from '../i18n/types';
import type {CalculatorState} from '../utils/storage';

interface ViabilityCalculatorProps {
  t: TranslationDictionary;
  values: CalculatorState;
  onChange: (next: CalculatorState) => void;
}

export function ViabilityCalculator({t, values, onChange}: ViabilityCalculatorProps) {
  const updateField = (field: keyof CalculatorState, raw: string) => {
    const num = Number(raw);
    if (!Number.isFinite(num) || num < 0) return;
    onChange({
      ...values,
      [field]: num,
    });
  };

  const estimatedAdsense = (values.monthlyVisits / 1000) * values.adsenseRpm;
  const estimatedAffiliateOrders = values.monthlyVisits * (values.affiliateConversionPct / 100);
  const estimatedAffiliate = estimatedAffiliateOrders * values.affiliateCommission;
  const totalRevenue = estimatedAdsense + estimatedAffiliate;
  const netBalance = totalRevenue - values.monthlyCost;

  const revenuePerVisit =
    values.adsenseRpm / 1000 + (values.affiliateConversionPct / 100) * values.affiliateCommission;
  const breakEvenVisits =
    revenuePerVisit > 0 ? Math.ceil(values.monthlyCost / revenuePerVisit) : 0;

  const formatMoney = (val: number) =>
    `${val.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})} ${t.calculator.currencySymbol}`;

  return (
    <section
      id="calculator"
      className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6 scroll-mt-20"
    >
      <div className="mb-5 flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#1E40AF]">
          <Calculator className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-slate-900">{t.calculator.title}</h2>
          <p className="mt-1 text-sm text-slate-600">{t.calculator.subtitle}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Controls */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-slate-700">{t.calculator.monthlyCostLabel}</span>
            <input
              type="number"
              min={0}
              max={5000}
              step={1}
              value={values.monthlyCost}
              onChange={(e) => updateField('monthlyCost', e.target.value)}
              className="tabular-nums rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-slate-900 focus:border-[#1E40AF] focus:bg-white focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-slate-700">{t.calculator.monthlyVisitsLabel}</span>
            <input
              type="number"
              min={0}
              max={5000000}
              step={500}
              value={values.monthlyVisits}
              onChange={(e) => updateField('monthlyVisits', e.target.value)}
              className="tabular-nums rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-slate-900 focus:border-[#1E40AF] focus:bg-white focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-slate-700">{t.calculator.adsenseRpmLabel}</span>
            <input
              type="number"
              min={0}
              max={100}
              step={0.5}
              value={values.adsenseRpm}
              onChange={(e) => updateField('adsenseRpm', e.target.value)}
              className="tabular-nums rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-slate-900 focus:border-[#1E40AF] focus:bg-white focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-slate-700">{t.calculator.affiliateCtrLabel}</span>
            <input
              type="number"
              min={0}
              max={20}
              step={0.1}
              value={values.affiliateConversionPct}
              onChange={(e) => updateField('affiliateConversionPct', e.target.value)}
              className="tabular-nums rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-slate-900 focus:border-[#1E40AF] focus:bg-white focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5 sm:col-span-2">
            <span className="text-xs font-medium text-slate-700">
              {t.calculator.affiliateAvgCommissionLabel}
            </span>
            <input
              type="number"
              min={0}
              max={500}
              step={0.5}
              value={values.affiliateCommission}
              onChange={(e) => updateField('affiliateCommission', e.target.value)}
              className="tabular-nums rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-slate-900 focus:border-[#1E40AF] focus:bg-white focus:outline-none"
            />
          </label>
        </div>

        {/* Results Panel */}
        <div className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5 lg:col-span-5">
          <dl className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <dt className="text-slate-600">{t.calculator.estimatedAdsenseLabel}</dt>
              <dd className="tabular-nums font-medium text-slate-900">{formatMoney(estimatedAdsense)}</dd>
            </div>
            <div className="flex items-center justify-between text-sm">
              <dt className="text-slate-600">{t.calculator.estimatedAffiliateLabel}</dt>
              <dd className="tabular-nums font-medium text-slate-900">{formatMoney(estimatedAffiliate)}</dd>
            </div>
            <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-2.5 text-sm">
              <dt className="text-slate-700 font-medium">{t.calculator.totalEstimatedRevenueLabel}</dt>
              <dd className="tabular-nums font-semibold text-[#1E40AF]">{formatMoney(totalRevenue)}</dd>
            </div>
            <div className="flex items-center justify-between text-sm">
              <dt className="text-slate-700 font-medium">{t.calculator.estimatedNetBalanceLabel}</dt>
              <dd
                className={`tabular-nums font-bold ${
                  netBalance >= 0 ? 'text-[#059669]' : 'text-[#D97706]'
                }`}
              >
                {netBalance >= 0 ? '+' : ''}
                {formatMoney(netBalance)}
              </dd>
            </div>
            <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-2.5 text-xs">
              <dt className="text-slate-600">{t.calculator.breakEvenVisitsLabel}</dt>
              <dd className="tabular-nums font-semibold text-slate-800">
                {breakEvenVisits.toLocaleString()} {t.calculator.visitsUnit}
              </dd>
            </div>
          </dl>

          <div className="mt-4 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" aria-hidden="true" />
            <p className="leading-relaxed">{t.calculator.disclaimer}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
