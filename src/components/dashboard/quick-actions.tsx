'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function QuickActions() {
  return (
    <div className="flex flex-wrap gap-3">
      <Link href="/board">
        <Button size="lg" className="gap-2">
          Go to Board →
        </Button>
      </Link>
      <Link href="/milestones">
        <Button size="lg" variant="outline" className="gap-2">
          View Milestones →
        </Button>
      </Link>
      <Button size="lg" variant="ghost" className="gap-2">
        Reports →
      </Button>
    </div>
  );
}
