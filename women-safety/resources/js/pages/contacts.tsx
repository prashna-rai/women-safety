import { Head } from '@inertiajs/react';
import { Pencil, Phone, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { trustedContacts, type TrustedContact } from '@/lib/mock-data';

const emptyForm = {
    name: '',
    phone: '',
    relationship: '',
};

export default function ContactsPage() {
    const [contacts, setContacts] = useState<TrustedContact[]>(trustedContacts);
    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState<TrustedContact | null>(null);
    const [form, setForm] = useState(emptyForm);

    const openCreate = () => {
        setEditing(null);
        setForm(emptyForm);
        setOpen(true);
    };

    const openEdit = (contact: TrustedContact) => {
        setEditing(contact);
        setForm({
            name: contact.name,
            phone: contact.phone,
            relationship: contact.relationship,
        });
        setOpen(true);
    };

    const saveContact = () => {
        if (!form.name || !form.phone) {
            toast.error('Name and phone number are required.');
            return;
        }

        if (editing) {
            setContacts((current) =>
                current.map((contact) =>
                    contact.id === editing.id
                        ? { ...contact, ...form }
                        : contact,
                ),
            );
            toast.success('Contact updated.');
        } else {
            setContacts((current) => [
                ...current,
                {
                    id: Date.now(),
                    notifyOnSos: true,
                    ...form,
                },
            ]);
            toast.success('Trusted contact added.');
        }

        setOpen(false);
    };

    const removeContact = (id: number) => {
        setContacts((current) =>
            current.filter((contact) => contact.id !== id),
        );
        toast.success('Contact removed.');
    };

    return (
        <>
            <Head title="Trusted Contacts" />
            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Trusted contacts
                        </h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            These people receive SOS alerts and GPS location
                            when you need help.
                        </p>
                    </div>
                    <Button onClick={openCreate}>
                        <Plus className="size-4" />
                        Add contact
                    </Button>
                </div>

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {contacts.map((contact) => (
                        <Card key={contact.id}>
                            <CardHeader>
                                <CardTitle>{contact.name}</CardTitle>
                                <CardDescription>
                                    {contact.relationship}
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <p className="text-sm">{contact.phone}</p>
                                <p className="text-xs text-muted-foreground">
                                    {contact.notifyOnSos
                                        ? 'Notified automatically during SOS'
                                        : 'Manual contact only'}
                                </p>
                                <div className="flex gap-2">
                                    <Button size="sm" variant="outline" asChild>
                                        <a href={`tel:${contact.phone}`}>
                                            <Phone className="size-4" />
                                            Call
                                        </a>
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => openEdit(contact)}
                                    >
                                        <Pencil className="size-4" />
                                        Edit
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="ghost"
                                        onClick={() =>
                                            removeContact(contact.id)
                                        }
                                    >
                                        <Trash2 className="size-4" />
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>

            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>
                            {editing ? 'Edit contact' : 'Add trusted contact'}
                        </DialogTitle>
                        <DialogDescription>
                            Saved contacts can be notified with your location
                            during an SOS alert.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="name">Full name</Label>
                            <Input
                                id="name"
                                value={form.name}
                                onChange={(event) =>
                                    setForm((current) => ({
                                        ...current,
                                        name: event.target.value,
                                    }))
                                }
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="phone">Phone number</Label>
                            <Input
                                id="phone"
                                value={form.phone}
                                onChange={(event) =>
                                    setForm((current) => ({
                                        ...current,
                                        phone: event.target.value,
                                    }))
                                }
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="relationship">Relationship</Label>
                            <Input
                                id="relationship"
                                value={form.relationship}
                                onChange={(event) =>
                                    setForm((current) => ({
                                        ...current,
                                        relationship: event.target.value,
                                    }))
                                }
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button
                            variant="outline"
                            onClick={() => setOpen(false)}
                        >
                            Cancel
                        </Button>
                        <Button onClick={saveContact}>Save contact</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}

ContactsPage.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Trusted Contacts', href: '/contacts' },
    ],
};
