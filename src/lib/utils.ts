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
