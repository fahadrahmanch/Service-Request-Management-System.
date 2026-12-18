# Service Request Management System

A full-stack MERN app for managing internal service requests with Admin and Employee roles.

## Features
- **Login:** JWT authentication for Admin & Employee roles
- **Admin:** Create requests, view all, assign employees, update status
- **Employee:** View assigned requests and update status
- **Dashboard:** Status filtering and live summary stats

## Tech Stack
- **Frontend:** React, TypeScript, Vite, React Router
- **Backend:** Node.js, Express, TypeScript, Zod, JWT, `bcryptjs`
- **Database:** MongoDB (Mongoose)

## Quick Setup

### 1. Backend (`server`)
```bash
cd server
npm install
# Create .env with: PORT=5000, MONGO_URI=..., JWT_SECRET=...
npm run seed   # Seed demo accounts
npm run dev    # Start server
