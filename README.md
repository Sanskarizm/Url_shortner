# URL Shortener API 🚀

A clean, layered Node.js backend for a URL Shortener application built with **Express**, **MongoDB (Mongoose)**, and a proper **Controller → Service → DAO** architecture.

This project demonstrates how to build a production‑ready backend with:

* Separation of concerns
* Centralized error handling
* Rate limiting
* Clean business logic layer
* Scalable folder structure

---

## ✨ Features

* Shorten long URLs into small shareable links
* Redirect short URLs to original URLs
* Track number of clicks
* REST API architecture
* MongoDB persistence
* Rate limiting to prevent abuse
* Centralized error handling

---

## 🗂 Folder Structure

```
src/
│
├── config/
│   └── mongoose.config.js        # MongoDB connection
│
├── controllers/
│   └── shorturl.controller.js    # HTTP layer (req/res handling)
│
├── DAO/
│   └── shorturl.dao.js           # Database access layer
│
├── models/
│   └── shorturl.model.js         # Mongoose schema
│
├── routes/
│   └── shorturl.route.js         # Express routes
│
├── services/
│   └── shorturl.services.js      # Business logic layer
│
├── utils/
│   ├── catchAsync.js             # Async error wrapper
│   ├── errorHandler.js           # Custom error classes & global handler
│   └── nanoid.helper.js          # ID generator helper
│
app.js                            # App entry point
```

---

## 🧠 Architecture Overview

```
Client → Routes → Controllers → Services → DAO → MongoDB
```

| Layer       | Responsibility            |
| ----------- | ------------------------- |
| Routes      | Define API endpoints      |
| Controllers | Handle request & response |
| Services    | Business rules and logic  |
| DAO         | Database operations       |
| Models      | MongoDB schema            |
| Utils       | Helpers & error handling  |

---

## ⚙️ Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* nanoid
* dotenv
* express-rate-limit

---

## 📦 Installation

```bash
git clone https://github.com/your-username/url-shortener-api.git
cd url-shortener-api
npm install
```

---

## 🔐 Environment Variables

Create a `.env` file in root:

```env
MONGO_URI=mongodb://localhost:27017/url-shortener
```

---

## ▶️ Run the Project

```bash
npm start
```

Server will start at:

```
http://localhost:3000
```

---

## 🔗 API Endpoints

### 1. Create Short URL

```
POST /app/create
```

**Body:**

```json
{
  "url": "google.com"
}
```

**Response:**

```json
{
  "_id": "65fd...",
  "full_url": "https://google.com",
  "short_url": "AbC123",
  "clicks": 0
}
```

---

### 2. Redirect Short URL

```
GET /app/:id
```

Example:

```
http://localhost:3000/app/AbC123
```

Redirects to:

```
https://google.com
```

---

### 3. Get All URLs

```
GET /app/
```

---

## 🛡 Error Handling

All errors are handled centrally using `globalErrorHandler`.

Custom errors:

* ValidationError
* ConflictError
* TooManyRequestsError

---

## ⏱ Rate Limiting

```
2 requests per minute per IP
```

Prevents abuse and protects API from spam.

---

## 🧪 Example Workflow

1. User sends long URL
2. Service normalizes URL
3. Generates nanoid short code
4. Saves to MongoDB
5. Returns short URL
6. On access, increments click count and redirects

---

## 📌 Why This Project is Special

* Clean layered architecture
* Production‑ready structure
* Easy to scale for authentication, analytics, users
* Perfect for backend portfolio

---

## 📈 Future Improvements

* User authentication
* Custom short URLs
* QR code generation
* Analytics dashboard
* Expiry time for links

---

## 🧑‍💻 Author

**Sanskar**
Backend Developer (Node.js)

---

## ⭐ If you like this project

Give it a star on GitHub and feel free to fork it and build on top of it.

Happy coding! 🚀
