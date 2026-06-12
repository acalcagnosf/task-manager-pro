'use client';

import { useState, useMemo } from 'react';
import { DndContext, DragEndEvent, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { Task, TaskStatus } from '@/types';
import { useTaskStore } from '@/store/task-store';
import { Column } from './column';
import { Filters } from './filters';

const STATUSES: TaskStatus[] = ['backlog', 'ongoing', 'blocked', 'on_hold', 'done'];

interface BoardProps {
  onTaskClick: (task: Task) => void;
  onAddTask: (status: TaskStatus) => void;
}

export function Board({ onTaskClick, onAddTask }: BoardProps) {
  const { tasks, updateTaskStatus } = useTaskStore();
  const [filters, setFilters] = useState<{
    clientId?: string;
    opportunityId?: string;
    priority?: string;
  }>({});

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      if (filters.opportunityId && task.opportunityId !== filters.opportunityId) {
        return false;
      }
      if (filters.priority && task.priority !== filters.priority) {
        return false;
      }
      return true;
    });
  }, [tasks, filters]);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    const taskId = active.id as string;
    const newStatus = over.id as TaskStatus;

    updateTaskStatus(taskId, newStatus);
  };

  return (
    <div className="space-y-6">
      <Filters onFilterChange={setFilters} />

      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        <div className="flex gap-4 overflow-x-auto pb-4">
          {STATUSES.map((status) => {
            const statusTasks = filteredTasks.filter((t) => t.status === status);
            return (
              <Column
                key={status}
                status={status}
                tasks={statusTasks}
                onTaskClick={onTaskClick}
                onAddTask={onAddTask}
              />
            );
          })}
        </div>
      </DndContext>
    </div>
  );
}
