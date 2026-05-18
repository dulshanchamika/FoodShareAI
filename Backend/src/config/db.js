import mongoose from "mongoose"

const connectDB = async () => {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGO_URI, {
      tls: true,
      tlsAllowInvalidCertificates: true,
      connectTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      family: 4
    })
    console.log("MongoDB Connected ✅")
  } catch (error) {
    console.error(error)
    process.exit(1)
  }
}

export default connectDB