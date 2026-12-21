import { Head, Link } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import {
    MapCanvas,
    RiskBadge,
    StatusBadge,
} from '@/components/safety/map-canvas';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { safetyReports, type RiskLevel } from '@/lib/mock-data';

const filters: Array<'all' | RiskLevel> = ['all', 'low', 'medium', 'high'];

export default function MapPage() {
    const [risk, setRisk] = useState<'all' | RiskLevel>('all');
    const verified = safetyReports.filter(
        (report) => report.status === 'verified',
    );
    const visible = useMemo(
        () =>
            verified.filter((report) =>
                risk === 'all' ? true : report.risk === risk,
            ),
        [risk, verified],
    );
    const [selectedId, setSelectedId] = useState<number | null>(
        visible[0]?.id ?? null,
    );
    const selected =
        visible.find((report) => report.id === selectedId) ?? visible[0];

    return (
        <>
            <Head title="Safety Map" />
            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Risk-zone map
                        </h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            View verified safety reports. Risk can later be
                            classified from nearby historical incidents.
                        </p>
                    </div>
                    <Button asChild>
                        <Link href="/reports">Submit a report</Link>
                    </Button>
                </div>

                <div className="flex flex-wrap gap-2">
                    {filters.map((filter) => (
                        <Button
                            key={filter}
                            size="sm"
                            variant={risk === filter ? 'default' : 'outline'}
                            onClick={() => setRisk(filter)}
                            className="capitalize"
                        >
                            {filter}
                        </Button>
                    ))}
                </div>

                <div className="grid gap-4 xl:grid-cols-[1.4fr_0.8fr]">
                    <MapCanvas
                        reports={visible}
                        selectedId={selected?.id}
                        onSelect={(report) => setSelectedId(report.id)}
                        className="min-h-[420px]"
                    />

                    <div className="flex flex-col gap-4">
                        {selected && (
                            <Card>
                                <CardHeader>
                                    <div className="flex items-start justify-between gap-2">
                                        <CardTitle>{selected.title}</CardTitle>
                                        <RiskBadge risk={selected.risk} />
                                    </div>
                                    <CardDescription>
                                        {selected.location}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-3 text-sm">
                                    <p>{selected.description}</p>
                                    <div className="flex items-center gap-2">
                                        <StatusBadge status={selected.status} />
                                        <span className="text-muted-foreground">
                                            {selected.category}
                                        </span>
                                    </div>
                                </CardContent>
                            </Card>
                        )}

                        <Card>
                            <CardHeader>
                                <CardTitle>Reported zones</CardTitle>
                                <CardDescription>
                                    Select a pin or a report to inspect it.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                {visible.map((report) => (
                                    <button
                                        key={report.id}
                                        type="button"
                                        onClick={() => setSelectedId(report.id)}
                                        className="w-full rounded-xl border px-3 py-2 text-left hover:bg-muted/60"
                                    >
                                        <div className="flex items-center justify-between gap-2">
                                            <p className="text-sm font-medium">
                                                {report.area}
                                            </p>
                                            <RiskBadge risk={report.risk} />
                                        </div>
                                        <p className="text-xs text-muted-foreground">
                                            {report.category}
                                        </p>
                                    </button>
                                ))}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </>
    );
}

MapPage.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Safety Map', href: '/map' },
    ],
};
