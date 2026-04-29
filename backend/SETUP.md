# Backend Setup Guide

## Quick Start

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create .env file:**
   Create a `.env` file in the backend directory with the following content:
   ```
   MONGODB_URI=mongodb+srv://abhinav960564_db_user:<db_password>@forever.ak8mbgj.mongodb.net/?appName=forever
   DB_PASSWORD=YOUR_ACTUAL_MONGODB_PASSWORD
   PORT=5000
   JWT_SECRET=your-secret-key-change-this-in-production
   ```

   **IMPORTANT:** Replace `YOUR_ACTUAL_MONGODB_PASSWORD` with your actual MongoDB password!

4. **Start the server:**
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

## Alternative: Using Full Connection String

If you prefer to use the full connection string directly (without placeholder), you can set:
```
MONGODB_URI=mongodb+srv://abhinav960564_db_user:YOUR_PASSWORD@forever.ak8mbgj.mongodb.net/?appName=forever
```

In this case, you don't need to set `DB_PASSWORD` separately.

## Verifying Connection

Once the server starts, you should see:
- ✅ Connected to MongoDB
- 🚀 Server running on port 5000

If you see connection errors, check:
1. Your MongoDB password is correct
2. Your IP address is whitelisted in MongoDB Atlas (if using Atlas)
3. The connection string format is correct






