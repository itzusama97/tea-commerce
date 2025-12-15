import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminNavbar } from '@/components/admin/AdminNavbar';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { userService } from '@/services/userService';
import { authService } from '@/services/authService';

export const UsersPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ search: '', role: '', status: '' });
  const [displayFilters, setDisplayFilters] = useState({ role: 'all', status: 'all' });
  const userRole = authService.getUserRole();

  useEffect(() => {
    fetchUsers();
  }, [filters]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await userService.getAllUsers(filters);
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (userId) => {
    try {
      await userService.toggleUserStatus(userId);
      fetchUsers();
    } catch (error) {
      console.error('Error toggling user status:', error);
    }
  };

  const handleRoleChange = async (userId, newRole) => {
    try {
      await userService.updateUserRole(userId, newRole);
      fetchUsers();
    } catch (error) {
      console.error('Error updating user role:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} onToggle={() => setSidebarOpen(true)} />
      
      <div className={`transition-all duration-300 ${sidebarOpen ? 'lg:ml-64' : 'lg:ml-16'}`}>
        <AdminNavbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        
        <main className="p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Prosto One, cursive' }}>
              Users Management
            </h1>
            <p className="text-gray-600" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Manage all users in the system.
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle style={{ fontFamily: 'Montserrat, sans-serif' }}>All Users</CardTitle>
              
              {/* Filters */}
              <div className="flex flex-col sm:flex-row gap-4 mt-4">
                <Input
                  placeholder="Search by name or email..."
                  value={filters.search}
                  onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                  className="sm:w-80"
                />
                <Select value={displayFilters.role} onValueChange={(value) => {
                  setDisplayFilters({ ...displayFilters, role: value });
                  setFilters({ ...filters, role: value === 'all' ? '' : value });
                }}>
                  <SelectTrigger className="sm:w-40">
                    <SelectValue placeholder="Role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Roles</SelectItem>
                    <SelectItem value="user">User</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="superadmin">Superadmin</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={displayFilters.status} onValueChange={(value) => {
                  setDisplayFilters({ ...displayFilters, status: value });
                  setFilters({ ...filters, status: value === 'all' ? '' : value });
                }}>
                  <SelectTrigger className="sm:w-40">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="blocked">Blocked</SelectItem>
                  </SelectContent>
                </Select>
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
                        {userRole === 'superadmin' && (
                          <th className="text-left py-3 px-4 font-semibold" style={{ fontFamily: 'Montserrat, sans-serif' }}>Actions</th>
                        )}
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr key={user._id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>{user.name}</td>
                          <td className="py-3 px-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>{user.email}</td>
                          <td className="py-3 px-4">
                            {userRole === 'superadmin' && user.role !== 'superadmin' ? (
                              <Select value={user.role} onValueChange={(value) => handleRoleChange(user._id, value)}>
                                <SelectTrigger className="w-32">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="user">User</SelectItem>
                                  <SelectItem value="admin">Admin</SelectItem>
                                </SelectContent>
                              </Select>
                            ) : (
                              <Badge variant={user.role === 'superadmin' ? 'destructive' : user.role === 'admin' ? 'default' : 'secondary'}>
                                {user.role}
                              </Badge>
                            )}
                          </td>
                          <td className="py-3 px-4">
                            <Badge variant={user.isBlocked ? 'destructive' : 'default'}>
                              {user.isBlocked ? 'Blocked' : 'Active'}
                            </Badge>
                          </td>
                          {userRole === 'superadmin' && (
                            <td className="py-3 px-4">
                              {user.role !== 'superadmin' && (
                                <Button
                                  variant={user.isBlocked ? 'default' : 'destructive'}
                                  size="sm"
                                  onClick={() => handleToggleStatus(user._id)}
                                >
                                  {user.isBlocked ? 'Unblock' : 'Block'}
                                </Button>
                              )}
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  
                  {users.length === 0 && (
                    <div className="text-center py-8 text-gray-500" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      No users found.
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