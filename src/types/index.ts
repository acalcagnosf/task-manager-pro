export type TaskStatus = 'backlog' | 'ongoing' | 'blocked' | 'on_hold' | 'done';
export type TaskPriority = 'high' | 'medium' | 'low';

export interface Client {
  id: string;
  name: string;
  logo?: string;
  accountExecutive: string;
  solutionsEngineer: string;
  org62Link: string;
  createdAt: Date;
  updatedAt: Date;
}

export type OpportunityStage =
  | 'Prospecting'
  | 'Qualification'
  | 'Discovery'
  | 'Proposal'
  | 'Negotiation'
  | 'Closed Won'
  | 'Closed Lost';

export interface Opportunity {
  id: string;
  name: string;
  clientId: string;
  stage: OpportunityStage;
  closeDate: Date;
  amount: number;
  probability?: number; // 0-100
  slackChannel?: string;
  org62Link: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Comment {
  id: string;
  text: string;
  author: string;
  createdAt: Date;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: Date;
  warning: boolean;
  tags: string[];
  comments: Comment[];
  opportunityId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Milestone {
  id: string;
  title: string;
  deadline: Date;
  description?: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface DashboardStats {
  warnings: number;
  backlog: number;
  ongoing: number;
  blocked: number;
  onHold: number;
  done: number;
  activeOpportunities: number;
  nextMilestone?: {
    title: string;
    daysRemaining: number;
  };
}
