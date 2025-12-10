# HSA Portal - Full Stack School Management System

![HSA Portal](./frontend/public/images/logo.png)

A modern, comprehensive School Management System built for the Home Science Association with a powerful Node.js backend and beautiful Next.js frontend.

## 🌟 Features

### Core Functionality
- **Multi-Branch Support**: Manage multiple school branches from a single system
- **Role-Based Access Control**: Separate dashboards for Admin, Teacher, Student, and Parent
- **JWT Authentication**: Secure token-based authentication with branch verification
- **Real-time Data**: MongoDB integration for dynamic data management

### Academic Management
- Students & Teachers management
- Classes & Course assignments
- Attendance tracking
- Assignments & Submissions
- Exams & Grades
- E-Learning platform

### Administrative Tools
- Fee tracking & Payment history
- Invoice generation
- Announcements with email notifications
- Comprehensive reporting

### Modern UI/UX
- Dark mode support
- Fully responsive design
- Smooth animations
- Professional styling with Tailwind CSS

## 🚀 Tech Stack

**Backend:**
- Node.js + Express.js
- MongoDB + Mongoose
- JWT Authentication
- Nodemailer (Email notifications)
- Multer (File uploads)
- Bcrypt.js (Password hashing)

**Frontend:**
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Axios (API client)
- next-themes (Dark mode)
- Radix UI Components
- Lucide React Icons

## 📁 Project Structure

```
hsa-portal/
├── backend/              # Node.js/Express API
│   ├── config/          # Database connection
│   ├── models/          # Mongoose schemas
│   ├── controllers/     # Business logic
│   ├── routes/          # API endpoints
│   ├── middleware/      # Auth & validation
│   ├── utils/           # Helper functions
│   ├── seed.js          # Database seeding
│   └── server.js        # Entry point
│
└── frontend/            # Next.js application
    ├── src/
    │   ├── app/         # Pages & layouts
    │   ├── components/  # Reusable UI components
    │   └── lib/         # Utils & API client
    └── public/          # Static assets
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- MongoDB Atlas account (or local MongoDB)
- Gmail account (for email notifications)

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   - Copy `.env.example` to `.env`
   - Update the following values:
     ```env
     MONGO_URI=your_mongodb_connection_string
     JWT_SECRET=your_secure_jwt_secret
     EMAIL_USER=your-email@gmail.com
     EMAIL_APP_PASSWORD=your_gmail_app_password
     ```

4. **Seed the database:**
   ```bash
   npm run seed
   ```

5. **Start the server:**
   ```bash
   npm run dev
   ```
   Backend will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Frontend will run on `http://localhost:3000`

## 🔐 Default Test Credentials

After running the seed script, use these credentials to login:

| Role    | Email                    | Password     | Branch |
|---------|--------------------------|--------------|--------|
| Admin   | admin@hsa.edu.ng        | password123  | Main   |
| Teacher | teacher@hsa.edu.ng      | password123  | Main   |
| Student | student@hsa.edu.ng      | password123  | Main   |
| Parent  | parent@hsa.edu.ng       | password123  | Main   |

## 🎯 Available Branches

- Main Branch
- Lekki Branch
- Abuja Branch

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login with credentials

### Students
- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get student by ID
- `POST /api/students` - Create new student (Admin/Teacher)

### Teachers  
- `GET /api/teachers` - Get all teachers
- `GET /api/teachers/:id` - Get teacher by ID

### Classes
- `GET /api/classes` - Get all classes

*Note: All endpoints except auth require JWT token in Authorization header*

## 📧 Email Configuration

To enable email notifications:
1. Enable 2-Factor Authentication on your Gmail account
2. Generate an App Password
3. Add the App Password to `EMAIL_APP_PASSWORD` in `.env`

## 🎨 Theme Customization

The application supports both light and dark themes. Theme variables are defined in `frontend/src/app/globals.css` and can be customized to match your school's branding.

## 🚀 Deployment

### Backend (Node.js)
- Deploy to services like Heroku, Railway, or DigitalOcean
- Ensure environment variables are configured
- Use production MongoDB cluster

### Frontend (Next.js)
- Deploy to Vercel (recommended), Netlify, or similar
- Update API base URL in `frontend/src/lib/api.ts`
- Configure environment variables

## 📝 License

© 2024 Home Science Association. All rights reserved.

## 🤝 Support

For support, email support@hsa.edu.ng or contact your system administrator.

---

**Built with ❤️ for Home Science Association**
