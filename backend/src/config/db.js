import mongoose from "mongoose"


export const connectDB =async () =>{
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to mongodb");
    } catch (error) {
        console.log("couldnt connect");
        process.exit(1)
    }
}