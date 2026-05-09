import mongoose from "mongoose"

const connectDB = async ()=>{
    const DB_URI = (process.env.MONGODB_URI)
    await mongoose.connect(DB_URI)
    .then((conn) =>{
        console.log(`DataBase connected URI ${conn.connection.host}`);
        
    }).catch((err)=>{
        console.log(`Error DataBase ${err}`);
        
    })
}

export default connectDB;