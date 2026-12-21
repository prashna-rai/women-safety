import { Head, Link } from '@inertiajs/react';
import { MapPin, Phone, ShieldAlert } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { trustedContacts } from '@/lib/mock-data';

type LocationState = {
    status: 'idle' | 'granted' | 'denied';
    label: string;
};

export default function SosPage() {
    const [holding, setHolding] = useState(false);
    const [progress, setProgress] = useState(0);
    const [sent, setSent] = useState(false);
    const [location, setLocation] = useState<LocationState>({
        status: 'idle',
        label: 'Requesting location permission…',
    });
    const timer = useRef<number | null>(null);

    useEffect(() => {
        if (!navigator.geolocation) {
            setLocation({
                status: 'denied',
                label: 'Location is unavailable on this device.',
            });
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                setLocation({
                    status: 'granted',
                    label: `${position.coords.latitude.toFixed(5)}, ${position.coords.longitude.toFixed(5)}`,
                });
            },
            () => {
                setLocation({
                    status: 'denied',
                    label: 'Location permission denied. You can still call saved contacts.',
                });
            },
        );
    }, []);

    const stopHold = () => {
        setHolding(false);
        setProgress(0);
        if (timer.current) {
            window.clearInterval(timer.current);
            timer.current = null;
        }
    };

    const startHold = () => {
        if (sent) {
            return;
        }

        setHolding(true);
        const started = Date.now();
        timer.current = window.setInterval(() => {
            const value = Math.min(((Date.now() - started) / 2000) * 100, 100);
            setProgress(value);
            if (value >= 100) {
                stopHold();
                setSent(true);
                toast.success('SOS alert prepared for trusted contacts.');
            }
        }, 50);
    };

    return (
        <>
            <Head title="SOS Alert" />
            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Send SOS alert
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Hold the button to share your available GPS location
                        with trusted contacts.
                    </p>
                </div>

                <div className="grid gap-4 xl:grid-cols-[1fr_0.9fr]">
                    <Card className="items-center py-10">
                        <CardContent className="flex w-full flex-col items-center gap-6">
                            <button
                                type="button"
                                onPointerDown={startHold}
                                onPointerUp={stopHold}
                                onPointerLeave={stopHold}
                                className="relative flex size-48 items-center justify-center rounded-full bg-rose-600 text-3xl font-bold tracking-wide text-white shadow-xl shadow-rose-600/30 select-none"
                            >
                                <span
                                    className="absolute inset-0 rounded-full border-4 border-rose-200"
                                    style={{
                                        clipPath: `inset(${100 - progress}% 0 0 0)`,
                                    }}
                                />
                                {sent ? 'SENT' : 'SOS'}
                            </button>
                            <p className="text-sm text-muted-foreground">
                                {sent
                                    ? 'Alert ready. Contacts would receive your location.'
                                    : holding
                                      ? 'Keep holding…'
                                      : 'Press and hold for 2 seconds'}
                            </p>
                            {sent && (
                                <Button
                                    variant="outline"
                                    onClick={() => setSent(false)}
                                >
                                    Reset SOS
                                </Button>
                            )}
                        </CardContent>
                    </Card>

                    <div className="flex flex-col gap-4">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <MapPin className="size-4" />
                                    GPS location
                                </CardTitle>
                                <CardDescription>
                                    Used with the SOS alert when permission is
                                    granted.
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="rounded-xl bg-muted px-3 py-2 text-sm">
                                    {location.label}
                                </p>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <ShieldAlert className="size-4" />
                                    Contacts to notify
                                </CardTitle>
                                <CardDescription>
                                    If location is denied, call these people
                                    directly.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                {trustedContacts.map((contact) => (
                                    <div
                                        key={contact.id}
                                        className="flex items-center justify-between rounded-xl border px-3 py-2"
                                    >
                                        <div>
                                            <p className="text-sm font-medium">
                                                {contact.name}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                {contact.phone}
                                            </p>
                                        </div>
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            asChild
                                        >
                                            <a href={`tel:${contact.phone}`}>
                                                <Phone className="size-4" />
                                                Call
                                            </a>
                                        </Button>
                                    </div>
                                ))}
                                <Button
                                    variant="ghost"
                                    className="w-full"
                                    asChild
                                >
                                    <Link href="/contacts">
                                        Manage trusted contacts
                                    </Link>
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </>
    );
}

SosPage.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'SOS Alert', href: '/sos' },
    ],
};
