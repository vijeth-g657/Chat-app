const mongoose = require('mongoose')

async function connectDB(){
    try {
        await mongoose.connect(process.env.MONGO_URI)

        const connection = mongoose.connection

        connection.on('connect', ()=>{
            console.log("MongoDB Connected Succesfully");
        })

        connection.on('error', (error)=>{
            console.log("Error with MongoDB", error);
        })
    } catch (error) {
        console.log(error);        
    }
}

module.exports = connectDB;