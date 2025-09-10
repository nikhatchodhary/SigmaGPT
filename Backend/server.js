
import express from "express";
import "dotenv/config";
import cors from "cors";
import mongoose from "mongoose";
import chatRautes from "./routes/chat.js"
import { Messages } from "openai/resources/chat/completions.js";

const app =express();
const PORT =8080;

app.use(express.json());
app.use(cors());

app.use("/api",chatRautes);

//  User Schema & Model
const userSchema = new mongoose.Schema({
username: { type: String, unique: true, required: true },
password: { type: String, required: true }, // for now plain text, later we’ll hash it
});

const User = mongoose.model("User", userSchema);

//  Signup Route
app.post("/api/signup", async (req, res) => {
  try {
      const { username, password } = req.body;
      // Check if user exists  
    const existingUser = await User.findOne({ username });  
    if (existingUser) {  
      return res.status(400).json({ message: "User already exists" });  
    }
    const newUser = new User({ username, password });  
    await newUser.save();  
    res.json({ message: "Signup successful" });

  } catch (err) {
  console.error("Signup error:", err);
  res.status(500).json({ message: "Server error" });
  }
});

//  Signin Route
app.post("/api/signin", async (req, res) => {
try {
const { username, password } = req.body;

const user = await User.findOne({ username, password });  
if (!user) {  
  return res.status(401).json({ message: "Invalid credentials" });  
}  

// Normally, we’d return a JWT. For now just fake token  
res.json({ token: "fake-jwt-token",username:user.username });

} catch (err) {
console.error("Signin error:", err);
res.status(500).json({ message: "Server error" });
}
});

app.post("/api/logout",(req,res)=>{
  res.json({message:"Logout successful"});
});

app.listen(PORT,()=>{
  console.log(`server running on ${PORT}`);
  connectDB();
});

const connectDB=async()=>{
  try{
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected with Database!");
  }catch(err){
    console.log("Failed to connect with Db",err);
  }
}



