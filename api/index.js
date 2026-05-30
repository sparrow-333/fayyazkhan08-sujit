// import express from 'express';
// import mongoose from 'mongoose';
// import dotenv from 'dotenv';
// import cookieParser from 'cookie-parser';
// import path from 'path';
// import { fileURLToPath } from 'url';

// import userRouter       from './routes/user.route.js';
// import authRouter       from './routes/auth.route.js';
// import listingRouter    from './routes/listing.route.js';
// import sightseeingRouter from './routes/Sightseeing.route.js';
// import tripRouter       from './routes/Trip.route.js';
// import blogRouter       from './routes/Blog.route.js';

// const __filename = fileURLToPath(import.meta.url);
// const __dirname  = path.dirname(__filename);

// dotenv.config();

// if (!process.env.JWT_SECRET) {
//   console.error('FATAL: JWT_SECRET not defined');
//   process.exit(1);
// }

// mongoose
//   .connect(process.env.MONGO)
//   .then(() => console.log('Connected to MongoDB!'))
//   .catch(err => console.error('MongoDB error:', err));

// const app = express();

// app.use(express.json({ limit: '10mb' }));
// app.use(cookieParser());

// // ── Routes ────────────────────────────────────────────────────────────────────
// app.use('/api/user',         userRouter);
// app.use('/api/auth',         authRouter);
// app.use('/api/listing',      listingRouter);
// app.use('/api/sightseeing',  sightseeingRouter);
// app.use('/api/trip',         tripRouter);
// app.use('/api/blog',         blogRouter);

// // ── Static client build ───────────────────────────────────────────────────────
// app.use(express.static(path.join(__dirname, '../client/dist')));
// app.get('*', (req, res) =>
//   res.sendFile(path.join(__dirname, '../client', 'dist', 'index.html'))
// );

// // ── Global error handler ──────────────────────────────────────────────────────
// app.use((err, req, res, next) => {
//   const statusCode = err.statusCode || 500;
//   const message    = err.message    || 'Internal Server Error';
//   console.error(`[${statusCode}]`, message);
//   res.status(statusCode).json({ success: false, statusCode, message });
// });

// app.listen(3000, () => console.log('Server running on port 3000'));

import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import path from 'path';
import { fileURLToPath } from 'url';

import userRouter       from './routes/user.route.js';
import authRouter       from './routes/auth.route.js';
import listingRouter    from './routes/listing.route.js';
import sightseeingRouter from './routes/Sightseeing.route.js';
import tripRouter       from './routes/Trip.route.js';
import blogRouter       from './routes/Blog.route.js';
import ratingRouter     from './routes/rating.routes.js';
import chatRouter       from './routes/chat.route.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

dotenv.config();

if (!process.env.JWT_SECRET) {
  console.error('FATAL: JWT_SECRET not defined');
  process.exit(1);
}

mongoose
  .connect(process.env.MONGO)
  .then(() => console.log('Connected to MongoDB!'))
  .catch(err => console.error('MongoDB error:', err));

const app = express();

app.use(express.json({ limit: '10mb' }));
app.use(cookieParser());

// ── Routes ────────────────────────────────────────────────────────────────────
app.use('/api/user',         userRouter);
app.use('/api/auth',         authRouter);
app.use('/api/listing',      listingRouter);
app.use('/api/sightseeing',  sightseeingRouter);
app.use('/api/trip',         tripRouter);
app.use('/api/blog',         blogRouter);
app.use('/api/rating',       ratingRouter);
app.use('/api/chat',         chatRouter);

// ── Static client build ───────────────────────────────────────────────────────
app.use(express.static(path.join(__dirname, '../client/dist')));
app.get('*', (req, res) =>
  res.sendFile(path.join(__dirname, '../client', 'dist', 'index.html'))
);

// ── Global error handler ──────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message    = err.message    || 'Internal Server Error';
  console.error(`[${statusCode}]`, message);
  res.status(statusCode).json({ success: false, statusCode, message });
});

app.listen(3000, () => console.log('Server running on port 3000'));