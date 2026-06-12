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
  onAddTask: (status: TaskStatus) => void;
}

export function Column({ status, tasks, onTaskClick, onAddTask }: ColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: status,
  });

  return (
    <div
      ref={setNodeRef}
      className={cn(
        'flex flex-col min-w-[280px] max-w-[320px] h-[calc(100vh-12rem)]',
        isOver && 'bg-gray-100 rounded-lg'
      )}
    >
      <div className="flex-shrink-0 pb-3">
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

      <div className="space-y-3 overflow-y-auto flex-1 pr-2">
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

      <button
        onClick={() => onAddTask(status)}
        className="mt-3 w-full py-2 text-sm text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
      >
        + Add Task
      </button>
    </div>
  );
}
