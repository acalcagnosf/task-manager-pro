# Changelog

All notable changes to Task Manager Pro will be documented in this file.

## [1.2.0] - 2026-06-12

### ✨ Added
- **Clients Page**: Nueva página dedicada a gestión de clientes
- **Client Stats Dashboard**: 4 métricas clave
  - Active Clients count
  - Active Opportunities count
  - Total Pipeline (suma de amounts)
  - Weighted Pipeline (ajustado por probability)
- **Client Cards**: Vista detallada por cliente con:
  - Account Executive y Solutions Engineer
  - Lista de oportunidades agrupadas
  - Task count total
  - Warning badges para overdue tasks
- **Opportunity Details**: Información completa de cada oportunidad
  - Stage con color coding (7 stages)
  - Amount en USD
  - Probability de cierre (%)
  - Close date
  - Task count y progress (X/Y done)
  - Links a Org62 y Slack
- **Navigation**: Nuevo tab "Clients" en navbar

### 🎨 Improved
- Stage color coding system (Prospecting → Closed Won/Lost)
- Currency formatting (USD)
- Percentage formatting
- Responsive grid layouts para client cards

### 📊 Data Model
- Nuevo type `OpportunityStage` con 7 etapas
- Campo `probability` agregado a Opportunity (0-100%)
- Campo `amount` ahora es required
- 4ta oportunidad agregada a mock data

### 📚 Documentation
- `CLIENTS_FEATURES.md` con propuestas detalladas de:
  - Campos adicionales (Expected Revenue, Health Score, etc.)
  - Métricas futuras (Win Rate, Avg Deal Size)
  - UI/UX proposals (Pipeline View, Forecast View)
  - Integraciones propuestas (Org62, Slack, Email)

---

## [1.1.0] - 2026-06-12

### ✨ Added
- **Create Task**: Modal para crear nuevas tareas con validación de formulario
- **Edit Task**: Funcionalidad completa para editar tareas existentes
- **Delete Task**: Eliminación de tareas con confirmación
- **MongoDB Integration**: Modelos Mongoose para todas las entidades
- **Database Connection**: Utilidad de conexión con cache y manejo de errores

### 🐛 Fixed
- Superposición visual en columnas del Kanban board
- Problema con sticky headers que se sobreponían
- Scroll behavior mejorado en columnas
- Height management de columnas para mejor UX

### 🎨 Improved
- Column layout con height calculado (calc(100vh-12rem))
- Mejor feedback visual cuando se hace drag over columna
- Modal form con glassmorphism mejorado
- Botón "New Task" agregado en header del board
- Dropzone visual más claro en columnas

### 📚 Documentation
- `ROADMAP.md` con plan detallado para versiones 2.0-7.0
- `CHANGELOG.md` para tracking de cambios
- `GITHUB_SETUP.md` con instrucciones de setup

### 🔧 Technical
- Actualización de store Zustand con `addTask`, `deleteTask`
- Props adicionales en componentes (onAddTask, onEdit)
- Form modal reutilizable para crear y editar
- TypeScript types mejorados

---

## [1.0.0] - 2026-06-12

### 🎉 Initial Release

#### Features
- **Dashboard Hero** con estadísticas en tiempo real
  - Warnings count (tareas overdue)
  - Contadores por estado (Backlog, Ongoing, Blocked, On Hold, Done)
  - Active opportunities count
  - Next milestone countdown
  - Quick actions navigation

- **Kanban Board**
  - Drag & drop entre columnas
  - 5 estados: Backlog, Ongoing, Blocked, On Hold, Done
  - Filtros por Cliente, Oportunidad, Prioridad
  - Task cards con información completa
  - Visual indicators para warnings y prioridades

- **Task Detail Modal**
  - Glassmorphism design
  - Vista completa de tarea
  - Sistema de comentarios
  - Links a Org62 y Slack
  - Team info (AE, SE Core)
  - Edit status y priority inline

- **Milestones Page**
  - Lista de milestones ordenada por fecha
  - Countdown visual
  - Progress bars
  - Badges URGENT para milestones próximos
  - Sección separada para completados

#### Technical Stack
- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS + shadcn/ui
- Zustand (state management)
- @dnd-kit/core (drag & drop)
- date-fns (date utilities)
- Framer Motion (animations)

#### Design
- Minimalista black/white/grays palette
- Glassmorphism effects en modals
- Smooth animations y transitions
- Responsive design
- Inter font family

#### Data
- Mock data para 3 clientes
- 3 oportunidades en diferentes stages
- 8 tareas con comentarios
- 3 milestones

---

## Versiones Futuras

### [2.0.0] - Planeado (2-3 semanas)
- API Routes completas (CRUD)
- Integración real con MongoDB
- Server-side rendering de datos
- Autenticación con NextAuth.js

### [3.0.0] - Planeado (3-4 semanas)
- Integración con Org62 API
- Integración con Slack
- Integración con Google Calendar
- Webhooks para sincronización

### [4.0.0] - Planeado (2-3 semanas)
- Advanced search con Algolia
- Bulk operations
- Attachments support
- Task dependencies

Ver [ROADMAP.md](./ROADMAP.md) para detalles completos.

---

## Formato

El formato está basado en [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
y este proyecto adhiere a [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

### Categorías
- `Added` - nuevas features
- `Changed` - cambios en funcionalidad existente
- `Deprecated` - features que serán removidas
- `Removed` - features removidas
- `Fixed` - bug fixes
- `Security` - fixes de seguridad
