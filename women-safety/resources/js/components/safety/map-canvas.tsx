import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { RiskLevel, SafetyReport } from '@/lib/mock-data';

const riskStyles: Record<RiskLevel, string> = {
    low: 'bg-emerald-500',
    medium: 'bg-amber-500',
    high: 'bg-rose-600',
};

type MapCanvasProps = {
    reports: SafetyReport[];
    selectedId?: number | null;
    onSelect?: (report: SafetyReport) => void;
    className?: string;
};

export function MapCanvas({
    reports,
    selectedId,
    onSelect,
    className,
}: MapCanvasProps) {
    return (
        <div
            className={cn(
                'relative overflow-hidden rounded-2xl border bg-[#e7eef4] dark:bg-[#1a2430]',
                className,
            )}
        >
            <svg
                viewBox="0 0 800 520"
                className="h-full w-full"
                role="img"
                aria-label="Kathmandu safety map"
            >
                <rect
                    width="800"
                    height="520"
                    fill="currentColor"
                    className="text-[#dce7ef] dark:text-[#1a2430]"
                />
                <path
                    d="M0 120 C 140 80, 220 160, 340 130 C 470 98, 560 170, 800 110 L 800 0 L 0 0 Z"
                    fill="#c5d6c8"
                    className="dark:fill-[#24352c]"
                />
                <path
                    d="M0 520 C 180 430, 260 470, 400 410 C 560 340, 640 400, 800 360 L 800 520 Z"
                    fill="#c9d7c4"
                    className="dark:fill-[#24352c]"
                />
                <path
                    d="M40 300 C 160 260, 240 340, 360 300 C 500 250, 620 330, 780 280"
                    fill="none"
                    stroke="#9bb0c4"
                    strokeWidth="18"
                    className="dark:stroke-[#334155]"
                />
                <path
                    d="M80 80 C 180 180, 220 240, 300 360 C 360 450, 420 470, 520 500"
                    fill="none"
                    stroke="#9bb0c4"
                    strokeWidth="14"
                    className="dark:stroke-[#334155]"
                />
                <path
                    d="M700 40 C 620 140, 580 220, 540 300 C 500 380, 460 430, 400 500"
                    fill="none"
                    stroke="#b7c6d4"
                    strokeWidth="10"
                    className="dark:stroke-[#2b3a4a]"
                />
                <circle
                    cx="310"
                    cy="210"
                    r="46"
                    fill="#b7cfe0"
                    className="dark:fill-[#243447]"
                />
                <text
                    x="248"
                    y="214"
                    className="fill-slate-600 text-[18px] dark:fill-slate-300"
                >
                    Kathmandu
                </text>
                <text
                    x="300"
                    y="390"
                    className="fill-slate-600 text-[16px] dark:fill-slate-300"
                >
                    Lalitpur
                </text>
                <text
                    x="560"
                    y="150"
                    className="fill-slate-600 text-[16px] dark:fill-slate-300"
                >
                    Bouddha
                </text>
            </svg>

            {reports.map((report) => (
                <button
                    key={report.id}
                    type="button"
                    onClick={() => onSelect?.(report)}
                    className={cn(
                        'absolute size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-md transition hover:scale-125',
                        riskStyles[report.risk],
                        selectedId === report.id &&
                            'scale-125 ring-4 ring-white/80',
                    )}
                    style={{ left: `${report.x}%`, top: `${report.y}%` }}
                    aria-label={report.title}
                />
            ))}

            <div className="absolute bottom-3 left-3 flex flex-wrap gap-2 rounded-xl bg-background/90 p-2 text-xs shadow-sm backdrop-blur">
                <Badge variant="outline" className="gap-1.5">
                    <span className="size-2 rounded-full bg-emerald-500" />
                    Low
                </Badge>
                <Badge variant="outline" className="gap-1.5">
                    <span className="size-2 rounded-full bg-amber-500" />
                    Medium
                </Badge>
                <Badge variant="outline" className="gap-1.5">
                    <span className="size-2 rounded-full bg-rose-600" />
                    High
                </Badge>
            </div>
        </div>
    );
}

export function RiskBadge({ risk }: { risk: RiskLevel }) {
    const styles: Record<RiskLevel, string> = {
        low: 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-300',
        medium: 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-300',
        high: 'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-950 dark:text-rose-300',
    };

    return (
        <Badge variant="outline" className={cn('capitalize', styles[risk])}>
            {risk} risk
        </Badge>
    );
}

export function StatusBadge({
    status,
}: {
    status:
        | 'pending'
        | 'verified'
        | 'rejected'
        | 'active'
        | 'resolved'
        | 'suspended';
}) {
    const styles: Record<string, string> = {
        pending:
            'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-300',
        verified:
            'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-300',
        rejected:
            'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-950 dark:text-rose-300',
        active: 'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-950 dark:text-rose-300',
        resolved:
            'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300',
        suspended:
            'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-950 dark:text-rose-300',
    };

    return (
        <Badge variant="outline" className={cn('capitalize', styles[status])}>
            {status}
        </Badge>
    );
}
