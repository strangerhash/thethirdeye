export type RoleKey =
  | 'Super Admin'
  | 'Organization Admin'
  | 'Security Lead'
  | 'Security Auditor'
  | 'Security Analyst'
  | 'Compliance Lead'
  | 'Compliance Officer'
  | 'Development Lead'
  | 'Developer'
  | 'DevOps Engineer'
  | 'Executive'
  | 'Viewer'
  | 'Support Staff'
  | 'Sales Team'
  | 'Marketing Team';

export const ROLE_VIEWS: Record<RoleKey, string[]> = {
  Executive: ['risk', 'executive'],
  'Organization Admin': ['risk', 'compliance', 'projects', 'audits', 'monitoring', 'exchange', 'alerts', 'auditlog'],
  'Security Lead': ['risk', 'projects', 'audits', 'monitoring', 'exchange', 'alerts'],
  'Security Auditor': ['projects', 'audits'],
  'Security Analyst': ['risk', 'monitoring', 'exchange', 'alerts'],
  'Compliance Lead': ['compliance', 'risk', 'alerts'],
  'Compliance Officer': ['compliance'],
  'Development Lead': ['projects', 'risk'],
  Developer: ['projects'],
  'DevOps Engineer': ['projects', 'risk', 'monitoring', 'alerts'],
  Viewer: ['projects', 'risk'],
  'Super Admin': ['risk', 'compliance', 'projects', 'audits', 'monitoring', 'exchange', 'alerts', 'executive', 'auditlog'],
  'Support Staff': ['projects'],
  'Sales Team': ['projects'],
  'Marketing Team': ['overview'],
};

export type NavItem = { href: string; label: string };
export const ROLE_NAV: Record<RoleKey, NavItem[]> = {
  Executive: [
    { href: '/dashboard/risk', label: 'Risk' },
    { href: '/dashboard/executive', label: 'Executive' },
  ],
  'Organization Admin': [
    { href: '/projects', label: 'Projects' },
    { href: '/dashboard/audits', label: 'Audits' },
    { href: '/dashboard/risk', label: 'Risk' },
    { href: '/dashboard/compliance', label: 'Compliance' },
    { href: '/dashboard/monitoring', label: 'Monitoring' },
    { href: '/dashboard/exchange-security', label: 'Exchange' },
    { href: '/dashboard/alerts', label: 'Alerts' },
    { href: '/dashboard/audit-log', label: 'Audit log' },
    { href: '/dashboard/executive', label: 'Executive' },
  ],
  'Security Lead': [
    { href: '/projects', label: 'Projects' },
    { href: '/dashboard/audits', label: 'Audits' },
    { href: '/dashboard/risk', label: 'Risk' },
    { href: '/dashboard/monitoring', label: 'Monitoring' },
    { href: '/dashboard/exchange-security', label: 'Exchange' },
    { href: '/dashboard/alerts', label: 'Alerts' },
  ],
  'Security Auditor': [
    { href: '/projects', label: 'Projects' },
    { href: '/dashboard/audits', label: 'Audits' },
  ],
  'Security Analyst': [
    { href: '/dashboard/risk', label: 'Risk' },
    { href: '/dashboard/monitoring', label: 'Monitoring' },
    { href: '/dashboard/exchange-security', label: 'Exchange' },
    { href: '/dashboard/alerts', label: 'Alerts' },
  ],
  'Compliance Lead': [
    { href: '/dashboard/risk', label: 'Risk' },
    { href: '/dashboard/compliance', label: 'Compliance' },
    { href: '/dashboard/alerts', label: 'Alerts' },
  ],
  'Compliance Officer': [{ href: '/dashboard/compliance', label: 'Compliance' }],
  'Development Lead': [
    { href: '/projects', label: 'Projects' },
    { href: '/dashboard/risk', label: 'Risk' },
  ],
  Developer: [{ href: '/projects', label: 'Projects' }],
  'DevOps Engineer': [
    { href: '/projects', label: 'Projects' },
    { href: '/dashboard/risk', label: 'Risk' },
    { href: '/dashboard/monitoring', label: 'Monitoring' },
    { href: '/dashboard/alerts', label: 'Alerts' },
  ],
  Viewer: [
    { href: '/projects', label: 'Projects' },
    { href: '/dashboard/risk', label: 'Risk' },
  ],
  'Super Admin': [
    { href: '/projects', label: 'Projects' },
    { href: '/dashboard/audits', label: 'Audits' },
    { href: '/dashboard/risk', label: 'Risk' },
    { href: '/dashboard/compliance', label: 'Compliance' },
    { href: '/dashboard/monitoring', label: 'Monitoring' },
    { href: '/dashboard/exchange-security', label: 'Exchange' },
    { href: '/dashboard/alerts', label: 'Alerts' },
    { href: '/dashboard/audit-log', label: 'Audit log' },
    { href: '/dashboard/executive', label: 'Executive' },
  ],
  'Support Staff': [{ href: '/projects', label: 'Projects' }],
  'Sales Team': [{ href: '/projects', label: 'Projects' }],
  'Marketing Team': [{ href: '/dashboard', label: 'Overview' }],
};

const READ_ONLY_ROLES: RoleKey[] = ['Viewer', 'Executive', 'Marketing Team'];
const CAN_CREATE_AUDIT_ROLES: RoleKey[] = [
  'Super Admin',
  'Organization Admin',
  'Security Lead',
  'Security Auditor',
  'Development Lead',
  'Developer',
  'DevOps Engineer',
  'Support Staff',
  'Sales Team',
];

export function canCreateProject(role: string): boolean {
  return !READ_ONLY_ROLES.includes(role as RoleKey);
}

export function canCreateAuditRequest(role: string): boolean {
  return CAN_CREATE_AUDIT_ROLES.includes(role as RoleKey);
}

export function getNavForRole(role: string): NavItem[] {
  return ROLE_NAV[role as RoleKey] ?? [{ href: '/projects', label: 'Projects' }, { href: '/dashboard/risk', label: 'Risk' }];
}

export function getViewsForRole(role: string): string[] {
  return ROLE_VIEWS[role as RoleKey] ?? ['projects', 'risk'];
}
