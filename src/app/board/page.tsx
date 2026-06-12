'use client';

import { useState } from 'react';
import { Board } from '@/components/kanban/board';
import { TaskDetailModal } from '@/components/modals/task-detail-modal';
import { TaskFormModal } from '@/components/modals/task-form-modal';
import { Task, TaskStatus } from '@/types';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function BoardPage() {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [createStatus, setCreateStatus] = useState<TaskStatus>('backlog');

  const handleAddTask = (status: TaskStatus) => {
    setCreateStatus(status);
    setIsCreating(true);
  };

  const handleEditTask = () => {
    setEditingTask(selectedTask);
    setSelectedTask(null);
  };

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
          <Button onClick={() => handleAddTask('backlog')}>
            + New Task
          </Button>
        </div>

        <Board onTaskClick={setSelectedTask} onAddTask={handleAddTask} />
      </div>

      {selectedTask && (
        <TaskDetailModal
          task={selectedTask}
          onClose={() => setSelectedTask(null)}
          onEdit={handleEditTask}
        />
      )}

      {isCreating && (
        <TaskFormModal
          initialStatus={createStatus}
          onClose={() => setIsCreating(false)}
        />
      )}

      {editingTask && (
        <TaskFormModal
          task={editingTask}
          onClose={() => setEditingTask(null)}
        />
      )}
    </div>
  );
}
