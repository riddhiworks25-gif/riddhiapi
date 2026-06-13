const mongoose = require('mongoose');

const connectDB = async () => {
	const uri = process.env.MONGO_URI || process.env.MONGODB_URI;
	if (!uri) {
		console.error('MongoDB connection string missing. Set MONGO_URI or MONGODB_URI in .env');
		process.exit(1);
	}

	try {
		await mongoose.connect(uri);
		console.log('MongoDB connected');
	} catch (err) {
		console.error('MongoDB connection error:', err.message || err);
		process.exit(1);
	}
};

module.exports = connectDB;