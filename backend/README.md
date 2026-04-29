# Ecommerce Backend API

Backend server for the ecommerce application using Node.js, Express, and MongoDB.

## Setup Instructions

1. **Install dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Configure MongoDB connection:**
   - Open `.env` file
   - Replace `<db_password>` with your actual MongoDB password
   - Example: `MONGODB_URI=mongodb+srv://abhinav960564_db_user:YOUR_PASSWORD@forever.ak8mbgj.mongodb.net/?appName=forever`

3. **Run the server:**
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

4. **API Base URL:**
   - Default: `http://localhost:5000`
   - API endpoints: `http://localhost:5000/api`

## API Endpoints

### Users
- `POST /api/users/signup` - Create new user
- `POST /api/users/login` - User login
- `GET /api/users` - Get all users (Admin)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `PUT /api/users/:id/block` - Block user
- `PUT /api/users/:id/unblock` - Unblock user
- `DELETE /api/users/:id` - Delete user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)
- `GET /api/products/featured/bestsellers` - Get bestseller products

### Orders
- `GET /api/orders` - Get all orders
- `GET /api/orders/user/:userId` - Get orders by user
- `GET /api/orders/:id` - Get order by ID
- `POST /api/orders` - Create new order
- `PUT /api/orders/:id` - Update order
- `DELETE /api/orders/:id` - Delete order

## Environment Variables

Create a `.env` file with:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/?appName=appname
PORT=5000
JWT_SECRET=your-secret-key
```

## Notes

- Passwords are automatically hashed using bcrypt before saving
- User authentication returns user object without password field
- All routes support CORS for frontend integration

## Setting Up Your .env File

**IMPORTANT:** You need to manually create a `.env` file in the backend directory.

1. Create a file named `.env` in the `backend` folder
2. Add the following content:

```
MONGODB_URI=mongodb+srv://abhinav960564_db_user:<db_password>@forever.ak8mbgj.mongodb.net/?appName=forever
DB_PASSWORD=YOUR_ACTUAL_MONGODB_PASSWORD_HERE
PORT=5000
JWT_SECRET=your-secret-key-change-this-in-production
```

3. Replace `YOUR_ACTUAL_MONGODB_PASSWORD_HERE` with your actual MongoDB password

**Alternative:** If you prefer to include the password directly in the connection string:
```
MONGODB_URI=mongodb+srv://abhinav960564_db_user:YOUR_PASSWORD@forever.ak8mbgj.mongodb.net/?appName=forever
PORT=5000
JWT_SECRET=your-secret-key-change-this-in-production
```

See `SETUP.md` for detailed setup instructions.

