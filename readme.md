# 📚 Book Management System API

A RESTful API built with **Node.js**, **Express.js**, and **MongoDB** that allows users to register, log in, and perform CRUD operations for both users and books.

---

## 🚀 Features

### 👤 User Management
- User Registration
- User Login
- Get All Users
- Get User by ID
- Update User
- Delete User

### 📚 Book Management
- Add Book
- Get All Books
- Get Book by ID
- Update Book
- Delete Book

### 🛠 Additional Features
- MongoDB Database Integration
- Mongoose ODM
- RESTful API Architecture
- Input Validation
- Error Handling
- Environment Variables using **dotenv**
- MVC Folder Structure

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- Nodemon
- Postman

---

## 📁 Project Structure

```text
book-management-api/
│
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── .env
├── .gitignore
├── package.json
├── server.js
└── README.md
```

---

## 📦 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/Bagdevaishnavi/your-repository-name.git
```

### 2. Navigate to the Project

```bash
cd your-repository-name
```

### 3. Install Dependencies

```bash
npm install
```

---

## ⚙️ Environment Variables

Create a `.env` file in the project root.

```env
PORT=8081
MONGODB_URI=mongodb://127.0.0.1:27017/book_management
```

---

## ▶️ Run the Project

### Development Mode

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

The server will run at:

```text
http://localhost:8081
```

---

# 📌 API Endpoints

## 👤 User APIs

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/user/register` | Register User |
| POST | `/api/user/login` | Login User |
| GET | `/api/user` | Get All Users |
| GET | `/api/user/:id` | Get User by ID |
| PUT | `/api/user/:id` | Update User |
| DELETE | `/api/user/:id` | Delete User |

---

## 📚 Book APIs

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/book` | Add Book |
| GET | `/api/book` | Get All Books |
| GET | `/api/book/:id` | Get Book by ID |
| PUT | `/api/book/:id` | Update Book |
| DELETE | `/api/book/:id` | Delete Book |

---

## 🧪 API Testing

You can test all API endpoints using **Postman**.

---

# 📸 API Screenshots

### 👤 Register User

![Register User](./img/registeruser.png)

---

### 🔐 Login User

![Login User](./img/login.png)

---

### 👥 Get All Users

![Get All Users](./img/getalluser.png)

---

### 👤 Get User By ID

![Get User By ID](./img/getuserbyid.png)

---

### 📚 Add Book

![Add Book](./img/addbook.png)

---

### 📚 Get All Books

![Get All Books](./img/getallbook.png)

---

### 📚 Get Book By ID

![Get Book By ID](./img/getbookbyid.png)

---

## 🎥 Project Demo Video

Watch the project demo here:

```
https://your-video-link.com
```

Replace the above link with your YouTube, Google Drive, or Loom video.

---

## 👩‍💻 Author

**Vaishnavi Bagde**

- GitHub: https://github.com/Bagdevaishnavi

---

## 📄 License

This project is licensed under the **MIT License**.
