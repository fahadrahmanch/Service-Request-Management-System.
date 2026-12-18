import cors from 'cors';
import express from 'express';
// import { errorHandler } from './middleware/errorHandler.js';
// import authRoutes from './routes/authRoutes.js';
// import requestRoutes from './routes/requestRoutes.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

// app.use('/api/auth', authRoutes);
// app.use('/api/requests', requestRoutes);

// app.use(errorHandler);
app.listen(2001,()=>{
    console.log("server is running")
})

export default app;
