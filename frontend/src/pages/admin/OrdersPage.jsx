import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminNavbar } from '@/components/admin/AdminNavbar';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { orderService } from '@/services/orderService';
import { authService } from '@/services/authService';

export const OrdersPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({});
  const [filters, setFilters] = useState({ search: '', status: '', startDate: '', endDate: '' });
  const [displayFilters, setDisplayFilters] = useState({ status: 'all' });
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const userRole = authService.getUserRole();

  useEffect(() => {
    fetchOrders();
  }, [filters]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await orderService.getOrders(filters);
      setOrders(response.data);
      setPagination(response.pagination || {});
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      setUpdatingStatus(true);
      await orderService.updateOrderStatus(orderId, newStatus);
      fetchOrders();
      if (selectedOrder && selectedOrder._id === orderId) {
        const updatedOrder = await orderService.getOrder(orderId);
        setSelectedOrder(updatedOrder.data);
      }
    } catch (error) {
      console.error('Error updating order status:', error);
      alert(error.message);
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleViewDetails = async (orderId) => {
    try {
      const response = await orderService.getOrder(orderId);
      setSelectedOrder(response.data);
      setShowDetailsModal(true);
    } catch (error) {
      console.error('Error fetching order details:', error);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'destructive';
      case 'shipped': return 'default';
      case 'delivered': return 'secondary';
      default: return 'outline';
    }
  };

  const getNextStatus = (currentStatus) => {
    switch (currentStatus) {
      case 'pending': return 'shipped';
      case 'shipped': return 'delivered';
      default: return null;
    }
  };

  if (!['admin', 'superadmin'].includes(userRole)) {
    return (
      <div className="min-h-screen bg-gray-50">
        <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        
        <div className={`transition-all duration-300 ${sidebarOpen ? 'lg:ml-64' : 'lg:ml-16'}`}>
          <AdminNavbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
          
          <main className="p-6">
            <div className="text-center py-12">
              <h1 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Prosto One, cursive' }}>
                Access Denied
              </h1>
              <p className="text-gray-600" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Only admins and superadmins can access this page.
              </p>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} onToggle={() => setSidebarOpen(true)} />
      
      <div className={`transition-all duration-300 ${sidebarOpen ? 'lg:ml-64' : 'lg:ml-16'}`}>
        <AdminNavbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        
        <main className="p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Prosto One, cursive' }}>
              Orders Management
            </h1>
            <p className="text-gray-600" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Manage all orders in the system.
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle style={{ fontFamily: 'Montserrat, sans-serif' }}>All Orders</CardTitle>
              
              {/* Filters */}
              <div className="flex flex-col sm:flex-row gap-4 mt-4">
                <Input
                  placeholder="Search by Order ID..."
                  value={filters.search}
                  onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                  className="sm:w-80"
                />
                <Select value={displayFilters.status} onValueChange={(value) => {
                  setDisplayFilters({ ...displayFilters, status: value });
                  setFilters({ ...filters, status: value === 'all' ? '' : value });
                }}>
                  <SelectTrigger className="sm:w-40">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="shipped">Shipped</SelectItem>
                    <SelectItem value="delivered">Delivered</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex gap-2">
                  <Input
                    type="date"
                    value={filters.startDate}
                    onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
                    className="w-40"
                  />
                  <Input
                    type="date"
                    value={filters.endDate}
                    onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
                    className="w-40"
                  />
                </div>
              </div>
            </CardHeader>
            
            <CardContent>
              {loading ? (
                <div className="text-center py-8">Loading...</div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold" style={{ fontFamily: 'Montserrat, sans-serif' }}>Order ID</th>
                        <th className="text-left py-3 px-4 font-semibold" style={{ fontFamily: 'Montserrat, sans-serif' }}>User</th>
                        <th className="text-left py-3 px-4 font-semibold" style={{ fontFamily: 'Montserrat, sans-serif' }}>Total</th>
                        <th className="text-left py-3 px-4 font-semibold" style={{ fontFamily: 'Montserrat, sans-serif' }}>Status</th>
                        <th className="text-left py-3 px-4 font-semibold" style={{ fontFamily: 'Montserrat, sans-serif' }}>Date</th>
                        <th className="text-left py-3 px-4 font-semibold" style={{ fontFamily: 'Montserrat, sans-serif' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr key={order._id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                            <span className="font-medium">{order.orderId}</span>
                          </td>
                          <td className="py-3 px-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                            <div>
                              <div className="font-medium">{order.user?.name}</div>
                              <div className="text-sm text-gray-500">{order.user?.email}</div>
                            </div>
                          </td>
                          <td className="py-3 px-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                            €{order.total.toFixed(2)}
                          </td>
                          <td className="py-3 px-4">
                            <Badge variant={getStatusColor(order.status)}>
                              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                            </Badge>
                          </td>
                          <td className="py-3 px-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                            {new Date(order.createdAt).toLocaleDateString()}
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleViewDetails(order._id)}
                              >
                                View Details
                              </Button>
                              {getNextStatus(order.status) && (
                                <Button
                                  variant="default"
                                  size="sm"
                                  disabled={updatingStatus}
                                  onClick={() => handleStatusUpdate(order._id, getNextStatus(order.status))}
                                >
                                  Mark as {getNextStatus(order.status)}
                                </Button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  
                  {orders.length === 0 && (
                    <div className="text-center py-8 text-gray-500" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      No orders found.
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Order Details Modal */}
          <Dialog open={showDetailsModal} onOpenChange={setShowDetailsModal}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Order Details - {selectedOrder?.orderId}
                </DialogTitle>
              </DialogHeader>
              {selectedOrder && (
                <div className="space-y-6">
                  {/* Order Info */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h3 className="font-semibold mb-2">Customer Information</h3>
                      <p><strong>Name:</strong> {selectedOrder.user?.name}</p>
                      <p><strong>Email:</strong> {selectedOrder.user?.email}</p>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Order Information</h3>
                      <p><strong>Order ID:</strong> {selectedOrder.orderId}</p>
                      <p><strong>Status:</strong> 
                        <Badge variant={getStatusColor(selectedOrder.status)} className="ml-2">
                          {selectedOrder.status.charAt(0).toUpperCase() + selectedOrder.status.slice(1)}
                        </Badge>
                      </p>
                      <p><strong>Date:</strong> {new Date(selectedOrder.createdAt).toLocaleString()}</p>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div>
                    <h3 className="font-semibold mb-4">Order Items</h3>
                    <div className="border rounded-lg overflow-hidden">
                      <table className="w-full">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="text-left py-2 px-4 font-medium">Product</th>
                            <th className="text-left py-2 px-4 font-medium">Variant</th>
                            <th className="text-left py-2 px-4 font-medium">Quantity</th>
                            <th className="text-left py-2 px-4 font-medium">Price</th>
                            <th className="text-left py-2 px-4 font-medium">Total</th>
                          </tr>
                        </thead>
                        <tbody>
                          {selectedOrder.items.map((item, index) => (
                            <tr key={index} className="border-t">
                              <td className="py-2 px-4">{item.productName}</td>
                              <td className="py-2 px-4">{item.variant?.name || 'Standard'}</td>
                              <td className="py-2 px-4">{item.quantity}</td>
                              <td className="py-2 px-4">€{item.price.toFixed(2)}</td>
                              <td className="py-2 px-4">€{(item.price * item.quantity).toFixed(2)}</td>
                            </tr>
                          ))}
                        </tbody>
                        <tfoot className="bg-gray-50">
                          <tr>
                            <td colSpan="4" className="py-2 px-4 font-semibold text-right">Total:</td>
                            <td className="py-2 px-4 font-semibold">€{selectedOrder.total.toFixed(2)}</td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>
                  </div>

                  {/* Status Update */}
                  {getNextStatus(selectedOrder.status) && (
                    <div className="flex justify-end">
                      <Button
                        onClick={() => handleStatusUpdate(selectedOrder._id, getNextStatus(selectedOrder.status))}
                        disabled={updatingStatus}
                      >
                        {updatingStatus ? 'Updating...' : `Mark as ${getNextStatus(selectedOrder.status)}`}
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </div>
  );
};