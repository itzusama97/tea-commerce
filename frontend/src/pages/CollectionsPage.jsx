import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { productService } from "@/services/productService";

// Import images from public folder
const heroImg = "/imgs/collectionImg.jpg";
const ld1 = "/imgs/col1.jpeg";
const ld2 = "/imgs/col2.jpeg";
const ld3 = "/imgs/col3.jpeg";
const ld4 = "/imgs/col4.jpeg";
const ld5 = "/imgs/col5.jpeg";
const ld6 = "/imgs/col6.jpeg";
const ld7 = "/imgs/col7.jpeg";
const ld8 = "/imgs/col2.jpeg";
const ld9 = "/imgs/col1.jpeg";

export const CollectionsPage = () => {
  const navigate = useNavigate();
  const [sortBy, setSortBy] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedFilters, setSelectedFilters] = useState({
    category: [],
    minPrice: '',
    maxPrice: '',
    rating: '',
    flavor: []
  });
  const [filters, setFilters] = useState({
    collectiona: false,
    origin: false,
    flavour: false,
    qualities: false,
    cafeine: false,
    allergens: false,
    organic: false,
  });

  useEffect(() => {
    fetchProducts();
  }, [currentPage, sortBy, selectedFilters]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const params = {
        page: currentPage,
        limit: 12,
        sort: sortBy,
        ...selectedFilters
      };
      
      // Remove empty filters
      Object.keys(params).forEach(key => {
        if (params[key] === '' || (Array.isArray(params[key]) && params[key].length === 0)) {
          delete params[key];
        }
      });
      
      const response = await productService.getProducts(params);
      setProducts(response.data || []);
      setPagination(response.pagination || {});
    } catch (error) {
      console.error('Error fetching products:', error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const toggleFilter = (filterName) => {
    setFilters((prev) => ({
      ...prev,
      [filterName]: !prev[filterName],
    }));
  };

  const clearAllFilters = () => {
    setSelectedFilters({
      category: [],
      minPrice: '',
      maxPrice: '',
      rating: '',
      flavor: []
    });
    setFilters({
      collectiona: false,
      origin: false,
      flavour: false,
      qualities: false,
      cafeine: false,
      allergens: false,
      organic: false,
    });
  };

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-64 md:h-80">
        <img
          src={heroImg}
          alt="Tea collection hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute bg-opacity-30"></div>
      </section>

      {/* Breadcrumb */}
      <div className="py-4 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs sm:text-sm text-[#282828] truncate" style={{fontFamily: 'Montserrat', color: '#282828'}}>
            HOME/COLLECTIONS/CHAI
          </p>
        </div>
      </div>

      <style>
        {`
          input[type="checkbox"] {
            appearance: none;
            -webkit-appearance: none;
            -moz-appearance: none;
            width: 16px;
            height: 16px;
            border: 1px solid #282828;
            border-radius: 2px;
            background-color: transparent;
            position: relative;
            cursor: pointer;
          }
          input[type="checkbox"]:checked {
            background-color: transparent;
            border-color: #282828;
          }
          input[type="checkbox"]:checked::after {
            content: '✓';
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            color: #282828;
            font-size: 12px;
            font-weight: bold;
          }
        `}
      </style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="lg:w-1/4 h-fit">
            <div className="space-y-6">
              {/* Collection Filter */}
              <div>
                <button
                  onClick={() => toggleFilter("collectiona")}
                  className="flex items-center justify-between w-full text-left font-medium pb-2"
                  style={{color: '#282828'}}
                >
                  COLLECTIONS
                  <span className="text-2xl">
                    {filters.collectiona ? "−" : "+"}
                  </span>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${filters.collectiona ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="mt-3 space-y-2">
                    {['black-tea', 'green-tea', 'white-tea', 'herbal-tea', 'oolong-tea'].map(category => (
                      <label key={category} className="flex items-center text-sm" style={{color: '#282828'}}>
                        <input 
                          type="checkbox" 
                          className="mr-2" 
                          checked={selectedFilters.category.includes(category)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedFilters(prev => ({
                                ...prev,
                                category: [...prev.category, category]
                              }));
                            } else {
                              setSelectedFilters(prev => ({
                                ...prev,
                                category: prev.category.filter(c => c !== category)
                              }));
                            }
                          }}
                        />
                        {category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                      </label>
                    ))}
                  </div>
                </div>
                <div className="w-3/4 mx-auto border-b border-gray-400 mt-3"></div>
              </div>

              {/* Origin Filter */}
              <div>
                <button
                  onClick={() => toggleFilter("origin")}
                  className="flex items-center justify-between w-full text-left font-medium pb-2"
                  style={{color: '#282828'}}
                >
                  ORIGIN
                  <span className="text-2xl">{filters.origin ? "−" : "+"}</span>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${filters.origin ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="mt-3 space-y-2">
                    <label className="flex items-center text-sm" style={{color: '#282828'}}>
                      <input type="checkbox" className="mr-2" />
                      India
                    </label>
                    <label className="flex items-center text-sm" style={{color: '#282828'}}>
                      <input type="checkbox" className="mr-2" />
                      Japan
                    </label>
                    <label className="flex items-center text-sm" style={{color: '#282828'}}>
                      <input type="checkbox" className="mr-2" />
                      Iran
                    </label>
                    <label className="flex items-center text-sm" style={{color: '#282828'}}>
                      <input type="checkbox" className="mr-2" />
                      South Africa
                    </label>
                  </div>
                </div>
                <div className="w-3/4 mx-auto border-b border-gray-400 mt-3"></div>
              </div>

              {/* Flavour Filter */}
              <div>
                <button
                  onClick={() => toggleFilter("flavour")}
                  className="flex items-center justify-between w-full text-left font-medium pb-2"
                  style={{color: '#282828'}}
                >
                  FLAVOR
                  <span className="text-2xl">{filters.flavour ? "−" : "+"}</span>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${filters.flavour ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="mt-3 space-y-2">
                    <label className="flex items-center text-sm" style={{color: '#282828'}}>
                      <input type="checkbox" className="mr-2" />
                      Spicy
                    </label>
                    <label className="flex items-center text-sm" style={{color: '#282828'}}>
                      <input type="checkbox" className="mr-2" />
                      Sweet
                    </label>
                    <label className="flex items-center text-sm" style={{color: '#282828'}}>
                      <input type="checkbox" className="mr-2" />
                      Citrus
                    </label>
                    <label className="flex items-center text-sm" style={{color: '#282828'}}>
                      <input type="checkbox" className="mr-2" />
                      Smooth
                    </label>
                    <label className="flex items-center text-sm" style={{color: '#282828'}}>
                      <input type="checkbox" className="mr-2" />
                      Fruity
                    </label>
                    <label className="flex items-center text-sm" style={{color: '#282828'}}>
                      <input type="checkbox" className="mr-2" />
                      Floral
                    </label>
                    <label className="flex items-center text-sm" style={{color: '#282828'}}>
                      <input type="checkbox" className="mr-2" />
                      Grassy
                    </label>
                    <label className="flex items-center text-sm" style={{color: '#282828'}}>
                      <input type="checkbox" className="mr-2" />
                      Minty
                    </label>
                    <label className="flex items-center text-sm" style={{color: '#282828'}}>
                      <input type="checkbox" className="mr-2" />
                      Bitter
                    </label>
                    <label className="flex items-center text-sm" style={{color: '#282828'}}>
                      <input type="checkbox" className="mr-2" />
                      Creamy
                    </label>
                  </div>
                </div>
                <div className="w-3/4 mx-auto border-b border-gray-400 mt-3"></div>
              </div>

              {/* Qualities Filter */}
              <div>
                <button
                  onClick={() => toggleFilter("qualities")}
                  className="flex items-center justify-between w-full text-left font-medium pb-2"
                  style={{color: '#282828'}}
                >
                  QUALITIES
                  <span className="text-2xl">{filters.qualities ? "−" : "+"}</span>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${filters.qualities ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="mt-3 space-y-2">
                    <label className="flex items-center text-sm" style={{color: '#282828'}}>
                      <input type="checkbox" className="mr-2" />
                      Detox
                    </label>
                    <label className="flex items-center text-sm" style={{color: '#282828'}}>
                      <input type="checkbox" className="mr-2" readOnly />
                      Energy
                    </label>
                    <label className="flex items-center text-sm" style={{color: '#282828'}}>
                      <input type="checkbox" className="mr-2" readOnly />
                      Relax
                    </label>
                    <label className="flex items-center text-sm" style={{color: '#282828'}}>
                      <input type="checkbox" className="mr-2" readOnly />
                      Digestion
                    </label>
                  </div>
                </div>
                <div className="w-3/4 mx-auto border-b border-gray-400 mt-3"></div>
              </div>

              {/* Cafeine Filter */}
              <div>
                <button
                  onClick={() => toggleFilter("cafeine")}
                  className="flex items-center justify-between w-full text-left font-medium pb-2"
                  style={{color: '#282828'}}
                >
                  CAFFEINE
                  <span className="text-2xl">{filters.cafeine ? "−" : "+"}</span>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${filters.cafeine ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="mt-3 space-y-2">
                    <label className="flex items-center text-sm" style={{color: '#282828'}}>
                      <input type="checkbox" className="mr-2" readOnly />
                      No Caffeine
                    </label>
                    <label className="flex items-center text-sm" style={{color: '#282828'}}>
                      <input type="checkbox" className="mr-2" readOnly />
                      Low Caffeine
                    </label>
                    <label className="flex items-center text-sm" style={{color: '#282828'}}>
                      <input type="checkbox" className="mr-2" readOnly />
                      Medium Caffeine
                    </label>
                    <label className="flex items-center text-sm" style={{color: '#282828'}}>
                      <input type="checkbox" className="mr-2" readOnly />
                      High Caffeine
                    </label>
                  </div>
                </div>
                <div className="w-3/4 mx-auto border-b border-gray-400 mt-3"></div>
              </div>

              {/* Allergens Filter */}
              <div>
                <button
                  onClick={() => toggleFilter("allergens")}
                  className="flex items-center justify-between w-full text-left font-medium pb-2"
                  style={{color: '#282828'}}
                >
                  ALLERGENS
                  <span className="text-2xl">{filters.allergens ? "−" : "+"}</span>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${filters.allergens ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="mt-3 space-y-2">
                    <label className="flex items-center text-sm" style={{color: '#282828'}}>
                      <input type="checkbox" className="mr-2" readOnly />
                      Lactose-free
                    </label>
                    <label className="flex items-center text-sm" style={{color: '#282828'}}>
                      <input type="checkbox" className="mr-2" readOnly />
                      Gluten-free
                    </label>
                    <label className="flex items-center text-sm" style={{color: '#282828'}}>
                      <input type="checkbox" className="mr-2" readOnly />
                      Nuts-free
                    </label>
                    <label className="flex items-center text-sm" style={{color: '#282828'}}>
                      <input type="checkbox" className="mr-2" readOnly />
                      Soy-free
                    </label>
                  </div>
                </div>
                <div className="w-3/4 mx-auto border-b border-gray-400 mt-3"></div>
              </div>

              {/* Organic Filter */}
              <div className="flex items-center">
                <span className="font-medium mr-6" style={{color: '#282828'}}>ORGANIC</span>
                <button
                  onClick={() => toggleFilter("organic")}
                  className="w-10 h-5 rounded-full transition-colors border"
                  style={{backgroundColor: 'transparent', borderColor: '#282828'}}
                >
                  <div
                    className={`w-4 h-4 rounded-full transition-transform ${
                      filters.organic ? "translate-x-5" : "translate-x-0.5"
                    }`}
                    style={{backgroundColor: '#282828'}}
                  ></div>
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4 min-h-96">
            {/* Clear All and Sort Dropdown */}
            <div className="flex justify-between items-center mb-6">
              {(selectedFilters.category.length > 0 || selectedFilters.minPrice || selectedFilters.maxPrice || selectedFilters.rating || selectedFilters.flavor.length > 0) ? (
                <button
                  onClick={clearAllFilters}
                  className="px-2 py-1 text-sm font-semibold hover:opacity-80 transition-colors cursor-pointer"
                  style={{color: '#ff6b6b'}}
                >
                  CLEAR ALL
                </button>
              ) : (
                <div></div>
              )}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 text-base focus:outline-none font-semibold"
              >
                <option value="">SORT BY</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name</option>
                <option value="rating">Rating</option>
              </select>
            </div>

            {/* Products Grid */}
            {loading ? (
              <div className="flex justify-center items-center py-12">
                <div className="flex items-center gap-3">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2" style={{borderColor: '#282828'}}></div>
                  <div className="text-lg" style={{color: '#282828'}}>Loading products...</div>
                </div>
              </div>
            ) : products.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 gap-y-10 animate-in fade-in duration-500">
                {products.map((product) => (
                  <div 
                    key={product._id} 
                    className="group text-center cursor-pointer"
                    onClick={() => handleProductClick(product._id)}
                  >
                    <div className="aspect-square mb-4 overflow-hidden">
                      <img
                        src={product.image ? `http://localhost:5002/${product.image}` : '/imgs/col1.jpeg'}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        crossOrigin="anonymous"
                        onError={(e) => {
                          e.target.src = '/imgs/col1.jpeg';
                        }}
                      />
                    </div>
                    <h3 className="text-sm mb-1 leading-tight" style={{color: '#282828'}}>
                      {product.name}
                    </h3>
                    <p className="text-xs text-gray-500 mb-2">
                      {product.category ? product.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()) : 'Tea'}
                    </p>
                    <p className="text-sm text-gray-600">
                      <span className="font-semibold">€{product.price}</span>
                      {product.variants && product.variants.length > 0 && (
                        <span> / {product.variants[0].name}</span>
                      )}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-12">
                <p className="text-lg" style={{color: '#282828'}}>No products found.</p>
              </div>
            )}
            
            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <div className="flex justify-start items-center mt-8 space-x-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-2 text-sm border disabled:opacity-50 hover:bg-gray-100 transition-colors duration-200"
                  style={{ borderColor: '#282828', color: '#282828' }}
                >
                  Previous
                </button>
                
                {[...Array(pagination.totalPages)].map((_, index) => {
                  const page = index + 1;
                  return (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-3 py-2 text-sm border transition-colors duration-200 ${
                        currentPage === page ? 'bg-gray-800 text-white' : 'text-gray-800 hover:bg-gray-100'
                      }`}
                      style={{ borderColor: '#282828' }}
                    >
                      {page}
                    </button>
                  );
                })}
                
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, pagination.totalPages))}
                  disabled={currentPage === pagination.totalPages}
                  className="px-3 py-2 text-sm border disabled:opacity-50 hover:bg-gray-100 transition-colors duration-200"
                  style={{ borderColor: '#282828', color: '#282828' }}
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};