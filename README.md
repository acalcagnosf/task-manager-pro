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

## Current Features (Phase 1 - MVP)

- ✅ Hero Dashboard with real-time statistics
- ✅ Kanban Board with drag & drop
- ✅ Task filtering by Client, Opportunity, Priority
- ✅ Task detail modal with glassmorphism design
- ✅ Milestones page with countdown
- ✅ Comments system
- ✅ Warning system for overdue tasks
- ✅ Mock data for testing
- ✅ Responsive design
- ✅ Clean, minimalist UI (light mode)

## Future Enhancements (Phase 2)

- [ ] MongoDB integration for persistent data
- [ ] Org62 API integration for real client/opportunity data
- [ ] Slack integration for channel links and notifications
- [ ] Google Calendar integration for meeting sync
- [ ] OAuth authentication
- [ ] Create/Edit/Delete tasks UI
- [ ] Advanced filtering and search
- [ ] Export reports
- [ ] Dark mode
- [ ] Mobile app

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
