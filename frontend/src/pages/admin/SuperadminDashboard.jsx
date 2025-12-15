import { useState, useEffect } from 'react';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminNavbar } from '@/components/admin/AdminNavbar';
import { MetricCard } from '@/components/admin/MetricCard';
import { TopProductsChart } from '@/components/admin/TopProductsChart';
import { StockChart } from '@/components/admin/StockChart';
import { analyticsService } from '@/services/analyticsService';

export const SuperadminDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    totalUsers: 0,
    totalAdmins: 0,
    totalOrders: { pending: 0, shipped: 0, delivered: 0 },
    totalRevenue: 0,
    totalStock: 0,
    lowStockAlerts: 0,
    revenueData: [],
    topProducts: [],
    stockData: []
  });

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await analyticsService.getDashboardStats();
        const data = response.data;
        
        setDashboardData({
          totalUsers: data.totalUsers || 0,
          totalAdmins: data.totalAdmins || 0,
          totalOrders: data.totalOrders || { pending: 0, shipped: 0, delivered: 0 },
          totalRevenue: data.totalRevenue || 0,
          totalStock: data.totalStock || 0,
          lowStockAlerts: data.lowStockAlerts || 0,
          revenueData: data.revenueData || [],
          topProducts: data.topProducts || [],
          stockData: []
        });
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        // Keep default values on error
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} onToggle={() => setSidebarOpen(true)} />
      
      <div className={`transition-all duration-300 ${sidebarOpen ? 'lg:ml-64' : 'lg:ml-16'}`}>
        <AdminNavbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        
        <main className="p-6">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Prosto One, cursive' }}>
              Dashboard Overview
            </h1>
            <p className="text-gray-600" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Welcome back! Here's what's happening with your tea store today.
            </p>
          </div>

          {/* Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <MetricCard
              title="Total Users"
              value={dashboardData.totalUsers.toLocaleString()}
              icon="users"
              trend="+12%"
              trendUp={true}
            />
            <MetricCard
              title="Total Admins"
              value={dashboardData.totalAdmins}
              icon="shield"
              trend="+2"
              trendUp={true}
            />
            <MetricCard
              title="Total Orders"
              value={Object.values(dashboardData.totalOrders).reduce((a, b) => a + b, 0)}
              icon="orders"
              trend="+8%"
              trendUp={true}
              subtitle={`${dashboardData.totalOrders.pending} pending, ${dashboardData.totalOrders.shipped} shipped, ${dashboardData.totalOrders.delivered} delivered`}
            />
            <MetricCard
              title="Total Revenue"
              value={`€${dashboardData.totalRevenue.toLocaleString()}`}
              icon="revenue"
              trend="+15%"
              trendUp={true}
            />
          </div>

          {/* Stock Alert */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <MetricCard
              title="Total Stock"
              value={dashboardData.totalStock.toLocaleString()}
              icon="stock"
              trend="-5%"
              trendUp={false}
            />
            <MetricCard
              title="Low Stock Alerts"
              value={dashboardData.lowStockAlerts}
              icon="alert"
              trend="Critical"
              trendUp={false}
              className="border-red-200 bg-red-50"
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 gap-6 mb-8">
            <TopProductsChart data={dashboardData.topProducts} />
          </div>

          {/* Stock Levels Chart */}
          <div className="mb-8">
            <StockChart data={dashboardData.stockData} />
          </div>
        </main>
      </div>
    </div>
  );
};