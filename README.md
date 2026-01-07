# E-Book Selling Website (MERN Stack)

## Technologies
- **Frontend**: React, Vite
- **Backend**: Node.js, Express
- **Database**: MongoDB Atlas
- **Storage**: Cloudinary (Images & PDFs)
- **Payment**: Razorpay

## Setup Instructions

### 1. Backend Setup
1. Navigate to `backend/` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in `backend/` with the following credentials:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   RAZORPAY_KEY_ID=your_razorpay_key_id
   RAZORPAY_KEY_SECRET=your_razorpay_key_secret
   ```
4. Start the server:
   ```bash
   npm run dev
   ```

### 2. Frontend Setup
1. Navigate to `frontend/` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in `frontend/` (Note the `VITE_` prefix):
   ```env
   VITE_API_URL=http://localhost:5000/api
   VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
   ```
4. Start the dev server:
   ```bash
   npm run dev
   ```

## Deployment Guide

### Backend (Render)
1. Push code to GitHub.
2. Create a new Web Service on Render.
3. Connect your repository.
4. Set **Root Directory** to `backend`.
5. Set **Build Command** to `npm install`.
6. Set **Start Command** to `node server.js`.
7. Add Environment Variables (from your backend `.env`) in the Render dashboard.

### Frontend (Netlify)
1. Push code to GitHub.
2. Import project in Netlify.
3. Set **Base Directory** to `frontend`.
4. Set **Build Command** to `npm run build`.
5. Set **Publish Directory** to `frontend/dist`.
6. Add Environment Variables:
   - `VITE_API_URL`: Your Render Backend URL (e.g., `https://your-app.onrender.com/api`)
   - `VITE_RAZORPAY_KEY_ID`: Your Razorpay Key ID.

## Admin Access
- Navigate to `/admin/login`.
- Register an admin manually via Postman/Backend or use the `/api/users/register` endpoint (if enabled) to create the first admin user.
