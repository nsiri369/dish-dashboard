const mongoose = require("mongoose");

const connectDB = async () => {
  console.log("Connecting to MongoDB...");

  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
    });

    console.log("✅ MongoDB Connected");
    console.log(conn.connection.host);
  } catch (err) {
    console.error("FULL ERROR:");
    console.error(err);
  }
};

module.exports = connectDB;