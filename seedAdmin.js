const mongoose = require('mongoose');
const User = require('./modal/user.modal');
const bcrypt = require('bcryptjs');

const MONGODB_URI = 'mongodb+srv://kapadiparth1210_db_user:TourVibe115123@tourvibe.mdw6lqy.mongodb.net/bookstore';

const seedAdmin = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log("Connected to MongoDB for admin seeding...");

        // Check if admin already exists
        const adminExists = await User.findOne({ email: 'admin@bookverse.com' });
        if (adminExists) {
            console.log("Admin already exists!");
            process.exit();
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('admin123', salt);

        // Create admin
        await User.create({
            name: 'Admin Curator',
            email: 'admin@bookverse.com',
            password: hashedPassword,
            role: 'admin'
        });

        console.log("Admin account created successfully!");
        console.log("Email: admin@gmail.com");
        console.log("Password: admin123");

        process.exit();
    } catch (err) {
        console.error("Seeding error:", err);
        process.exit(1);
    }
};

seedAdmin();
