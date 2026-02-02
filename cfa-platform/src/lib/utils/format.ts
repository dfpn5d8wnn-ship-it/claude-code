import { format, formatDistanceToNow } from 'date-fns';

/**
 * Format currency
 */
export function formatCurrency(
  amount: number,
  currency: string = 'AUD',
  locale: string = 'en-AU'
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format weight
 */
export function formatWeight(weight: number, unit: 'kg' | 'tonnes' = 'kg'): string {
  if (unit === 'tonnes') {
    return `${weight.toLocaleString()} t`;
  }
  if (weight >= 1000) {
    return `${(weight / 1000).toFixed(1)} t`;
  }
  return `${weight.toLocaleString()} kg`;
}

/**
 * Format date
 */
export function formatDate(date: Date | string, formatStr: string = 'dd MMM yyyy'): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return format(d, formatStr);
}

/**
 * Format date with time
 */
export function formatDateTime(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return format(d, 'dd MMM yyyy, HH:mm');
}

/**
 * Format relative time
 */
export function formatRelativeTime(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return formatDistanceToNow(d, { addSuffix: true });
}

/**
 * Format distance in kilometers
 */
export function formatDistance(km: number): string {
  if (km < 1) {
    return `${Math.round(km * 1000)} m`;
  }
  return `${km.toLocaleString()} km`;
}

/**
 * Format phone number (Australian)
 */
export function formatPhoneNumber(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 10) {
    return `${cleaned.slice(0, 4)} ${cleaned.slice(4, 7)} ${cleaned.slice(7)}`;
  }
  return phone;
}

/**
 * Format ABN (Australian Business Number)
 */
export function formatABN(abn: string): string {
  const cleaned = abn.replace(/\D/g, '');
  if (cleaned.length === 11) {
    return `${cleaned.slice(0, 2)} ${cleaned.slice(2, 5)} ${cleaned.slice(5, 8)} ${cleaned.slice(8)}`;
  }
  return abn;
}

/**
 * Format equipment type for display
 */
export function formatEquipmentType(type: string): string {
  const typeMap: Record<string, string> = {
    flatbed: 'Flatbed',
    van: 'Van',
    reefer: 'Refrigerated',
    tanker: 'Tanker',
    container: 'Container',
    lowboy: 'Lowboy',
    step_deck: 'Step Deck',
    double_drop: 'Double Drop',
    rgn: 'RGN',
    curtainsider: 'Curtainsider',
    b_double: 'B-Double',
    road_train: 'Road Train',
  };
  return typeMap[type] || type;
}

/**
 * Format load status for display
 */
export function formatLoadStatus(status: string): string {
  const statusMap: Record<string, string> = {
    draft: 'Draft',
    posted: 'Posted',
    matched: 'Matched',
    assigned: 'Assigned',
    in_transit: 'In Transit',
    delivered: 'Delivered',
    completed: 'Completed',
    cancelled: 'Cancelled',
  };
  return statusMap[status] || status;
}

/**
 * Get status color for UI
 */
export function getStatusColor(status: string): string {
  const colorMap: Record<string, string> = {
    draft: 'bg-gray-500',
    posted: 'bg-blue-500',
    matched: 'bg-purple-500',
    assigned: 'bg-indigo-500',
    in_transit: 'bg-yellow-500',
    delivered: 'bg-green-500',
    completed: 'bg-green-600',
    cancelled: 'bg-red-500',
  };
  return colorMap[status] || 'bg-gray-500';
}
