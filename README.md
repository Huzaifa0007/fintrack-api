# FinTrack API

A backend system for managing financial records with role-based access control.

## 🚀 Features

- User Authentication (JWT)
- Role-Based Access Control (Viewer, Analyst, Admin)
- Financial Records CRUD
- Filtering, Search, Pagination
- Dashboard Summary APIs
- Category-wise and Monthly Analytics

## 🛠 Tech Stack

- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication

## 📂 Project Structure

- controllers/
- models/
- routes/
- middlewares/
- services/

## 🔐 Roles

- Viewer: View data only
- Analyst: View + analytics
- Admin: Full access (CRUD)

## 📡 API Endpoints

### Auth

- POST /api/auth/register
- POST /api/auth/login

### Records

- GET /api/records
- POST /api/records (Admin)
- PUT /api/records/:id (Admin)
- DELETE /api/records/:id (Admin)

### Summary

- GET /api/summary
- GET /api/summary/category
- GET /api/summary/monthly

## ⚙️ Setup

```bash
npm install
npm run dev
```
