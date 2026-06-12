'use client';

import { useTaskStore } from '@/store/task-store';
import { ClientCard } from './client-card';

export function ClientList() {
  const { clients, opportunities, tasks } = useTaskStore();

  // Sort clients by name
  const sortedClients = [...clients].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="space-y-6">
      {sortedClients.map((client) => (
        <ClientCard
          key={client.id}
          client={client}
          opportunities={opportunities}
          tasks={tasks}
        />
      ))}

      {sortedClients.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          No clients yet. Start by adding a client!
        </div>
      )}
    </div>
  );
}
