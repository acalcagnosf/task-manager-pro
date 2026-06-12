'use client';

import { Client, Opportunity, Task } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getStageColor, formatCurrency, formatPercentage, isOverdue } from '@/lib/utils';
import { format } from 'date-fns';

interface ClientCardProps {
  client: Client;
  opportunities: Opportunity[];
  tasks: Task[];
}

export function ClientCard({ client, opportunities, tasks }: ClientCardProps) {
  const clientOpportunities = opportunities.filter((opp) => opp.clientId === client.id);
  const activeOpportunities = clientOpportunities.filter(
    (opp) => opp.stage !== 'Closed Lost' && opp.stage !== 'Closed Won'
  );

  // Calculate tasks per opportunity
  const opportunityTasks = clientOpportunities.map((opp) => ({
    opportunity: opp,
    tasks: tasks.filter((task) => task.opportunityId === opp.id),
    overdueTasks: tasks.filter(
      (task) => task.opportunityId === opp.id && task.dueDate && isOverdue(task.dueDate)
    ),
  }));

  const totalTasks = tasks.filter((task) =>
    clientOpportunities.some((opp) => opp.id === task.opportunityId)
  ).length;

  const hasWarnings = opportunityTasks.some((ot) => ot.overdueTasks.length > 0);

  return (
    <Card className={hasWarnings ? 'border-orange-200 bg-orange-50/30' : ''}>
      <CardContent className="p-6">
        <div className="space-y-4">
          {/* Client Header */}
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3">
                <h3 className="text-xl font-bold text-gray-900">{client.name}</h3>
                {hasWarnings && (
                  <Badge variant="destructive" className="text-xs">
                    ⚠️ Overdue Tasks
                  </Badge>
                )}
              </div>
              <div className="mt-2 space-y-1 text-sm text-gray-600">
                <p>👤 AE: {client.accountExecutive}</p>
                <p>👤 SE: {client.solutionsEngineer}</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-500">Total Tasks</div>
              <div className="text-2xl font-bold text-gray-900">{totalTasks}</div>
            </div>
          </div>

          {/* Opportunities List */}
          <div className="space-y-3 border-t border-gray-200 pt-4">
            <h4 className="text-sm font-semibold text-gray-700">
              Opportunities ({activeOpportunities.length})
            </h4>

            {opportunityTasks.length === 0 ? (
              <div className="text-center py-4 text-sm text-gray-400">
                No opportunities yet
              </div>
            ) : (
              <div className="space-y-3">
                {opportunityTasks.map(({ opportunity, tasks, overdueTasks }) => (
                  <div
                    key={opportunity.id}
                    className="p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h5 className="font-semibold text-gray-900">
                            {opportunity.name}
                          </h5>
                          {overdueTasks.length > 0 && (
                            <span className="text-red-600 text-sm">
                              ⚠️ {overdueTasks.length} overdue
                            </span>
                          )}
                        </div>
                        <Badge
                          variant="outline"
                          className={`text-xs ${getStageColor(opportunity.stage)}`}
                        >
                          {opportunity.stage}
                        </Badge>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-gray-900">
                          {formatCurrency(opportunity.amount)}
                        </div>
                        {opportunity.probability && (
                          <div className="text-xs text-gray-500">
                            {formatPercentage(opportunity.probability)} probability
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3 text-sm">
                      <div>
                        <div className="text-gray-500">Close Date</div>
                        <div className="font-medium text-gray-900">
                          {format(opportunity.closeDate, 'MMM d, yyyy')}
                        </div>
                      </div>
                      <div>
                        <div className="text-gray-500">Tasks</div>
                        <div className="font-medium text-gray-900">
                          {tasks.length} total
                        </div>
                      </div>
                      <div>
                        <div className="text-gray-500">Status</div>
                        <div className="font-medium text-gray-900">
                          {tasks.filter((t) => t.status === 'done').length} /{' '}
                          {tasks.length} done
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center gap-2 text-sm">
                      <a
                        href={opportunity.org62Link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline"
                      >
                        View in Org62 →
                      </a>
                      {opportunity.slackChannel && (
                        <>
                          <span className="text-gray-300">|</span>
                          <a
                            href={`https://slack.com/app_redirect?channel=${opportunity.slackChannel.replace('#', '')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline"
                          >
                            {opportunity.slackChannel}
                          </a>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Client Actions */}
          <div className="border-t border-gray-200 pt-4">
            <a
              href={client.org62Link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-600 hover:underline"
            >
              View Client in Org62 →
            </a>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
