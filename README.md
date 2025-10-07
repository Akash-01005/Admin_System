# Student Information Management System

A comprehensive MERN stack application for managing student information, courses, and grades with role-based access control.

## Features

- **Role-based Access Control**: Administrators can perform full CRUD operations, faculty can view and update grades
- **Student Management**: Complete student information management with personal, academic, and contact details
- **Course Management**: Course creation, enrollment, and grade management
- **Responsive Design**: Modern UI built with Tailwind CSS and React
- **Form Validation**: Client-side and server-side validation for data integrity
- **Search & Pagination**: Efficient data browsing with search and pagination
- **Real-time Updates**: Instant feedback with toast notifications

## Tech Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcryptjs** for password hashing
- **express-validator** for input validation
- **Helmet** for security headers

### Frontend
- **React 18** with Vite
- **React Router** for navigation
- **React Hook Form** for form management
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **React Hot Toast** for notifications
- **Axios** for API calls

## Project Structure

```
Information_management_system/
├── server/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── studentController.js
│   │   └── courseController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── validation.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Student.js
│   │   └── Course.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── students.js
│   │   └── courses.js
│   ├── index.js
│   ├── package.json
│   └── env.example
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   ├── StudentModal.jsx
│   │   │   ├── StudentViewModal.jsx
│   │   │   ├── CourseModal.jsx
│   │   │   ├── CourseViewModal.jsx
│   │   │   └── ConfirmDeleteModal.jsx
│   │   ├── contexts/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Students.jsx
│   │   │   └── Courses.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── index.html
├── package.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### 1. Clone the repository
```bash
git clone <repository-url>
cd Information_management_system
```

### 2. Install dependencies
```bash
# Install root dependencies
npm install

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 3. Environment Configuration

Create a `.env` file in the server directory:
```bash
cd server
cp env.example .env
```

Edit the `.env` file with your configuration:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/student_management
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

### 4. Start the application

#### Development Mode
```bash
# From the root directory
npm run dev
```

This will start both the server (port 5000) and client (port 3000) concurrently.

#### Production Mode
```bash
# Start server only
cd server
npm start

# Build and serve client
cd client
npm run build
npm run preview
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Students
- `GET /api/students` - Get all students (with pagination and search)
- `POST /api/students` - Create new student (admin only)
- `GET /api/students/:id` - Get student by ID
- `PUT /api/students/:id` - Update student (admin only)
- `DELETE /api/students/:id` - Delete student (admin only)
- `PUT /api/students/:id/gpa` - Update student GPA (faculty only)

### Courses
- `GET /api/courses` - Get all courses (with pagination and search)
- `POST /api/courses` - Create new course (admin only)
- `GET /api/courses/:id` - Get course by ID
- `PUT /api/courses/:id` - Update course (admin only)
- `DELETE /api/courses/:id` - Delete course (admin only)
- `POST /api/courses/:courseId/enroll/:studentId` - Enroll student in course (admin only)
- `PUT /api/courses/:courseId/grade/:studentId` - Update student grade (faculty only)
- `DELETE /api/courses/:courseId/remove/:studentId` - Remove student from course (admin only)

## Usage

### 1. Registration
- Visit `http://localhost:3000/register`
- Create an account with admin or faculty role
- Login with your credentials

### 2. Student Management (Admin)
- Navigate to Students page
- Add new students with comprehensive information
- Edit existing student records
- Delete students when needed
- Search and filter students

### 3. Course Management (Admin)
- Navigate to Courses page
- Create new courses with instructor assignment
- Manage course details and enrollment
- Delete courses when needed

### 4. Grade Management (Faculty)
- View enrolled students in courses
- Update student grades
- Remove students from courses if needed

### 5. Dashboard
- View system statistics
- Quick access to common actions
- Overview of students and courses

## Role Permissions

### Administrator
- Full CRUD access to students and courses
- Can create, read, update, and delete all records
- Can manage user accounts
- Can enroll/remove students from courses

### Faculty
- Read access to students and courses
- Can update student grades
- Can view course enrollments
- Limited to grade management functions

## Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control
- Input validation and sanitization
- CORS protection
- Security headers with Helmet

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository. 