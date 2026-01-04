import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

//================ HOME ROUTE =================
app.get("/", (req, res) => {
  res.send("Server is running successfully");
});

//================ DATABASE CONNECTION =========
const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/exam";

mongoose.connect(mongoUri)
  .then(() => {
    const source = mongoUri.startsWith("mongodb+srv://") ? "Atlas" : "local";
    console.log(`MongoDB Connected (${source})`);
  })
  .catch(err => console.log(err));


//================ USER MODEL ==================
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
});
const User = mongoose.model("users", userSchema);

//================ PRODUCT MODEL ===============
const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  description: String,
  image: String,
  category: String,
});
const Product = mongoose.model("products", productSchema);

//================ LOGIN API ===================
app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user)
      return res.json({ success: false, message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.json({ success: false, message: "Wrong Password" });

    const token = jwt.sign({ id: user._id }, "secretKey");

    res.json({
      success: true,
      message: "Login successful",
      token,
      user,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//================ PRODUCTS API =================
app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//================ START SERVER =================
app.listen(8080, () => {
  console.log("Server running on port 8080");
});
