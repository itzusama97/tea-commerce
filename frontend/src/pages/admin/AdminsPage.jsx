import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminNavbar } from '@/components/admin/AdminNavbar';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { userService } from '@/services/userService';
import { authService } from '@/services/authService';

export const AdminsPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newAdmin, setNewAdmin] = useState({ name: '', email: '', password: '' });
  const [submitting, setSubmitting] = useState(false);
  const userRole = authService.getUserRole();

  useEffect(() => {
    fetchAdmins();
  }, [search]);

  const fetchAdmins = async () => {
    try {
      setLoading(true);
      const response = await userService.getAllAdmins(search);
      setAdmins(response.data);
    } catch (error) {
      console.error('Error fetching admins:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (userId) => {
    try {
      await userService.toggleUserStatus(userId);
      fetchAdmins();
    } catch (error) {
      console.error('Error toggling admin status:', error);
    }
  };

  const handleRemoveAdmin = async (userId) => {
    try {
      await userService.removeAdmin(userId);
      fetchAdmins();
    } catch (error) {
      console.error('Error removing admin:', error);
    }
  };

  const handleAddAdmin = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      await userService.createAdmin(newAdmin);
      setNewAdmin({ name: '', email: '', password: '' });
      setShowAddModal(false);
      fetchAdmins();
    } catch (error) {
      console.error('Error creating admin:', error);
    } finally {
      setSubmitting(false);
    }
  };

  if (userRole !== 'superadmin') {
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
                Only superadmins can access this page.
              </p>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className={`transition-all duration-300 ${sidebarOpen ? 'lg:ml-64' : 'lg:ml-16'}`}>
        <AdminNavbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        
        <main className="p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Prosto One, cursive' }}>
              Admins Management
            </h1>
            <p className="text-gray-600" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Manage all admins in the system.
            </p>
          </div>

          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle style={{ fontFamily: 'Montserrat, sans-serif' }}>All Admins</CardTitle>
                
                <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
                  <DialogTrigger asChild>
                    <Button>Add Admin</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle style={{ fontFamily: 'Montserrat, sans-serif' }}>Add New Admin</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleAddAdmin} className="space-y-4">
                      <div>
                        <Label htmlFor="name">Name</Label>
                        <Input
                          id="name"
                          value={newAdmin.name}
                          onChange={(e) => setNewAdmin({ ...newAdmin, name: e.target.value })}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={newAdmin.email}
                          onChange={(e) => setNewAdmin({ ...newAdmin, email: e.target.value })}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="password">Password</Label>
                        <Input
                          id="password"
                          type="password"
                          value={newAdmin.password}
                          onChange={(e) => setNewAdmin({ ...newAdmin, password: e.target.value })}
                          required
                        />
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button type="button" variant="outline" onClick={() => setShowAddModal(false)}>
                          Cancel
                        </Button>
                        <Button type="submit" disabled={submitting}>
                          {submitting ? 'Creating...' : 'Create Admin'}
                        </Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>
              
              <div className="mt-4">
                <Input
                  placeholder="Search by name or email..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="sm:w-80"
                />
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
                        <th className="text-left py-3 px-4 font-semibold" style={{ fontFamily: 'Montserrat, sans-serif' }}>Name</th>
                        <th className="text-left py-3 px-4 font-semibold" style={{ fontFamily: 'Montserrat, sans-serif' }}>Email</th>
                        <th className="text-left py-3 px-4 font-semibold" style={{ fontFamily: 'Montserrat, sans-serif' }}>Role</th>
                        <th className="text-left py-3 px-4 font-semibold" style={{ fontFamily: 'Montserrat, sans-serif' }}>Status</th>
                        <th className="text-left py-3 px-4 font-semibold" style={{ fontFamily: 'Montserrat, sans-serif' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {admins.map((admin) => (
                        <tr key={admin._id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>{admin.name}</td>
                          <td className="py-3 px-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>{admin.email}</td>
                          <td className="py-3 px-4">
                            <Badge variant={admin.role === 'superadmin' ? 'destructive' : 'default'}>
                              {admin.role}
                            </Badge>
                          </td>
                          <td className="py-3 px-4">
                            <Badge variant={admin.isBlocked ? 'destructive' : 'default'}>
                              {admin.isBlocked ? 'Blocked' : 'Active'}
                            </Badge>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex gap-2">
                              {admin.role !== 'superadmin' && (
                                <>
                                  <Button
                                    variant={admin.isBlocked ? 'default' : 'destructive'}
                                    size="sm"
                                    onClick={() => handleToggleStatus(admin._id)}
                                  >
                                    {admin.isBlocked ? 'Unblock' : 'Block'}
                                  </Button>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => handleRemoveAdmin(admin._id)}
                                  >
                                    Remove Admin
                                  </Button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  
                  {admins.length === 0 && (
                    <div className="text-center py-8 text-gray-500" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      No admins found.
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
};