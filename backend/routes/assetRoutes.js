import express from "express";
import Asset from "../models/Asset.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

router.post("/", protect, adminOnly, async (req,res)=>{
  const asset = await Asset.create(req.body);
  res.json(asset);
});

router.get("/", protect, async (req,res)=>{
  const assets = await Asset.find().populate("assignedTo","name");
  res.json(assets);
});

router.put("/:id", protect, adminOnly, async (req,res)=>{
  const asset = await Asset.findByIdAndUpdate(req.params.id, req.body, {new:true});
  res.json(asset);
});

router.delete("/:id", protect, adminOnly, async (req,res)=>{
  await Asset.findByIdAndDelete(req.params.id);
  res.json({message:"Deleted"});
});

export default router;