'use client';

import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: number | string;
  subtitle?: string;
  emoji?: string;
  className?: string;
}

export function StatCard({ title, value, subtitle, emoji, className }: StatCardProps) {
  return (
    <Card className={cn('hover:scale-105 transition-transform duration-200', className)}>
      <CardContent className="p-6">
        <div className="flex flex-col space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-600">{emoji} {title}</span>
          </div>
          <div className="space-y-1">
            <p className="text-4xl font-bold text-gray-900">{value}</p>
            {subtitle && (
              <p className="text-sm text-gray-500">{subtitle}</p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
