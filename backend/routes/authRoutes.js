import express from "express";
import User from "../models/User.js";
import jwt from "jsonwebtoken";

const router = express.Router();

router.post("/register", async (req,res)=>{
  const {name,email,password,role} = req.body;
  const user = await User.create({name,email,password,role});
  const token = jwt.sign({id:user._id}, process.env.JWT_SECRET);
  res.json({user:{name:user.name,email:user.email,role:user.role}, token});
});

router.post("/login", async (req,res)=>{
  const {email,password} = req.body;
  const user = await User.findOne({email});

  if(!user) return res.status(404).json({message:"User not found"});
  const isMatch = await user.comparePassword(password);

  if(!isMatch) return res.status(400).json({message:"Wrong password"});
  const token = jwt.sign({id:user._id}, process.env.JWT_SECRET);

  res.json({user:{name:user.name,email:user.email,role:user.role}, token});
});

export default router;