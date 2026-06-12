# Task Manager Pro

Professional task management system for tracking client opportunities, projects, and milestones.

## Features

✨ **Dashboard Hero**
- Real-time stats for all task statuses
- Warning system for overdue and flagged tasks
- Active opportunities count
- Next milestone countdown

📋 **Kanban Board**
- Drag & drop tasks between columns (Backlog, Ongoing, Blocked, On Hold, Done)
- Filter by Client, Opportunity, Priority, and Tags
- Rich task cards with all essential information
- Visual indicators for overdue and high-priority tasks

🎯 **Milestones**
- Track important deadlines
- Progress visualization
- Urgent milestone alerts

💬 **Task Management**
- Detailed task view with glassmorphism design
- Comments and collaboration
- Links to Org62, Slack channels
- Team member visibility (AE, SE Core)
- Priority and status management

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **UI**: Tailwind CSS, shadcn/ui components
- **Animations**: Framer Motion
- **Drag & Drop**: @dnd-kit/core
- **State Management**: Zustand
- **Data** (Phase 1): Mock data
- **Future Integrations**: MongoDB, Org62, Slack, Google Calendar

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run development server**
   ```bash
   npm run dev
   ```

3. **Open browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
task-manager-pro/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── page.tsx           # Dashboard
│   │   ├── board/page.tsx     # Kanban Board
│   │   └── milestones/page.tsx
│   ├── components/
│   │   ├── ui/                # shadcn base components
│   │   ├── dashboard/         # Dashboard components
│   │   ├── kanban/            # Kanban board components
│   │   ├── modals/            # Task detail modal
│   │   └── milestones/        # Milestone components
│   ├── lib/
│   │   ├── mock-data.ts       # Mock data (Phase 1)
│   │   └── utils.ts           # Utility functions
│   ├── store/
│   │   └── task-store.ts      # Zustand state management
│   └── types/
│       └── index.ts           # TypeScript types
```

## Current Features (v1.1.0)

### Core Features
- ✅ Hero Dashboard with real-time statistics
- ✅ Kanban Board with drag & drop
- ✅ **Create new tasks** with form validation
- ✅ **Edit existing tasks**
- ✅ **Delete tasks** with confirmation
- ✅ Task filtering by Client, Opportunity, Priority
- ✅ Task detail modal with glassmorphism design
- ✅ Milestones page with countdown
- ✅ Comments system (add, view, timestamp)
- ✅ Warning system for overdue tasks
- ✅ Responsive design
- ✅ Clean, minimalist UI (light mode)

### Technical Features
- ✅ **MongoDB models ready** (Mongoose schemas)
- ✅ **Database connection utility** with caching
- ✅ TypeScript strict mode
- ✅ Zustand state management
- ✅ Visual bug fixes in Kanban columns

## Future Enhancements

See [ROADMAP.md](./ROADMAP.md) for detailed version planning.

### Version 2.0 - Backend & Persistence (Next)
- [ ] API Routes for all CRUD operations
- [ ] MongoDB integration for persistent data
- [ ] Server-side rendering with real data
- [ ] NextAuth.js authentication
- [ ] Data migration from mock to DB

### Version 3.0 - External Integrations
- [ ] Org62 API integration for real client/opportunity data
- [ ] Slack integration for notifications and channel links
- [ ] Google Calendar integration for meeting sync
- [ ] Webhook endpoints for real-time sync

### Version 4.0+ - Advanced Features
- [ ] Advanced filtering and full-text search
- [ ] Bulk operations
- [ ] File attachments
- [ ] Task dependencies
- [ ] Analytics & reporting
- [ ] Dark mode
- [ ] Mobile app (React Native)
- [ ] Real-time collaboration

## Design System

**Colors**: Minimalist black/white/grays palette
- Whites & Grays for base UI
- Red for warnings and high priority
- Orange for medium priority
- Yellow for low priority
- Green for success states

**Typography**: Inter font family

**Components**: 
- Glassmorphism modals with backdrop blur
- Subtle shadows and border radius (12px)
- Smooth hover animations with scale transform
- Toast notifications for feedback

## Mock Data

The application currently uses mock data including:
- 3 Clients (Acme Corp, TechStart Inc, Global Systems)
- 3 Opportunities across different stages
- 8 Tasks in various statuses
- 3 Milestones (1 completed, 2 upcoming)

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## License

ISC
