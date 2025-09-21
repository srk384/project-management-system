# Project Management System - ER Diagram

## Database Schema Overview

```mermaid
erDiagram
    User {
        ObjectId _id PK
        String name
        String email
        String password
        String role
        Date createdAt
        Date updatedAt
    }

    Project {
        ObjectId _id PK
        String name
        String description
        String status
        ObjectId[] members FK
        String[] userStories
        ObjectId createdBy FK
        ObjectId projectManager FK
        Date createdAt
        Date updatedAt
    }

    Task {
        ObjectId _id PK
        String name
        String description
        String status
        ObjectId project FK
        ObjectId assignedTo FK
        ObjectId createdBy FK
        Date createdAt
        Date updatedAt
    }

    User ||--o{ Project : "creates"
    User ||--o{ Project : "manages"
    User ||--o{ Project : "member_of"
    User ||--o{ Task : "assigned_to"
    User ||--o{ Task : "creates"
    Project ||--o{ Task : "contains"
```

## Entity Details

### User Entity
- **Primary Key**: _id (ObjectId)
- **Fields**:
  - name: String (required)
  - email: String (required, unique)
  - password: String (required, hashed)
  - role: String (enum: ["Admin", "ProjectManager", "Developer"], default: "Developer")
  - timestamps: createdAt, updatedAt

### Project Entity
- **Primary Key**: _id (ObjectId)
- **Fields**:
  - name: String (required)
  - description: String (required)
  - status: String (enum: ["Not Started", "In Progress", "Completed"], default: "Not Started")
  - members: Array of ObjectId (references User._id)
  - userStories: Array of String (AI-generated user stories)
  - createdBy: ObjectId (references User._id, required)
  - projectManager: ObjectId (references User._id, required)
  - timestamps: createdAt, updatedAt

### Task Entity
- **Primary Key**: _id (ObjectId)
- **Fields**:
  - name: String (required)
  - description: String (required)
  - status: String (enum: ["To Do", "In Progress", "Done"], default: "To Do")
  - project: ObjectId (references Project._id, required)
  - assignedTo: ObjectId (references User._id, required)
  - createdBy: ObjectId (references User._id, required)
  - timestamps: createdAt, updatedAt

## Relationships

1. **User → Project (1:Many)**
   - A user can create multiple projects (createdBy)
   - A user can manage multiple projects (projectManager)
   - A user can be a member of multiple projects (members array)

2. **User → Task (1:Many)**
   - A user can be assigned to multiple tasks (assignedTo)
   - A user can create multiple tasks (createdBy)

3. **Project → Task (1:Many)**
   - A project can contain multiple tasks (project field)

## Role-Based Access Control

### Admin
- Can manage all users, projects, and tasks
- Can change user roles
- Can delete users
- Can view all projects and tasks

### ProjectManager
- Can manage projects assigned to them
- Can view and manage tasks in their projects
- Can assign tasks to developers
- Can view all tasks in their managed projects

### Developer
- Can view projects they are members of
- Can view and update tasks assigned to them
- Can update task status
- Cannot create projects or assign tasks

## AI Integration

The system includes AI-powered user story generation:
- User stories are stored as an array of strings in the Project entity
- AI generates stories based on project description using GROQ API
- Stories follow the format: "As a [role], I want to [action], so that [benefit]"
