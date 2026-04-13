# 🚀 MERN Stack Authentication & CRUD with MySQL

## 📌 Project Description

This is a full-stack web application built using the MERN stack with a MySQL database.
It includes secure user authentication and a dashboard where users can manage items using CRUD operations.

---

## 🛠️ Tech Stack

### Frontend:

* React.js
* Vite
* Tailwind CSS
* React Router DOM
* Axios

### Backend:

* Node.js
* Express.js
* MySQL
* mysql2
* bcryptjs
* jsonwebtoken (JWT)
* Nodemailer

---

## ✨ Features

### 🔐 Authentication

* User Registration
* User Login (JWT based)
* Forgot Password
* Reset Password

### 📊 Dashboard

* Add new items
* View all items
* Edit items
* Delete items
* Status tracking (Active, Pending, Completed)
* Dashboard statistics

### 🎨 UI/UX

* Responsive design
* Gradient UI
* Glassmorphism cards
* Smooth hover effects

---

## 🗂️ Project Structure

mern-mysql-auth-crud/
│
├── backend/
│   ├── config/db.js
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── database.sql
└── README.md

---

## ⚙️ Setup Instructions

### 🔹 1. Clone Project

```
git clone <your-repo-link>
cd mern-mysql-auth-crud
```

---

### 🔹 2. Backend Setup

```
cd backend
npm install
```

Create `.env` file:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=mern_authentication_db
JWT_SECRET=your_secret
PORT=5000
```

---

### 🔹 3. Database Setup

```
mysql -u root -p
```

Then run:

```
CREATE DATABASE mern_authentication_db;
```

Import tables:

```
mysql -u root -p mern_authentication_db < database.sql
```

---

### 🔹 4. Start Backend

```
npm run dev
```

---

### 🔹 5. Frontend Setup

```
cd ../frontend
npm install
npm run dev
```

---

## 🌐 Application URLs

* Frontend: http://localhost:5173
* Backend: http://localhost:5000

---

## 📸 Screenshots

(Add your screenshots here)

* Login Page
* Register Page
* Dashboard
* CRUD Operations

---

## 🔐 Security Features

* Password hashing (bcrypt)
* JWT Authentication
* Protected routes
* SQL Injection prevention

---

## 🧠 Best Practices Used

* Clean code structure
* Environment variables
* Error handling
* REST API design

---

## 📌 Author

Varshini M

---

## 🎯 Conclusion

This project demonstrates full-stack development using React, Node.js, and MySQL with authentication and real-world CRUD functionality.
