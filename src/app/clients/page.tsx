'use client';

import { ClientStats } from '@/components/clients/client-stats';
import { ClientList } from '@/components/clients/client-list';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function ClientsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                ← Dashboard
              </Link>
            </div>
            <h1 className="text-4xl font-bold text-gray-900">Clients</h1>
            <p className="text-gray-600">
              Manage your clients and their opportunities
            </p>
          </div>
          <Button>+ New Client</Button>
        </div>

        <ClientStats />

        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">All Clients</h2>
          <ClientList />
        </div>
      </div>
    </div>
  );
}
