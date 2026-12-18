import mongoose from 'mongoose';
export async function connectDB(uri = process.env.MONGO_URI) {
    if (!uri) {
        throw new Error('MONGO_URI environment variable is not defined');
    }
    await mongoose.connect(uri);
    console.log('MongoDB connected');
}
//# sourceMappingURL=db.js.map