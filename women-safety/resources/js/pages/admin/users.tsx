import { Head } from '@inertiajs/react';
import { useState } from 'react';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { appUsers, type AppUser } from '@/lib/mock-data';

export default function AdminUsersPage() {
    const [users, setUsers] = useState<AppUser[]>(appUsers);

    const toggleStatus = (id: number) => {
        setUsers((current) =>
            current.map((user) =>
                user.id === id
                    ? {
                          ...user,
                          status:
                              user.status === 'active' ? 'suspended' : 'active',
                      }
                    : user,
            ),
        );
        toast.success('User status updated.');
    };

    return (
        <>
            <Head title="Manage Users" />
            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Manage users
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Review accounts and suspend access when needed.
                    </p>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Registered users</CardTitle>
                        <CardDescription>
                            Sample accounts for the admin UI.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {users.map((user) => (
                            <div
                                key={user.id}
                                className="flex flex-col gap-3 rounded-xl border p-4 lg:flex-row lg:items-center lg:justify-between"
                            >
                                <div>
                                    <p className="font-medium">{user.name}</p>
                                    <p className="text-sm text-muted-foreground">
                                        {user.email} · {user.role} ·{' '}
                                        {user.contacts}{' '}
                                        {user.contacts === 1
                                            ? 'contact'
                                            : 'contacts'}{' '}
                                        · {user.reports}{' '}
                                        {user.reports === 1
                                            ? 'report'
                                            : 'reports'}
                                    </p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Badge
                                        variant={
                                            user.status === 'active'
                                                ? 'secondary'
                                                : 'destructive'
                                        }
                                        className="capitalize"
                                    >
                                        {user.status}
                                    </Badge>
                                    {user.role === 'admin' ? (
                                        <span className="text-xs text-muted-foreground">
                                            Protected
                                        </span>
                                    ) : (
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            onClick={() =>
                                                toggleStatus(user.id)
                                            }
                                        >
                                            {user.status === 'active'
                                                ? 'Suspend'
                                                : 'Activate'}
                                        </Button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

AdminUsersPage.layout = {
    breadcrumbs: [
        { title: 'Admin', href: '/admin' },
        { title: 'Users', href: '/admin/users' },
    ],
};
