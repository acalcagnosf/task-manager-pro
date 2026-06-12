'use client';

import { MilestoneList } from '@/components/milestones/milestone-list';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function MilestonesPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                ← Dashboard
              </Link>
            </div>
            <h1 className="text-4xl font-bold text-gray-900">Milestones</h1>
            <p className="text-gray-600">
              Track important deadlines and project goals
            </p>
          </div>
          <Button>+ New Milestone</Button>
        </div>

        <MilestoneList />
      </div>
    </div>
  );
}
