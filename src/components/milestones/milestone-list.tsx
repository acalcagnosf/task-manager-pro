'use client';

import { useTaskStore } from '@/store/task-store';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getDaysRemaining, formatDaysRemaining } from '@/lib/utils';
import { format } from 'date-fns';

export function MilestoneList() {
  const { milestones } = useTaskStore();

  const upcomingMilestones = milestones
    .filter((m) => !m.completed)
    .sort((a, b) => a.deadline.getTime() - b.deadline.getTime());

  const completedMilestones = milestones
    .filter((m) => m.completed)
    .sort((a, b) => b.deadline.getTime() - a.deadline.getTime());

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Upcoming Milestones
        </h2>
        <div className="space-y-4">
          {upcomingMilestones.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center text-gray-500">
                No upcoming milestones
              </CardContent>
            </Card>
          ) : (
            upcomingMilestones.map((milestone) => {
              const daysRemaining = getDaysRemaining(milestone.deadline);
              const isUrgent = daysRemaining <= 7;

              return (
                <Card
                  key={milestone.id}
                  className={isUrgent ? 'border-orange-200 bg-orange-50/30' : ''}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center gap-3">
                          <h3 className="text-xl font-semibold text-gray-900">
                            🎯 {milestone.title}
                          </h3>
                          {isUrgent && (
                            <Badge variant="destructive" className="text-xs">
                              URGENT
                            </Badge>
                          )}
                        </div>
                        {milestone.description && (
                          <p className="text-gray-600">{milestone.description}</p>
                        )}
                        <div className="flex items-center gap-4 text-sm">
                          <span className="text-gray-500">
                            📅 {format(milestone.deadline, 'MMMM d, yyyy')}
                          </span>
                          <span
                            className={
                              isUrgent ? 'text-orange-600 font-semibold' : 'text-gray-500'
                            }
                          >
                            {formatDaysRemaining(milestone.deadline)}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <div className="text-right">
                          <div className="text-3xl font-bold text-gray-900">
                            {daysRemaining}
                          </div>
                          <div className="text-xs text-gray-500">days left</div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full transition-all ${
                            isUrgent ? 'bg-orange-500' : 'bg-gray-900'
                          }`}
                          style={{
                            width: `${Math.max(0, Math.min(100, ((30 - daysRemaining) / 30) * 100))}%`,
                          }}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>
      </div>

      {completedMilestones.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Completed Milestones
          </h2>
          <div className="space-y-4">
            {completedMilestones.map((milestone) => (
              <Card key={milestone.id} className="opacity-60">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-3">
                        <h3 className="text-xl font-semibold text-gray-900 line-through">
                          {milestone.title}
                        </h3>
                        <Badge variant="secondary" className="text-xs">
                          ✅ COMPLETED
                        </Badge>
                      </div>
                      {milestone.description && (
                        <p className="text-gray-600">{milestone.description}</p>
                      )}
                      <div className="text-sm text-gray-500">
                        📅 {format(milestone.deadline, 'MMMM d, yyyy')}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
