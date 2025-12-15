import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminNavbar } from '@/components/admin/AdminNavbar';
import { useState } from 'react';

export const AnalyticsPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className={`transition-all duration-300 ${sidebarOpen ? 'lg:ml-64' : 'lg:ml-16'}`}>
        <AdminNavbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        
        <main className="p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'Prosto One, cursive' }}>
            Analytics
          </h1>
          <p className="text-gray-600" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            View detailed analytics and reports.
          </p>
        </main>
      </div>
    </div>
  );
};