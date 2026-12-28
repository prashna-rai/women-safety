import { Download, Smartphone } from 'lucide-react';
import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';
import { usePwaInstall } from '@/hooks/use-pwa-install';

export function InstallAppPanel() {
    const { canPrompt, install, installed, ios } = usePwaInstall();

    return (
        <div className="space-y-4">
            <Heading
                variant="small"
                title="Install as a mobile app"
                description="Use Women Safety from your home screen without an app store."
            />

            <div className="rounded-xl border bg-card p-4">
                <div className="flex items-start gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                        <Smartphone className="size-5" />
                    </div>
                    <div className="space-y-3 text-sm">
                        {installed ? (
                            <p>
                                This device is already running Women Safety as
                                an installed app.
                            </p>
                        ) : (
                            <>
                                <p className="text-muted-foreground">
                                    The same website can be added to Android and
                                    iPhone home screens. It opens full screen,
                                    like a normal app.
                                </p>
                                {canPrompt ? (
                                    <Button
                                        size="sm"
                                        onClick={() => {
                                            void install();
                                        }}
                                    >
                                        <Download className="size-4" />
                                        Install app
                                    </Button>
                                ) : ios ? (
                                    <p>
                                        On iPhone or iPad, open this page in
                                        Safari, tap Share, then choose{' '}
                                        <span className="font-medium text-foreground">
                                            Add to Home Screen
                                        </span>
                                        .
                                    </p>
                                ) : (
                                    <p>
                                        In Chrome or Edge, use the install icon
                                        in the address bar, or open the browser
                                        menu and choose{' '}
                                        <span className="font-medium text-foreground">
                                            Install app
                                        </span>
                                        .
                                    </p>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
