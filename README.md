
# Magnus Full Stack Application

## Project Overview

Magnus Full Stack is an Employee Management Web Application developed as part of the JALA Technologies Full Stack Assignment.

The application provides employee management functionality, interactive UI features, and settings options using modern web technologies.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- Vite

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- REST API

## Features

### 1. Employee Management
- Create new employees
- View employee details
- Search and retrieve employees
- Update employee information
- Delete employee records

### 2. More Menu Features
- Multiple Tabs
- Menu
- Autocomplete
- Collapsible Content
- Images
- Slider
- Tooltips
- Popups
- Links
- CSS Properties
- iFrames

### 3. Settings
- Profile
- Account
- Notifications
- Password
- Help & Support
- Frequently Asked Questions

## Project Structure

```text
Magnus-FullStack/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── index.html
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js
- npm
- MongoDB
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/Jahnavi20-15/Magnus-FullStack.git
cd Magnus-FullStack
```

### Step 2: Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/magnusDB
```

Start the backend:

```bash
npm run dev
```

Backend URL:

http://localhost:5000

### Step 3: Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/employees | Create employee |
| GET | /api/employees | Get all employees |
| GET | /api/employees/:id | Get employee by ID |
| PUT | /api/employees/:id | Update employee |
| DELETE | /api/employees/:id | Delete employee |

## Database

MongoDB is used to store employee information.

Employee fields:
- First Name
- Last Name
- Email
- Mobile
- Department
- Role
- Salary
- Joining Date

## GitHub Repository

https://github.com/Jahnavi20-15/Magnus-FullStack

## Developer

**Jahnavi Viswanadhuni**

B.Tech – Computer Science and Engineering (Data Science)

## Acknowledgement

Developed as part of the JALA Technologies Magnus Full Stack Assignment.
