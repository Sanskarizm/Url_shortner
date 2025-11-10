import express from 'express';
import connectDB from './src/config/mongoose.config.js';
import dotenv from 'dotenv';
dotenv.config({ path: "./.env" });
import ShortUrlRouter from './src/routes/shorturl.route.js';

//Middlewares
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//route
app.use("/app", ShortUrlRouter);



// server running 
app.listen(3000, () => {
    connectDB();
    console.log(`server running on port:3000 http://localhost:3000`);
});