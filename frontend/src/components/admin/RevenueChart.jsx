import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const RevenueChart = ({ data }) => {
  const maxRevenue = Math.max(...data.map(d => d.revenue));
  
  return (
    <Card>
      <CardHeader>
        <CardTitle style={{ fontFamily: 'Prosto One, cursive', color: '#282828' }}>
          Revenue Over Time
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Simple bar chart */}
          <div className="flex items-end justify-between h-48 px-2">
            {data.map((item, index) => (
              <div key={index} className="flex flex-col items-center flex-1 mx-1">
                <div 
                  className="w-full bg-gray-200 rounded-t-sm relative group cursor-pointer transition-all duration-200 hover:opacity-80"
                  style={{ 
                    height: `${(item.revenue / maxRevenue) * 100}%`,
                    backgroundColor: '#282828',
                    minHeight: '8px'
                  }}
                >
                  {/* Tooltip */}
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    €{item.revenue.toLocaleString()}
                  </div>
                </div>
                <span className="text-xs text-gray-600 mt-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {item.month}
                </span>
              </div>
            ))}
          </div>
          
          {/* Legend */}
          <div className="flex justify-center">
            <div className="flex items-center text-sm text-gray-600" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              <div className="w-3 h-3 rounded mr-2" style={{ backgroundColor: '#282828' }}></div>
              Monthly Revenue (€)
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};