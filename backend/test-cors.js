// Simple test to check if CORS is working
const testCORS = async () => {
  try {
    console.log('Testing CORS configuration...');
    
    // Test health endpoint
    const healthResponse = await fetch('http://localhost:5002/health');
    console.log('Health check status:', healthResponse.status);
    
    // Test preflight request
    const preflightResponse = await fetch('http://localhost:5002/api/auth/profile', {
      method: 'OPTIONS',
      headers: {
        'Origin': 'http://localhost:5173',
        'Access-Control-Request-Method': 'GET',
        'Access-Control-Request-Headers': 'Authorization, Content-Type'
      }
    });
    
    console.log('Preflight status:', preflightResponse.status);
    console.log('CORS headers:', {
      'Access-Control-Allow-Origin': preflightResponse.headers.get('Access-Control-Allow-Origin'),
      'Access-Control-Allow-Methods': preflightResponse.headers.get('Access-Control-Allow-Methods'),
      'Access-Control-Allow-Headers': preflightResponse.headers.get('Access-Control-Allow-Headers')
    });
    
  } catch (error) {
    console.error('Test failed:', error.message);
  }
};

testCORS();