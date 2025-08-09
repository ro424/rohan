import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from "./Config/db.js";
import AuthRouter from './Routes/AuthRouter.js';
import cookieParser from "cookie-parser";
import cors from "cors";
 
 
 
dotenv.config();
const PORT=process.env.PORT || 5000;
connectDB();
const app=express();
 
app.get("/", (req,res) =>{
    res.send("Server is ready !!! ffff")
});
app.use(express.json());
app.use(cookieParser());
app.use(cors({credentials :true}));
app.use('/api/auth',AuthRouter);
 
 
app.listen(PORT, () => {
    connectDB;
     console.log('Server started at port ${PORT} ');
});
 
 
 
 
