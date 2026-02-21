import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import "dotenv/config";
import { GoogleGenerativeAI } from "@google/generative-ai";
import Razorpay from "razorpay";
import crypto from "crypto";

const app = express();
const port = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize Razorpay
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// ✅ Connect to MongoDB Atlas
mongoose
  .connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected successfully!"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ==============================
// 🔐 AUTH MIDDLEWARE
// ==============================
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access denied. No token provided.' });
  }

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = verified.id;
    next();
  } catch (err) {
    res.status(403).json({ error: 'Invalid token' });
  }
};

// ==============================
// 🧍 USER MODEL
// ==============================
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  age: Number,
  weight: Number,
  height: Number,
  gender: String,
  fitnessGoal: String,
  dietaryPreferences: String,
  wishlist: [{ type: String }],
  createdAt: { type: Date, default: Date.now },
});

const User = mongoose.model("User", userSchema);

// ==============================
// 🔑 AUTH ROUTES
// ==============================

// Register
app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    if (!name || !email || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ name, email, password: hashedPassword });
    await newUser.save();

    const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({ 
      message: "User registered successfully", 
      token,
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error during registration" });
  }
});

// Login
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({ 
      message: "Login successful", 
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        age: user.age,
        weight: user.weight,
        height: user.height,
        gender: user.gender,
        fitnessGoal: user.fitnessGoal,
        dietaryPreferences: user.dietaryPreferences,
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error during login" });
  }
});

// ==============================
// 👤 USER PROFILE ROUTES
// ==============================

// Get user profile
app.get("/api/user/profile", authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch profile" });
  }
});

// Update user profile
app.put("/api/user/profile", authenticateToken, async (req, res) => {
  try {
    const { name, age, weight, height, gender, fitnessGoal, dietaryPreferences } = req.body;
    
    const updatedUser = await User.findByIdAndUpdate(
      req.userId,
      { name, age, weight, height, gender, fitnessGoal, dietaryPreferences },
      { new: true }
    ).select('-password');

    res.json(updatedUser);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update profile" });
  }
});

// ==============================
// ❤️ WISHLIST ROUTES
// ==============================

// Get wishlist
app.get("/api/user/wishlist", authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    res.json({ wishlist: user.wishlist || [] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch wishlist" });
  }
});

// Add to wishlist
app.post("/api/user/wishlist/:productId", authenticateToken, async (req, res) => {
  try {
    const { productId } = req.params;
    const user = await User.findById(req.userId);
    
    if (!user.wishlist.includes(productId)) {
      user.wishlist.push(productId);
      await user.save();
    }
    
    res.json({ message: "Added to wishlist", wishlist: user.wishlist });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to add to wishlist" });
  }
});

// Remove from wishlist
app.delete("/api/user/wishlist/:productId", authenticateToken, async (req, res) => {
  try {
    const { productId } = req.params;
    const user = await User.findById(req.userId);
    
    user.wishlist = user.wishlist.filter(id => id !== productId);
    await user.save();
    
    res.json({ message: "Removed from wishlist", wishlist: user.wishlist });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to remove from wishlist" });
  }
});

// ==============================
// 🛒 ORDER MODEL & ROUTES
// ==============================
const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{
    productId: String,
    name: String,
    price: Number,
    quantity: Number,
    image: String,
  }],
  totalAmount: { type: Number, required: true },
  paymentStatus: { type: String, default: "Pending" },
  paymentId: String,
  orderId: String,
  shippingAddress: {
    name: String,
    phone: String,
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String,
  },
  createdAt: { type: Date, default: Date.now },
});

const Order = mongoose.model("Order", orderSchema);

// Create order
app.post("/api/orders", authenticateToken, async (req, res) => {
  try {
    const { items, totalAmount, paymentStatus, paymentId, orderId, shippingAddress } = req.body;
    
    const newOrder = new Order({ 
      userId: req.userId, 
      items, 
      totalAmount, 
      paymentStatus,
      paymentId,
      orderId,
      shippingAddress 
    });
    
    await newOrder.save();
    res.json({ message: "Order created successfully", order: newOrder });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create order" });
  }
});

