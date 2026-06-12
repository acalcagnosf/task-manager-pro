import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { differenceInDays, isPast } from "date-fns";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function isOverdue(date?: Date): boolean {
  if (!date) return false;
  return isPast(date) && differenceInDays(new Date(), date) > 0;
}

export function getDaysRemaining(date: Date): number {
  return differenceInDays(date, new Date());
}

export function formatDaysRemaining(date: Date): string {
  const days = getDaysRemaining(date);
  if (days < 0) return `${Math.abs(days)} days overdue`;
  if (days === 0) return 'Due today';
  if (days === 1) return '1 day remaining';
  return `${days} days remaining`;
}

export function getPriorityColor(priority: 'high' | 'medium' | 'low'): string {
  switch (priority) {
    case 'high':
      return 'text-red-600 bg-red-50 border-red-200';
    case 'medium':
      return 'text-orange-600 bg-orange-50 border-orange-200';
    case 'low':
      return 'text-yellow-600 bg-yellow-50 border-yellow-200';
  }
}

export function getPriorityEmoji(priority: 'high' | 'medium' | 'low'): string {
  switch (priority) {
    case 'high':
      return '🔴';
    case 'medium':
      return '🟠';
    case 'low':
      return '🟡';
  }
}

export function getStatusLabel(status: string): string {
  switch (status) {
    case 'backlog':
      return 'Backlog';
    case 'ongoing':
      return 'Ongoing';
    case 'blocked':
      return 'Blocked';
    case 'on_hold':
      return 'On Hold';
    case 'done':
      return 'Done';
    default:
      return status;
  }
}

export function getStatusEmoji(status: string): string {
  switch (status) {
    case 'backlog':
      return '📋';
    case 'ongoing':
      return '⏳';
    case 'blocked':
      return '🚫';
    case 'on_hold':
      return '⏸️';
    case 'done':
      return '✅';
    default:
      return '❓';
  }
}

export function getStageColor(stage: string): string {
  switch (stage) {
    case 'Prospecting':
      return 'text-gray-700 bg-gray-100 border-gray-300';
    case 'Qualification':
      return 'text-blue-700 bg-blue-50 border-blue-300';
    case 'Discovery':
      return 'text-cyan-700 bg-cyan-50 border-cyan-300';
    case 'Proposal':
      return 'text-purple-700 bg-purple-50 border-purple-300';
    case 'Negotiation':
      return 'text-orange-700 bg-orange-50 border-orange-300';
    case 'Closed Won':
      return 'text-green-700 bg-green-50 border-green-300';
    case 'Closed Lost':
      return 'text-red-700 bg-red-50 border-red-300';
    default:
      return 'text-gray-700 bg-gray-100 border-gray-300';
  }
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatPercentage(value: number): string {
  return `${value}%`;
}
