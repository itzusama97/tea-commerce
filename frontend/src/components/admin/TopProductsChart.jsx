import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const TopProductsChart = ({ data = [] }) => {
  if (!data || data.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle style={{ fontFamily: 'Prosto One, cursive', color: '#282828' }}>
            Top Selling Products
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-gray-500" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            No sales data available
          </div>
        </CardContent>
      </Card>
    );
  }

  const maxSales = Math.max(...data.map(d => d.sales));
  
  return (
    <Card>
      <CardHeader>
        <CardTitle style={{ fontFamily: 'Prosto One, cursive', color: '#282828' }}>
          Top Selling Products
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {data.map((product, index) => (
            <div key={index} className="flex items-center space-x-3">
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {product.name}
                  </span>
                  <span className="text-sm text-gray-600" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {product.sales} sales
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="h-2 rounded-full transition-all duration-300"
                    style={{ 
                      width: `${(product.sales / maxSales) * 100}%`,
                      backgroundColor: '#282828'
                    }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};