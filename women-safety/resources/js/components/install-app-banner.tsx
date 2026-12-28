import { Download, Share, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePwaInstall } from '@/hooks/use-pwa-install';

export function InstallAppBanner() {
    const { canPrompt, dismissed, dismiss, install, installed, showIosHint } =
        usePwaInstall();

    if (installed || dismissed || (!canPrompt && !showIosHint)) {
        return null;
    }

    return (
        <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <div className="pointer-events-auto mx-auto flex max-w-lg items-start gap-3 rounded-2xl border bg-card p-4 shadow-lg">
                <div className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    {showIosHint && !canPrompt ? (
                        <Share className="size-5" />
                    ) : (
                        <Download className="size-5" />
                    )}
                </div>
                <div className="min-w-0 flex-1">
                    <p className="font-medium">Install Women Safety</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                        {showIosHint && !canPrompt
                            ? 'On iPhone, tap Share, then Add to Home Screen to use this as an app.'
                            : 'Add this app to your home screen for faster SOS access.'}
                    </p>
                    {canPrompt && (
                        <Button
                            className="mt-3"
                            size="sm"
                            onClick={() => {
                                void install();
                            }}
                        >
                            Install app
                        </Button>
                    )}
                </div>
                <Button
                    variant="ghost"
                    size="icon"
                    className="size-8 shrink-0"
                    onClick={dismiss}
                    aria-label="Dismiss install prompt"
                >
                    <X className="size-4" />
                </Button>
            </div>
        </div>
    );
}
