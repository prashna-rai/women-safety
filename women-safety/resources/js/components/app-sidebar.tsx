import { Link } from '@inertiajs/react';
import {
    LayoutGrid,
    MapPinned,
    PhoneCall,
    Shield,
    ShieldAlert,
    Users,
    FileWarning,
    ClipboardList,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { InstallAppNavButton } from '@/components/install-app-nav-button';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import type { NavItem } from '@/types';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'SOS Alert',
        href: '/sos',
        icon: ShieldAlert,
    },
    {
        title: 'Safety Map',
        href: '/map',
        icon: MapPinned,
    },
    {
        title: 'Trusted Contacts',
        href: '/contacts',
        icon: Users,
    },
    {
        title: 'Safety Reports',
        href: '/reports',
        icon: FileWarning,
    },
    {
        title: 'Safety Info',
        href: '/safety',
        icon: PhoneCall,
    },
];

const adminNavItems: NavItem[] = [
    {
        title: 'Admin Overview',
        href: '/admin',
        icon: Shield,
    },
    {
        title: 'Manage Reports',
        href: '/admin/reports',
        icon: ClipboardList,
    },
    {
        title: 'Manage Users',
        href: '/admin/users',
        icon: Users,
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'Women Helpline 1145',
        href: 'tel:1145',
        icon: PhoneCall,
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} label="Safety" />
                <NavMain items={adminNavItems} label="Admin" />
            </SidebarContent>

            <SidebarFooter>
                <div className="mt-auto">
                    <InstallAppNavButton />
                    <NavFooter items={footerNavItems} />
                </div>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
