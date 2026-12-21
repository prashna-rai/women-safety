import { Head, Link } from '@inertiajs/react';
import { StatusBadge } from '@/components/safety/map-canvas';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { appUsers, recentAlerts, safetyReports } from '@/lib/mock-data';

export default function AdminDashboard() {
    const pending = safetyReports.filter(
        (report) => report.status === 'pending',
    ).length;

    return (
        <>
            <Head title="Admin Dashboard" />
            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Admin overview
                        </h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Review safety reports, manage users, and monitor SOS
                            activity.
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" asChild>
                            <Link href="/admin/reports">Manage reports</Link>
                        </Button>
                        <Button asChild>
                            <Link href="/admin/users">Manage users</Link>
                        </Button>
                    </div>
                </div>

                <div className="grid gap-4 md:grid-cols-4">
                    <Card>
                        <CardHeader>
                            <CardDescription>Users</CardDescription>
                            <CardTitle className="text-3xl">
                                {appUsers.length}
                            </CardTitle>
                        </CardHeader>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardDescription>Pending reports</CardDescription>
                            <CardTitle className="text-3xl">
                                {pending}
                            </CardTitle>
                        </CardHeader>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardDescription>Verified reports</CardDescription>
                            <CardTitle className="text-3xl">
                                {
                                    safetyReports.filter(
                                        (report) =>
                                            report.status === 'verified',
                                    ).length
                                }
                            </CardTitle>
                        </CardHeader>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardDescription>Active SOS</CardDescription>
                            <CardTitle className="text-3xl">
                                {
                                    recentAlerts.filter(
                                        (alert) => alert.status === 'active',
                                    ).length
                                }
                            </CardTitle>
                        </CardHeader>
                    </Card>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Latest reports awaiting review</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {safetyReports
                            .filter((report) => report.status === 'pending')
                            .map((report) => (
                                <div
                                    key={report.id}
                                    className="flex flex-col justify-between gap-2 rounded-xl border px-4 py-3 md:flex-row md:items-center"
                                >
                                    <div>
                                        <p className="font-medium">
                                            {report.title}
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            {report.location} ·{' '}
                                            {report.reportedBy}
                                        </p>
                                    </div>
                                    <StatusBadge status={report.status} />
                                </div>
                            ))}
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

AdminDashboard.layout = {
    breadcrumbs: [
        { title: 'Admin', href: '/admin' },
        { title: 'Overview', href: '/admin' },
    ],
};
