'use client';

import { useState } from 'react';
import { useTaskStore } from '@/store/task-store';

interface FiltersProps {
  onFilterChange: (filters: {
    clientId?: string;
    opportunityId?: string;
    priority?: string;
    tags?: string[];
  }) => void;
}

export function Filters({ onFilterChange }: FiltersProps) {
  const { clients, opportunities } = useTaskStore();
  const [selectedClient, setSelectedClient] = useState<string>('');
  const [selectedOpportunity, setSelectedOpportunity] = useState<string>('');
  const [selectedPriority, setSelectedPriority] = useState<string>('');

  const handleClientChange = (clientId: string) => {
    setSelectedClient(clientId);
    setSelectedOpportunity('');
    onFilterChange({
      clientId: clientId || undefined,
      priority: selectedPriority || undefined,
    });
  };

  const handleOpportunityChange = (opportunityId: string) => {
    setSelectedOpportunity(opportunityId);
    onFilterChange({
      clientId: selectedClient || undefined,
      opportunityId: opportunityId || undefined,
      priority: selectedPriority || undefined,
    });
  };

  const handlePriorityChange = (priority: string) => {
    setSelectedPriority(priority);
    onFilterChange({
      clientId: selectedClient || undefined,
      opportunityId: selectedOpportunity || undefined,
      priority: priority || undefined,
    });
  };

  const filteredOpportunities = selectedClient
    ? opportunities.filter((o) => o.clientId === selectedClient)
    : opportunities;

  return (
    <div className="flex flex-wrap gap-3 items-center">
      <span className="text-sm font-medium text-gray-700">Filters:</span>

      <select
        value={selectedClient}
        onChange={(e) => handleClientChange(e.target.value)}
        className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400 bg-white"
      >
        <option value="">Client: All</option>
        {clients.map((client) => (
          <option key={client.id} value={client.id}>
            {client.name}
          </option>
        ))}
      </select>

      <select
        value={selectedOpportunity}
        onChange={(e) => handleOpportunityChange(e.target.value)}
        className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400 bg-white"
        disabled={!selectedClient}
      >
        <option value="">Opp: All</option>
        {filteredOpportunities.map((opp) => (
          <option key={opp.id} value={opp.id}>
            {opp.name}
          </option>
        ))}
      </select>

      <select
        value={selectedPriority}
        onChange={(e) => handlePriorityChange(e.target.value)}
        className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400 bg-white"
      >
        <option value="">Priority</option>
        <option value="high">🔴 High</option>
        <option value="medium">🟠 Medium</option>
        <option value="low">🟡 Low</option>
      </select>

      <select className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400 bg-white">
        <option value="">Tags</option>
      </select>
    </div>
  );
}