// Get user orders
app.get("/api/orders", authenticateToken, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch orders" });
  }
});

// Get single order
app.get("/api/orders/:orderId", authenticateToken, async (req, res) => {
  try {
    const order = await Order.findOne({ 
      _id: req.params.orderId, 
      userId: req.userId 
    });
    
    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }
    
    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch order" });
  }
});

// ==============================
// 💳 RAZORPAY ROUTES
// ==============================

// Create Razorpay order
app.post("/api/razorpay/create-order", authenticateToken, async (req, res) => {
  try {
    const { amount, currency, receipt } = req.body;

    console.log("📝 Creating Razorpay order:", { amount, currency, receipt });

    const options = {
      amount: amount, // amount in paise
      currency: currency || 'INR',
      receipt: receipt,
    };

    const order = await razorpay.orders.create(options);
    console.log("✅ Razorpay order created:", order.id);
    
    res.json({
      id: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
    });
  } catch (error) {
    console.error("❌ Razorpay order creation error:", error);
    res.status(500).json({ error: "Failed to create Razorpay order" });
  }
});

// Verify Razorpay payment
app.post("/api/razorpay/verify-payment", authenticateToken, async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    console.log("🔍 Verifying payment:", { razorpay_order_id, razorpay_payment_id });

    // Create signature
    const sign = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSign = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(sign.toString())
      .digest("hex");

    // Verify signature
    if (razorpay_signature === expectedSign) {
      console.log("✅ Payment verified successfully");
      res.json({ success: true, message: "Payment verified successfully" });
    } else {
      console.log("❌ Invalid payment signature");
      res.status(400).json({ success: false, error: "Invalid signature" });
    }
  } catch (error) {
    console.error("❌ Payment verification error:", error);
    res.status(500).json({ error: "Failed to verify payment" });
  }
});

// ==============================
// 🧠 GEMINI DIET PLAN ENDPOINT
// ==============================
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post("/api/diet-plan", async (req, res) => {
  try {
    const { age, weight, height, gender, goal, preferences } = req.body;

    if (!age || !weight || !height || !gender || !goal) {
      return res.status(400).json({ error: "Please provide all required fields." });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });

    const prompt = `
      You are an expert nutritionist. Based on the user's data below, create a sample one-day diet plan.
      Provide the response as a single, minified JSON object, without markdown formatting or code fences.

      User Data:
      - Age: ${age}
      - Weight: ${weight}kg
      - Height: ${height}cm
      - Gender: ${gender}
      - Goal: "${goal}"
      - Dietary Preferences: "${preferences || "None"}"

      JSON Structure:
      {
        "summary": "A balanced diet plan tailored for the user's goal.",
        "daily_calories_goal": 2200,
        "meals": {
          "breakfast": {"name": "Meal Name","description": "A brief description.","calories": 500},
          "lunch": {"name": "Meal Name","description": "A brief description.","calories": 700},
          "dinner": {"name": "Meal Name","description": "A brief description.","calories": 700},
          "snacks": {"name": "Snack Name","description": "A brief description.","calories": 300}
        }
      }
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = await response.text();

    const cleanedText = text.replace(/```json\n|```/g, "").trim();
    const dietPlan = JSON.parse(cleanedText);

    res.json(dietPlan);
  } catch (error) {
    console.error("Error generating diet plan:", error);
    res.status(500).json({ error: "Failed to generate diet plan" });
  }
});

// ==============================
// 🚀 START SERVER
// ==============================
app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
  console.log(`💳 Razorpay Key ID: ${process.env.RAZORPAY_KEY_ID ? '✅ Configured' : '❌ Missing'}`);
  console.log(`🔐 Razorpay Secret: ${process.env.RAZORPAY_KEY_SECRET ? '✅ Configured' : '❌ Missing'}`);
}); 