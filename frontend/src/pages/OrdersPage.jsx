import { useState, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { orderService } from "@/services/orderService";

export const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await orderService.getUserOrders();
      setOrders(response.orders || []);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'delivered':
        return 'text-green-600';
      case 'processing':
        return 'text-yellow-600';
      case 'shipped':
        return 'text-blue-600';
      case 'cancelled':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />
      
      {/* Breadcrumb */}
      <div className="py-4 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs sm:text-sm text-[#282828] truncate" style={{fontFamily: 'Montserrat', color: '#282828'}}>
            HOME/ORDERS
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
        <h1 className="text-3xl font-light mb-12" style={{color: '#282828', fontFamily: 'Prosto One, cursive'}}>
          Order History
        </h1>

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="flex items-center gap-3">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2" style={{borderColor: '#282828'}}></div>
              <div className="text-lg" style={{color: '#282828'}}>Loading orders...</div>
            </div>
          </div>
        ) : orders.length > 0 ? (
          <div className="max-w-7xl mx-auto animate-in fade-in duration-500">
            <div className="overflow-x-auto">
              <table className="w-full">
              <thead>
                <tr className="border-b-2" style={{borderColor: '#282828'}}>
                  <th className="text-left py-4 px-2 font-medium uppercase tracking-wider" style={{color: '#282828', fontFamily: 'Montserrat'}}>
                    Order ID
                  </th>
                  <th className="text-left py-4 px-2 font-medium uppercase tracking-wider" style={{color: '#282828', fontFamily: 'Montserrat'}}>
                    Date
                  </th>
                  <th className="text-left py-4 px-2 font-medium uppercase tracking-wider" style={{color: '#282828', fontFamily: 'Montserrat'}}>
                    Items
                  </th>
                  <th className="text-left py-4 px-2 font-medium uppercase tracking-wider" style={{color: '#282828', fontFamily: 'Montserrat'}}>
                    Total
                  </th>
                  <th className="text-left py-4 px-2 font-medium uppercase tracking-wider" style={{color: '#282828', fontFamily: 'Montserrat'}}>
                    Status
                  </th>
                  <th className="text-left py-4 px-2 font-medium uppercase tracking-wider" style={{color: '#282828', fontFamily: 'Montserrat'}}>
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order, index) => (
                  <tr key={order._id || index} className="border-b border-gray-200 hover:bg-gray-50 transition-colors duration-200">
                    <td className="py-6 px-2">
                      <span className="font-medium" style={{color: '#282828'}}>
                        #{order._id?.slice(-8) || `ORD-${index + 1}`}
                      </span>
                    </td>
                    <td className="py-6 px-2">
                      <span className="text-gray-600">
                        {new Date(order.createdAt || order.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </span>
                    </td>
                    <td className="py-6 px-2">
                      <div className="space-y-1">
                        {order.items?.slice(0, 2).map((item, idx) => (
                          <div key={idx} className="text-sm">
                            <span style={{color: '#282828'}}>{item.productName || item.name}</span>
                            <span className="text-gray-500 ml-1">x{item.quantity}</span>
                          </div>
                        ))}
                        {order.items?.length > 2 && (
                          <div className="text-xs text-gray-500">
                            +{order.items.length - 2} more items
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="py-6 px-2">
                      <span className="font-semibold" style={{color: '#282828'}}>
                        €{order.totalAmount || order.total}
                      </span>
                    </td>
                    <td className="py-6 px-2">
                      <span className={`font-medium uppercase text-sm ${getStatusColor(order.status)}`}>
                        {order.status || 'Processing'}
                      </span>
                    </td>
                    <td className="py-6 px-2">
                      <button 
                        className="px-4 py-2 border text-xs font-medium uppercase tracking-wider transition-colors"
                        style={{borderColor: '#282828', color: '#282828', fontFamily: 'Montserrat'}}
                        onMouseEnter={(e) => {
                          e.target.style.backgroundColor = '#282828';
                          e.target.style.color = 'white';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.backgroundColor = 'transparent';
                          e.target.style.color = '#282828';
                        }}
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="mb-4">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-auto opacity-50">
                <path d="M7 4V2C7 1.45 7.196 0.979 7.588 0.587C7.97933 0.195667 8.45 0 9 0H15C15.55 0 16.021 0.195667 16.413 0.587C16.8043 0.979 17 1.45 17 2V4H20C20.55 4 21.021 4.196 21.413 4.588C21.8043 4.97933 22 5.45 22 6C22 6.55 21.8043 7.021 21.413 7.413C21.021 7.80433 20.55 8 20 8H19V19C19 19.55 18.8043 20.021 18.413 20.413C18.021 20.8043 17.55 21 17 21H7C6.45 21 5.97933 20.8043 5.588 20.413C5.196 20.021 5 19.55 5 19V8H4C3.45 8 2.97933 7.80433 2.588 7.413C2.196 7.021 2 6.55 2 6C2 5.45 2.196 4.97933 2.588 4.588C2.97933 4.196 3.45 4 4 4H7ZM9 2V4H15V2H9ZM7 8V19H17V8H7Z" fill="#282828"/>
              </svg>
            </div>
            <h3 className="text-xl font-light mb-2" style={{color: '#282828', fontFamily: 'Montserrat'}}>
              No Orders Yet
            </h3>
            <p className="text-gray-600 mb-6">
              You haven't placed any orders yet. Start shopping to see your order history here.
            </p>
            <button 
              onClick={() => window.location.href = '/collections'}
              className="px-8 py-3 text-white text-sm font-medium hover:opacity-90 transition-opacity uppercase tracking-wider"
              style={{backgroundColor: '#282828', fontFamily: 'Montserrat'}}
            >
              Start Shopping
            </button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};