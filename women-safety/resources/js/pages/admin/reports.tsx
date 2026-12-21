import { Head } from '@inertiajs/react';
import { useState } from 'react';
import { toast } from 'sonner';
import { RiskBadge, StatusBadge } from '@/components/safety/map-canvas';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    safetyReports,
    type ReportStatus,
    type SafetyReport,
} from '@/lib/mock-data';

export default function AdminReportsPage() {
    const [reports, setReports] = useState<SafetyReport[]>(safetyReports);

    const updateStatus = (id: number, status: ReportStatus) => {
        setReports((current) =>
            current.map((report) =>
                report.id === id ? { ...report, status } : report,
            ),
        );
        toast.success(`Report marked as ${status}.`);
    };

    return (
        <>
            <Head title="Manage Reports" />
            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Manage reports
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Verify genuine incidents so they appear on the public
                        risk-zone map.
                    </p>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Submitted safety reports</CardTitle>
                        <CardDescription>
                            Review each report and update its status.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {reports.map((report) => (
                            <div
                                key={report.id}
                                className="flex flex-col gap-3 rounded-xl border p-4 lg:flex-row lg:items-center lg:justify-between"
                            >
                                <div className="space-y-1">
                                    <p className="font-medium">
                                        {report.title}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        {report.location} · {report.reportedBy}{' '}
                                        · {report.category}
                                    </p>
                                    <div className="flex flex-wrap gap-2 pt-1">
                                        <RiskBadge risk={report.risk} />
                                        <StatusBadge status={report.status} />
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <Button
                                        size="sm"
                                        onClick={() =>
                                            updateStatus(report.id, 'verified')
                                        }
                                    >
                                        Verify
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() =>
                                            updateStatus(report.id, 'rejected')
                                        }
                                    >
                                        Reject
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

AdminReportsPage.layout = {
    breadcrumbs: [
        { title: 'Admin', href: '/admin' },
        { title: 'Reports', href: '/admin/reports' },
    ],
};
