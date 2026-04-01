import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount);
}

export function formatDate(date: string | Date, format: 'short' | 'long' | 'time' = 'short'): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  
  if (format === 'short') {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(d);
  }
  
  if (format === 'long') {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(d);
  }
  
  return new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).format(d);
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    PENDING: '#6B7280',
    PENDING_TIMEOUT: '#F59E0B',
    REGISTERED: '#3B82F6',
    IN_PROCESS: '#A855F7',
    RESOLVED: '#22C55E',
    REJECTED: '#EF4444',
  };
  
  return colors[status] || '#6B7280';
}

export function isTerminalStatus(status: string): boolean {
  return ['RESOLVED', 'REJECTED'].includes(status);
}

export function isActiveStatus(status: string): boolean {
  return ['PENDING', 'PENDING_TIMEOUT', 'REGISTERED', 'IN_PROCESS'].includes(status);
}
