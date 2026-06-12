'use client';

import { useTaskStore } from '@/store/task-store';
import { StatCard } from './stat-card';
import { getDaysRemaining } from '@/lib/utils';

export function HeroStats() {
  const { tasks, opportunities, milestones } = useTaskStore();

  const warningCount = tasks.filter(
    (t) => t.warning || (t.dueDate && new Date() > t.dueDate)
  ).length;

  const backlogCount = tasks.filter((t) => t.status === 'backlog').length;
  const ongoingCount = tasks.filter((t) => t.status === 'ongoing').length;
  const blockedCount = tasks.filter((t) => t.status === 'blocked').length;
  const onHoldCount = tasks.filter((t) => t.status === 'on_hold').length;
  const doneCount = tasks.filter((t) => t.status === 'done').length;

  const activeOpportunitiesCount = opportunities.filter((o) =>
    tasks.some((t) => t.opportunityId === o.id && t.status !== 'done')
  ).length;

  const nextMilestone = milestones
    .filter((m) => !m.completed && m.deadline > new Date())
    .sort((a, b) => a.deadline.getTime() - b.deadline.getTime())[0];

  const overdueCount = tasks.filter((t) => t.dueDate && new Date() > t.dueDate).length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          title="WARNINGS"
          value={warningCount}
          subtitle={`🔴 ${overdueCount} overdue`}
          emoji="⚠️"
          className={warningCount > 0 ? 'border-red-200 bg-red-50/50' : ''}
        />
        <StatCard
          title="BACKLOG"
          value={backlogCount}
          subtitle="+2 this week"
          emoji="📋"
        />
        <StatCard
          title="ONGOING"
          value={ongoingCount}
          subtitle="In progress"
          emoji="⏳"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          title="BLOCKED"
          value={blockedCount}
          subtitle="Needs attention"
          emoji="🚫"
          className={blockedCount > 0 ? 'border-orange-200 bg-orange-50/50' : ''}
        />
        <StatCard
          title="ON HOLD"
          value={onHoldCount}
          subtitle="Waiting..."
          emoji="⏸️"
        />
        <StatCard
          title="COMPLETED"
          value={doneCount}
          subtitle="This month"
          emoji="✅"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <StatCard
          title="Active Opportunities"
          value={activeOpportunitiesCount}
          emoji="📊"
        />
        {nextMilestone && (
          <StatCard
            title="Next Milestone"
            value={`${getDaysRemaining(nextMilestone.deadline)} days`}
            subtitle={nextMilestone.title}
            emoji="🎯"
          />
        )}
      </div>
    </div>
  );
}
