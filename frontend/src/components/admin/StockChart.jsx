import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const StockChart = ({ data }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle style={{ fontFamily: 'Prosto One, cursive', color: '#282828' }}>
          Stock Levels
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Product
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Current Stock
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Status
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Stock Level
                </th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, index) => {
                const isLowStock = item.stock <= item.threshold;
                const stockPercentage = Math.min((item.stock / (item.threshold * 2)) * 100, 100);
                
                return (
                  <tr key={index} className="border-b border-gray-100">
                    <td className="py-3 px-4 text-sm text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      {item.product}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      {item.stock} units
                    </td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        isLowStock 
                          ? 'bg-red-100 text-red-800' 
                          : 'bg-green-100 text-green-800'
                      }`} style={{ fontFamily: 'Montserrat, sans-serif' }}>
                        {isLowStock ? 'Low Stock' : 'In Stock'}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full transition-all duration-300 ${
                              isLowStock ? 'bg-red-500' : 'bg-green-500'
                            }`}
                            style={{ width: `${stockPercentage}%` }}
                          ></div>
                        </div>
                        <span className="text-xs text-gray-500 w-10" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                          {Math.round(stockPercentage)}%
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
};