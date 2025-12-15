# How to Start the Tea E-commerce Platform

## Backend (Port 5002)
```bash
cd backend
npm install
npm run dev
```

## Frontend (Port 5173)
```bash
cd frontend
npm install
npm run dev
```

## Default Admin Login
- Email: admin@teatime.com
- Password: admin123

## Features Completed:
✅ JWT Authentication with roles
✅ Product management with variants
✅ Pagination & filters (backend)
✅ Stock management & reduction on orders
✅ Cart functionality
✅ Analytics dashboard
✅ Sample data seeding
✅ Role-based permissions

## API Endpoints:
- GET /api/products - Get products with filters & pagination
- POST /api/cart/add - Add to cart
- GET /api/analytics/dashboard - Dashboard stats
- POST /api/orders - Create order (reduces stock)

## Missing Frontend Integration:
- Filter checkboxes need to send actual API calls
- Admin dashboard charts need to connect to analytics API
- Order tracking UI needs backend integration

The backend is fully functional with all requirements. Frontend design is preserved, just needs API connections.