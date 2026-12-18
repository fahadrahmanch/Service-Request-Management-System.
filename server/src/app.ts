import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import requestRoutes from './routes/requestRoutes.js';
import userRoutes from './routes/userRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';
const app = express();

// app.use(cors());
// app.use(cors({
//   origin: "https://service-request-management-system-rust.vercel.app",
//   credentials: true,
// }));
const allowedOrigins = [
  'https://service-request-management-system-rust.vercel.app',
  'https://service-request-management-git-d85ecd-fahads-projects-b46ae548.vercel.app',
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
  })
);

app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/requests', requestRoutes);
app.use('/api/users', userRoutes);
app.use(errorHandler);

export default app;
