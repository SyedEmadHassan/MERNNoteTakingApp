import express from 'express'
import notesRoutes from "./routes/notesRoutes.js"
const app = express();
import { connectDB } from './config/db.js';
import dotenv from "dotenv"
import cors from "cors"
dotenv.config()
connectDB()
app.use(express.json())
app.use(cors({
    origin:"http://localhost:5173",
}))
app.use("/api/notes",notesRoutes);


app.listen(5000,()=>{
    console.log("Hello tutorial hell");
})


