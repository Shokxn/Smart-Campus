import { CheckCircle2, XCircle, Clock } from 'lucide-react';
import type { CheckResult } from '@/lib/types';

interface ResultBannerProps {
  result: CheckResult | null;
}

export function ResultBanner({ result }: ResultBannerProps) {
  if (!result) {
    return (
      <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 text-slate-400">
        <Clock className="w-5 h-5 shrink-0" />
        <span className="text-sm">Enter a time interval and press Check to see the result.</span>
      </div>
    );
  }

  if (result.status === 'available') {
    return (
      <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-4">
        <CheckCircle2 className="w-6 h-6 shrink-0 text-emerald-600" />
        <div>
          <p className="text-base font-bold text-emerald-700">Available</p>
          <p className="text-sm text-emerald-600">This time slot is free and meets all requirements.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 px-5 py-4">
      <XCircle className="w-6 h-6 shrink-0 text-rose-600 mt-0.5" />
      <div>
        <p className="text-base font-bold text-rose-700">Unavailable</p>
        <p className="text-sm text-rose-600">{result.reason}</p>
      </div>
    </div>
  );
}
