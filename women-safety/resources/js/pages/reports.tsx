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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    safetyReports,
    type IncidentCategory,
    type SafetyReport,
} from '@/lib/mock-data';

const categories: IncidentCategory[] = [
    'Harassment',
    'Poor lighting',
    'Unsafe street',
    'Suspicious activity',
    'Other',
];

export default function ReportsPage() {
    const [reports, setReports] = useState<SafetyReport[]>(
        safetyReports.filter((report) => report.reportedBy === 'Prashna Rai'),
    );
    const [form, setForm] = useState({
        title: '',
        category: 'Harassment' as IncidentCategory,
        location: '',
        description: '',
    });

    const submitReport = (event: React.FormEvent) => {
        event.preventDefault();

        if (!form.title || !form.location || !form.description) {
            toast.error('Please complete the report details.');
            return;
        }

        setReports((current) => [
            {
                id: Date.now(),
                title: form.title,
                category: form.category,
                location: form.location,
                area: form.location.split(',')[0] ?? form.location,
                description: form.description,
                risk: 'medium',
                status: 'pending',
                reportedBy: 'Prashna Rai',
                reportedAt: 'Just now',
                x: 50,
                y: 50,
            },
            ...current,
        ]);
        setForm({
            title: '',
            category: 'Harassment',
            location: '',
            description: '',
        });
        toast.success('Report submitted for admin review.');
    };

    return (
        <>
            <Head title="Safety Reports" />
            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Safety reports
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Submit an incident so it can be reviewed and shown on
                        the risk-zone map.
                    </p>
                </div>

                <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
                    <Card>
                        <CardHeader>
                            <CardTitle>New report</CardTitle>
                            <CardDescription>
                                Include the place, category, and what happened.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form
                                className="grid gap-4"
                                onSubmit={submitReport}
                            >
                                <div className="grid gap-2">
                                    <Label htmlFor="title">Title</Label>
                                    <Input
                                        id="title"
                                        value={form.title}
                                        onChange={(event) =>
                                            setForm((current) => ({
                                                ...current,
                                                title: event.target.value,
                                            }))
                                        }
                                        placeholder="Poor lighting near bus stop"
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="category">Category</Label>
                                    <select
                                        id="category"
                                        className="h-9 rounded-md border border-input bg-transparent px-3 text-sm"
                                        value={form.category}
                                        onChange={(event) =>
                                            setForm((current) => ({
                                                ...current,
                                                category: event.target
                                                    .value as IncidentCategory,
                                            }))
                                        }
                                    >
                                        {categories.map((category) => (
                                            <option
                                                key={category}
                                                value={category}
                                            >
                                                {category}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="location">Location</Label>
                                    <Input
                                        id="location"
                                        value={form.location}
                                        onChange={(event) =>
                                            setForm((current) => ({
                                                ...current,
                                                location: event.target.value,
                                            }))
                                        }
                                        placeholder="Thamel, Kathmandu"
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="description">
                                        Description
                                    </Label>
                                    <textarea
                                        id="description"
                                        className="min-h-28 rounded-md border border-input bg-transparent px-3 py-2 text-sm"
                                        value={form.description}
                                        onChange={(event) =>
                                            setForm((current) => ({
                                                ...current,
                                                description: event.target.value,
                                            }))
                                        }
                                        placeholder="Describe the safety concern"
                                    />
                                </div>
                                <Button type="submit">Submit report</Button>
                            </form>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>My reports</CardTitle>
                            <CardDescription>
                                Pending reports wait for admin verification.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {reports.map((report) => (
                                <div
                                    key={report.id}
                                    className="rounded-xl border px-4 py-3"
                                >
                                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                                        <p className="font-medium">
                                            {report.title}
                                        </p>
                                        <div className="flex gap-2">
                                            <RiskBadge risk={report.risk} />
                                            <StatusBadge
                                                status={report.status}
                                            />
                                        </div>
                                    </div>
                                    <p className="text-sm text-muted-foreground">
                                        {report.location} · {report.reportedAt}
                                    </p>
                                    <p className="mt-2 text-sm">
                                        {report.description}
                                    </p>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}

ReportsPage.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Safety Reports', href: '/reports' },
    ],
};
