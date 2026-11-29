import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    // Appended database name 'food-del' before the query string
    const dbURI = process.env.MONGO_URI || "mongodb+srv://rou9955_db_user:QDgqVzFFUmUmuCiA@cluster0.hd4fyoj.mongodb.net/food-del?retryWrites=true&w=majority";

    await mongoose.connect(dbURI);
    console.log("DB Connected Successfully");
  } catch (error) {
    console.error("DB Connection Error:", error.message);
  }
};