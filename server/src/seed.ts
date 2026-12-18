import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { User } from './models/User.js';

const demoUsers: Array<{
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'employee';
}> = [
  {
    name: 'Admin User',
    email: 'admin@test.com',
    password: 'password123',
    role: 'admin',
  },
  {
    name: 'Arjun Nair',
    email: 'emp@test.com',
    password: 'password123',
    role: 'employee',
  },
  {
    name: 'Fathima Beevi',
    email: 'fathima@test.com',
    password: 'password123',
    role: 'employee',
  },
  {
    name: 'Rahul Menon',
    email: 'rahul@test.com',
    password: 'password123',
    role: 'employee',
  },
];

async function seed() {
  const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URI;
  if (!mongoUri) {
    throw new Error('Missing MONGO_URI in environment variables');
  }

  await mongoose.connect(mongoUri);
  console.log('Connected to MongoDB');

  for (const userData of demoUsers) {
    const existing = await User.findOne({ email: userData.email });
    if (existing) {
      console.log(`Skipped (already exists): ${userData.email}`);
      continue;
    }

    const hashedPassword = await bcrypt.hash(userData.password, 10);
    await User.create({
      name: userData.name,
      email: userData.email,
      password: hashedPassword,
      role: userData.role,
    });
    console.log(`Created ${userData.role}: ${userData.email}`);
  }

  await mongoose.disconnect();
  console.log('Seeding complete!');
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
