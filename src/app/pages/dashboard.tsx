import { useState } from 'react';
import { Navbar } from '../components/navbar';
import { RefundTable } from '../components/refund-table';
import { CreateRefundModal } from '../components/create-refund-modal';

export function Dashboard() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0B0B0F]">
      <Navbar onCreateRefund={() => setIsCreateModalOpen(true)} />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-white mb-2">
            Refund Dashboard
          </h2>
          <p className="text-[#A0A0B0]">
            Track and manage all your refund requests in one place
          </p>
        </div>

        <RefundTable />
      </main>

      <CreateRefundModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />
    </div>
  );
}
