# NexusCRM - Full Stack Mini CRM

A modern, premium, and responsive full-stack Client Lead Management System built with the MERN stack (MongoDB, Express, React, Node.js). 

## 🚀 Features

### Backend (Node.js/Express)
- **MVC Architecture**: Clean separation of routes, controllers, and models.
- **Authentication**: JWT-based auth with bcrypt password hashing.
- **RESTful API**: Endpoints for leads management and analytics.
- **MongoDB Database**: Mongoose ODM for structured data models.

### Frontend (React/Vite)
- **Modern UI**: Dark theme SaaS-style dashboard using Tailwind CSS.
- **Animations**: Smooth transitions powered by Framer Motion.
- **Routing**: React Router DOM for protected and public routes.
- **Lead Management**: Full CRUD operations for leads, filtering, searching, and pagination.
- **Follow-up Notes**: Interactive timeline UI for adding notes to leads.
- **Analytics Dashboard**: Overview cards with status counts and conversion rates.
- **Export**: Export lead data to CSV format.
- **Contact Form**: Public facing form for new lead submissions.

## 💻 Tech Stack
- **Frontend**: React.js, Vite, Tailwind CSS, Framer Motion, Axios, Lucide React, React Hot Toast
- **Backend**: Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs

## ⚙️ Installation & Setup

### Prerequisites
- Node.js (v16+)
- MongoDB (Local instance or MongoDB Atlas URI)

### Backend Setup
1. Open a terminal and navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `server` directory and add your variables:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGO_URI=mongodb://localhost:27017/crm_db
   JWT_SECRET=your_jwt_secret_key_here
   ```
4. Start the backend server:
   ```bash
   node server.js
   ```

### Frontend Setup
1. Open a new terminal and navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

## 🗺️ API Routes

**Auth Routes:**
- `POST /api/auth/register` - Register a new admin
- `POST /api/auth/login` - Login admin and get token

**Leads Routes:**
- `GET /api/leads` - Get all leads (with search, filter, pagination)
- `GET /api/leads/analytics` - Get dashboard analytics data
- `GET /api/leads/:id` - Get single lead details
- `POST /api/leads` - Create a new lead (used by contact form)
- `PUT /api/leads/:id` - Update lead information and status
- `DELETE /api/leads/:id` - Delete a lead
- `POST /api/leads/:id/notes` - Add a follow-up note to a lead

## 🚀 Deployment Steps

1. **Database:** Set up a MongoDB Atlas cluster and get your connection string.
2. **Backend:** Deploy the `server` folder to Render, Railway, or Heroku. Add the `MONGO_URI` and `JWT_SECRET` environment variables to your hosting provider. Update CORS if necessary.
3. **Frontend:** Update the `axios.defaults.baseURL` in `client/src/App.jsx` to point to your deployed backend URL. Deploy the `client` folder to Vercel or Netlify.
