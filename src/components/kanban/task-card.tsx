'use client';

import { Task } from '@/types';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useTaskStore } from '@/store/task-store';
import { cn, getPriorityEmoji, isOverdue, formatDaysRemaining } from '@/lib/utils';
import { format } from 'date-fns';

interface TaskCardProps {
  task: Task;
  onClick?: () => void;
}

export function TaskCard({ task, onClick }: TaskCardProps) {
  const { getOpportunityById, getClientById } = useTaskStore();
  const opportunity = getOpportunityById(task.opportunityId);
  const client = opportunity ? getClientById(opportunity.clientId) : undefined;

  const isTaskOverdue = task.dueDate && isOverdue(task.dueDate);

  return (
    <Card
      onClick={onClick}
      className={cn(
        'p-4 cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-[1.02]',
        isTaskOverdue && 'border-red-300 bg-red-50/30'
      )}
    >
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            {(task.warning || isTaskOverdue) && (
              <span className="text-lg">⚠️</span>
            )}
            <Badge
              variant="outline"
              className={cn(
                'text-xs font-medium',
                task.priority === 'high' && 'border-red-300 bg-red-50 text-red-700',
                task.priority === 'medium' && 'border-orange-300 bg-orange-50 text-orange-700',
                task.priority === 'low' && 'border-yellow-300 bg-yellow-50 text-yellow-700'
              )}
            >
              {getPriorityEmoji(task.priority)} {task.priority.toUpperCase()}
            </Badge>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-gray-900 line-clamp-2">
            {task.title}
          </h3>
          {task.description && (
            <p className="text-sm text-gray-600 mt-1 line-clamp-2">
              {task.description}
            </p>
          )}
        </div>

        {client && opportunity && (
          <div className="space-y-1">
            <p className="text-xs text-gray-600">
              🏢 {client.name}
            </p>
            <p className="text-xs text-gray-500">
              {opportunity.name}
            </p>
          </div>
        )}

        {task.dueDate && (
          <div
            className={cn(
              'text-xs font-medium',
              isTaskOverdue ? 'text-red-600' : 'text-gray-600'
            )}
          >
            📅 {format(task.dueDate, 'MMM d, yyyy')}
            {isTaskOverdue && (
              <span className="ml-2 text-red-600 font-semibold">
                OVERDUE
              </span>
            )}
          </div>
        )}

        <div className="flex items-center justify-between text-xs text-gray-500">
          <div className="flex gap-3">
            <span>💬 {task.comments.length}</span>
            <span>🔗</span>
          </div>
          {task.tags.length > 0 && (
            <div className="flex gap-1">
              {task.tags.slice(0, 2).map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="text-xs px-2 py-0"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
