# 🚀 Project Management System (PMS) with AI-Powered User Story Generation

A comprehensive project management system built with Node.js, React, and MongoDB, featuring AI-powered user story generation using GROQ API.

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Installation & Setup](#-installation--setup)
- [Environment Variables](#-environment-variables)
- [API Endpoints](#-api-endpoints)
- [Role-Based Access Control](#-role-based-access-control)
- [AI Integration](#-ai-integration)
- [Project Structure](#-project-structure)
- [Usage Examples](#-usage-examples)
- [Assumptions](#-assumptions)
- [Future Improvements](#-future-improvements)
- [Contributing](#-contributing)
- [License](#-license)

## ✨ Features

### 🔐 Authentication & Authorization
- User registration and login with JWT tokens
- Role-based access control (Admin, ProjectManager, Developer)
- Protected routes and API endpoints

### 📊 Project Management
- Create, read, update, and delete projects
- Project manager assignment
- Project status tracking
- Member management

### 📝 Task Management
- Create and assign tasks to developers
- Task status updates (To Do, In Progress, Done)
- Project-specific task filtering
- Deadline tracking

### 🤖 AI-Powered User Story Generation
- Generate comprehensive user stories from project descriptions
- Integration with GROQ API (allam-2-7b model)
- Automatic storage of generated stories
- Copy-to-clipboard functionality

### 📈 Dashboard & Analytics
- Role-based dashboards
- Task analytics and statistics
- Project overview and progress tracking

## 🛠 Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **Axios** - HTTP client for AI API calls
- **GROQ API** - AI model integration

### Frontend
- **React** - UI library
- **React Router DOM** - Routing
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **React Toastify** - Notifications

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (v14 or higher)
- **MongoDB** (v4.4 or higher)
- **npm** or **yarn**
- **GROQ API Key** (for AI features)

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd PMS
```

### 2. Backend Setup
```bash
cd Backend
npm install
```

### 3. Frontend Setup
```bash
cd ../Client
npm install
```

### 4. Database Setup
Make sure MongoDB is running on your system:
```bash
# Start MongoDB service
sudo systemctl start mongod  # Linux
brew services start mongodb/brew/mongodb-community  # macOS
net start MongoDB  # Windows
```

## 🔧 Environment Variables

Create a `.env` file in the `Backend` directory:

```env
# Database
MONGO_URI=mongodb://127.0.0.1:27017/project-management

# JWT
JWT_SECRET=your_jwt_secret_key_here

# GROQ API (for AI features)
GROQ_API_KEY=your_groq_api_key_here

# Server
PORT=5000
NODE_ENV=development
```

### Getting GROQ API Key
1. Visit [GROQ Console](https://console.groq.com/)
2. Sign up for an account
3. Create a new API key
4. Add the key to your `.env` file

## 🌐 API Endpoints

### Authentication
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/users` | Get all users | Yes (Admin) |
| PUT | `/api/auth/users/:id/role` | Update user role | Yes (Admin) |
| DELETE | `/api/auth/users/:id` | Delete user | Yes (Admin) |

### Projects
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/projects` | Get all projects | Yes |
| GET | `/api/projects/:id` | Get project by ID | Yes |
| POST | `/api/projects` | Create new project | Yes |
| PUT | `/api/projects/:id` | Update project | Yes |
| DELETE | `/api/projects/:id` | Delete project | Yes |

### Tasks
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/tasks` | Get all tasks | Yes |
| POST | `/api/tasks` | Create new task | Yes |
| GET | `/api/tasks/:id` | Get tasks by project | Yes |
| PUT | `/api/tasks/:id` | Update task | Yes |
| DELETE | `/api/tasks/:id` | Delete task | Yes |

### AI Features
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/ai/generate-user-stories` | Generate user stories | Yes |


## 👥 Role-Based Access Control

### Admin
- ✅ Manage all users, projects, and tasks
- ✅ Change user roles
- ✅ Delete users
- ✅ View all projects and tasks
- ✅ Generate user stories for any project

### ProjectManager
- ✅ Manage projects assigned to them
- ✅ View and manage tasks in their projects
- ✅ Assign tasks to developers
- ✅ Generate user stories for their projects

### Developer
- ✅ View projects they are members of
- ✅ View and update tasks assigned to them
- ✅ Update task status
- ❌ Cannot create projects or assign tasks

## 🤖 AI Integration

### User Story Generation
The system uses GROQ API with Llama 3.1 70B model to generate user stories:

**Input Format:**
```json
{
  "projectDescription": "An ecommerce website where customers can browse products, add to cart, and make payments online. Admin should manage products and view orders.",
  "projectId": "optional_project_id"
}
```

**Output Format:**
```json
{
  "userStories": [
    "As a customer, I want to browse products by category, so that I can easily find what I'm looking for.",
    "As a customer, I want to add products to my cart, so that I can purchase multiple items together.",
    "As a customer, I want to make secure payments online, so that I can complete my purchase safely.",
    "As an admin, I want to manage the product catalog, so that the website reflects current inventory.",
    "As an admin, I want to view customer orders, so that I can track sales and fulfill orders."
  ],
  "projectId": "project_id_if_provided",
  "message": "User stories generated successfully"
}
```

## 📁 Project Structure

```
PMS/
├── Backend/
│   ├── src/
│   │   ├── controllers/     # Route controllers
│   │   ├── models/         # Database models
│   │   ├── routes/         # API routes
│   │   ├── middlewares/    # Custom middlewares
│   │   ├── utils/          # Utility functions
│   │   └── app.js          # Express app configuration
│   ├── package.json
│   └── .env
├── Client/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   ├── api/            # API service functions
│   │   ├── App.jsx         # Main App component
│   │   └── main.jsx        # Entry point
│   ├── package.json
│   └── vite.config.js
├── ER_Diagram.md           # Database schema
├── PMS_Postman_Collection.json  # API collection
└── README.md
```

## 💡 Usage Examples

### 1. Starting the Application

**Backend:**
```bash
cd Backend
npm start
# Server runs on http://localhost:5000
```

**Frontend:**
```bash
cd Client
npm run dev
# Client runs on http://localhost:5173
```

### 2. User Registration
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "Developer"
  }'
```

### 3. Generate User Stories
```bash
curl -X POST http://localhost:5000/api/ai/generate-user-stories \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "projectDescription": "A social media platform for sharing photos and videos",
    "projectId": "PROJECT_ID"
  }'
```

### 4. Frontend Navigation
1. **Login/Register** → Access the application
2. **Projects Page** → View all projects
3. **AI Generator** → Click purple AI button to generate stories
4. **User Stories** → Click green "User Stories" button to view/manage stories
5. **Tasks** → Click blue "Tasks" button to manage project tasks

## 📝 Assumptions

### Technical Assumptions
1. **MongoDB** is running locally on default port (27017)
2. **GROQ API** is available and accessible
3. **JWT tokens** are used for authentication
4. **Frontend** and **Backend** run on different ports
5. **CORS** is configured for cross-origin requests

### Business Assumptions
1. **Project Managers** are assigned to projects by Admins
2. **Developers** can only be assigned to projects as members
3. **User stories** are generated in English language
4. **Task status** follows a simple three-state model
5. **Project deadlines** are optional but recommended

### Security Assumptions
1. **Passwords** are hashed before storage
2. **JWT tokens** have reasonable expiration times
3. **API endpoints** are protected based on user roles
4. **Input validation** is performed on all user inputs
5. **GROQ API key** is kept secure and not exposed

## 🔮 Future Improvements

### Short-term Enhancements
1. **Email Notifications** - Send notifications for task assignments and deadlines
2. **File Uploads** - Allow file attachments to projects and tasks
3. **Comments System** - Add comments to projects and tasks
4. **Time Tracking** - Track time spent on tasks
5. **Project Templates** - Pre-defined project templates

### Medium-term Features
1. **Advanced Analytics** - Detailed project and team performance metrics
2. **Gantt Charts** - Visual project timeline and dependency management
3. **Team Collaboration** - Real-time chat and collaboration features
4. **Mobile App** - React Native mobile application
5. **API Rate Limiting** - Implement rate limiting for API endpoints

### Long-term Vision
1. **AI Task Estimation** - AI-powered task complexity estimation
2. **Automated Testing** - Integration with CI/CD pipelines
3. **Third-party Integrations** - Slack, GitHub, Jira integrations
4. **Multi-tenant Architecture** - Support for multiple organizations
5. **Advanced AI Features** - AI-powered project risk assessment

### Technical Improvements
1. **Database Optimization** - Implement database indexing and query optimization
2. **Caching Layer** - Redis caching for improved performance
3. **Microservices Architecture** - Break down into smaller, focused services
4. **Containerization** - Docker and Kubernetes deployment
5. **Monitoring & Logging** - Comprehensive application monitoring

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation and examples

---

**Built with ❤️ using Node.js, React, and AI**
