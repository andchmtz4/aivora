import React, { useId, useState } from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_HREF } from '../data/aivoraContent';

interface LostRevenueCalculatorProps {
  onBookConsultation: () => void;
}

const USD_FORMATTER = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

function clampNumber(value: number, min: number, max: number): number {
  if (Number.isNaN(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export const LostRevenueCalculator: React.FC<LostRevenueCalculatorProps> = ({
  onBookConsultation,
}) => {
  const baseId = useId();
  const [weeklyMissedCalls, setWeeklyMissedCalls] = useState<number>(12);
  const [avgJobValue, setAvgJobValue] = useState<number>(450);
  const [bookingRatePct, setBookingRatePct] = useState<number>(35);

  const safeWeekly = clampNumber(weeklyMissedCalls, 0, 200);
  const safeJobValue = clampNumber(avgJobValue, 0, 25000);
  const safeBookingPct = clampNumber(bookingRatePct, 0, 100);

  const estimatedMonthlyCalls = safeWeekly * (52 / 12);
  const estimatedMonthlyBookings = estimatedMonthlyCalls * (safeBookingPct / 100);
  const estimatedMonthlyRevenue = estimatedMonthlyBookings * safeJobValue;
  const estimatedAnnualRevenue = estimatedMonthlyRevenue * 12;

  return (
    <section
      id="calculator"
      aria-labelledby="calculator-heading"
      className="border-t border-[#AAB9C1]/35 bg-white py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.08em] text-[#526777]">
            Lost Revenue Calculator
          </p>
          <h2
            id="calculator-heading"
            className="mt-4 font-display text-[clamp(1.9rem,3.3vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[#101820] text-balance"
          >
            How much revenue are missed calls costing you?
          </h2>
          <p className="mt-4 text-base leading-[1.7] text-[#526777]">
            Adjust the sliders or enter your own numbers below to estimate how unanswered
            inbound calls translate into missed bookings each month and year.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Synced Slider + Number Inputs */}
          <div className="flex flex-col justify-between gap-8 rounded-sm border border-[#AAB9C1]/55 bg-[#F4F1EB]/60 p-7 sm:p-10 lg:col-span-6">
            <div className="space-y-8">
              {/* Input 1: Missed calls per week */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <label
                    htmlFor={`${baseId}-weekly-calls-num`}
                    className="text-sm font-semibold text-[#101820]"
                  >
                    Missed calls per week
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id={`${baseId}-weekly-calls-num`}
                      type="number"
                      min={0}
                      max={200}
                      step={1}
                      value={weeklyMissedCalls}
                      onChange={(e) => {
                        const raw = e.target.value;
                        setWeeklyMissedCalls(raw === '' ? 0 : clampNumber(Number(raw), 0, 200));
                      }}
                      className="w-24 rounded-sm border border-[#AAB9C1] bg-white px-3 py-1.5 text-right text-sm font-semibold tabular-nums text-[#101820] focus:border-[#101820] focus:outline-none focus-visible:outline-2 focus-visible:outline-[#526777]"
                    />
                    <span className="text-xs font-medium text-[#526777]">calls</span>
                  </div>
                </div>
                <input
                  id={`${baseId}-weekly-calls-range`}
                  aria-label="Missed calls per week slider"
                  type="range"
                  min={0}
                  max={200}
                  step={1}
                  value={safeWeekly}
                  onChange={(e) => setWeeklyMissedCalls(Number(e.target.value))}
                  className="mt-4 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#AAB9C1]/60 accent-[#101820] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#526777]"
                />
                <div className="mt-1.5 flex justify-between text-[11px] tabular-nums text-[#526777]">
                  <span>0</span>
                  <span>100</span>
                  <span>200</span>
                </div>
              </div>

              {/* Input 2: Average job value in USD */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <label
                    htmlFor={`${baseId}-job-value-num`}
                    className="text-sm font-semibold text-[#101820]"
                  >
                    Average job value (USD)
                  </label>
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-medium text-[#526777]" aria-hidden="true">
                      $
                    </span>
                    <input
                      id={`${baseId}-job-value-num`}
                      type="number"
                      min={50}
                      max={25000}
                      step={25}
                      value={avgJobValue}
                      onChange={(e) => {
                        const raw = e.target.value;
                        setAvgJobValue(raw === '' ? 0 : clampNumber(Number(raw), 0, 25000));
                      }}
                      onBlur={() => {
                        if (avgJobValue < 50) setAvgJobValue(50);
                      }}
                      className="w-28 rounded-sm border border-[#AAB9C1] bg-white px-3 py-1.5 text-right text-sm font-semibold tabular-nums text-[#101820] focus:border-[#101820] focus:outline-none focus-visible:outline-2 focus-visible:outline-[#526777]"
                    />
                  </div>
                </div>
                <input
                  id={`${baseId}-job-value-range`}
                  aria-label="Average job value in USD slider"
                  type="range"
                  min={50}
                  max={25000}
                  step={25}
                  value={clampNumber(safeJobValue, 50, 25000)}
                  onChange={(e) => setAvgJobValue(Number(e.target.value))}
                  className="mt-4 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#AAB9C1]/60 accent-[#101820] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#526777]"
                />
                <div className="mt-1.5 flex justify-between text-[11px] tabular-nums text-[#526777]">
                  <span>$50</span>
                  <span>$12,500</span>
                  <span>$25,000</span>
                </div>
              </div>

              {/* Input 3: Booking percentage */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <label
                    htmlFor={`${baseId}-booking-pct-num`}
                    className="text-sm font-semibold text-[#101820]"
                  >
                    Callers who would have booked
                  </label>
                  <div className="flex items-center gap-1.5">
                    <input
                      id={`${baseId}-booking-pct-num`}
                      type="number"
                      min={0}
                      max={100}
                      step={1}
                      value={bookingRatePct}
                      onChange={(e) => {
                        const raw = e.target.value;
                        setBookingRatePct(raw === '' ? 0 : clampNumber(Number(raw), 0, 100));
                      }}
                      className="w-20 rounded-sm border border-[#AAB9C1] bg-white px-3 py-1.5 text-right text-sm font-semibold tabular-nums text-[#101820] focus:border-[#101820] focus:outline-none focus-visible:outline-2 focus-visible:outline-[#526777]"
                    />
                    <span className="text-sm font-medium text-[#526777]" aria-hidden="true">
                      %
                    </span>
                  </div>
                </div>
                <input
                  id={`${baseId}-booking-pct-range`}
                  aria-label="Percentage of missed callers who would have booked slider"
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={safeBookingPct}
                  onChange={(e) => setBookingRatePct(Number(e.target.value))}
                  className="mt-4 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#AAB9C1]/60 accent-[#101820] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#526777]"
                />
                <div className="mt-1.5 flex justify-between text-[11px] tabular-nums text-[#526777]">
                  <span>0%</span>
                  <span>50%</span>
                  <span>100%</span>
                </div>
              </div>
            </div>

            <div className="border-t border-[#AAB9C1]/45 pt-5 text-xs leading-[1.6] text-[#526777]">
              <p>
                <span className="font-semibold text-[#101820]">Formula:</span> Monthly calls =
                weekly × 52 ÷ 12 · Lost bookings = monthly calls × booking rate · Monthly
                revenue = lost bookings × average job value · Annual = monthly × 12.
              </p>
            </div>
          </div>

          {/* Right: Live Results Panel */}
          <div className="flex flex-col justify-between rounded-sm bg-[#101820] p-7 text-[#F4F1EB] sm:p-10 lg:col-span-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.08em] text-[#AAB9C1]">
                Estimated Impact
              </p>

              <div className="mt-6 grid grid-cols-1 gap-6 border-b border-[#526777]/45 pb-7 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-medium text-[#AAB9C1]">
                    Estimated missed calls / month
                  </p>
                  <p
                    className="mt-2 font-display text-3xl font-semibold tabular-nums text-[#F4F1EB]"
                    data-testid="calc-monthly-calls"
                  >
                    {estimatedMonthlyCalls.toLocaleString('en-US', {
                      maximumFractionDigits: 1,
                    })}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-[#AAB9C1]">
                    Estimated lost bookings / month
                  </p>
                  <p
                    className="mt-2 font-display text-3xl font-semibold tabular-nums text-[#F4F1EB]"
                    data-testid="calc-monthly-bookings"
                  >
                    {estimatedMonthlyBookings.toLocaleString('en-US', {
                      maximumFractionDigits: 1,
                    })}
                  </p>
                </div>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-medium text-[#AAB9C1]">
                    Estimated lost revenue / month
                  </p>
                  <p
                    className="mt-2 font-display text-[clamp(2rem,3vw,2.65rem)] font-semibold leading-none tabular-nums tracking-[-0.02em] text-[#F4F1EB]"
                    data-testid="calc-monthly-revenue"
                  >
                    {USD_FORMATTER.format(Math.round(estimatedMonthlyRevenue))}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-[#AAB9C1]">
                    Estimated lost revenue / year
                  </p>
                  <p
                    className="mt-2 font-display text-[clamp(2rem,3vw,2.65rem)] font-semibold leading-none tabular-nums tracking-[-0.02em] text-[#AAB9C1]"
                    data-testid="calc-annual-revenue"
                  >
                    {USD_FORMATTER.format(Math.round(estimatedAnnualRevenue))}
                  </p>
                </div>
              </div>

              <p className="mt-7 border-t border-[#526777]/35 pt-5 text-xs leading-[1.65] text-[#AAB9C1]/85">
                This calculation is an illustrative estimate based solely on the figures you
                entered, not a guarantee of future revenue or call conversion.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href={CONTACT_PHONE_HREF}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm bg-[#F4F1EB] px-6 py-3 text-sm font-semibold text-[#101820] tabular-nums whitespace-nowrap shrink-0 aivora-transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AAB9C1]"
              >
                <Phone className="h-4 w-4 text-[#526777]" aria-hidden="true" />
                Call {CONTACT_PHONE_DISPLAY}
              </a>

              <button
                type="button"
                onClick={onBookConsultation}
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-[#526777] bg-white/[0.04] px-6 py-3 text-sm font-medium text-[#F4F1EB] whitespace-nowrap shrink-0 aivora-transition hover:border-[#AAB9C1] hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AAB9C1] cursor-pointer"
              >
                Book a Consultation
                <ArrowRight
                  className="h-4 w-4 text-[#AAB9C1] aivora-transition group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
