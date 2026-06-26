import mongoose from 'mongoose';

export let isUsingMemoryDb = false;

export const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.warn('MONGO_URI is not defined. Falling back to In-Memory Database.');
    isUsingMemoryDb = true;
    return;
  }

  try {
    await mongoose.connect(uri);
    console.log('MongoDB Connected Successfully');
    isUsingMemoryDb = false;
  } catch (error) {
    console.error('MongoDB connection failed. Falling back to In-Memory Database.', error.message);
    isUsingMemoryDb = true;
  }
};
