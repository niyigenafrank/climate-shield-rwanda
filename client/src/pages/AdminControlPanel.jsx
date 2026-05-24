import React from 'react';
import { AdminDashboardProvider } from './adminDashboard/context/AdminDashboardContext';
import AdminSidebar from './adminDashboard/components/AdminSidebar';
import AdminTopBar from './adminDashboard/components/AdminTopBar';
import AdminHeader from './adminDashboard/components/AdminHeader';
import AdminMapPanel from './adminDashboard/components/AdminMapPanel';
import AdminRiskPanel from './adminDashboard/components/AdminRiskPanel';
import AdminBottomWidgets from './adminDashboard/components/AdminBottomWidgets';

const AdminDashboardContent = () => {
  return (
    <div className="min-h-screen bg-[#0c1424] text-white">
      <AdminSidebar />
      <div className="ml-72">
        <AdminTopBar />
        <div className="p-4 space-y-4">
          <AdminHeader />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-8">
              <AdminMapPanel />
            </div>
            <div className="lg:col-span-4">
              <AdminRiskPanel />
            </div>
          </div>
          <AdminBottomWidgets />
        </div>
      </div>
    </div>
  );
};

const AdminControlPanel = () => {
  return (
    <AdminDashboardProvider>
      <AdminDashboardContent />
    </AdminDashboardProvider>
  );
};

export default AdminControlPanel;