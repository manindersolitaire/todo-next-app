import mongoose from "mongoose"

export const ConnectDB = async() =>{
    await mongoose.connect(`mongodb+srv://manindersingh27485:mynameismaninder@cluster0.cn5fu5s.mongodb.net/todo-app`)
    console.log('DB Connected')
}