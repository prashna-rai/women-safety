import { useCallback, useEffect, useState } from 'react';

type BeforeInstallPromptEvent = Event & {
    prompt: () => Promise<void>;
    userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
};

const DISMISS_KEY = 'women-safety-pwa-install-dismissed';

function isStandaloneDisplay(): boolean {
    if (typeof window === 'undefined') {
        return false;
    }

    const nav = window.navigator as Navigator & { standalone?: boolean };

    return (
        window.matchMedia('(display-mode: standalone)').matches ||
        nav.standalone === true
    );
}

function isIosDevice(): boolean {
    if (typeof window === 'undefined') {
        return false;
    }

    return /iphone|ipad|ipod/i.test(window.navigator.userAgent);
}

export function registerServiceWorker(): void {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
        return;
    }

    const register = (): void => {
        void navigator.serviceWorker.register('/sw.js').catch(() => {
            // The website still works if the browser blocks service workers.
        });
    };

    if (document.readyState === 'complete') {
        register();
        return;
    }

    window.addEventListener('load', register, { once: true });
}

export function usePwaInstall() {
    const [deferredPrompt, setDeferredPrompt] =
        useState<BeforeInstallPromptEvent | null>(null);
    const [installed, setInstalled] = useState(false);
    const [dismissed, setDismissed] = useState(false);
    const [ios, setIos] = useState(false);

    useEffect(() => {
        setInstalled(isStandaloneDisplay());
        setIos(isIosDevice());
        setDismissed(localStorage.getItem(DISMISS_KEY) === 'true');

        const onBeforeInstall = (event: Event) => {
            event.preventDefault();
            setDeferredPrompt(event as BeforeInstallPromptEvent);
        };

        const onInstalled = () => {
            setInstalled(true);
            setDeferredPrompt(null);
        };

        window.addEventListener('beforeinstallprompt', onBeforeInstall);
        window.addEventListener('appinstalled', onInstalled);

        return () => {
            window.removeEventListener('beforeinstallprompt', onBeforeInstall);
            window.removeEventListener('appinstalled', onInstalled);
        };
    }, []);

    const install = useCallback(async (): Promise<boolean> => {
        if (!deferredPrompt) {
            return false;
        }

        await deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        setDeferredPrompt(null);

        if (choice.outcome === 'accepted') {
            setInstalled(true);
            return true;
        }

        return false;
    }, [deferredPrompt]);

    const dismiss = useCallback(() => {
        localStorage.setItem(DISMISS_KEY, 'true');
        setDismissed(true);
    }, []);

    return {
        canPrompt: deferredPrompt !== null,
        dismissed,
        dismiss,
        install,
        installed,
        ios,
        showIosHint: ios && !installed,
    };
}
