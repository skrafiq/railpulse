import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTime(timeStr?: string): string {
  if (!timeStr) return '--:--';
  return timeStr;
}

export function formatDelay(delayMinutes: number): { text: string; isDelayed: boolean; color: string } {
  if (!delayMinutes || delayMinutes <= 0) {
    return { text: 'On Time', isDelayed: false, color: 'text-emerald-600 bg-emerald-50 border-emerald-200' };
  }
  if (delayMinutes < 15) {
    return { text: `+${delayMinutes}m delay`, isDelayed: true, color: 'text-amber-600 bg-amber-50 border-amber-200' };
  }
  const hours = Math.floor(delayMinutes / 60);
  const mins = delayMinutes % 60;
  const timeText = hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  return { text: `+${timeText} delay`, isDelayed: true, color: 'text-rose-600 bg-rose-50 border-rose-200' };
}
