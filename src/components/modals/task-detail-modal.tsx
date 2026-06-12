'use client';

import { useState } from 'react';
import { Task, TaskStatus, TaskPriority } from '@/types';
import { useTaskStore } from '@/store/task-store';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn, isOverdue, getPriorityEmoji } from '@/lib/utils';
import { format } from 'date-fns';

interface TaskDetailModalProps {
  task: Task;
  onClose: () => void;
  onEdit?: () => void;
}

export function TaskDetailModal({ task, onClose, onEdit }: TaskDetailModalProps) {
  const { getOpportunityById, getClientById, updateTask, addComment, deleteTask } = useTaskStore();
  const [commentText, setCommentText] = useState('');

  const opportunity = getOpportunityById(task.opportunityId);
  const client = opportunity ? getClientById(opportunity.clientId) : undefined;

  const isTaskOverdue = task.dueDate && isOverdue(task.dueDate);

  const handleAddComment = () => {
    if (commentText.trim()) {
      addComment(task.id, {
        text: commentText,
        author: 'Current User',
      });
      setCommentText('');
    }
  };

  const handleStatusChange = (newStatus: TaskStatus) => {
    updateTask(task.id, { status: newStatus });
  };

  const handlePriorityChange = (newPriority: TaskPriority) => {
    updateTask(task.id, { priority: newPriority });
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this task?')) {
      deleteTask(task.id);
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" />

      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass rounded-2xl shadow-2xl p-6 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-3">
            {(task.warning || isTaskOverdue) && <span className="text-2xl">⚠️</span>}
            <h2 className="text-2xl font-bold text-gray-900">{task.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {task.description && (
          <p className="text-gray-600 mb-6">{task.description}</p>
        )}

        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            {client && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  🏢 Client
                </label>
                <div className="space-y-1">
                  <p className="font-semibold text-gray-900">{client.name}</p>
                  <a
                    href={client.org62Link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-600 hover:underline inline-flex items-center gap-1"
                  >
                    View in Org62 →
                  </a>
                </div>
              </div>
            )}

            {opportunity && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  💼 Opportunity
                </label>
                <div className="space-y-1">
                  <p className="font-semibold text-gray-900">{opportunity.name}</p>
                  <a
                    href={opportunity.org62Link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-600 hover:underline inline-flex items-center gap-1"
                  >
                    View in Org62 →
                  </a>
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select
                value={task.status}
                onChange={(e) => handleStatusChange(e.target.value as TaskStatus)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400 bg-white"
              >
                <option value="backlog">📋 Backlog</option>
                <option value="ongoing">⏳ Ongoing</option>
                <option value="blocked">🚫 Blocked</option>
                <option value="on_hold">⏸️ On Hold</option>
                <option value="done">✅ Done</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Priority
              </label>
              <select
                value={task.priority}
                onChange={(e) => handlePriorityChange(e.target.value as TaskPriority)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400 bg-white"
              >
                <option value="high">🔴 High</option>
                <option value="medium">🟠 Medium</option>
                <option value="low">🟡 Low</option>
              </select>
            </div>
          </div>

          {task.dueDate && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Due Date
              </label>
              <div
                className={cn(
                  'text-sm font-medium',
                  isTaskOverdue ? 'text-red-600' : 'text-gray-900'
                )}
              >
                {format(task.dueDate, 'MMMM d, yyyy')}
                {isTaskOverdue && (
                  <span className="ml-3 text-red-600 font-bold">
                    🚨 OVERDUE
                  </span>
                )}
              </div>
            </div>
          )}

          {task.tags.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tags
              </label>
              <div className="flex flex-wrap gap-2">
                {task.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-sm font-medium text-gray-700 mb-3">Team</h3>
            <div className="space-y-2">
              {client && (
                <>
                  <p className="text-sm text-gray-900">
                    👤 {client.accountExecutive} <span className="text-gray-500">(Account Executive)</span>
                  </p>
                  <p className="text-sm text-gray-900">
                    👤 {client.solutionsEngineer} <span className="text-gray-500">(Solutions Engineer Core)</span>
                  </p>
                </>
              )}
            </div>
          </div>

          {opportunity?.slackChannel && (
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-sm font-medium text-gray-700 mb-3">Links</h3>
              <a
                href={`https://slack.com/app_redirect?channel=${opportunity.slackChannel.replace('#', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-600 hover:underline inline-flex items-center gap-1"
              >
                🔗 Slack: {opportunity.slackChannel}
              </a>
            </div>
          )}

          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-sm font-medium text-gray-700 mb-4">
              💬 Comments ({task.comments.length})
            </h3>
            <div className="space-y-3 mb-4">
              {task.comments.map((comment) => (
                <div
                  key={comment.id}
                  className="bg-gray-50 rounded-lg p-3 border border-gray-200"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-900">
                      {comment.author}
                    </span>
                    <span className="text-xs text-gray-500">
                      {format(comment.createdAt, 'MMM d, h:mm a')}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700">{comment.text}</p>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddComment()}
                placeholder="Add comment..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
              <Button onClick={handleAddComment}>Send</Button>
            </div>
          </div>
        </div>

        <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
          <Button variant="destructive" size="sm" onClick={handleDelete}>
            Delete Task
          </Button>
          <div className="flex gap-2">
            {onEdit && (
              <Button variant="outline" onClick={onEdit}>
                Edit Task
              </Button>
            )}
            <Button onClick={onClose}>Close</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
