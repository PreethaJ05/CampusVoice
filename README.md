# CampusVoice – College Complaint Management System

CampusVoice is a full-stack MERN application designed to simplify the process of reporting and managing campus-related complaints. It enables students to submit and track complaints while providing administrators with tools to manage, prioritize, and resolve issues efficiently.

## 🚀 Tech Stack

### Frontend

* React.js (Vite)
* Tailwind CSS
* React Router DOM
* Axios

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* bcryptjs
* Cloudinary
* Multer

### Tools

* REST APIs
* Postman

---

## ✨ Features

### Student

* Secure registration and login
* Submit complaints with optional image upload
* Anonymous complaint submission
* Track complaint status
* View complaint history
* Upvote existing complaints
* Search, filter, and sort complaints

### Admin

* Secure admin login
* Manage complaints and users
* Update complaint status
* Add remarks
* View complaint analytics
* Role-based access control

---

## 📂 Project Structure

```text
CampusVoice/
├── frontend/     # React + Vite application
└── backend/      # Express API and MongoDB backend
```

---

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/CampusVoice.git
cd CampusVoice
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the **backend** folder and configure the required environment variables.

Start the backend server:

```bash
npm run dev
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The application will run at:

* **Frontend:** `http://localhost:5173`
* **Backend:** `http://localhost:5000`

---

## 🔑 Environment Variables

Create a `.env` file inside the `backend` directory and configure the following:

```env
PORT=
MONGO_URI=
JWT_SECRET=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

ADMIN_EMAIL=
ADMIN_PASSWORD=
ADMIN_NAME=
ADMIN_DEPARTMENT=
ADMIN_ROLL_NUMBER=
```

> **Note:** Never commit your `.env` file or any sensitive credentials to GitHub.

---

## 📌 Highlights

* JWT-based Authentication
* Role-Based Authorization
* RESTful API Architecture
* MongoDB Database Integration
* Cloudinary Image Upload
* Anonymous Complaint Reporting
* Complaint Upvote System
* Responsive User & Admin Dashboards

---

## 🛠️ Future Enhancements

* Email Notifications
* Real-Time Notifications using Socket.io
* Complaint Escalation System
* PDF Report Generation
* AI-Based Complaint Categorization

---

## 📄 License

