import { Head, Link, usePage } from '@inertiajs/react';
import { MapPinned, PhoneCall, Shield, ShieldAlert, Users } from 'lucide-react';
import AppLogoIcon from '@/components/app-logo-icon';
import { Button } from '@/components/ui/button';
import { dashboard, login } from '@/routes';
import { register } from '@/routes';

const features = [
    {
        icon: ShieldAlert,
        title: 'One-tap SOS alerts',
        body: 'Send an emergency alert with your available GPS location to the people you trust.',
    },
    {
        icon: MapPinned,
        title: 'Risk-zone map',
        body: 'See reported safety incidents around you before travelling through unfamiliar areas.',
    },
    {
        icon: Users,
        title: 'Trusted contacts',
        body: 'Keep family and friends ready to receive alerts when you need help quickly.',
    },
    {
        icon: PhoneCall,
        title: 'Safety information',
        body: 'Find helplines and practical guidance in one place instead of scattered sources.',
    },
];

export default function Welcome() {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Women Safety Management System" />
            <div className="min-h-screen bg-background text-foreground">
                <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
                    <div className="flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                            <AppLogoIcon className="size-6" />
                        </div>
                        <div>
                            <p className="text-sm font-semibold">
                                Women Safety
                            </p>
                            <p className="text-xs text-muted-foreground">
                                Management System
                            </p>
                        </div>
                    </div>
                    <nav className="flex items-center gap-2">
                        {auth.user ? (
                            <Button asChild>
                                <Link href={dashboard()}>Open dashboard</Link>
                            </Button>
                        ) : (
                            <>
                                <Button variant="ghost" asChild>
                                    <Link href={login()}>Log in</Link>
                                </Button>
                                <Button asChild>
                                    <Link href={register()}>
                                        Create account
                                    </Link>
                                </Button>
                            </>
                        )}
                    </nav>
                </header>

                <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pb-16">
                    <section className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
                        <div className="space-y-6">
                            <p className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
                                <Shield className="size-3.5" />
                                SOS alerts, GPS sharing, and safety maps
                            </p>
                            <h1 className="max-w-xl text-4xl font-semibold tracking-tight md:text-5xl">
                                Help that reaches you when every second matters.
                            </h1>
                            <p className="max-w-xl text-base leading-7 text-muted-foreground">
                                A web-based system for women travelling or
                                visiting unfamiliar places. Share your location,
                                alert trusted contacts, and review reported risk
                                zones from one dashboard.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                {auth.user ? (
                                    <Button size="lg" asChild>
                                        <Link href={dashboard()}>
                                            Go to dashboard
                                        </Link>
                                    </Button>
                                ) : (
                                    <>
                                        <Button size="lg" asChild>
                                            <Link href={register()}>
                                                Get started
                                            </Link>
                                        </Button>
                                        <Button
                                            size="lg"
                                            variant="outline"
                                            asChild
                                        >
                                            <Link href={login()}>
                                                I already have an account
                                            </Link>
                                        </Button>
                                    </>
                                )}
                            </div>
                            <p className="text-sm text-muted-foreground">
                                You can also install Women Safety on your phone
                                home screen and open it like a mobile app.
                            </p>
                        </div>

                        <div className="rounded-3xl border bg-card p-6 shadow-sm">
                            <div className="mb-5 flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground">
                                        Emergency panel
                                    </p>
                                    <p className="font-semibold">
                                        Ready when you need it
                                    </p>
                                </div>
                                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                                    Location available
                                </span>
                            </div>
                            <div className="flex flex-col items-center gap-4 rounded-2xl bg-rose-50 py-8 dark:bg-rose-950/40">
                                <div className="flex size-28 items-center justify-center rounded-full bg-rose-600 text-lg font-bold tracking-wide text-white shadow-lg shadow-rose-600/30">
                                    SOS
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    Hold to alert trusted contacts
                                </p>
                            </div>
                            <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                                <div className="rounded-xl bg-muted p-3">
                                    <p className="text-lg font-semibold">3</p>
                                    <p className="text-xs text-muted-foreground">
                                        Contacts
                                    </p>
                                </div>
                                <div className="rounded-xl bg-muted p-3">
                                    <p className="text-lg font-semibold">6</p>
                                    <p className="text-xs text-muted-foreground">
                                        Reports
                                    </p>
                                </div>
                                <div className="rounded-xl bg-muted p-3">
                                    <p className="text-lg font-semibold">
                                        1145
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        Helpline
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                        {features.map((feature) => (
                            <div
                                key={feature.title}
                                className="rounded-2xl border bg-card p-5 shadow-sm"
                            >
                                <div className="mb-4 flex size-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                                    <feature.icon className="size-5" />
                                </div>
                                <h2 className="mb-2 font-semibold">
                                    {feature.title}
                                </h2>
                                <p className="text-sm leading-6 text-muted-foreground">
                                    {feature.body}
                                </p>
                            </div>
                        ))}
                    </section>
                </main>
            </div>
        </>
    );
}
