import express from "express";
import cors from "cors";
import 'dotenv/config';
import cookieParser from "cookie-parser";
import connectDB from "./config/mongodb.js";
import authRouter from "./routes/authRoutes.js";
import router from "./routes/userRouter.js";

const app = express();
const port=process.env.PORT || 5500
connectDB();


app.use(express.json());
app.use(cookieParser());
app.use(cors({credentials:true}));

app.get('/',(req,res)=> res.send('API is working'));
app.use('/api/auth', authRouter);
app.use('/api/custom', router);


app.listen(port,()=>console.log(`Server running on port :${port}`));
