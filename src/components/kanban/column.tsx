'use client';

import { Task, TaskStatus } from '@/types';
import { TaskCard } from './task-card';
import { getStatusLabel, getStatusEmoji } from '@/lib/utils';
import { useDroppable } from '@dnd-kit/core';
import { cn } from '@/lib/utils';

interface ColumnProps {
  status: TaskStatus;
  tasks: Task[];
  onTaskClick: (task: Task) => void;
}

export function Column({ status, tasks, onTaskClick }: ColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: status,
  });

  return (
    <div
      ref={setNodeRef}
      className={cn(
        'flex flex-col min-w-[280px] max-w-[320px]',
        isOver && 'opacity-50'
      )}
    >
      <div className="sticky top-16 bg-gray-50 z-10 pb-3">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-gray-900 flex items-center gap-2">
            {getStatusEmoji(status)} {getStatusLabel(status).toUpperCase()}
          </h3>
          <span className="text-sm font-medium text-gray-500 bg-gray-200 rounded-full px-2.5 py-0.5">
            {tasks.length}
          </span>
        </div>
        <div className="h-px bg-gray-200" />
      </div>

      <div className="space-y-3 overflow-y-auto">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onClick={() => onTaskClick(task)}
          />
        ))}
        {tasks.length === 0 && (
          <div className="text-center py-8 text-sm text-gray-400">
            No tasks
          </div>
        )}
      </div>

      <button className="mt-3 w-full py-2 text-sm text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
        + Add Task
      </button>
    </div>
  );
}
