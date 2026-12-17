import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import tasks from './routes/tasks.js';
const app=express();app.use(cors({origin:process.env.CLIENT_ORIGIN||'http://localhost:5173'}));app.use(express.json({limit:'32kb'}));
app.get('/api/health',(req,res)=>res.json({database:mongoose.connection.readyState===1?'connected':'disconnected'}));app.use('/api/tasks',tasks);
app.use((req,res)=>res.status(404).json({message:'Route not found'}));
app.use((err,req,res,next)=>{const status=err.status|| (err.name==='ValidationError'?400:500);if(status>=500)console.error(err);res.status(status).json({message:status>=500?'Server error':err.message});});
try{await mongoose.connect(process.env.MONGO_URI);app.listen(process.env.PORT||5000,()=>console.log('TaskFlow API ready'));}catch(err){console.error('Database connection failed:',err.message);process.exit(1);}
