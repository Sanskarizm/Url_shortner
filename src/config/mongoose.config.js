import mongoose from "mongoose";


const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI)
        console.log(`connect to Database ${conn.connection.host}`);
    } catch (err) {
        console.log(`Error Occured: ${err.message}`);
        process.exit(1)
    }
}

export default connectDB