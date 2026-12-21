import { Head } from '@inertiajs/react';
import { Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { helplines, safetyTips } from '@/lib/mock-data';

export default function SafetyPage() {
    return (
        <>
            <Head title="Safety Information" />
            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Safety information
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Helplines and practical guidance in one place.
                    </p>
                </div>

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                    {helplines.map((line) => (
                        <Card key={line.number}>
                            <CardHeader>
                                <CardDescription>{line.name}</CardDescription>
                                <CardTitle className="text-3xl">
                                    {line.number}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <p className="text-sm text-muted-foreground">
                                    {line.detail}
                                </p>
                                <Button className="w-full" asChild>
                                    <a href={`tel:${line.number}`}>
                                        <Phone className="size-4" />
                                        Call now
                                    </a>
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    {safetyTips.map((tip) => (
                        <Card key={tip.title}>
                            <CardHeader>
                                <CardTitle>{tip.title}</CardTitle>
                            </CardHeader>
                            <CardContent className="text-sm leading-6 text-muted-foreground">
                                {tip.body}
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </>
    );
}

SafetyPage.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Safety Information', href: '/safety' },
    ],
};
