import mongoose, { Schema, Model } from 'mongoose';
import { Task, Comment } from '@/types';

const CommentSchema = new Schema<Comment>({
  text: { type: String, required: true },
  author: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const TaskSchema = new Schema<Task>(
  {
    title: { type: String, required: true },
    description: { type: String },
    status: {
      type: String,
      enum: ['backlog', 'ongoing', 'blocked', 'on_hold', 'done'],
      default: 'backlog',
    },
    priority: {
      type: String,
      enum: ['high', 'medium', 'low'],
      default: 'medium',
    },
    dueDate: { type: Date },
    warning: { type: Boolean, default: false },
    tags: [{ type: String }],
    comments: [CommentSchema],
    opportunityId: { type: String, required: true, ref: 'Opportunity' },
  },
  {
    timestamps: true,
  }
);

const TaskModel: Model<Task> =
  mongoose.models.Task || mongoose.model<Task>('Task', TaskSchema);

export default TaskModel;
