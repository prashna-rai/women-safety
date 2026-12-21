export type RiskLevel = 'low' | 'medium' | 'high';
export type ReportStatus = 'pending' | 'verified' | 'rejected';
export type IncidentCategory =
    | 'Harassment'
    | 'Poor lighting'
    | 'Unsafe street'
    | 'Suspicious activity'
    | 'Other';

export type TrustedContact = {
    id: number;
    name: string;
    phone: string;
    relationship: string;
    notifyOnSos: boolean;
};

export type SafetyReport = {
    id: number;
    title: string;
    category: IncidentCategory;
    location: string;
    area: string;
    description: string;
    risk: RiskLevel;
    status: ReportStatus;
    reportedBy: string;
    reportedAt: string;
    x: number;
    y: number;
};

export type SosAlert = {
    id: number;
    user: string;
    location: string;
    status: 'active' | 'resolved';
    sentAt: string;
    contactsNotified: number;
};

export type AppUser = {
    id: number;
    name: string;
    email: string;
    role: 'user' | 'admin';
    status: 'active' | 'suspended';
    contacts: number;
    reports: number;
    joinedAt: string;
};

export const trustedContacts: TrustedContact[] = [
    {
        id: 1,
        name: 'Asha Rai',
        phone: '9801112233',
        relationship: 'Sister',
        notifyOnSos: true,
    },
    {
        id: 2,
        name: 'Nisha Sharma',
        phone: '9812345678',
        relationship: 'Friend',
        notifyOnSos: true,
    },
    {
        id: 3,
        name: 'Suman Rai',
        phone: '9841001122',
        relationship: 'Parent',
        notifyOnSos: true,
    },
];

export const safetyReports: SafetyReport[] = [
    {
        id: 1,
        title: 'Poor street lighting near bus stop',
        category: 'Poor lighting',
        location: 'Thamel, Kathmandu',
        area: 'Thamel',
        description:
            'The lane behind the main chowk stays dark after 8 PM. Several women reported feeling unsafe walking alone.',
        risk: 'high',
        status: 'verified',
        reportedBy: 'Prashna Rai',
        reportedAt: 'Today, 6:40 PM',
        x: 38,
        y: 28,
    },
    {
        id: 2,
        title: 'Harassment reports near night market',
        category: 'Harassment',
        location: 'New Road, Kathmandu',
        area: 'New Road',
        description:
            'Multiple comments about unwanted following near the crowded market stretch after evening hours.',
        risk: 'high',
        status: 'verified',
        reportedBy: 'Maya Gurung',
        reportedAt: 'Yesterday, 9:12 PM',
        x: 52,
        y: 46,
    },
    {
        id: 3,
        title: 'Isolated footpath after 9 PM',
        category: 'Unsafe street',
        location: 'Baneshwor, Kathmandu',
        area: 'Baneshwor',
        description:
            'The shortcut behind the office block has no shops or CCTV after closing time.',
        risk: 'medium',
        status: 'pending',
        reportedBy: 'Rita Karki',
        reportedAt: 'Today, 8:05 PM',
        x: 68,
        y: 58,
    },
    {
        id: 4,
        title: 'Well-lit campus route',
        category: 'Other',
        location: 'Pulchowk, Lalitpur',
        area: 'Pulchowk',
        description:
            'Campus security and street lights make this path generally safer in the evening.',
        risk: 'low',
        status: 'verified',
        reportedBy: 'Admin review',
        reportedAt: '2 days ago',
        x: 44,
        y: 72,
    },
    {
        id: 5,
        title: 'Suspicious gathering near alley',
        category: 'Suspicious activity',
        location: 'Bouddha, Kathmandu',
        area: 'Bouddha',
        description:
            'A group has been loitering near the unlit alley beside the stupa road for several nights.',
        risk: 'medium',
        status: 'pending',
        reportedBy: 'Sita Maharjan',
        reportedAt: 'Today, 7:22 PM',
        x: 74,
        y: 24,
    },
    {
        id: 6,
        title: 'Broken lights on ring-road stretch',
        category: 'Poor lighting',
        location: 'Koteshwor, Kathmandu',
        area: 'Koteshwor',
        description:
            'Three street lights are out. Pedestrians are using phone flashlights after dusk.',
        risk: 'medium',
        status: 'rejected',
        reportedBy: 'Anisha Thapa',
        reportedAt: '3 days ago',
        x: 80,
        y: 62,
    },
];

export const recentAlerts: SosAlert[] = [
    {
        id: 1,
        user: 'Prashna Rai',
        location: 'Baneshwor, Kathmandu',
        status: 'resolved',
        sentAt: 'Yesterday, 10:18 PM',
        contactsNotified: 3,
    },
    {
        id: 2,
        user: 'Maya Gurung',
        location: 'Thamel, Kathmandu',
        status: 'active',
        sentAt: 'Today, 8:41 PM',
        contactsNotified: 2,
    },
];

export const appUsers: AppUser[] = [
    {
        id: 1,
        name: 'Prashna Rai',
        email: 'prashna@example.com',
        role: 'user',
        status: 'active',
        contacts: 3,
        reports: 2,
        joinedAt: '12 Nov 2026',
    },
    {
        id: 2,
        name: 'Maya Gurung',
        email: 'maya@example.com',
        role: 'user',
        status: 'active',
        contacts: 2,
        reports: 1,
        joinedAt: '18 Nov 2026',
    },
    {
        id: 3,
        name: 'Rita Karki',
        email: 'rita@example.com',
        role: 'user',
        status: 'active',
        contacts: 4,
        reports: 3,
        joinedAt: '21 Nov 2026',
    },
    {
        id: 4,
        name: 'Sita Maharjan',
        email: 'sita@example.com',
        role: 'user',
        status: 'suspended',
        contacts: 1,
        reports: 1,
        joinedAt: '2 Dec 2026',
    },
    {
        id: 5,
        name: 'System Admin',
        email: 'admin@example.com',
        role: 'admin',
        status: 'active',
        contacts: 0,
        reports: 0,
        joinedAt: '1 Nov 2026',
    },
];

export const helplines = [
    {
        name: 'Nepal Police',
        number: '100',
        detail: 'Immediate emergency response',
    },
    {
        name: 'Women Helpline',
        number: '1145',
        detail: 'Support for violence and safety concerns',
    },
    {
        name: 'Ambulance',
        number: '102',
        detail: 'Medical emergency assistance',
    },
    {
        name: 'Child / Women Service',
        number: '104',
        detail: 'National women and children helpline',
    },
];

export const safetyTips = [
    {
        title: 'Share your trip',
        body: 'Tell a trusted contact where you are going and when you expect to arrive.',
    },
    {
        title: 'Keep SOS ready',
        body: 'If you feel unsafe, send an SOS so your saved contacts receive your GPS location.',
    },
    {
        title: 'Check the risk map',
        body: 'Review recently reported zones before travelling through an unfamiliar area.',
    },
    {
        title: 'If location is off',
        body: 'You can still open the dashboard and call your saved emergency contacts manually.',
    },
];
