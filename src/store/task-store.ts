import { create } from 'zustand';
import { Task, Client, Opportunity, Milestone } from '@/types';
import { mockTasks, mockClients, mockOpportunities, mockMilestones } from '@/lib/mock-data';

interface TaskStore {
  tasks: Task[];
  clients: Client[];
  opportunities: Opportunity[];
  milestones: Milestone[];
  selectedTask: Task | null;

  setSelectedTask: (task: Task | null) => void;
  addTask: (taskData: Omit<Task, 'id' | 'comments' | 'createdAt' | 'updatedAt'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  addComment: (taskId: string, comment: { text: string; author: string }) => void;
  updateTaskStatus: (id: string, status: Task['status']) => void;

  getClientById: (id: string) => Client | undefined;
  getOpportunityById: (id: string) => Opportunity | undefined;
  getTasksByStatus: (status: Task['status']) => Task[];
  getWarningTasks: () => Task[];
}

export const useTaskStore = create<TaskStore>((set, get) => ({
  tasks: mockTasks,
  clients: mockClients,
  opportunities: mockOpportunities,
  milestones: mockMilestones,
  selectedTask: null,

  setSelectedTask: (task) => set({ selectedTask: task }),

  addTask: (taskData) => set((state) => ({
    tasks: [
      ...state.tasks,
      {
        ...taskData,
        id: `task-${Date.now()}`,
        comments: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ],
  })),

  updateTask: (id, updates) => set((state) => ({
    tasks: state.tasks.map((task) =>
      task.id === id ? { ...task, ...updates, updatedAt: new Date() } : task
    ),
  })),

  deleteTask: (id) => set((state) => ({
    tasks: state.tasks.filter((task) => task.id !== id),
  })),

  addComment: (taskId, comment) => set((state) => ({
    tasks: state.tasks.map((task) =>
      task.id === taskId
        ? {
            ...task,
            comments: [
              ...task.comments,
              {
                id: `c${Date.now()}`,
                ...comment,
                createdAt: new Date(),
              },
            ],
            updatedAt: new Date(),
          }
        : task
    ),
  })),

  updateTaskStatus: (id, status) => set((state) => ({
    tasks: state.tasks.map((task) =>
      task.id === id ? { ...task, status, updatedAt: new Date() } : task
    ),
  })),

  getClientById: (id) => get().clients.find((c) => c.id === id),

  getOpportunityById: (id) => get().opportunities.find((o) => o.id === id),

  getTasksByStatus: (status) => get().tasks.filter((t) => t.status === status),

  getWarningTasks: () => get().tasks.filter((t) => t.warning || (t.dueDate && new Date() > t.dueDate)),
}));
