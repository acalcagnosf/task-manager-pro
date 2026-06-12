# GitHub Repository Setup

## Opción 1: Usando GitHub CLI (Recomendado)

1. Autenticarte con GitHub CLI:
```bash
gh auth login
```

2. Crear el repositorio y hacer push:
```bash
gh repo create task-manager-pro --public --source=. --description="Professional task management system for tracking client opportunities, projects, and milestones. Built with Next.js 14, React, TypeScript, Tailwind CSS, and Zustand." --push
```

## Opción 2: Manual desde GitHub.com

1. Ve a https://github.com/new

2. Configura el repositorio:
   - **Repository name**: `task-manager-pro`
   - **Description**: Professional task management system for tracking client opportunities, projects, and milestones. Built with Next.js 14, React, TypeScript, Tailwind CSS, and Zustand.
   - **Visibility**: Public
   - **NO** inicialices con README, .gitignore, o license (ya los tenemos)

3. Click en "Create repository"

4. En tu terminal, ejecuta:
```bash
git remote add origin https://github.com/TU_USUARIO/task-manager-pro.git
git branch -M main
git push -u origin main
```

## ✅ Después de crear el repo

Tu repositorio estará disponible en:
```
https://github.com/TU_USUARIO/task-manager-pro
```

### Features del proyecto:

- ✨ Dashboard con estadísticas en tiempo real
- 📋 Kanban Board con drag & drop
- 🎯 Milestones con countdown
- 💬 Sistema de comentarios
- 🎨 Design minimalista con glassmorphism
- 📱 Responsive design
- 🔧 TypeScript + Zustand + Next.js 14

### Tecnologías:

- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- shadcn/ui
- Zustand
- @dnd-kit/core
- date-fns

---

**Ready to deploy on Vercel:**

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/TU_USUARIO/task-manager-pro)
