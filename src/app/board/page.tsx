'use client';

import { useState } from 'react';
import { Board } from '@/components/kanban/board';
import { TaskDetailModal } from '@/components/modals/task-detail-modal';
import { Task } from '@/types';
import Link from 'next/link';

export default function BoardPage() {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  return (
    <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="space-y-6">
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
            <h1 className="text-4xl font-bold text-gray-900">Kanban Board</h1>
            <p className="text-gray-600">
              Drag and drop tasks to update their status
            </p>
          </div>
        </div>

        <Board onTaskClick={setSelectedTask} />
      </div>

      {selectedTask && (
        <TaskDetailModal
          task={selectedTask}
          onClose={() => setSelectedTask(null)}
        />
      )}
    </div>
  );
}
