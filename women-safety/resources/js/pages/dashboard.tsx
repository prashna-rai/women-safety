import { Head, Link } from '@inertiajs/react';
import { MapPinned, Phone, ShieldAlert, Users } from 'lucide-react';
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
import { recentAlerts, safetyReports, trustedContacts } from '@/lib/mock-data';

export default function Dashboard() {
    return (
        <>
            <Head title="Dashboard" />
            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Stay aware. Get help fast.
                        </h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Send an SOS, share GPS location, or check nearby
                            reported risk zones.
                        </p>
                    </div>
                    <Button asChild className="bg-rose-600 hover:bg-rose-700">
                        <Link href="/sos">
                            <ShieldAlert className="size-4" />
                            Open SOS
                        </Link>
                    </Button>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                    <Card>
                        <CardHeader className="pb-2">
                            <CardDescription>Trusted contacts</CardDescription>
                            <CardTitle className="text-3xl">
                                {trustedContacts.length}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm text-muted-foreground">
                            Ready to receive SOS alerts with your location.
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="pb-2">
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
                        <CardContent className="text-sm text-muted-foreground">
                            Shown on the risk-zone map after admin review.
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="pb-2">
                            <CardDescription>Location access</CardDescription>
                            <CardTitle className="text-3xl">On</CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm text-muted-foreground">
                            GPS can be shared with SOS alerts when permitted.
                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-4 xl:grid-cols-[1.3fr_0.7fr]">
                    <Card className="py-5">
                        <CardHeader>
                            <div className="flex items-center justify-between gap-3">
                                <div>
                                    <CardTitle>Nearby risk zones</CardTitle>
                                    <CardDescription>
                                        Reported incidents around Kathmandu
                                    </CardDescription>
                                </div>
                                <Button variant="outline" size="sm" asChild>
                                    <Link href="/map">
                                        <MapPinned className="size-4" />
                                        Full map
                                    </Link>
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <MapCanvas
                                reports={safetyReports.filter(
                                    (report) => report.status === 'verified',
                                )}
                                className="h-72"
                            />
                        </CardContent>
                    </Card>

                    <div className="flex flex-col gap-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Trusted contacts</CardTitle>
                                <CardDescription>
                                    People notified during an emergency
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                {trustedContacts.map((contact) => (
                                    <div
                                        key={contact.id}
                                        className="flex items-center justify-between rounded-xl bg-muted/70 px-3 py-2"
                                    >
                                        <div>
                                            <p className="text-sm font-medium">
                                                {contact.name}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                {contact.relationship} ·{' '}
                                                {contact.phone}
                                            </p>
                                        </div>
                                        <Button
                                            size="icon"
                                            variant="ghost"
                                            asChild
                                        >
                                            <a href={`tel:${contact.phone}`}>
                                                <Phone className="size-4" />
                                            </a>
                                        </Button>
                                    </div>
                                ))}
                                <Button
                                    variant="outline"
                                    className="w-full"
                                    asChild
                                >
                                    <Link href="/contacts">
                                        <Users className="size-4" />
                                        Manage contacts
                                    </Link>
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Recent SOS activity</CardTitle>
                        <CardDescription>
                            Sample alerts for this UI preview
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {recentAlerts.map((alert) => (
                            <div
                                key={alert.id}
                                className="flex flex-col justify-between gap-2 rounded-xl border px-4 py-3 md:flex-row md:items-center"
                            >
                                <div>
                                    <p className="font-medium">{alert.user}</p>
                                    <p className="text-sm text-muted-foreground">
                                        {alert.location} · {alert.sentAt}
                                    </p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-xs text-muted-foreground">
                                        {alert.contactsNotified} contacts
                                    </span>
                                    <StatusBadge status={alert.status} />
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                <div className="grid gap-4 md:grid-cols-3">
                    {safetyReports.slice(0, 3).map((report) => (
                        <Card key={report.id} className="py-5">
                            <CardHeader>
                                <div className="flex items-start justify-between gap-2">
                                    <CardTitle className="text-base">
                                        {report.title}
                                    </CardTitle>
                                    <RiskBadge risk={report.risk} />
                                </div>
                                <CardDescription>
                                    {report.location}
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="text-sm text-muted-foreground">
                                {report.category}
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: '/dashboard',
        },
    ],
};
