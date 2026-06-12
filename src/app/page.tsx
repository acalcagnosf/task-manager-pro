'use client';

import { HeroStats } from '@/components/dashboard/hero-stats';
import { QuickActions } from '@/components/dashboard/quick-actions';

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="space-y-8">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">
            Overview of your tasks, opportunities, and milestones
          </p>
        </div>

        <HeroStats />

        <div className="pt-4">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Quick Actions
          </h2>
          <QuickActions />
        </div>
      </div>
    </div>
  );
}
