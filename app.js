import express from 'express';
import dotenv from 'dotenv';
dotenv.config({ path: "./.env" });
import rateLimiter from "express-rate-limit"


import connectDB from './src/config/mongoose.config.js';
import ShortUrlRouter from './src/routes/shorturl.route.js';
import { globalErrorHandler, TooManyRequestsError } from './src/utils/errorHandler.js';


const limiter = rateLimiter({
  windowMs: 1000*60,
  max:2,
  handler:(req, res, next, options)=>{
    next(new TooManyRequestsError()) 
  }
})


//Middlewares
const app = express();
app.use(limiter)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//route
app.use("/app", ShortUrlRouter);

// Handle undefined routes (404)
// app.all("*", (req, res, next) => {
//   next(new AppError(`Can't find ${req.originalUrl} on this server`, 404));
// });

// 👇 Global error handling middleware
app.use(globalErrorHandler);
// server running 
const startServer = async () => {
  try {
    await connectDB();
    app.listen(3000, () => {
      console.log("✅ Server running on http://localhost:3000");
    });
  } catch (error) {
    console.error("❌ Database connection failed:", error.message);
    process.exit(1);
  }
};

// startServer();