# Service Request Management System

A full-stack MERN + TypeScript application for managing service requests with JWT authentication, role-based access control (Admin / Employee), request assignment, status tracking, and dashboard statistics.

## Tech Stack

- **Backend:** Node.js, Express, TypeScript (ESM / NodeNext), MongoDB (Mongoose)
- **Validation & Security:** Zod, JWT (`jsonwebtoken`), `bcryptjs`, CORS
- **Architecture:** Layered structure (`Validators → Services → Controllers → Routes`) with centralized error handling

## Features

- **Authentication:** Secure login with password hashing (`bcryptjs`) and JWT tokens (`select: false` on password field)
- **Role-Based Access Control (RBAC):**
  - **Admin:** View all requests, assign/reassign requests to employees, update statuses, and view global dashboard stats
  - **Employee:** View only assigned requests, update status on their own assigned requests, and view personal dashboard stats
- **Service Requests:** Create, list (with optional status filtering), assign to employees, and update status (`pending`, `in_progress`, `completed`, `cancelled`)
- **Validation & Error Handling:** Request body validation with Zod (`safeParse`) plus centralized `errorHandler` for `ZodError`, invalid MongoDB `CastError`, duplicate keys (`11000`), and custom `AppError` responses

## Project Structure

```text
server/
  src/
    controllers/
      authController.ts
      requestController.ts
    middleware/
      auth.ts
      errorHandler.ts
      validate.ts
    models/
      ServiceRequest.ts
      User.ts
    routes/
      authRoutes.ts
      requestRoutes.ts
    services/
      authService.ts
      requestService.ts
    validators/
      authValidator.ts
      requestValidator.ts
