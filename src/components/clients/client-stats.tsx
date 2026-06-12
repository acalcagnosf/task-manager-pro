'use client';

import { useTaskStore } from '@/store/task-store';
import { StatCard } from '@/components/dashboard/stat-card';
import { formatCurrency } from '@/lib/utils';

export function ClientStats() {
  const { clients, opportunities } = useTaskStore();

  const activeClients = clients.filter((client) =>
    opportunities.some((opp) => opp.clientId === client.id && opp.stage !== 'Closed Lost')
  ).length;

  const activeOpportunities = opportunities.filter(
    (opp) => opp.stage !== 'Closed Lost' && opp.stage !== 'Closed Won'
  ).length;

  const totalPipeline = opportunities
    .filter((opp) => opp.stage !== 'Closed Lost' && opp.stage !== 'Closed Won')
    .reduce((sum, opp) => sum + opp.amount, 0);

  const weightedPipeline = opportunities
    .filter((opp) => opp.stage !== 'Closed Lost' && opp.stage !== 'Closed Won')
    .reduce((sum, opp) => sum + opp.amount * ((opp.probability || 0) / 100), 0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <StatCard
        title="Active Clients"
        value={activeClients}
        subtitle={`${clients.length} total`}
        emoji="🏢"
      />
      <StatCard
        title="Active Opportunities"
        value={activeOpportunities}
        subtitle="Open deals"
        emoji="💼"
      />
      <StatCard
        title="Total Pipeline"
        value={formatCurrency(totalPipeline)}
        subtitle="Sum of amounts"
        emoji="💰"
      />
      <StatCard
        title="Weighted Pipeline"
        value={formatCurrency(weightedPipeline)}
        subtitle="Probability adjusted"
        emoji="📊"
      />
    </div>
  );
}
