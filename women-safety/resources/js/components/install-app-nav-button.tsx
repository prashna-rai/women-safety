import { Download } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import {
    SidebarGroup,
    SidebarGroupContent,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { useMobileNavigation } from '@/hooks/use-mobile-navigation';
import { usePwaInstall } from '@/hooks/use-pwa-install';

export function InstallAppNavButton() {
    const { canPrompt, install, installed, ios } = usePwaInstall();
    const cleanup = useMobileNavigation();
    const [helpOpen, setHelpOpen] = useState(false);

    if (installed) {
        return null;
    }

    const handleClick = async () => {
        cleanup();

        if (canPrompt) {
            await install();
            return;
        }

        setHelpOpen(true);
    };

    return (
        <>
            <SidebarGroup className="group-data-[collapsible=icon]:p-0">
                <SidebarGroupContent>
                    <SidebarMenu>
                        <SidebarMenuItem>
                            <SidebarMenuButton
                                tooltip="Download app"
                                className="text-neutral-600 hover:text-neutral-800 dark:text-neutral-300 dark:hover:text-neutral-100"
                                onClick={() => {
                                    void handleClick();
                                }}
                            >
                                <Download className="h-5 w-5" />
                                <span>Download app</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    </SidebarMenu>
                </SidebarGroupContent>
            </SidebarGroup>

            <Dialog open={helpOpen} onOpenChange={setHelpOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Download Women Safety</DialogTitle>
                        <DialogDescription>
                            Add this app to your home screen. It opens full
                            screen, like a normal mobile app.
                        </DialogDescription>
                    </DialogHeader>
                    <p className="text-sm text-muted-foreground">
                        {ios
                            ? 'On iPhone or iPad, tap Share, then choose Add to Home Screen.'
                            : 'In Chrome or Edge, use the install icon in the address bar, or open the browser menu and choose Install app.'}
                    </p>
                    <DialogFooter>
                        <Button
                            variant="outline"
                            onClick={() => setHelpOpen(false)}
                        >
                            Close
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}
