import { forbidden } from '../util/errors.js';

export const PERMISSIONS = [
  { key: 'dashboard.view', label: 'View Control Panel and financial summaries', section: 'Control Panel' },
  { key: 'properties.view', label: 'View assigned properties', section: 'Properties' },
  { key: 'units.view', label: 'View houses and occupancy', section: 'Houses' },
  { key: 'units.create', label: 'Add houses', section: 'Houses' },
  { key: 'units.edit', label: 'Edit house details', section: 'Houses' },
  { key: 'units.delete', label: 'Delete vacant houses', section: 'Houses' },
  { key: 'units.vacate', label: 'Vacate a house and archive its tenant', section: 'Houses' },
  { key: 'tenants.view', label: 'View tenant details', section: 'Tenants' },
  { key: 'tenants.create', label: 'Add tenants', section: 'Tenants' },
  { key: 'tenants.edit', label: 'Edit tenant and deposit details', section: 'Tenants' },
  { key: 'tenants.remind', label: 'Send rent reminders', section: 'Tenants' },
  { key: 'finance.manage', label: 'Record payments and update maintenance spend', section: 'Finance' },
  { key: 'pricing.view', label: 'View rent prices', section: 'Pricing' },
  { key: 'pricing.edit', label: 'Change rent prices', section: 'Pricing' },
  { key: 'broadcast.view', label: 'Open broadcast tools', section: 'Broadcast' },
  { key: 'broadcast.send', label: 'Send tenant broadcasts', section: 'Broadcast' },
  { key: 'archives.view', label: 'View archived tenants', section: 'Archives' },
  { key: 'logs.view', label: 'View activity logs', section: 'Activity logs' },
];

const IMPLIED_PERMISSIONS = {
  'units.create': ['units.view'],
  'units.edit': ['units.view'],
  'units.delete': ['units.view'],
  'units.vacate': ['units.view'],
  'tenants.create': ['tenants.view', 'units.view'],
  'tenants.edit': ['tenants.view'],
  'tenants.remind': ['tenants.view'],
  'pricing.edit': ['pricing.view'],
  'broadcast.send': ['broadcast.view'],
  'finance.manage': ['dashboard.view'],
};

export const hasPermission = (user, permission) => {
  if (['admin', 'landlord'].includes(user?.role)) return true;
  const granted = user?.permissions ?? [];
  return granted.includes(permission)
    || Object.entries(IMPLIED_PERMISSIONS).some(([grant, implied]) => granted.includes(grant) && implied.includes(permission));
};

export const requirePermission = (permission) => (req, _res, next) => {
  if (!hasPermission(req.user, permission)) throw forbidden();
  next();
};

export const requireAnyPermission = (...permissions) => (req, _res, next) => {
  if (!permissions.some((permission) => hasPermission(req.user, permission))) throw forbidden();
  next();
};
