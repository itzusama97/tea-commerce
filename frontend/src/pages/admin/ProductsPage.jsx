import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminNavbar } from '@/components/admin/AdminNavbar';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { productService } from '@/services/productService';
import { authService } from '@/services/authService';
import { VariantSelector } from '@/components/admin/VariantSelector';
import { VariantManager } from '@/components/admin/VariantManager';

export const ProductsPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({});
  const [filters, setFilters] = useState({ search: '', category: '', minPrice: '', maxPrice: '', rating: '', flavor: '' });
  const [displayFilters, setDisplayFilters] = useState({ category: 'all', rating: 'all' });
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showVariantModal, setShowVariantModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [newProduct, setNewProduct] = useState({ name: '', description: '', price: '', category: '', flavor: '', stock: '', rating: '' });
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [newVariant, setNewVariant] = useState({ name: '', price: '', stock: '' });
  const [submitting, setSubmitting] = useState(false);
  const userRole = authService.getUserRole();

  useEffect(() => {
    fetchProducts();
  }, [filters]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productService.getProducts(filters);
      setProducts(response.data);
      setPagination(response.pagination || {});
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      await productService.createProduct(newProduct, selectedImage);
      setNewProduct({ name: '', description: '', price: '', category: '', flavor: '', stock: '', rating: '' });
      setSelectedImage(null);
      setImagePreview(null);
      setShowAddModal(false);
      fetchProducts();
    } catch (error) {
      console.error('Error creating product:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditProduct = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      await productService.updateProduct(selectedProduct._id, selectedProduct);
      setShowEditModal(false);
      setSelectedProduct(null);
      fetchProducts();
    } catch (error) {
      console.error('Error updating product:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productService.deleteProduct(id);
        fetchProducts();
      } catch (error) {
        console.error('Error deleting product:', error);
      }
    }
  };

  const handleAddVariant = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      await productService.addVariant(selectedProduct._id, {
        ...newVariant,
        price: parseFloat(newVariant.price),
        stock: parseInt(newVariant.stock)
      });
      setNewVariant({ name: '', price: '', stock: '' });
      setShowVariantModal(false);
      fetchProducts();
    } catch (error) {
      console.error('Error adding variant:', error);
      alert(error.message);
    } finally {
      setSubmitting(false);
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
              Products Management
            </h1>
            <p className="text-gray-600" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Manage all products in the system.
            </p>
          </div>

          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle style={{ fontFamily: 'Montserrat, sans-serif' }}>All Products</CardTitle>
                
                <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
                  <DialogTrigger asChild>
                    <Button>Add Product</Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle style={{ fontFamily: 'Montserrat, sans-serif' }}>Add New Product</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleAddProduct} className="space-y-4">
                      <div>
                        <Label htmlFor="name" className="mb-2">Name</Label>
                        <Input
                          id="name"
                          value={newProduct.name}
                          onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="description" className="mb-2">Description</Label>
                        <Input
                          id="description"
                          value={newProduct.description}
                          onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                          required
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <Label htmlFor="price" className="mb-2">Price</Label>
                          <Input
                            id="price"
                            type="number"
                            value={newProduct.price}
                            onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="stock" className="mb-2">Stock</Label>
                          <Input
                            id="stock"
                            type="number"
                            value={newProduct.stock}
                            onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                            required
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="category" className="mb-2">Category</Label>
                        <Select value={newProduct.category} onValueChange={(value) => setNewProduct({ ...newProduct, category: value })}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="green-tea">Green Tea</SelectItem>
                            <SelectItem value="black-tea">Black Tea</SelectItem>
                            <SelectItem value="herbal-tea">Herbal Tea</SelectItem>
                            <SelectItem value="oolong-tea">Oolong Tea</SelectItem>
                            <SelectItem value="white-tea">White Tea</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="flavor" className="mb-2">Flavor</Label>
                        <Input
                          id="flavor"
                          value={newProduct.flavor}
                          onChange={(e) => setNewProduct({ ...newProduct, flavor: e.target.value })}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="rating" className="mb-2">Rating</Label>
                        <Input
                          id="rating"
                          type="number"
                          min="0"
                          max="5"
                          step="0.1"
                          value={newProduct.rating}
                          onChange={(e) => setNewProduct({ ...newProduct, rating: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="image" className="mb-2">Product Image</Label>
                        <Input
                          id="image"
                          type="file"
                          accept="image/*"
                          onChange={handleImageChange}
                        />
                        {imagePreview && (
                          <div className="mt-2">
                            <img src={imagePreview} alt="Preview" className="w-20 h-20 object-cover rounded" />
                          </div>
                        )}
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button type="button" variant="outline" onClick={() => setShowAddModal(false)}>
                          Cancel
                        </Button>
                        <Button type="submit" disabled={submitting}>
                          {submitting ? 'Creating...' : 'Create Product'}
                        </Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>
              
              {/* Filters */}
              <div className="flex flex-col sm:flex-row gap-4 mt-4">
                <Input
                  placeholder="Search products..."
                  value={filters.search}
                  onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                  className="sm:w-80"
                />
                <Select value={displayFilters.category} onValueChange={(value) => {
                  setDisplayFilters({ ...displayFilters, category: value });
                  setFilters({ ...filters, category: value === 'all' ? '' : value });
                }}>
                  <SelectTrigger className="sm:w-40">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="green-tea">Green Tea</SelectItem>
                    <SelectItem value="black-tea">Black Tea</SelectItem>
                    <SelectItem value="herbal-tea">Herbal Tea</SelectItem>
                    <SelectItem value="oolong-tea">Oolong Tea</SelectItem>
                    <SelectItem value="white-tea">White Tea</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex gap-2">
                  <Input
                    placeholder="Min Price"
                    type="number"
                    value={filters.minPrice}
                    onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                    className="w-24"
                  />
                  <Input
                    placeholder="Max Price"
                    type="number"
                    value={filters.maxPrice}
                    onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                    className="w-24"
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
                        <th className="text-left py-3 px-4 font-semibold" style={{ fontFamily: 'Montserrat, sans-serif' }}>Image</th>
                        <th className="text-left py-3 px-4 font-semibold" style={{ fontFamily: 'Montserrat, sans-serif' }}>Name</th>
                        <th className="text-left py-3 px-4 font-semibold" style={{ fontFamily: 'Montserrat, sans-serif' }}>Category</th>
                        <th className="text-left py-3 px-4 font-semibold" style={{ fontFamily: 'Montserrat, sans-serif' }}>Price</th>
                        <th className="text-left py-3 px-4 font-semibold" style={{ fontFamily: 'Montserrat, sans-serif' }}>Stock</th>
                        <th className="text-left py-3 px-4 font-semibold" style={{ fontFamily: 'Montserrat, sans-serif' }}>Variants</th>
                        <th className="text-left py-3 px-4 font-semibold" style={{ fontFamily: 'Montserrat, sans-serif' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map((product) => (
                        <tr key={product._id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4">
                            {product.image ? (
                              <img 
                                src={`http://localhost:5002/${product.image}`} 
                                alt={product.name}
                                className="w-12 h-12 object-cover rounded"
                                crossOrigin="anonymous"
                                onError={(e) => {
                                  e.target.style.display = 'none';
                                  e.target.nextSibling.style.display = 'flex';
                                }}
                              />
                            ) : null}
                            <div className="w-12 h-12 bg-gray-200 rounded flex items-center justify-center" style={{ display: product.image ? 'none' : 'flex' }}>
                              <span className="text-gray-400 text-xs">No Image</span>
                            </div>
                          </td>
                          <td className="py-3 px-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                            <div>
                              <div className="font-medium">{product.name}</div>
                              <div className="text-sm text-gray-500">{product.flavor}</div>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <Badge variant="secondary">{product.category.replace('-', ' ')}</Badge>
                          </td>
                          <td className="py-3 px-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>€{product.price}</td>
                          <td className="py-3 px-4">
                            <Badge variant={product.stock < 10 ? 'destructive' : 'default'}>
                              {product.stock}
                            </Badge>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex flex-col gap-1">
                              <div className="flex items-center gap-2">
                                <Badge variant="outline">{product.variants?.length || 0} variants</Badge>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => {
                                    setSelectedProduct(product);
                                    setShowVariantModal(true);
                                  }}
                                >
                                  Manage
                                </Button>
                              </div>
                              {product.variants?.length > 0 && (
                                <div className="text-xs text-gray-500">
                                  {product.variants.slice(0, 2).map(v => v.name).join(', ')}
                                  {product.variants.length > 2 && ` +${product.variants.length - 2} more`}
                                </div>
                              )}
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                  setSelectedProduct(product);
                                  setShowEditModal(true);
                                }}
                              >
                                Edit
                              </Button>
                              <Button
                                variant="destructive"
                                size="sm"
                                onClick={() => handleDeleteProduct(product._id)}
                              >
                                Delete
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  
                  {products.length === 0 && (
                    <div className="text-center py-8 text-gray-500" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      No products found.
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Edit Product Modal */}
          <Dialog open={showEditModal} onOpenChange={setShowEditModal}>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle style={{ fontFamily: 'Montserrat, sans-serif' }}>Edit Product</DialogTitle>
              </DialogHeader>
              {selectedProduct && (
                <form onSubmit={handleEditProduct} className="space-y-4">
                  <div>
                    <Label htmlFor="edit-name" className="mb-2">Name</Label>
                    <Input
                      id="edit-name"
                      value={selectedProduct.name}
                      onChange={(e) => setSelectedProduct({ ...selectedProduct, name: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="edit-description" className="mb-2">Description</Label>
                    <Input
                      id="edit-description"
                      value={selectedProduct.description || ''}
                      onChange={(e) => setSelectedProduct({ ...selectedProduct, description: e.target.value })}
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <Label htmlFor="edit-price" className="mb-2">Price</Label>
                      <Input
                        id="edit-price"
                        type="number"
                        value={selectedProduct.price}
                        onChange={(e) => setSelectedProduct({ ...selectedProduct, price: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="edit-stock" className="mb-2">Stock</Label>
                      <Input
                        id="edit-stock"
                        type="number"
                        value={selectedProduct.stock}
                        onChange={(e) => setSelectedProduct({ ...selectedProduct, stock: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="edit-category" className="mb-2">Category</Label>
                    <Select value={selectedProduct.category} onValueChange={(value) => setSelectedProduct({ ...selectedProduct, category: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="green-tea">Green Tea</SelectItem>
                        <SelectItem value="black-tea">Black Tea</SelectItem>
                        <SelectItem value="herbal-tea">Herbal Tea</SelectItem>
                        <SelectItem value="oolong-tea">Oolong Tea</SelectItem>
                        <SelectItem value="white-tea">White Tea</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="edit-flavor" className="mb-2">Flavor</Label>
                    <Input
                      id="edit-flavor"
                      value={selectedProduct.flavor || ''}
                      onChange={(e) => setSelectedProduct({ ...selectedProduct, flavor: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="edit-rating" className="mb-2">Rating</Label>
                    <Input
                      id="edit-rating"
                      type="number"
                      min="0"
                      max="5"
                      step="0.1"
                      value={selectedProduct.rating || ''}
                      onChange={(e) => setSelectedProduct({ ...selectedProduct, rating: e.target.value })}
                    />
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button type="button" variant="outline" onClick={() => setShowEditModal(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" disabled={submitting}>
                      {submitting ? 'Updating...' : 'Update Product'}
                    </Button>
                  </div>
                </form>
              )}
            </DialogContent>
          </Dialog>

          {/* Variant Management Modal */}
          <Dialog open={showVariantModal} onOpenChange={setShowVariantModal}>
            <DialogContent className="max-w-4xl">
              <DialogHeader>
                <DialogTitle style={{ fontFamily: 'Montserrat, sans-serif' }}>Manage Variants</DialogTitle>
              </DialogHeader>
              {selectedProduct && (
                <VariantManager
                  product={selectedProduct}
                  onSave={async (variants) => {
                    try {
                      setSubmitting(true);
                      await productService.updateVariants(selectedProduct._id, variants);
                      setShowVariantModal(false);
                      fetchProducts();
                    } catch (error) {
                      console.error('Error updating variants:', error);
                      alert(error.message);
                    } finally {
                      setSubmitting(false);
                    }
                  }}
                  onCancel={() => setShowVariantModal(false)}
                  submitting={submitting}
                />
              )}
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </div>
  );
};