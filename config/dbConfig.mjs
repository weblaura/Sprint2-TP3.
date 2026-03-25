import mongoose from 'mongoose';
export async function connectDB() {
    try{
        await mongoose.connect('mongodb+srv://grupo-25:grupo-25@cluster0.blryo.mongodb.net/NodeMod3Cohorte5');
        console.log('Conexion existosa a MongoDB');
    } catch (error){
        console.error('Error al conectar a MongoDB:', error);
        process.exit(1);
    }
}
